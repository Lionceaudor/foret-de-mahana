"""Mode test : l'ouvre par le geste caché, joue tous les niveaux du CP au CE2 avec « Répondre », puis vérifie que rien n'a été enregistré.
Usage : uv run --with playwright python tools/test_mode_test.py [url] [dossier]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, pathlib
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/fb-test'); OUT.mkdir(parents=True, exist_ok=True)

async def play(b, classe, part):
    ctx = await b.new_context(viewport={'width': 360, 'height': 640}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR')
    pg = await ctx.new_page(); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    saved = lambda: pg.evaluate("localStorage.getItem('foret-bambou-v1')")
    shot = lambda n: pg.screenshot(path=str(OUT / f'{n}.png'))
    go = lambda h: pg.evaluate('h => { location.hash = h }', h)  # sans recharger la page, ce qui quitterait le mode test
    await pg.goto(URL)
    await pg.fill('#name', 'Zoé'); await pg.click(f'[data-c="{classe}"]'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(300)
    before = await saved()
    await go('#/options'); await pg.wait_for_timeout(200)
    for _ in range(5): await pg.click('.topbar__title')
    for k in ['1', '9', '8', '5', 'OK']: await pg.click(f'[data-k="{k}"]')
    await pg.wait_for_selector('.test-bar'); await pg.wait_for_timeout(300)
    if part == 0: await shot(f'accueil-{classe}')
    worlds = await pg.evaluate("async c => (await import('./js/worlds.js')).WORLDS.filter(w => w.open && w.classe === c).map(w => [w.id, w.levels.filter(l => !l.soon).map(l => l.id)])", classe)
    for w, ids in worlds if part == 0 else []:
        await go(f'#/monde/{w}'); await pg.wait_for_timeout(150)
        assert await pg.locator('.node.is-locked').count() == 0, f'{w} : niveau fermé'
        if w == 'tables': await shot('carte')
    for lid in [l for _, ids in worlds for l in ids][part::3]:
        await go(f'#/jeu/{lid}'); await pg.wait_for_timeout(100)
        bas = await pg.evaluate("Math.round(document.querySelector('.game__panel').getBoundingClientRect().bottom)")
        assert bas <= 640, f'{lid} : réponses hors de l\'écran ({bas} px)'
        coupees = await pg.evaluate("[...document.querySelectorAll('.option')].filter(o => o.scrollHeight > o.clientHeight + 2).length")
        assert not coupees, f'{lid} : {coupees} réponses débordent de leur bouton'
        for i in range(160):  # une multiplication à deux chiffres a jusqu'à dix cases, huit fois
            if await pg.locator('.end').count(): break
            if lid in ('heure-1', 'ce2-mu-table-2') and i == 0: await shot(lid)
            change = await pg.locator('[data-solve]').evaluate('''e => {
              const o = [...document.querySelectorAll('.option')], avant = o.map((x) => x.offsetWidth);
              e.click();
              return o.some((x, k) => x.matches('.is-good') && x.offsetWidth && Math.abs(x.offsetWidth - avant[k]) > 2); }''')
            assert not change, f'{lid} : la réponse change de taille une fois trouvée'
            await pg.wait_for_timeout(400 if await pg.locator('.memory').count() else 20)
        assert await pg.locator('.end').count(), f'{lid} : pas terminé avec « Répondre »'
        wrong = await pg.evaluate("async () => (await import('./js/store.js')).current().stats.wrong")
        assert wrong == 0, f'{lid} : mauvaise réponse donnée'
    await go(f'#/jeu/{worlds[0][1][0]}'); await pg.wait_for_timeout(100)
    await pg.click('[data-finish]'); assert await pg.locator('.end').count(), '« Finir » ne finit pas'
    assert await saved() == before, 'le mode test a enregistré quelque chose'
    await pg.wait_for_timeout(2500)
    while await pg.locator('.modal [data-close]').count(): await pg.locator('.modal [data-close]').first.click(); await pg.wait_for_timeout(300)
    await pg.click('.test-bar button'); await pg.wait_for_timeout(300)
    assert await pg.locator('.test-bar').count() == 0 and '9999' not in await pg.inner_text('.coins'), 'mode test pas quitté'
    assert await saved() == before and not errors, errors
    print(classe, part, 'bon')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        await asyncio.gather(*(play(b, c, i) for c in ('CP', 'CE1', 'CE2') for i in range(3)))
        await b.close()
asyncio.run(main())
