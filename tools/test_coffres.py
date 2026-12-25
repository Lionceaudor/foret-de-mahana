"""Coffres : fermé tant que le chapitre n'est pas fini, ouvert une seule fois, objet trésor avec le dernier coffre du monde.
Usage : uv run --with playwright python tools/test_coffres.py [url] [dossier des captures]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp'
KEY = 'foret-bambou-v1'

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 740}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg = await ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        shot = lambda n: pg.screenshot(path=f'{OUT}/coffres-{n}.png')
        saved = lambda: pg.evaluate('(k) => { const q = JSON.parse(localStorage[k]).profiles[0]; return [q.coins, q.coffres, q.owned]; }', KEY)
        await pg.goto(URL)

        async def start(classe, done):
            """Une sauvegarde d'avant les coffres, où les niveaux choisis par `done` (JS) sont réussis"""
            levels = await pg.evaluate(f"async () => (await import('./js/worlds.js')).WORLDS.flatMap((w) => w.levels.filter((l) => ({done})(w, l)).map((l) => l.id))")
            state = {"version": 5, "currentId": "t", "muted": True, "voiceOff": True, "profiles": [{
                "id": "t", "name": "Léa", "avatar": "🦊", "classe": classe, "coins": 0, "badges": [], "owned": ["feuille", "noir", "foret"],
                "wear": {"hat": "feuille", "eyes": None, "neck": None}, "fur": "noir", "decor": "foret", "friend": None, "days": [],
                "amis": ["bao", "lani", "hina", "nalu", "momo", "poe", "vai", "koa", "ahi"], "levels": {i: {"stars": 3, "plays": 1} for i in levels},
                "stats": {"correct": 0, "wrong": 0, "recovered": 0, "videos": 0, "rounds": 0, "perfect": 0, "seconds": 0}, "createdAt": 0}]}
            await pg.evaluate('([k, v]) => localStorage.setItem(k, v)', [KEY, json.dumps(state)])
            await pg.goto(URL + '#/accueil'); await pg.reload(); await pg.wait_for_timeout(500)

        async def open_chest():
            c = pg.locator('[data-coffre]').first
            await c.scroll_into_view_if_needed(); await pg.wait_for_timeout(700)
            r = await c.bounding_box()
            for _ in range(2): await pg.touchscreen.tap(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2)  # double appui
            await pg.wait_for_timeout(1200)

        # Monde sans chapitres, déjà fini avant l'arrivée des coffres : un seul coffre, avec l'objet trésor
        await start('CE2', "(w, l) => w.id === 'heure' || l.chapter === 'body'")
        assert await pg.locator('.world [aria-label="Un coffre à ouvrir"]').count() == 2
        await shot('accueil')
        await pg.goto(URL + '#/monde/heure'); await pg.wait_for_timeout(1200); await shot('pret')
        await open_chest(); await shot('tresor')
        coins, chests, owned = await saved()
        assert coins == 50 and chests == ['heure'] and 'gousset' in owned, (coins, chests, owned)
        assert await pg.locator('.modal').count() == 1
        await pg.click('.modal [data-close]'); await pg.wait_for_timeout(400)
        assert await pg.locator('.coffre.is-open[disabled]').count() == 1 and not await pg.locator('[data-coffre]').count()

        # Un seul chapitre fini sur plusieurs : des pièces, pas d'objet ; un coffre fermé dit quel niveau réussir
        await pg.goto(URL + '#/monde/anglais'); await pg.wait_for_timeout(1200)
        await open_chest(); await shot('pieces')
        coins, chests, owned = await saved()
        assert coins == 100 and chests == ['heure', 'anglais/body'] and 'explorateur' not in owned, (coins, chests, owned)
        await pg.click('.modal [data-close]'); await pg.wait_for_timeout(1200)
        await pg.locator('.coffre[data-locked]').first.click(); await pg.wait_for_timeout(600)
        assert "C'est fermé" in await pg.inner_text('[data-dock]')
        await shot('ferme')

        # Garde-robe : l'objet gagné se met, l'objet à gagner s'essaie mais ne s'achète pas
        await pg.goto(URL + '#/garde-robe'); await pg.wait_for_timeout(400)
        await pg.click('[data-tab=neck]'); await pg.click('[data-item=gousset]')
        assert await pg.locator('[data-item=gousset].is-on').count()
        await pg.click('[data-item=noisettes]')
        assert not await pg.locator('[data-buy]').count() and 'Marché' in await pg.inner_text('.shop__buy')
        assert not await pg.locator('[data-item=carottes]').count(), 'objet du CP montré au CE2'
        await pg.locator('[data-item=noisettes]').scroll_into_view_if_needed(); await shot('garde-robe')
        await pg.click('[data-tab=hat]'); await pg.locator('[data-item=abeille]').scroll_into_view_if_needed(); await shot('garde-robe-chapeaux')

        # Fin du dernier niveau d'un chapitre (mode test) : le bouton mène aux coffres, et le dernier donne l'objet trésor
        await start('CP', "(w, l) => w.id === 'maths-cp' && l !== w.levels.at(-1)")
        last = await pg.evaluate("async () => { (await import('./js/store.js')).startTest(); return (await import('./js/worlds.js')).world('maths-cp').levels.at(-1).id; }")
        await pg.goto(URL + f'#/jeu/{last}'); await pg.wait_for_timeout(600)
        await pg.click('[data-finish]'); await pg.wait_for_timeout(2500)
        while await pg.locator('.modal').count(): await pg.locator('.modal [data-close]').last.click(); await pg.wait_for_timeout(700)
        await shot('fin')
        await pg.click('.end__coffre'); await pg.wait_for_timeout(900)
        for i in range(3):
            await open_chest()
            if i < 2: await pg.locator('.modal [data-close]').last.click(); await pg.wait_for_timeout(1000)
        await shot('tresor-cp')
        got = await pg.evaluate("async () => { const p = (await import('./js/store.js')).current(); return [p.coffres, p.owned.includes('coccinelle')]; }")
        assert len(got[0]) == 3 and got[1], got
        assert '+100' in await pg.inner_text('.modal')
        assert not errors, errors
        print('Coffres : OK')
        await b.close()

asyncio.run(main())
