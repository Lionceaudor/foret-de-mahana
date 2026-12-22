"""Sauvegarde : enregistre un fichier, efface tout, recharge depuis l'accueil, puis depuis Options ; refuse les mauvais fichiers.
Usage : uv run --with playwright python tools/test_sauvegarde.py [url] [dossier]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, pathlib, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/fb-sauvegarde'); OUT.mkdir(parents=True, exist_ok=True)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 800}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR')
        pg = await ctx.new_page()
        errors = []
        pg.on('pageerror', lambda e: errors.append(str(e)))
        state = lambda: pg.evaluate("JSON.parse(localStorage.getItem('foret-bambou-v1'))")
        shot = lambda n: pg.screenshot(path=str(OUT / f'{n}.png'), full_page=True)

        async def choose(file):
            async with pg.expect_file_chooser() as fc: await pg.click('[data-load]')
            await (await fc.value).set_files(file); await pg.wait_for_timeout(400)

        await pg.goto(URL)
        await pg.fill('#name', 'Zoé "<b>'); await pg.click('[data-c="CP"]'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(300)
        await pg.goto(URL + '#/options'); await pg.wait_for_timeout(400); await shot('1-options')
        async with pg.expect_download() as d: await pg.click('[data-save]')
        file = OUT / (await d.value).suggested_filename; await (await d.value).save_as(file)
        before = await state()

        # Le navigateur a tout effacé : on recharge depuis l'écran de bienvenue, sans code parent
        await pg.evaluate('localStorage.clear()'); await pg.goto(URL + '#/'); await pg.reload(); await pg.wait_for_timeout(400); await shot('2-bienvenue')
        for name, text in {'vide': '', 'autre': '{"a":1}', 'liste': '[]', 'futur': json.dumps({**before, 'version': 99}),
                           'sans-pieces': json.dumps({**before, 'profiles': [{**before['profiles'][0], 'coins': None}]}),
                           'html': json.dumps({**before, 'profiles': [{**before['profiles'][0], 'avatar': '<img src=x>'}]})}.items():
            bad = OUT / f'{name}.json'; bad.write_text(text)
            await choose(bad)
            assert await pg.locator('.modal').count() == 1 and not (await state())['profiles'], f'{name} : fichier accepté'
            await pg.click('.modal [data-yes]'); await pg.wait_for_timeout(300)
        await choose(file)
        assert await state() == before, 'progression différente après rechargement'
        assert await pg.locator('.profile__name').first.inner_text() == 'Zoé "<b>'

        # Une ancienne sauvegarde (v1) est mise à jour ; depuis Options, il faut le code parent et confirmer
        old = OUT / 'ancienne.json'
        old.write_text(json.dumps({'version': 1, 'currentId': 't', 'muted': True, 'profiles': [{'id': 't', 'name': 'Léa', 'avatar': '🦊', 'coins': 90,
            'badges': [], 'owned': ['feuille'], 'wearing': 'feuille', 'levels': {'heure-1': {'stars': 3, 'plays': 1}}, 'stats': {'correct': 5}}]}))
        await pg.click('[data-id]'); await pg.goto(URL + '#/options'); await pg.wait_for_timeout(400)
        await choose(old)
        for k in '1980': await pg.click(f'[data-k="{k}"]')
        assert (await state()) == before, 'remplacé avant confirmation'
        await pg.click('[data-k="OK"]'); await pg.wait_for_timeout(400); await shot('3-confirmer')
        await pg.click('.modal:last-child [data-yes]'); await pg.wait_for_timeout(500)
        st = await state()
        assert st['version'] == 5 and [q['name'] for q in st['profiles']] == ['Léa'] and st['profiles'][0]['classe'] == 'CE2'
        await pg.click('[data-id]'); await pg.wait_for_timeout(500); await shot('4-accueil')
        assert not errors, errors
        print('Sauvegarde : tout est bon')
        await b.close()

asyncio.run(main())
