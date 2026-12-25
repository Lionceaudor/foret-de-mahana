"""Fabrique beaucoup de questions de L'Observatoire des Chouettes et recalcule chaque réponse d'après le tableau ou le diagramme affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_donnees.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/donnees.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(), vues = {}; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          const all = (e, s) => [...e.querySelectorAll(s)], somme = (l) => l.reduce((a, x) => a + x, 0);
          const val = (t) => { t = t.replace(/[^\\d+−]/g, '').replace(/−/g, '-'); return Function('return ' + t)(); };
          for (const l of LEVELS) for (let k = 0; k < 150; k++) {
            const R = makeRound(l);
            if (new Set(R.map((q) => q.goal + q.stage)).size !== 8) pb.add(l.id + ' : question répétée');
            for (const q of R) {
              n++;
              const s = el(q.stage), goal = el(q.goal).textContent, gras = all(el(q.goal), 'b').map((x) => x.textContent), good = el(q.good.html).textContent;
              const bad = (why) => pb.add([l.id, why, goal, s.textContent, q.answer].join(' | '));
              const cases = all(s, '.cp-cases b, .baton[data-i]').sort((x, y) => x.dataset.i - y.dataset.i), order = q.order || [];
              if (cases.length !== order.length || cases.some((c, i) => +c.dataset.i !== i)) bad('cases');
              cases.forEach((c, i) => { if (c.matches('b')) c.textContent = order[i]; });
              if (q.options) {
                const vus = q.options.map((o) => o.key);
                if (vus.length !== (q.layout === 'chiffres' ? 10 : 4) || new Set(vus).size !== vus.length) bad('choix ' + vus);
                if (order.some((x) => !vus.includes(x)) || (q.layout !== 'chiffres' && new Set(order).size !== order.length)) bad('réponse absente ou en double ' + vus);
              }
              // Le diagramme : la valeur de chaque barre, mesurée sur le dessin
              const max = +all(s, '.diag li').at(-1)?.textContent, noms = all(s, '.noms span').map((x) => x.firstChild.textContent);
              const V = all(s, '.baton').map((x) => (x.dataset.i ? +order[x.dataset.i] : Math.round(parseFloat(x.style.getPropertyValue('--v')) * max)));
              if (max && (V.some((v) => v <= 0 || v > max) || new Set(V).size !== V.length)) bad('barres ' + V);
              if (q.monter && (q.monter.max !== max || order.some((v) => v % q.monter.pas))) bad('cran');
              all(s, '.baton span').forEach((x) => { if (+x.textContent !== V[all(s, '.baton').indexOf(x.parentNode)]) bad('nombre au-dessus'); });
              const de = (nom) => V[noms.indexOf(nom)], T = all(s, '.releve tr').map((tr) => [...tr.children].map((c) => c.textContent)), num = (x) => +x;
              const id = l.id.slice(8);
              if (['case', 'ligne', 'total'].includes(id)) {
                T.slice(1).forEach(([, a, c, t]) => { if (+a + +c !== +t) bad('total de la ligne'); });
                if (id === 'total') [1, 2, 3].forEach((c) => { const x = T.slice(1).map((r) => +r[c]); if (somme(x.slice(0, -1)) !== x.at(-1)) bad('total de la colonne'); });
              }
              if (id === 'case') {
                const [i, j] = q.answer.split('-').map(num), voulu = goal.toLowerCase();
                if (!s.querySelector(`[data-part="${q.answer}"]`) || !voulu.includes(T[i + 1][0].toLowerCase()) || (j < 2 ? !voulu.includes(T[0][j + 1].toLowerCase()) : !voulu.includes('en tout'))) bad('case');
                if (!good.endsWith(` ${T[i + 1][j + 1]}.`)) bad('explication');
                q.montre(s); if (all(s, '.is-guide').map((x) => x.textContent).join() !== [T[0][j + 1], T[i + 1][0]].join()) bad('guide');
              }
              if (id === 'lire') { const m = /le plus/.test(goal) ? Math.max(...V) : /le moins/.test(goal) ? Math.min(...V) : 0; if (m ? de(order[0]) !== m : de(gras[0]) !== +order[0]) bad('lecture'); }
              if (id === 'monter' && !(gras.join(' ').match(/^\\d+/)[0] === order[0] && gras.join(' ').concat(goal.toLowerCase()).includes(noms[all(s, '.baton').findIndex((x) => x.dataset.i)]))) bad('consigne');
              if (id === 'echelle') {
                const N = all(s, '.noms b').map((x) => +x.textContent), M = Math.max(...N), bonnes = q.options.filter((o) => o.correct), ok = (x) => 5 * x >= M && x < 4 * +q.answer;
                if (bonnes.length !== 1 || q.options.some((o) => ok(+o.key) !== o.correct) || M < 3.5 * +q.answer) bad('échelle ' + N);
                q.options.forEach((o) => { q.montre(s, o.key); if (!!s.querySelector('.is-trop') !== (M > 5 * o.key) || +all(s, '.diag li').at(-1).textContent !== 5 * o.key || !q.hint(o.key).html) bad('dessin'); });
              }
              if (id === 'compter') T[0].slice(1).forEach((x, i) => { if (all(s, '.reponses li').filter((r) => r.textContent === x && +r.dataset.n === i).length !== +order[i]) bad('compte'); });
              if (id === 'dessiner') if (T[1].slice(1).join() !== V.join() || T[0].slice(1).join() !== noms.join()) bad('tableau et barres');
              if (id === 'grande') {
                all(s, '.reponse span').forEach((e) => { const [a, c] = e.textContent.split('=').map(val); if (a !== c) bad('égalité'); });
                if (s.querySelector('.is-cachee')) { if (+gras[0] !== somme(V) || de(gras[1]) !== +order[1]) bad('manquante'); } else if (de(gras[0]) !== +order[0] || de(gras[1]) !== +order[1] || +order[2] <= 0) bad('comparer');
              }
              good.split(/, et | aussi| : |(?<=\\d)(?=\\d+ [+−] \\d+ =)/).filter((x) => /^\\d+ [+−].*=/.test(x) && !/\\n/.test(x)).forEach((x) => { const v = x.split('=').map(val); if (id !== 'ligne' && v.some((y) => y !== v[0])) bad('explication ' + x); });
              const aides = (q.order && !q.options?.[0]?.correct ? order : [0]).map((_, i) => q.hint(q.options?.[0].key, i).html), texte = el([q.goal, q.stage, q.good.html, ...aides].join(' ')).textContent;
              if (aides.some((x) => !x) || /undefined|NaN|null|Infinity|\\d\\.\\d|de [éa]/.test(texte)) bad('texte ' + texte.match(/undefined|NaN|null|Infinity|\\d\\.\\d|de [éa]/));
              if (k < 25) vues[l.id + goal.replace(/\\d+/g, '#')] ??= '— ' + l.id + ' : ' + goal + ' // ' + aides.map((x) => el(x).textContent).join(' / ') + ' // ' + good;
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12), ...Object.values(vues)];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
