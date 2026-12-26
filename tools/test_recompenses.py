"""Amis et badges : chacun arrive pile à son palier, pas avant, dans chaque classe ; tous les paliers sont atteignables.
Usage : uv run --with playwright python tools/test_recompenses.py [url]   (serveur local lancé sur le port 8765)"""
import sys, asyncio
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8765/'

CHECK = """async () => {
  const { newProfile } = await import('./js/store.js'), { worldsFor } = await import('./js/worlds.js');
  const { AMIS, amiProgress, unlockOf } = await import('./js/amis.js'), { badgesFor } = await import('./js/badges.js');
  const bad = [], ok = (c, t) => c || bad.push(t);
  for (const classe of ['CP', 'CE1', 'CE2']) {
    const p = newProfile('x', '🦊', classe), ami = (id) => AMIS.find((a) => a.id === id), badge = (id) => badgesFor(p).find((b) => b.id === id).test(p);
    const levels = worldsFor(p).flatMap((w) => w.levels), max = levels.length * 3;
    for (const a of AMIS) {
      const { goal, unit } = amiProgress(p, a);
      if (unit === '⭐') {
        p.levels = { x: { stars: goal - 1 } }; ok(!amiProgress(p, a).ok, `${classe} ${a.id} trop tôt`);
        p.levels = { x: { stars: goal } }; ok(amiProgress(p, a).ok, `${classe} ${a.id} pas gagné`);
        ok(goal <= max, `${classe} ${a.id} impossible : ${goal} sur ${max}`);
      }
      if (['⭐', 'badges'].includes(unit)) ok(unlockOf(p, a).includes(` ${goal} `), `${classe} ${a.id} : texte ${unlockOf(p, a)}, palier ${goal}`);
    }
    ok(amiProgress(p, ami('ahi')).goal < badgesFor(p).length, `${classe} ahi demande trop de badges`);
    for (const [id, key, n] of [['bambou-200', 'correct', 200], ['bambou-1000', 'correct', 1000], ['detective', 'fixed', 10], ['reparateur', 'fixed', 50]]) {
      delete p.stats[key]; ok(!badge(id), `${id} sans compteur`);
      p.stats[key] = n - 1; ok(!badge(id), `${id} trop tôt`);
      p.stats[key] = n; ok(badge(id), `${id} pas gagné`);
    }
    p.days = Array(29).fill(''); ok(!badge('campeur'), 'campeur trop tôt'); p.days.push(''); ok(badge('campeur'), 'campeur pas gagné');
    for (const w of worldsFor(p)) {
      p.levels = Object.fromEntries(w.levels.map((l) => [l.id, { stars: 3 }])); ok(badge('monde-en-or'), `monde-en-or : ${w.id}`);
      p.levels[w.levels[0].id].stars = 2; ok(!badge('monde-en-or'), `monde-en-or trop tôt : ${w.id}`);
    }
  }
  return bad;
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page()
        await pg.goto(URL)
        bad = await pg.evaluate(CHECK)
        await b.close()
        assert not bad, bad
        print('Récompenses : OK')

asyncio.run(main())
