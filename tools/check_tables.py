"""Fabrique beaucoup de questions du Bois des Multiplications et recalcule chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_tables.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/tables.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          const EGAL = /(\\d+) × (\\d+) =\\s+(\\d+)(?!\\s*×|\\d)/g; // « 3 × 5 = 15 », mais pas « 3 × 5 = 5 × 3 »
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          const val = (x) => x.split(/[×+]/).map(Number).reduce((a, c) => (x.includes('×') ? a * c : a + c));
          // La réponse, recalculée depuis l'écran
          const juste = (q) => {
            const s = el(q.stage), problem = s.querySelector('.cp-problem p');
            if (problem) { const [x, f] = problem.textContent.match(/\\d+/g).map(Number); return Number(q.answer) === x * f; }
            const gr = [...s.querySelectorAll('.ce2-groupes span')].map((g) => [...g.textContent].filter((c) => c !== '\\uFE0F').length);
            if (gr.length) return new Set(gr).size === 1 && val(q.answer) === gr.length * gr[0] && (!q.answer.includes('×') || q.answer === `${gr.length} × ${gr[0]}`);
            const grille = s.querySelector('.ce2-grille');
            const [g, d] = s.querySelector('.cp-calc').textContent.replace('?', q.answer).split('=');
            if (grille && grille.children.length !== val(g)) return false;
            return val(g) === val(d);
          };
          for (const l of LEVELS) {
            for (const [, a, b, c] of (l.intro + l.example).replace(/\\u00a0/g, ' ').replace(/<[^>]+>/g, ' ').matchAll(EGAL)) if (a * b !== +c) pb.push([l.id, 'leçon fausse', a, b, c]);
            for (let k = 0; k < 300; k++) {
              const round = makeRound(l);
              if (new Set(round.map((q) => q.goal + q.stage)).size !== 8) pb.push([l.id, 'question répétée']);
              for (const q of round) {
                n++;
                const keys = q.options.map((o) => o.key), hint = q.hint(keys.find((x) => x !== q.answer)).html;
                const bad = (why) => pb.push([l.id, why, el(q.goal + q.stage).textContent, q.answer, keys, hint]);
                if (keys.length !== 4 || new Set(keys).size !== 4) bad('4 réponses différentes');
                if (q.options.filter((o) => o.correct).length !== 1 || !q.options.find((o) => o.correct && o.key === q.answer)) bad('bonne réponse');
                if (!juste(q)) bad('calcul faux');
                if (keys.filter((x) => x.includes('×') && val(x) === val(q.answer)).length > 1) bad('deux bonnes réponses');
                const txt = q.goal + q.stage + q.good.html + hint;
                if (!hint || /undefined|NaN|null|÷/.test(txt)) bad('texte');
                for (const [, a, b, c] of txt.replace(/<[^>]+>/g, ' ').matchAll(EGAL)) if (a * b !== +c) bad('explication fausse');
                if (q.fill !== undefined && (q.stage.match(/class="blank"/g) || []).length !== 1) bad('un seul trou');
              }
            }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 10).map((x) => x.join(' | '))];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
