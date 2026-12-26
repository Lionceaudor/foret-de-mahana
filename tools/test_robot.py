"""Un robot joue tous les niveaux du CP au CE2 : une fois sans faute, une fois tout faux, une fois au hasard, puis il vide « Revoir mes erreurs ».
Il signale les erreurs de page, les voix qui manquent, les textes abîmés, les réponses hors de l'écran et les étoiles mal comptées.
Usage : python tools/test_robot.py [firefox] [CP] [CE1] [CE2]   (serveur local : python3 -m http.server 8765)"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

URL = 'http://127.0.0.1:8765/'
NAV = 'firefox' if 'firefox' in sys.argv else 'chromium'
PAGES = 4  # par classe
CLASSES = [c for c in ('CP', 'CE1', 'CE2') if c in sys.argv] or ['CP', 'CE1', 'CE2']
ROOT = pathlib.Path(__file__).resolve().parent.parent
VOIX = [str(f.relative_to(ROOT)) for f in ROOT.glob('voix/*/*.mp3')]

# Le temps passe 25 fois plus vite, et on note les voix demandées qui n'existent pas
PRESSE = """(() => {
  const attendre = window.setTimeout, demander = window.fetch, voix = new Set(%s);
  window.setTimeout = (f, ms, ...a) => attendre(f, (ms || 0) / 25, ...a);
  window.manque = [];
  window.fetch = async (u, ...a) => {
    if (!String(u).startsWith('voix/')) return demander(u, ...a);
    if (!voix.has(u)) window.manque.push(`${location.hash} : voix absente ${u}, « ${document.querySelector('[data-goal]')?.textContent} »`);
    return new Response(new Blob([]));
  };
  HTMLMediaElement.prototype.play = () => Promise.resolve();
})()""" % VOIX


async def joue(b, classe, part):
    ctx = await b.new_context(viewport={'width': 360, 'height': 640}, has_touch=True, locale='fr-FR')
    await ctx.add_init_script(PRESSE)
    pg = await ctx.new_page(); pb = []; ou = 'accueil'
    pg.on('pageerror', lambda e: pb.append(f'{ou} : {e}'))
    # les voix sont remplacées par des sons vides (blob:), que le navigateur refuse
    pg.on('console', lambda m: pb.append(f'{ou} : {m.text}') if m.type == 'error' and not m.location['url'].startswith('blob') else None)
    await pg.goto(URL); await pg.add_script_tag(path=ROOT / 'tools/robot.js')
    niveaux = await pg.evaluate("""async (c) => {
      const st = await import('/js/store.js'); st.newProfile('Zoé', '🐼', c); st.startTest();
      return (await import('/js/worlds.js')).WORLDS.filter((w) => w.classe === c).flatMap((w) => w.levels.map((l) => l.id)); }""", classe)
    for ou in niveaux[part::PAGES]:
        for mode in ('juste', 'faux', 'mix'):
            pb += [f'{ou} ({mode}) : {x}' for x in await pg.evaluate('([l, m]) => joue(l, m)', [ou, mode])]
        pb += [f'{ou} (revoir) : {x}' for x in await pg.evaluate('revoit()')]
    pb += await pg.evaluate('manque')
    print(classe, len(niveaux[part::PAGES]), 'niveaux joués', flush=True)
    return pb


async def main():
    async with async_playwright() as p:
        b = await getattr(p, NAV).launch()
        pb = sum(await asyncio.gather(*(joue(b, c, i) for c in CLASSES for i in range(PAGES))), [])
        await b.close()
    print('\n'.join(pb) or f'Robot : OK {NAV}')
    sys.exit(bool(pb))

asyncio.run(main())
