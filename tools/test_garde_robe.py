"""Garde-robe : essayer ne dépense rien, acheter demande deux appuis et dépense une seule fois, sans assez de pièces pas d'achat.
Usage : uv run --with playwright python tools/test_garde_robe.py [url]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
KEY = 'foret-bambou-v1'
SAVE = {"version": 5, "currentId": "t", "muted": True, "voiceOff": True, "profiles": [{
    "id": "t", "name": "Léa", "avatar": "🦊", "classe": "CE2", "coins": 200, "badges": [], "owned": ["feuille", "noir", "foret"],
    "wear": {"hat": "feuille", "eyes": None, "neck": None}, "fur": "noir", "decor": "foret", "amis": [], "friend": None, "days": [],
    "levels": {}, "stats": {"correct": 0, "wrong": 0, "recovered": 0, "videos": 0, "rounds": 0, "perfect": 0, "seconds": 0}, "createdAt": 0}]}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        await pg.goto(URL)
        await pg.evaluate('([k, v]) => localStorage.setItem(k, v)', [KEY, json.dumps(SAVE)])
        await pg.goto(URL + '?t#/garde-robe')
        saved = lambda: pg.evaluate('(k) => { const q = JSON.parse(localStorage[k]).profiles[0]; return [q.coins, q.wear.hat, q.owned.length]; }', KEY)

        await pg.tap('[data-item=chapeau]')  # 250 pièces : trop cher
        assert await pg.locator('[data-buy]').count() == 0
        assert 'Encore 50' in await pg.inner_text('.shop__buy')

        await pg.tap('[data-item=bonnet]')   # exactement 200 pièces
        box = await pg.locator('[data-buy]').bounding_box()
        at = (box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
        await pg.touchscreen.tap(*at); await pg.touchscreen.tap(*at)  # double appui trop rapide : le second est ignoré
        assert await saved() == [200, 'feuille', 3], await saved()
        assert 'Sûr' in await pg.inner_text('[data-buy]')
        await pg.screenshot(path='/tmp/garde-robe-sur.png')

        await pg.tap('[data-item=bonnet]')   # on annule, puis on recommence
        await pg.tap('[data-item=bonnet]')
        await pg.tap('[data-buy]'); await pg.tap('[data-buy]')  # le second attend la fin de la pause
        assert await saved() == [0, 'bonnet', 4], await saved()
        assert not errors, errors
        print('Garde-robe : OK')
        await b.close()

asyncio.run(main())
