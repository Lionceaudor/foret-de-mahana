"""Parcours du niveau CP (Galaxy S21 simulé) : création d'un profil CP, accueil, une manche de chaque niveau
(avec une erreur volontaire), captures d'écran, voix française vérifiée, puis migration d'un ancien profil en CE2.
Usage : uv run --with playwright python tools/test_cp.py [url] [dossier] [0/4]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, pathlib, json
from playwright.async_api import async_playwright, TimeoutError

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
OUT = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else '/tmp/fb-cp'); OUT.mkdir(parents=True, exist_ok=True)

# On note les fichiers de voix demandés, et si le lecteur joue ; la voix du téléphone ne doit jamais servir
SPY = """
window.__said = [];
const get = window.fetch;
window.fetch = (u, ...a) => { if (String(u).startsWith('voix/')) window.__said.push(u); return get(u, ...a); };
HTMLMediaElement.prototype.play = function () { window.__on = true; return Promise.resolve(); };
HTMLMediaElement.prototype.pause = function () { window.__on = false; };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
Object.defineProperty(window, 'speechSynthesis', { value: { speak: (u) => window.__said.push('téléphone : ' + u.text), cancel() {} } });
"""

# La somme à poser, ou la barre à faire monter
POSER = """(ans) => { const $ = (s) => document.querySelector(s);
  if ($('[data-pay]')) { document.querySelectorAll('[data-ok]').forEach(b => b.click()); $('[data-pay]').click(); }
  else { for (let i = 0; i < ans; i++) $('[data-d="1"]').click(); $('[data-haut]').click(); } }"""
MONDES = ['maths-cp', 'calcul-cp', 'mesures-cp', 'francais-cp', 'histoires-cp', 'malins-cp', 'anglais-cp', 'dauphins-cp', 'serre-cp', 'ballon-cp', 'copains-cp']

OLD = {"version": 4, "currentId": "t", "muted": True, "voiceOff": False, "profiles": [{
    "id": "t", "name": "Léa", "avatar": "🦊", "coins": 90, "badges": [], "owned": ["feuille", "noir", "foret"],
    "wear": {"hat": "feuille", "eyes": None, "neck": None}, "fur": "noir", "decor": "foret", "amis": [], "friend": None, "days": [],
    "levels": {"heure-1": {"stars": 3, "plays": 1}},
    "stats": {"correct": 0, "wrong": 0, "recovered": 0, "videos": 0, "rounds": 0, "perfect": 0, "seconds": 0}, "createdAt": 0}]}

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 360, 'height': 800}, device_scale_factor=2, is_mobile=True, has_touch=True, locale='fr-FR')
        await ctx.add_init_script(SPY)
        pg = await ctx.new_page()
        errors, problems = [], []
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        shot = lambda n: pg.screenshot(path=str(OUT / f'{n}.png'))

        # ---- Nouveau profil : la classe est obligatoire ----
        await pg.goto(URL); await pg.wait_for_timeout(500)
        await pg.fill('#name', 'Zoé'); await pg.click('[data-a="🐰"]')
        await pg.click('button[type=submit]'); await pg.wait_for_timeout(400)
        if await pg.locator('.worlds').count(): problems.append('profil créé sans classe')
        await shot('01-classe-obligatoire')
        await pg.click('[data-c="CP"]'); await pg.wait_for_timeout(200); await shot('02-classe-cp')
        await pg.click('button[type=submit]'); await pg.wait_for_timeout(1600)
        await shot('03-accueil-cp')
        ids = await pg.eval_on_selector_all('[data-world]', 'els => els.map(e => e.dataset.world)')
        if ids != MONDES: problems.append(f'mondes affichés au CP : {ids}')

        # ---- Une manche de chaque niveau ----
        levels = await pg.evaluate("""async () => {
          const { LEVELS: MA } = await import('./js/cp/maths.js'); const { LEVELS: FR } = await import('./js/cp/francais.js');
          const { LEVELS: EN } = await import('./js/anglais/cp.js'); const { LEVELS: MER } = await import('./js/anglais/croisiere.js'); const { LEVELS: SER } = await import('./js/cp/serre.js'); const { LEVELS: BAL } = await import('./js/cp/ballon.js'); const { LEVELS: COP } = await import('./js/cp/copains.js');
          return [...MA, ...FR, ...SER, ...BAL, ...COP, ...[...EN, ...MER].filter(l => l.make)].map(l => l.id); }""")
        k, n = map(int, sys.argv[3].split('/')) if len(sys.argv) > 3 else (0, 1)  # 0/4 : un quart des niveaux, pour en lancer 4 à la fois
        for li, lid in list(enumerate(levels))[k::n]:
            await pg.goto(f'{URL}#/lecon/{lid}'); await pg.wait_for_timeout(450)
            if li in (0, 1, 4, 12, 14, 21) or li in range(22, 28): await shot(f'10-lecon-{lid}')
            await pg.click('[data-play]'); await pg.wait_for_timeout(400)
            for qi in range(14):
                if await pg.locator('.end').count(): break
                langue = 'en' if lid.startswith('cp-en-') else 'fr'  # au CP, la consigne d'anglais finit par le mot anglais
                try: await pg.wait_for_function('(d) => window.__said.at(-1)?.startsWith(d)', arg=f'voix/{langue}/', timeout=3000)
                except TimeoutError: problems.append(f"{lid} : consigne pas lue ({await pg.evaluate('window.__said.at(-1)')})")
                if qi == 0: await shot(f'20-{lid}-question')
                ans = await pg.get_attribute('[data-stage]', 'data-answer')
                opts = pg.locator('.option[data-key], [data-part]')
                keys = [await opts.nth(i).get_attribute('data-key') or await opts.nth(i).get_attribute('data-part') for i in range(await opts.count())]
                if qi == 1 and keys:  # erreur volontaire : indice ou réponse montrée
                    wrong = next(i for i, k in enumerate(keys) if k != ans)
                    await opts.nth(wrong).dispatch_event('click'); await pg.wait_for_timeout(300)
                    if li in (1, 4, 13, 15): await shot(f'21-{lid}-erreur')
                while not await pg.locator('.sheet.is-open').count():  # une seule réponse, ou une étiquette après l'autre
                    ans = await pg.get_attribute('[data-stage]', 'data-answer')
                    if not keys: await pg.evaluate(POSER, ans); continue
                    await pg.locator(f'.option[data-key="{ans}"], [data-part="{ans}"]:not(.is-good)').first.dispatch_event('click'); await pg.wait_for_timeout(300 if len(keys) <= 4 else 50)
                if qi == 0 and li in (0, 1, 2, 4, 8, 11, 12, 13, 14, 16, 18, 19, 20, 21, 22, 23, 24, 25): await shot(f'22-{lid}-bravo')
                await pg.locator('.sheet.is-open .btn').last.click(); await pg.wait_for_timeout(450)
            await pg.wait_for_timeout(2200)
            if not await pg.locator('.end').count(): problems.append(f'{lid} : manche pas terminée')
            if li == 0: await shot('30-fin-de-manche')
            for _ in range(4):
                if await pg.locator('.modal [data-close]').count():
                    await pg.locator('.modal [data-close]').first.click(); await pg.wait_for_timeout(300)

        phone = await pg.evaluate("window.__said.filter(s => s.startsWith('téléphone'))")
        if phone: problems.append(f'lu par la voix du téléphone : {phone[:5]}')

        # Le bouton retour du téléphone coupe la voix, même si l'on part avant qu'elle commence
        for wait in (50, 600):
            await pg.goto(URL + '#/monde/maths-cp'); await pg.goto(URL + '#/lecon/cp-ma-problemes'); await pg.wait_for_timeout(wait)
            await pg.go_back(); await pg.wait_for_timeout(500)
            if await pg.evaluate('window.__on'): problems.append(f'la voix continue après un retour ({wait} ms)')

        for w in MONDES: await pg.goto(f'{URL}#/monde/{w}'); await pg.wait_for_timeout(800); await shot(f'40-carte-{w}')
        await pg.goto(URL + '#/badges'); await pg.wait_for_timeout(400); await shot('42-badges')
        await pg.goto(URL + '#/amis'); await pg.wait_for_timeout(400); await shot('43-amis')
        await pg.goto(URL + '#/modifier'); await pg.wait_for_timeout(400); await shot('44-modifier')
        await pg.goto(URL + '#/options'); await pg.wait_for_timeout(400); await shot('45-options')

        # ---- Un ancien profil (sauvegarde v4) passe en CE2 et garde ses mondes ----
        await pg.evaluate(f"localStorage.setItem('foret-bambou-v1', {json.dumps(json.dumps(OLD))})")
        await pg.goto(URL + '#/accueil'); await pg.reload(); await pg.wait_for_timeout(1500)
        st = await pg.evaluate("JSON.parse(localStorage.getItem('foret-bambou-v1'))")
        if st['version'] != 5 or st['profiles'][0].get('classe') != 'CE2': problems.append(f"migration : {st['version']} {st['profiles'][0].get('classe')}")
        ids = await pg.eval_on_selector_all('[data-world]', 'els => els.map(e => e.dataset.world)')
        if ids != ['heure', 'nombres', 'tables', 'operations', 'donnees', 'monnaie', 'mesures', 'geometrie', 'conjugaison', 'phrases', 'lecture', 'vocabulaire', 'anglais', 'bus', 'mare', 'histoire', 'geographie', 'civique']: problems.append(f'mondes affichés au CE2 : {ids}')
        await shot('50-accueil-ce2')
        # « Modifier » : passer en CP puis revenir en CE2
        await pg.goto(URL + '#/modifier'); await pg.wait_for_timeout(400)
        await pg.click('[data-c="CP"]'); await pg.click('button[type=submit]'); await pg.wait_for_timeout(400)
        await pg.goto(URL + '#/accueil'); await pg.wait_for_timeout(1200)
        ids = await pg.eval_on_selector_all('[data-world]', 'els => els.map(e => e.dataset.world)')
        if ids != MONDES: problems.append(f'après passage en CP : {ids}')
        await pg.goto(URL + '#/profils'); await pg.wait_for_timeout(400); await shot('51-profils')

        print('PROBLÈMES:', problems or 'aucun')
        print('ERREURS:', errors or 'aucune')
        await b.close()
        assert not problems and not errors

asyncio.run(main())
