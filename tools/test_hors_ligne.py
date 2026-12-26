"""Coupe le réseau, puis ouvre l'accueil, chaque monde et son premier niveau : tout doit venir du téléphone.
Un fichier oublié dans FILES (sw.js) fait échouer ce test ; les voix, gardées à la première écoute, n'y sont pas.
Usage : python tools/test_hors_ligne.py   (serveur local : python3 -m http.server 8765)"""
import asyncio
from playwright.async_api import async_playwright


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 640}); pg = await ctx.new_page(); pb = set()
        pg.on('pageerror', lambda e: pb.add(str(e)))
        await pg.goto('http://127.0.0.1:8765/')
        # le jeu n'installe son cache qu'en https : ici, on le fait pour lui ; un fichier de FILES qui n'existe pas fait échouer l'installation
        installe = await pg.evaluate("""() => navigator.serviceWorker.register('sw.js').then((r) => new Promise((ok) => {
          r.installing.onstatechange = (e) => { if (['activated', 'redundant'].includes(e.target.state)) ok(e.target.state === 'activated'); }; }))""")
        assert installe, 'sw.js ne s’installe pas : un fichier de FILES manque'
        await (await ctx.new_cdp_session(pg)).send('Network.clearBrowserCache')  # sinon le navigateur cache les oublis de sw.js
        await ctx.set_offline(True)
        pg.on('requestfailed', lambda r: pb.add(f'manque hors ligne : {r.url}') if '127.0.0.1' in r.url and '/voix/' not in r.url else None)
        await pg.reload()
        for classe in ('CP', 'CE1', 'CE2'):
            mondes = await pg.evaluate("""async (c) => {
              (await import('/js/store.js')).newProfile('Zoé', '🐼', c);
              return (await import('/js/worlds.js')).WORLDS.filter((w) => w.classe === c).map((w) => [w.id, w.levels[0].id]); }""", classe)
            for ecran in ['#/accueil', *(h for w, l in mondes for h in (f'#/monde/{w}', f'#/lecon/{l}', f'#/jeu/{l}'))]:
                await pg.evaluate('(h) => { location.hash = h; }', ecran); await pg.wait_for_timeout(150)
        await b.close()
    assert not pb, '\n'.join(sorted(pb))
    print('Hors ligne : OK')

asyncio.run(main())
