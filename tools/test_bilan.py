"""Bilan pour les parents : classement des niveaux, écran au CP et au CE2, sauvegarde vide et ancienne (v1).
Usage : uv run --with playwright==1.63.0 python tools/test_bilan.py [url] [dossier de captures]   (serveur local sur le port 8765)"""
import sys, asyncio, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
SHOTS = sys.argv[2] if len(sys.argv) > 2 else None
E = lambda lid, n: [{"l": lid, "s": 1, "i": i} for i in range(n)]
S = lambda **stars: {k.replace('_', '-'): {"stars": v, "plays": 1} for k, v in stars.items()}
# (étoiles, erreurs) → état attendu
CE2 = dict(levels=S(heure_1=3, heure_2=3, heure_3=2, heure_4=1, ce2_mu_doubles=3, en_body_1=3, **{"ce2_mu_table_2": 3, "ce2_mu_table_7": 2, "ce2_cj_present_er": 3}),
           errors=E('heure-2', 2) + E('heure-5', 1) + E('ce2-mu-table-7', 4) + E('en-body-1', 3) + E('monde-disparu', 5), days=['2026-12-20', '2026-12-21'])
CP = dict(levels=S(cp_ma_compter=3), errors=E('cp-ma-compter', 1), days=['2026-12-22'])
WANT = {'heure-1': 'acquis', 'heure-2': 'acquis', 'heure-3': 'cours', 'heure-4': 'coince', 'heure-5': 'cours', 'heure-6': 'rien', 'ce2-mu-table-7': 'coince', 'en-body-1': 'coince'}
STATS = {"correct": 9, "wrong": 3, "recovered": 0, "videos": 0, "rounds": 3, "perfect": 0, "seconds": 900}


def save(classe, **more):
    return {"version": 5, "currentId": "t", "muted": True, "voiceOff": True, "profiles": [{
        "id": "t", "name": "Léa <3", "avatar": "🦊", "classe": classe, "coins": 0, "badges": [], "owned": ["feuille", "noir", "foret"],
        "wear": {"hat": "feuille", "eyes": None, "neck": None}, "fur": "noir", "decor": "foret", "amis": [], "friend": None, "stats": STATS, "createdAt": 0, **more}]}


OLD = {"version": 1, "currentId": "t", "muted": True, "profiles": [{"id": "t", "name": "Léa", "avatar": "🦊", "coins": 5, "badges": [], "owned": ["feuille"], "wearing": "feuille",
       "levels": S(heure_1=3, heure_2=1), "stats": STATS, "createdAt": 0}]}


async def main():
    problems = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 640}, device_scale_factor=2, service_workers='block')
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: problems.append(str(e)))

        async def check(name, st, text):
            await pg.goto(URL)
            await pg.evaluate("(v) => { localStorage.setItem('foret-bambou-v1', v); location.hash = '#/options'; }", json.dumps(st))
            await pg.reload()
            await pg.click('[data-bilan]')
            await pg.wait_for_selector('.bilan__world')
            got = await pg.evaluate("""async () => { const { bilan } = await import('./js/bilan.js'), { current } = await import('./js/store.js');
              return Object.fromEntries(bilan(current()).flatMap((x) => x.rows).map((r) => [r.l.id, r.status])); }""")
            shown = ' '.join((await pg.inner_text('#app')).split())
            for t in text:
                if t not in shown: problems.append(f'{name} : « {t} » absent de : {shown[:400]}')
            if SHOTS: await pg.wait_for_timeout(400); await pg.screenshot(path=f'{SHOTS}/{name}.png', full_page=True)
            await pg.evaluate("document.querySelectorAll('details').forEach((d) => { d.open = true; })")
            if await pg.locator('.bilan__level').count() != len(got): problems.append(f'{name} : niveaux manquants')
            if await pg.evaluate('document.documentElement.scrollWidth > innerWidth'): problems.append(f'{name} : trop large')
            if SHOTS: await pg.screenshot(path=f'{SHOTS}/{name}-ouvert.png', full_page=True)
            return got

        got = await check('ce2', save('CE2', **CE2), ['Léa <3, CE2', '2 jours de jeu, le dernier lundi 21 décembre', '4 questions à revoir', '1 étoile sur 3'])
        problems += [f'{k} : {got.get(k)} au lieu de {v}' for k, v in WANT.items() if got.get(k) != v]
        await pg.click('[data-lesson="ce2-mu-table-7"]')
        if not pg.url.endswith('#/lecon/ce2-mu-table-7'): problems.append('le bouton Leçon ne mène pas à la leçon')
        got = await check('cp', save('CP', **CP), ['Léa <3, CP', '1 jour de jeu', 'Rien ne coince'])
        if any(k.startswith(('heure', 'ce2', 'en-')) for k in got): problems.append('CP : niveaux du CE2 affichés')
        await check('vide', save('CP', levels={}, errors=[], days=[]), ['Pas encore de niveau terminé', 'dès le premier niveau joué'])
        got = await check('ancienne', OLD, ['Léa, CE2', '1 étoile sur 3'])
        if (got['heure-1'], got['heure-2']) != ('acquis', 'coince'): problems.append('ancienne sauvegarde mal lue')
        await b.close()
    print('\n'.join(problems) or 'Bilan : OK')
    sys.exit(bool(problems))

asyncio.run(main())
