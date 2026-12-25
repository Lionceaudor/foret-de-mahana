"""Double appui : il ne saute ni l'explication, ni la question suivante, ni un badge. Et l'image ne bouge pas quand un indice arrive.
Usage : uv run --with playwright python tools/test_double_appui.py [url] [chromium|firefox]   (serveur local lancé sur le port 8765)"""
import sys, asyncio
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
NAV = sys.argv[2] if len(sys.argv) > 2 else 'chromium'

async def main():
    async with async_playwright() as p:
        b = await getattr(p, NAV).launch()
        pg = await (await b.new_context(viewport={'width': 360, 'height': 640}, has_touch=True)).new_page()
        async def double(sel):
            r = await pg.locator(sel).last.bounding_box()
            for _ in range(2):
                await pg.touchscreen.tap(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2)
                await pg.wait_for_timeout(120)
        await pg.goto(URL)
        await pg.fill('#name', 'Zoé'); await pg.click('[data-c="CE2"]'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(600)

        await pg.goto(URL + '#/jeu/ce2-mu-table-2'); await pg.wait_for_timeout(600)
        # la bonne réponse passe en bas, là où « Continuer » apparaît
        await pg.evaluate("document.querySelector('.options').append(document.querySelector(`.option[data-key=\"${document.querySelector('[data-stage]').dataset.answer}\"]`))")
        await double('.option')
        assert await pg.locator('.sheet.is-open').count(), 'explication sautée'
        await pg.wait_for_timeout(500); await double('.sheet .btn')
        assert await pg.locator('.option').count() and not await pg.locator('.option:is(.is-good, .is-bad)').count(), 'question suivante répondue sans le vouloir'

        image = lambda: pg.locator('[data-stage]').bounding_box()
        avant = await image()
        await pg.evaluate("[...document.querySelectorAll('.option')].find((o) => o.dataset.key !== document.querySelector('[data-stage]').dataset.answer).click()")
        await pg.wait_for_timeout(300)
        assert await pg.inner_text('[data-bubble]') and abs((await image())['y'] - avant['y']) <= 2, 'image déplacée par l\'indice'

        await pg.goto(URL + '#/badges'); await pg.wait_for_timeout(600)
        await pg.evaluate("async () => { (await import('./js/ui.js')).showBadges((await import('./js/badges.js')).BADGES.slice(0, 2)); }")
        await pg.wait_for_timeout(600); await double('.modal [data-close]'); await pg.wait_for_timeout(300)
        assert await pg.locator('.modal').count() == 1 and 'Lucas' in await pg.inner_text('.modal'), 'badge sauté'
        await pg.wait_for_timeout(300); await pg.click('.modal [data-close]'); await pg.wait_for_timeout(300)
        assert not await pg.locator('.modal').count()
        await b.close(); print('Double appui : OK', NAV)
asyncio.run(main())
