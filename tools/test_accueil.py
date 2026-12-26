"""Vérifie les onglets de l'accueil : tous les mondes y sont une seule fois, l'onglet ouvert est le bon, rien ne déborde.

Usage : python tools/test_accueil.py [url] [firefox]   (serveur local : python3 -m http.server 8765)
"""
import asyncio, json, sys
from playwright.async_api import async_playwright

URL = next((a for a in sys.argv[1:] if a.startswith('http')), 'http://127.0.0.1:8765/')
NAV = 'firefox' if 'firefox' in sys.argv else 'chromium'


def save(classe, **p):
    return {'version': 5, 'currentId': 't', 'muted': True, 'voiceOff': True, 'profiles': [{
        'id': 't', 'name': 'Léa', 'avatar': '🦊', 'classe': classe, 'coins': 0, 'badges': [], 'owned': ['feuille', 'noir', 'foret'],
        'wear': {'hat': 'feuille', 'eyes': None, 'neck': None}, 'fur': 'noir', 'decor': 'foret', 'amis': [], 'friend': None, 'days': [], 'levels': {},
        'stats': {'correct': 0, 'wrong': 0, 'recovered': 0, 'videos': 0, 'rounds': 0, 'perfect': 0, 'seconds': 0}, 'createdAt': 0, **p}]}


OUVERT = "[...document.querySelectorAll('.worlds')].filter((x) => x.offsetHeight).map((x) => x.dataset.matiere).join()"


async def essai(b, classe, w, h, **p):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, service_workers='block', reduced_motion='reduce')
    await ctx.add_init_script(f"localStorage['foret-bambou-v1'] ||= {json.dumps(json.dumps(save(classe, **p)))}")
    pg = await ctx.new_page(); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    await pg.goto(URL + '#/accueil'); await pg.wait_for_selector('.matiere')
    await pg.add_style_tag(content='.modal { display: none !important }')  # un ami ou un badge gagné peut s'afficher
    mondes = await pg.evaluate("async (c) => (await import('./js/worlds.js')).WORLDS.filter((w) => w.classe === c).map((w) => w.id).sort()", classe)
    vus = []
    taille = await pg.eval_on_selector_all('.matiere', 'els => els.map((e) => [e.offsetTop, e.offsetHeight])')
    matieres = await pg.evaluate("async (c) => { const { MATIERES, WORLDS } = await import('./js/worlds.js'); return MATIERES.map(([id]) => id).filter((id) => WORLDS.some((w) => w.classe === c && w.matiere === id)); }", classe)
    assert await pg.eval_on_selector_all('.matiere', 'els => els.map((e) => e.dataset.matiere)') == matieres
    for m in matieres:
        await pg.click(f'.matiere[data-matiere={m}]')
        assert await pg.evaluate(OUVERT) == m and await pg.get_attribute('.matiere[aria-selected=true]', 'data-matiere') == m
        assert await pg.eval_on_selector_all('.matiere', 'els => els.map((e) => [e.offsetTop, e.offsetHeight])') == taille, 'un onglet change de taille'
        vus += await pg.eval_on_selector_all('.world', 'els => els.filter((e) => e.offsetHeight).map((e) => e.dataset.world)')
        trop = await pg.evaluate("""() => [...(document.documentElement.scrollWidth > innerWidth ? ['page'] : []),
            ...[...document.querySelectorAll('.matiere, .world')].filter((e) => e.offsetHeight && (e.scrollWidth > e.clientWidth || e.offsetHeight < 44)).map((e) => e.textContent)]""")
        assert not trop, trop
        await pg.evaluate('scrollTo(0, 1e5)')  # le dernier monde ne passe pas sous le menu du bas
        assert await pg.evaluate("document.querySelector('.worlds:not([hidden])').lastElementChild.getBoundingClientRect().bottom < document.querySelector('.mainnav').getBoundingClientRect().top"), m
        # moins de six mondes : les cartes remplissent l'écran, sans grand vide dessous
        vide = await pg.evaluate("(() => { const w = document.querySelector('.worlds:not([hidden])'); return w.children.length < 6 ? document.querySelector('.mainnav').getBoundingClientRect().top - w.lastElementChild.getBoundingClientRect().bottom : 0; })()")
        assert vide < 40, f'{m} : {vide} px de vide'
    assert sorted(vus) == mondes, set(mondes) ^ set(vus)
    # la page descendue, passer à une matière qui a moins de mondes ne la fait pas remonter
    sauts = await pg.evaluate("""(ms) => {
        const onglet = (m) => document.querySelector(`.matiere[data-matiere=${m}]`);
        onglet('maths').click(); scrollTo(0, 0); scrollTo(0, onglet('maths').getBoundingClientRect().top - 72); // juste sous la barre du haut
        const y = scrollY;
        return ms.map((m) => { onglet(m).click(); return scrollY - y; });
    }""", matieres)
    assert not any(sauts), f'la page saute de {sauts} px'
    # on revient d'un monde : le même onglet est ouvert
    await pg.locator('.worlds:not([hidden]) .world').first.click(); await pg.wait_for_selector('.trail, .map, [class*=map]')
    await pg.evaluate("location.hash = '#/accueil'"); await pg.wait_for_selector('.matiere')
    assert await pg.evaluate(OUVERT) == matieres[-1]
    await pg.focus('.matiere'); await pg.keyboard.press('Enter')
    assert await pg.evaluate(OUVERT) == 'maths'
    assert not errors, errors
    await ctx.close()


async def change(b):  # un onglet du CE2 ouvert à la main, puis la classe passe en CP : le même onglet reste ouvert
    ctx = await b.new_context(service_workers='block')
    await ctx.add_init_script(f"localStorage['foret-bambou-v1'] ||= {json.dumps(json.dumps(save('CE2')))}")
    pg = await ctx.new_page()
    await pg.goto(URL + '#/accueil'); await pg.click('.matiere[data-matiere=decouvrir]')
    await pg.evaluate("location.hash = '#/modifier'"); await pg.click('[data-c="CP"]'); await pg.click('button[type=submit]')
    await pg.evaluate("location.hash = '#/accueil'"); await pg.wait_for_selector('.matiere')
    assert await pg.evaluate(OUVERT) == 'decouvrir'


async def suite(b):  # l'onglet du dernier niveau joué
    ctx = await b.new_context(service_workers='block')
    await ctx.add_init_script(f"localStorage['foret-bambou-v1'] ||= {json.dumps(json.dumps(save('CE2', last='ce2-gr-paroles')))}")
    pg = await ctx.new_page()
    await pg.goto(URL + '#/accueil'); await pg.wait_for_selector('.matiere')
    assert await pg.evaluate(OUVERT) == 'francais'


async def main():
    async with async_playwright() as p:
        b = await getattr(p, NAV).launch()
        await asyncio.gather(suite(b), change(b), *[essai(b, c, w, h) for c in ('CP', 'CE1', 'CE2') for w, h in ((320, 568), (360, 740), (412, 915))])
        await b.close()
    print('Accueil : OK', NAV)

asyncio.run(main())
