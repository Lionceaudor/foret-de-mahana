"""Génère 300 manches par niveau d'anglais (CE2 et CP) et vérifie les questions (réponses distinctes, une seule juste, et c'est la bonne).
Usage : uv run --with playwright python tools/check_anglais.py  (serveur local lancé sur le port 8765)"""
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/anglais/levels.js');
          const { makeRound } = await import('./js/anglais/game.js');
          const { LEVELS: CP } = await import('./js/anglais/cp.js');
          const { makeRound: roundCP } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          for (const l of [...LEVELS.filter(l => l.game === 'quiz'), ...CP.filter(l => l.make)]) for (let k = 0; k < 300; k++) for (const q of (l.make ? roundCP : makeRound)(l)) {
            n++;
            const keys = q.options.map(o => o.key);
            if (new Set(keys).size !== keys.length || q.options.filter(o => o.correct).length !== 1 || !q.options.find(o => o.correct && o.key === q.answer))
              pb.push([l.id, JSON.stringify(q.options.map(o => o.key))]);
          }
          return [n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 5)];
        }""")
        print(r); await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
