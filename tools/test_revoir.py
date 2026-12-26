"""« Revoir mes erreurs » : dans chaque niveau à questions, rate la première question, vérifie qu'elle est retenue,
puis qu'elle revient à l'identique depuis l'accueil et qu'elle sort de la liste une fois trouvée.
Usage : uv run --with playwright==1.63.0 python tools/test_revoir.py [url]   (serveur local lancé sur le port 8765)"""
import sys, asyncio, json
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'
KEY = 'foret-bambou-v1'
SAVE = lambda classe: {"version": 5, "currentId": "t", "muted": True, "voiceOff": True, "profiles": [{
    "id": "t", "name": "Léa", "avatar": "🦊", "classe": classe, "coins": 0, "badges": [], "owned": ["feuille", "noir", "foret"],
    "wear": {"hat": "feuille", "eyes": None, "neck": None}, "fur": "noir", "decor": "foret", "amis": [], "friend": None, "days": [], "levels": {},
    "stats": {"correct": 0, "wrong": 0, "recovered": 0, "videos": 0, "rounds": 0, "perfect": 0, "seconds": 0}, "createdAt": 0}]}

# Dans la page : lire la question affichée, y répondre juste ou faux
PAGE = """() => {
  const one = (s) => document.querySelector(s), all = (s) => [...document.querySelectorAll(s)];
  window.errors = () => JSON.parse(localStorage.getItem('foret-bambou-v1')).profiles[0].errors;
  window.question = () => {
    one('[data-lu]')?.click(); // un texte à lire d'abord
    const stage = one('[data-stage]'), drawn = one('[data-part]') || one('[data-check]');
    return [one('[data-goal]').textContent, drawn ? stage.dataset.target || stage.dataset.answer : stage.textContent, ...all('.game .argent').map((o) => o.alt), ...all('.option').map((o) => o.textContent).sort()].join(' | ');
  };
  window.answer = (ok) => {
    const a = one('[data-stage]').dataset.answer, good = (o) => 'ok' in o.dataset || (!!a && o.dataset.key === a);
    // le jeu accepte un doigt pour la main, un orteil pour le pied : ce ne sont pas des erreurs
    if (one('[data-part]')) return all('[data-part]').filter((e) => (ok ? e.dataset.part === a : ![a, { hand: 'finger', foot: 'toe' }[a]].includes(e.dataset.part))).slice(0, ok ? 9 : 1).forEach((e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true })));
    if (one('[data-k]')) return [...(ok ? a : '999'), 'OK'].forEach((k) => all('[data-k]').find((e) => e.dataset.k === k).click());
    if (one('[data-pay]')) { // des pièces à poser : la bonne somme, ou une seule pièce
      all('[data-v]').filter((e, i) => (ok ? 'ok' in e.dataset : !i)).forEach((e) => e.click());
      return one('[data-pay]').click();
    }
    if (one('[data-haut]')) { // des barres à monter : à la bonne hauteur, ou un cran à côté
      const reste = () => a - one('.is-ici').dataset.h;
      while (reste()) one(`[data-d="${Math.sign(reste())}"]`).click();
      if (!ok) one(`[data-d="${a > 1 ? -1 : 1}"]`).click();
      one('[data-haut]').click();
      return ok && !one('.sheet.is-open') && window.answer(true);
    }
    if (one('[data-check]')) return one('[data-check]').click();
    all('.option').find((o) => good(o) === ok).click();
    if (ok && one('.cp-cases, .options--etapes') && !one('.sheet.is-open')) window.answer(true); // étiquettes : jusqu'à la dernière
  };
}"""


async def play(b, classe):
    ctx = await b.new_context(viewport={'width': 360, 'height': 640}, service_workers='block')
    pg = await ctx.new_page()
    problems, n, fixed = [], 0, 0
    pg.on('pageerror', lambda e: problems.append(str(e)))
    await pg.goto(URL)
    await pg.evaluate('([k, v]) => localStorage.setItem(k, v)', [KEY, json.dumps(SAVE(classe))])
    await pg.reload()
    levels = await pg.evaluate("""async (c) => { const { worldsFor } = await import('./js/worlds.js');
      return worldsFor({ classe: c }).filter((w) => w.open).flatMap((w) => w.levels.filter((l) => !['memory', 'order'].includes(l.game)).map((l) => l.id)); }""", classe)
    await pg.evaluate(PAGE)
    go = lambda h: pg.evaluate('(h) => { location.hash = h; }', h)
    for lid in levels:
        n += 1
        await go(f'#/jeu/{lid}'); await pg.wait_for_timeout(120)
        seen = await pg.evaluate('question()')
        await pg.evaluate('answer(false)')
        errs = await pg.evaluate('errors()')
        if len(errs) != 1 or errs[0]['l'] != lid: problems.append(f'{lid} : mal retenue {errs}')
        await go('#/accueil'); await pg.wait_for_timeout(60)
        if await pg.inner_text('.review__n') != '1': problems.append(f'{lid} : compteur')
        await go('#/revoir'); await pg.wait_for_timeout(120)
        again = await pg.evaluate('question()')
        if again != seen: problems.append(f'{lid} : question différente\n  {seen}\n  {again}')
        if await pg.locator('[data-check]').count():  # aiguilles à placer : on vide la liste sans répondre
            await pg.evaluate("async () => { const s = await import('./js/store.js'); s.current().errors = []; s.save(); }")
        else:
            await pg.evaluate('answer(true)'); fixed += 1
            await pg.evaluate("document.querySelector('.sheet.is-open .btn').click()"); await pg.wait_for_timeout(30)
            if 'Plus aucune erreur' not in await pg.inner_text('#app'): problems.append(f'{lid} : fin inattendue')
            if await pg.evaluate('errors()'): problems.append(f'{lid} : toujours à revoir')
        await go('#/accueil'); await pg.wait_for_timeout(40)
        if await pg.locator('.review').count(): problems.append(f"{lid} : bouton resté à l'accueil")
    got = await pg.evaluate("async () => (await import('./js/store.js')).current().stats.fixed")
    if got != fixed: problems.append(f'{classe} : {fixed} erreurs corrigées, {got} comptées')
    print(classe, n, 'niveaux')
    return problems


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        problems = sum(await asyncio.gather(play(b, 'CP'), play(b, 'CE1'), play(b, 'CE2')), [])
        await b.close()
    print('\n'.join(problems) or 'Revoir mes erreurs : OK')
    sys.exit(bool(problems))

asyncio.run(main())
