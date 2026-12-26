"""Écouter une réponse du CP (🔊) ne répond pas à la question, même en touchant le bord du bouton.
Usage : uv run --with playwright python tools/test_ecoute.py [url] [chromium|firefox]   (serveur local lancé sur le port 8765)"""
import sys, asyncio
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
NAV = sys.argv[2] if len(sys.argv) > 2 else 'chromium'
SPY = "window.__said = []; const get = window.fetch; window.fetch = (u, ...a) => { window.__said.push(String(u)); return get(u, ...a); };"

async def main():
    async with async_playwright() as p:
        b = await getattr(p, NAV).launch()
        ctx = await b.new_context(viewport={'width': 320, 'height': 568}, has_touch=True)
        await ctx.add_init_script(SPY)
        pg = await ctx.new_page()
        await pg.goto(URL)
        await pg.fill('#name', 'Zoé'); await pg.click('[data-c="CP"]'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(600)
        # les niveaux qui ont des réponses à écouter
        levels = await pg.evaluate("""async () => {
          const all = (await Promise.all(['cp/maths', 'cp/francais', 'anglais/croisiere'].map((f) => import(`./js/${f}.js`)))).flatMap((m) => m.LEVELS);
          return all.filter((l) => l.make && Array.from({ length: 40 }, () => l.make([])).some((q) => q.optSay)).map((l) => l.id); }""")
        assert len(levels) >= 5, levels
        for lid in levels:
            for _ in range(30):  # certaines questions du niveau n'ont pas de 🔊
                await pg.goto(URL + '#/'); await pg.goto(f'{URL}#/jeu/{lid}'); await pg.wait_for_timeout(700)
                if await pg.locator('.opt-say').count(): break
            ears = pg.locator('.opt-say')
            assert await ears.count() == await pg.locator('.option').count(), lid
            for i in range(await ears.count()):
                r = await ears.nth(i).bounding_box()
                assert r['width'] >= 44 and r['height'] >= 44, (lid, r)
                for x in (2, r['width'] / 2, r['width'] - 2):
                    before = await pg.evaluate('window.__said.length')
                    await pg.touchscreen.tap(r['x'] + x, r['y'] + r['height'] / 2); await pg.wait_for_timeout(120)
                    assert await pg.evaluate('window.__said.length') > before, f'{lid} : rien à entendre'
                    assert not await pg.locator('.option:is(.is-good, .is-bad)').count(), f'{lid} : écouter a répondu'
            assert not await pg.evaluate("[...document.querySelectorAll('.option')].some((o) => o.scrollWidth > o.clientWidth + 1 || o.scrollHeight > o.clientHeight + 2)"), f'{lid} : réponse coupée'
            await pg.locator('.option').first.click(); await pg.wait_for_timeout(150)
            assert await pg.locator('.option:is(.is-good, .is-bad)').count(), f'{lid} : la réponse ne marche plus'
        await b.close(); print('Écoute : OK', NAV, levels)
asyncio.run(main())
