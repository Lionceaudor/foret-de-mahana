"""Prépare les fichiers audio du jeu avec Piper (voix libres) : rassemble tout ce que le jeu peut dire,
fabrique les MP3 qui manquent dans voix/. À relancer quand un texte lu à voix haute change.
Usage : uv run --with playwright --with piper-tts --with numpy python tools/voix.py [--liste] [--menage]
        (serveur local lancé sur le port 8765, ffmpeg installé ; --liste : compte seulement, sans rien écrire ;
        --menage : retire les fichiers inutiles, mais une phrase très rare peut manquer au tirage et partir avec)"""
import asyncio, pathlib, re, subprocess, sys, urllib.request
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = pathlib.Path('/tmp/piper')
HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main'
VOICES = {'fr': 'fr/fr_FR/siwis/medium/fr_FR-siwis-medium', 'en': 'en/en_GB/cori/high/en_GB-cori-high'}

# Tous les textes lus. Les questions sont tirées au hasard : on en fabrique jusqu'à ne plus rien trouver de nouveau.
COLLECT = """async () => {
  const { pieces, voiceFile, plain } = await import('./js/anglais/voice.js');
  const { LEVELS: MA } = await import('./js/cp/maths.js');
  const { LEVELS: FR } = await import('./js/cp/francais.js');
  const { NEXT } = await import('./js/cp/game.js');
  const { LEVELS: EN, article } = await import('./js/anglais/levels.js');
  const { PRAISE, AGAIN } = await import('./js/shell.js');
  const { AMIS } = await import('./js/amis.js');
  const out = {}; let news = 0;
  const add = (text, lang = 'fr') => pieces(plain(text || '')).forEach((s) => {
    const f = voiceFile(s, lang);
    if (out[f] === s) return;
    if (out[f]) throw new Error(`même empreinte : ${s} / ${out[f]}`);
    out[f] = s; news++;
  });
  for (const l of [...MA, ...FR]) {
    add(l.sayIntro || l.intro); add(l.title);
    for (let calm = 0; calm < 30000; calm++) {
      const q = l.make([]); news = 0;
      [q.say, q.short, q.audio, q.good.say].forEach((t) => add(t));
      q.options.forEach((o) => { if (q.optSay) add(o.say); if (!o.correct) add(q.hint(o.key).say); });
      if (news) calm = 0;
    }
  }
  // Textes écrits dans shell.js, app.js, revoir.js et cp/game.js
  [...PRAISE, ...AGAIN, ...NEXT, "Ce n'est pas grave.", 'Niveau réussi !', 'Incroyable ! Tu maîtrises !',
    'Super travail ! Encore un petit effort pour la 3ᵉ étoile !', "Bravo d'avoir persévéré jusqu'au bout ! Chaque essai t'aide à progresser",
    "Bravo d'avoir réessayé !", 'Tu as corrigé toutes tes erreurs ! Mahana est très fier de toi !', "C'est fermé ! Réussis d'abord :",
    'Bonjour !', 'Coucou !', 'Bonsoir !', "Où allons-nous aujourd'hui ?", 'Joyeux Noël !', 'On te fait plein de bisous !'].forEach((t) => add(t));
  AMIS.forEach((a) => { add(`${a.name} et moi, on t'attendait !`); add(`${a.name} et moi, on te fait plein de bisous !`); });
  for (let n = 1; n <= 30; n++) { const s = n > 1 ? 's' : ''; add(`Il reste ${n} question${s} à revoir.`); if (n < 25) add(`Plus que ${n} dodo${s} avant Noël !`); }
  // Anglais
  for (const l of EN) {
    (l.phrases || []).forEach(([en]) => add(en, 'en'));
    for (const w of l.words) {
      [w.en, w.pl].forEach((t) => add(t, 'en'));
      if (l.chapter === 'body') { add(`This is my ${w.en}.`, 'en'); add(`Can you show me your ${w.en}?`, 'en'); }
      if (l.chapter === 'colours') add(`It's ${w.en}!`, 'en');
      if (l.chapter === 'animals') add(`It's ${article(w.en)} ${w.en}.`, 'en');
    }
  }
  return out;
}"""

# Ce que la voix lirait mal tel quel (mots entiers) : syllabes, noms, « é » lu « e accent aigu »…
LIRE = {'to': 'tau', 'do': 'dau', 'dos': 'dau', 'fan': 'fant', 'lèye': 'leil', 'reuye': 'reuil', 'é': 'et', 'mmm': 'meu', 'ch': 'che', '3ᵉ': 'troisième',
        'jouent': 'joue', 'envolent': 'envole', 'Poe': 'Poé', 'Vai': 'Vaï', 'Aya': 'Aïa'}
def prononcer(s):
    s = s.replace(' + ', ' plus ').replace(' − ', ' moins ').replace(' = ', ' égale ')
    s = re.sub(r"\b1 (?=dizaine|unité|heure|barre|question)", 'une ', s)
    s = re.sub(r"\bplus(?= \d| combien| que [\dA-Z]| d'argent|,?$)", 'plusse', s)  # « 3 plusse 5 », mais « plu grand »
    return re.sub(r'[\wᵉ]+', lambda m: LIRE.get(m[0], m[0]), s).replace('…', ',')

async def collect():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        out = await pg.evaluate(COLLECT)
        await b.close()
        return out

def make(f, text):
    lang = f.split('/')[1]
    said = prononcer(text) if lang == 'fr' else text
    if re.search(r'[\w\d]$', said): said += '.'
    w = np.concatenate([c.audio_float_array for c in voices[lang].synthesize(said, SynthesisConfig(length_scale=1.12))])
    rate = voices[lang].config.sample_rate
    # Silence coupé au début et à la fin, puis une vraie pause après une phrase, et presque rien au milieu d'un calcul
    loud = np.flatnonzero(np.abs(w) > .012 * np.abs(w).max())
    w = w[max(0, loud[0] - rate // 50):loud[-1] + rate // 20]
    rms = np.sqrt(np.mean(w[np.abs(w) > .02 * np.abs(w).max()] ** 2))
    w = np.concatenate([w * min(.11 / rms, .9 / np.abs(w).max()), np.zeros(int(rate * (.02 if text[-1] == ',' else .25)))])
    # Débit fixe, sans en-tête ni étiquette : le jeu met les fichiers bout à bout
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-b:a', '32k', '-reservoir', '0',
                    '-write_xing', '0', '-id3v2_version', '0', str(ROOT / f)], input=w.astype('<f4').tobytes(), check=True)

if __name__ == '__main__':
    texts = asyncio.run(collect())
    here = {str(f.relative_to(ROOT)) for f in ROOT.glob('voix/*/*.mp3')}
    todo, old = [j for j in texts.items() if j[0] not in here], here - set(texts)
    print(len(texts), 'textes,', len(todo), 'à fabriquer,', len(old), 'qui semblent inutiles')
    if '--liste' in sys.argv: sys.exit()
    MODELS.mkdir(exist_ok=True)
    for lang, path in VOICES.items():
        (ROOT / 'voix' / lang).mkdir(parents=True, exist_ok=True)
        for ext in ('.onnx', '.onnx.json'):
            if not (MODELS / (lang + ext)).exists(): urllib.request.urlretrieve(f'{HF}/{path}{ext}', MODELS / (lang + ext))
    voices = {l: PiperVoice.load(MODELS / f'{l}.onnx') for l in VOICES}
    for i, job in enumerate(todo, 1):
        make(*job)
        if i % 500 == 0: print(i, flush=True)
    if '--menage' in sys.argv:
        for f in old: (ROOT / f).unlink()
