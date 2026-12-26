"""Prépare les fichiers audio du jeu avec Piper (voix libres) : rassemble tout ce que le jeu peut dire,
fabrique les MP3 qui manquent dans voix/. Chaque son est réécouté par un modèle qui reconnaît les phonèmes,
et refait jusqu'à 20 fois tant qu'il n'entend pas ce qui est écrit. À relancer quand un texte lu à voix haute change.
Usage : uv run --with playwright --with piper-tts --with transformers --with torch --with scipy python tools/voix.py [--liste] [--menage]
        (serveur local lancé sur le port 8765, ffmpeg installé ; --liste : compte seulement, sans rien écrire ;
        --menage : retire les fichiers inutiles, mais une phrase très rare peut manquer au tirage et partir avec)"""
import asyncio, json, pathlib, re, subprocess, sys, unicodedata, urllib.request
import numpy as np
import torch
from huggingface_hub import snapshot_download
from scipy.signal import resample_poly
from transformers import Wav2Vec2ForCTC
from piper_tts import PiperVoice, SynthesisConfig

ROOT = pathlib.Path(__file__).resolve().parent.parent
MODELS = pathlib.Path('/tmp/piper')
RATE = 22050
HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main'
VOICES = {'fr': 'fr/fr_FR/siwis/medium/fr_FR-siwis-medium', 'en': 'en/en_GB/cori/high/en_GB-cori-high'}

# Tous les textes lus. Les questions sont tirées au hasard : on en fabrique jusqu'à ne plus rien trouver de nouveau.
COLLECT = """async () => {
  const { parts, voiceFile, plain } = await import('./js/anglais/voice.js');
  const { LEVELS: MA } = await import('./js/cp/maths.js');
  const { LEVELS: FR } = await import('./js/cp/francais.js');
  const { NEXT } = await import('./js/cp/game.js');
  const { LEVELS: EN, article } = await import('./js/anglais/levels.js');
  const { LEVELS: PE } = await import('./js/anglais/cp.js');
  const { LEVELS: MER } = await import('./js/anglais/croisiere.js');
  const { LEVELS: SER } = await import('./js/cp/serre.js');
  const { LEVELS: BAL } = await import('./js/cp/ballon.js');
  const { LEVELS: COP } = await import('./js/cp/copains.js');
  const { LEVELS: BUS } = await import('./js/anglais/bus.js');
  const { LEVELS: TAXI } = await import('./js/ce1/anglais.js');
  const { PRAISE, AGAIN } = await import('./js/shell.js');
  const { AMIS } = await import('./js/amis.js');
  const out = {}; let news = 0;
  const add = (text, lang = 'fr') => parts(plain(text || ''), lang).forEach(([s, l]) => {
    const f = voiceFile(s, l);
    if (out[f] === s) return;
    if (out[f]) throw new Error(`même empreinte : ${s} / ${out[f]}`);
    out[f] = s; news++;
  });
  const dites = (l) => { Object.assign(document.createElement('div'), { innerHTML: l.vocab() }).querySelectorAll('[data-say]').forEach((x) => add(x.dataset.say, 'en')); (l.words || []).forEach((w) => add(w.en, 'en')); };
  for (const l of [...MA, ...FR, ...PE, ...MER, ...SER, ...BAL, ...COP]) {
    add(l.sayIntro || l.intro); add(l.sayTitle || l.title);
    if (!l.make) continue;
    for (let calm = 0; calm < 30000; calm++) {
      const q = l.make([]); news = 0;
      [q.say, q.short, q.audio, q.good.say].forEach((t) => add(t));
      (q.options || []).forEach((o) => { if (q.optSay) add(o.say); if (!o.correct && !q.order) add(q.hint(o.key).say); });
      (q.order || []).forEach((_, i) => add(q.hint(null, i).say)); // un indice par case
      (q.stage.match(/data-part="[^"]+/g) || []).map((x) => x.slice(11)).filter((x) => x !== q.answer).forEach((x) => add(q.hint(x).say)); // le dessin à toucher
      if (q.tray) for (let n = 1; n < 70; n++) add(q.hint(n).say); // la somme posée
      if (news) calm = 0;
    }
  }
  for (const l of MER) dites(l); // ce qu'on touche dans la leçon, et le memory
  for (const l of [...BUS, ...TAXI]) { // le Bus Rouge et le Taxi Noir : ce que disent les passagers, et la leçon
    dites(l);
    for (let calm = 0; calm < 3000; calm++) {
      const q = l.make(); news = 0;
      add(q.dit, 'en'); add(q.apres, 'en');
      if (news) calm = 0;
    }
  }
  // Textes écrits dans shell.js, app.js, revoir.js, cp/game.js et anglais/game.js (jeux du CP)
  [...PRAISE, ...AGAIN, ...NEXT, "Ce n'est pas grave.", 'Niveau réussi !', 'Incroyable ! Tu maîtrises !',
    'Super travail ! Encore un petit effort pour la 3ᵉ étoile !', "Bravo d'avoir persévéré jusqu'au bout ! Chaque essai t'aide à progresser",
    "Bravo d'avoir réessayé !", 'Bravo, tu as ouvert le coffre !', 'Tu as gagné un objet trésor pour Mahana !', 'Tu as corrigé toutes tes erreurs ! Mahana est très fière de toi !', "C'est fermé ! Réussis d'abord :",
    'Bonjour !', 'Coucou !', 'Bonsoir !', "Où allons-nous aujourd'hui ?", 'Joyeux Noël !', 'On te fait plein de bisous !',
    'Écoute, et touche la bonne partie du corps.', 'Touche une partie du corps !', "Ça, c'est|", 'Écoute encore !', "Regarde, c'est entouré en orange.",
    'Retourne 2 cartes ! Écoute bien les mots.', 'Encore une grille !', 'Ce sont 2 images ! Ce sont 2 sons ! Il faut un son et une image.',
    "Ce n'est pas pareil. Retiens bien où elles sont !"].forEach((t) => add(t));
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
LIRE = {'e': 'eux', 'u': 'hue', 'to': 'tau', 'do': 'dau', 'dos': 'dau', 'fan': 'fant', 'lèye': 'leil', 'reuye': 'reuil', 'é': 'et', 'mmm': 'meu', 'ch': 'che', '3ᵉ': 'troisième',
        'jouent': 'joue', 'Assieds': 'Assié', 'envolent': 'envole', 'Poe': 'Poé', 'Vai': 'Vaï', 'Kai': 'Kaï', 'Hoku': 'Hokou', 'Yuki': 'Youki', 'Aya': 'Aïa'}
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

# --- L'oreille : un modèle par langue écrit les phonèmes entendus ---
EARS = {'fr': 'Cnam-LMSSC/wav2vec2-french-phonemizer', 'en': 'facebook/wav2vec2-lv-60-espeak-cv-ft'}
# Prononciations voisines, acceptées elles aussi : l'oreille anglaise est surtout américaine, et « un » se dit souvent « in »
NEAR = {'fr': {'œ̃': ['ɛ̃'], 'katʁəv': ['katʁv'], 'katɔʁz': ['kwatɔʁz'], 'dizyit': ['disyit'], 'plyss': ['plys'], 'plys': ['ply'], 'maana': ['mana']}, 'en': {'eə': ['ɛː', 'eː'], 'əʊ': ['oʊ', 'ʌʊ'], 'ɒ': ['ɔ', 'ɑː'], 'ʌ': ['ɐ', 'ɑː'], 'a': ['æ'], 'uː': ['ʉ', 'u'], 'iː': ['i']}}

class Ear:
    def __init__(self, lang):
        d = snapshot_download(EARS[lang], allow_patterns=['*.json', '*.bin', '*.safetensors'])
        self.lang, self.model = lang, Wav2Vec2ForCTC.from_pretrained(d).eval()
        self.vocab = {unicodedata.normalize('NFD', k): v for k, v in json.load(open(d + '/vocab.json')).items()}
        self.blank = self.model.config.pad_token_id

    def ids(self, phonemes, without=()):
        s, out = unicodedata.normalize('NFD', phonemes), []
        while s:
            n = next((n for n in (4, 3, 2, 1) if s[:n] in self.vocab and s[:n] not in without), 0)
            if n: out.append(self.vocab[s[:n]])
            s = s[n or 1:]
        return out

    def score(self, w, phonemes):
        """0 : il entend exactement ces phonèmes ; plus c'est négatif, plus il entend autre chose"""
        x = np.pad(resample_poly(w, 320, 441), 4800)
        x = (x - x.mean()) / (x.std() + 1e-7)
        with torch.no_grad(): lp = self.model(torch.tensor(x, dtype=torch.float32)[None]).logits[0].log_softmax(-1)
        if '|' in self.vocab:  # les espaces entre les mots ne comptent pas
            space = self.vocab['|']
            lp[:, self.blank] = torch.logaddexp(lp[:, self.blank], lp[:, space]); lp[:, space] = -1e4
        top = lp.max(-1).values.sum()
        texts = {phonemes}
        for a, bs in NEAR[self.lang].items(): texts |= {t.replace(a, b) for t in texts for b in bs}
        return max(float(-torch.nn.functional.ctc_loss(lp[:, None], torch.tensor([y]), torch.tensor([len(lp)]), torch.tensor([len(y)]),
                                                       blank=self.blank, reduction='sum') - top) / len(y)
                   for t in texts for y in (self.ids(t), self.ids(t, ('ts', 'dz', 'aɪə', 'əl'))))  # un son composé, ou ses morceaux

# --- La voix ---
# Un mot ou une syllabe dits seuls sortent déformés : on les fait dire au bout d'une petite phrase, puis on coupe après la pause
CARRIERS = {'fr': ['Voici le mot', 'Écoute bien', 'On entend'], 'en': ['This is the word', 'Listen', 'Now you can say']}
SHORT = 8  # phonèmes

def trim(w):
    # 60 ms gardées avant le son : un « p » ou un « b » commence tout bas
    loud = np.flatnonzero(np.abs(w) > .012 * np.abs(w).max())
    return w[max(0, loud[0] - RATE // 16):loud[-1] + RATE // 20]

def after_pause(w):
    """Ce qui suit le plus long silence"""
    w = trim(w); step = RATE // 100
    loud = np.flatnonzero([np.abs(w[i:i + step]).max() > .03 * np.abs(w).max() for i in range(0, len(w) - step, step)])
    return w[max(0, loud[np.diff(loud).argmax() + 1] * step - RATE // 16):]

def phonemes(lang, text): return [p for part in voices[lang].phonemize(text) for p in part if p != '.']

# Phonèmes à corriger pour Siwis : « gagner », et « 81 » dont le « un » disparaissait
FIX = [('ɡanj', 'ɡaɲ'), ('ɡˈanj', 'ɡˈaɲ'), (r'ɛ̃(ˈ?)œ̃', r'ɛ̃ː \1œ̃ː')]
def fix(phones):
    s = ''.join(phones)
    for a, b in FIX: s = re.sub(unicodedata.normalize('NFD', a), unicodedata.normalize('NFD', b), s)
    return list(s)

# Voyelle accentuée allongée, une prise sur deux : sans cela « pomme » donne « pamme », et « or » « ar »
def longer(phones): return list(re.sub('(ˈ[^ː]\u0303?)(?!ː)', r'\1ː', ''.join(phones)))

def takes(lang, phones, end, short, drawn):
    voice = voices[lang]
    for i, (slow, noise, rhythm) in enumerate(((1.2, .33, .2), (1.3, .5, .3), (1.1, .2, 0), (1.35, .4, .2), (1.2, .6, .4))):
        if i == 3 and end == ',': end = '.'  # la voix en suspens ne réussit pas : on la laisse finir
        for carrier in (CARRIERS[lang] + [None] if short else [None] * 4):
            before = phonemes(lang, carrier) + [',', ' '] if carrier else []
            said = before + (longer(phones) if short and (drawn or i % 2) else phones) + [end]
            w = voice.phoneme_ids_to_audio(voice.phonemes_to_ids(said), SynthesisConfig(length_scale=slow * (1.4 if drawn else 1), noise_scale=noise, noise_w_scale=rhythm))
            yield after_pause(w) if carrier else trim(w)

def encode(text, w):
    # Même volume partout, puis une vraie pause après une phrase, et presque rien au milieu d'un calcul
    rms = np.sqrt(np.mean(w[np.abs(w) > .02 * np.abs(w).max()] ** 2))
    w = np.concatenate([w * min(.11 / rms, .9 / np.abs(w).max()), np.zeros(int(RATE * (.02 if text[-1] == ',' else .25)))])
    # Débit fixe, sans en-tête ni étiquette : le jeu met les fichiers bout à bout
    return subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '32k', '-reservoir', '0',
                           '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=w.astype('<f4').tobytes(), capture_output=True, check=True).stdout

def grade(lang, mp3, heard, least=-99):
    """La note du MP3 fini, tel quel puis avec un léger souffle : un son limite rate l'un des deux.
    Inutile de réécouter une prise déjà moins bonne que `least`"""
    w = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-f', 'f32le', '-ar', str(RATE), '-'], input=mp3, capture_output=True, check=True).stdout, '<f4')
    note = ears[lang].score(w, heard)
    return note if note <= least else min(note, ears[lang].score(w + np.random.default_rng(0).normal(0, .002, len(w)), heard))

def script(lang, text):
    """Ce que la voix doit dire, et ce que l'oreille doit entendre"""
    said = text.rstrip(',?!…: ')
    phones = phonemes(lang, prononcer(said) if lang == 'fr' else said)
    heard = re.sub(r'[ˈˌ.,!?;: ]', '', ''.join(phones))
    return (fix(phones), re.sub('[ːʲ]', '', heard).replace('ɡanj', 'ɡaɲ')) if lang == 'fr' else (phones, heard.replace('ʲ', ''))

def record(lang, text):
    """Le MP3 de la meilleure prise, et sa note"""
    end = {',': ',', '…': ',', '?': '?', '!': '!', ':': ':'}.get(text[-1], '.')
    phones, heard = script(lang, text)
    # En anglais, une phrase (trois mots ou plus) se dit bien toute seule, mais on reste exigeant
    short = len(text.split()) < 3 if lang == 'en' else len(unicodedata.normalize('NFD', heard).replace('\u0303', '')) <= SHORT
    best, note = None, -99
    for w in takes(lang, phones, end, short, short and text[-1] == '…'):  # « ca… do… » : syllabes étirées
        mp3 = encode(text, w); n = grade(lang, mp3, heard, note)
        if n > note: best, note = mp3, n
        if n > (-.12 if short or lang == 'en' else -.4): break
    return best, note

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
    ears = {l: Ear(l) for l in {f.split('/')[1] for f, _ in todo}}
    for f, text in todo:
        mp3, note = record(f.split('/')[1], text)
        (ROOT / f).write_bytes(mp3)
        if note < -1: print(f'à écouter : {f} « {text} » ({note:.1f})', flush=True)
    if '--menage' in sys.argv:
        for f in old: (ROOT / f).unlink()
