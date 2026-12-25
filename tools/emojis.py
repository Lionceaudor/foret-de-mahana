"""Prépare les images des émojis : cherche les émojis du jeu, copie leurs images Fluent dans img/emojis
et écrit js/emojis-liste.js. À relancer quand on ajoute un émoji.
Usage : curl -L https://registry.npmjs.org/@lobehub/fluent-emoji-3d/-/fluent-emoji-3d-1.1.0.tgz | tar xz -C /tmp
        python3 tools/emojis.py /tmp/package/assets"""
import re, shutil, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT, LISTE = pathlib.Path(sys.argv[1]), ROOT / 'img/emojis', ROOT / 'js/emojis-liste.js'
# drapeaux, ou un symbole suivi de ses variantes (couleur ️, symboles liés par un ZWJ)
ONE = '[\u2194-\u2bff\U0001F000-\U0001FAFF]\ufe0f?'
RX = re.compile(f'[\U0001F1E6-\U0001F1FF]{{2}}|{ONE}(?:\u200d{ONE})*')
TEXTE = set('✔✖▶▲▼★✦✕➜⌫↔♪−')  # restent du texte, dans la couleur du bouton

found = {e for f in ROOT.glob('js/**/*.js') if f != LISTE for e in RX.findall(re.sub(r'^\s*//.*', '', f.read_text(), flags=re.M))} - TEXTE
code = lambda e: '-'.join(f'{ord(c):x}' for c in e)
bare = lambda e: e.replace('\ufe0f', '')

shutil.rmtree(OUT, ignore_errors=True); OUT.mkdir(parents=True)
missing = []
for e in sorted(found):
    src = next((p for p in (SRC / f'{code(v)}.webp' for v in (e, bare(e), e + '\ufe0f')) if p.exists()), None)
    if src: shutil.copyfile(src, OUT / f'{code(bare(e))}.webp')
    else: missing.append(e)
LISTE.write_text(f"""// Écrit par tools/emojis.py : ne pas modifier à la main. Lu par le jeu (emojis.js) et par sw.js.
self.EMOJIS = '{' '.join(sorted(found - set(missing)))}'.split(' ');
self.emojiFile = (e) => `img/emojis/${{[...e.replaceAll('\\ufe0f', '')].map((c) => c.codePointAt(0).toString(16)).join('-')}}.webp`;
""")
print(len(found) - len(missing), 'images ; sans image :', missing)
sys.exit(bool(missing))
