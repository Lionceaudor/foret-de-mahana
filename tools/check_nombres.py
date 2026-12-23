"""Fabrique beaucoup de questions de la Montagne des Nombres et recalcule chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_nombres.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/nombres.js');
          const { makeRound } = await import('./js/cp/game.js');
          const { enLettres } = await import('./js/cp/pics.js');
          const pb = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          const int = (x) => Number(x.replace(/\\s/g, ''));
          // « 4 000 + 30 − 2 », de gauche à droite (un seul × à la fois)
          const val = (x) => { x = x.replace(/\\s/g, ''); if (!/^\\d+([+−×]\\d+)*$/.test(x)) return NaN; return x.includes('×') ? x.split('×').reduce((a, c) => a * c, 1) : x.match(/[+−]?\\d+/g).reduce((s, t) => s + Number(t.replace('−', '-')), 0); };
          const LETTRES = { 4635: 'quatre-mille-six-cent-trente-cinq', 1000: 'mille', 1200: 'mille-deux-cents', 2080: 'deux-mille-quatre-vingts', 3201: 'trois-mille-deux-cent-un', 9071: 'neuf-mille-soixante-et-onze', 1100: 'mille-cent', 100: 'cent', 21: 'vingt-et-un' };
          for (const k in LETTRES) if (enLettres(+k) !== LETTRES[k]) pb.push(['enLettres', k, enLettres(+k)]);
          const RANG = { unité: 1, dizaine: 10, centaine: 100, millier: 1000 };
          const rangs = (t) => [...t.matchAll(/(\\d+)\\s(unité|dizaine|centaine|millier)/g)].reduce((s, [, k, r]) => s + k * RANG[r], 0);

          // L'opération posée, refaite sur le papier : on relit les chiffres affichés, puis on vérifie chaque retenue
          const posee = (q) => {
            const s = el(q.stage).querySelector('.ce2-posee'), signe = s.firstElementChild.textContent;
            const cols = [...s.children].slice(1).reverse();
            const caze = (c, k) => { const e = c.querySelector('.is-' + k); return e && Number(q.order[e.dataset.i]); };
            const h = cols.map((c) => Number(c.querySelector('i').textContent)), l = cols.map((c) => Number(c.children[2].textContent)), res = cols.map((c) => caze(c, 'res'));
            const total = (d) => d.reduce((s, x, i) => s + x * 10 ** i, 0);
            const vrai = signe === '+' ? total(h) + total(l) : total(h) - total(l);
            if (total(res) !== vrai || int(q.answer) !== vrai || vrai < 1000 || vrai > 9999) return false;
            if (s.querySelectorAll('b').length !== q.order.length || new Set([...s.querySelectorAll('b')].map((e) => e.dataset.i)).size !== q.order.length) return false;
            return cols.every((c, i) => {
              const haut = caze(c, 'haut'), dix = caze(c, 'dix');
              if (signe === '+') return h[i] + l[i] + (haut || 0) === res[i] + (cols[i + 1]?.querySelector('.is-haut') ? 10 : 0);
              return (haut ?? h[i]) + (dix ? 10 : 0) - l[i] === res[i];
            }) && (signe === '+' || total(cols.map((c, i) => (caze(c, 'haut') ?? h[i]) + (caze(c, 'dix') ? 10 : 0))) === total(h)); // casser ne change pas le nombre
          };
          const juste = (q, id) => {
            const s = el(q.stage), txt = s.textContent, goal = el(q.goal).textContent;
            if (s.querySelector('.ce2-posee')) return posee(q);
            if (s.querySelector('.ce2-blocs')) return [...s.querySelectorAll('.ce2-blocs div')].reduce((t, d) => t + d.querySelectorAll('svg').length * { 9: 1, 5: 10, 46: 100, 58: 1000 }[d.firstChild.getAttribute('width')], 0) === int(q.answer);
            if (q.order) { const v = q.order.map(int); return v.every((x, i) => !i || (/petit au plus grand/.test(goal) ? x > v[i - 1] : x < v[i - 1])); }
            if (s.querySelector('.blank--sign')) { const [x, y] = [...s.querySelectorAll('.ce2-mesure')].map((e) => val(e.textContent)); return Math.sign(x - y) === Number(q.answer); }
            if (s.querySelector('svg')) { // la flèche, entre les deux étiquettes
              const [x, y] = [...s.querySelectorAll('text')].map((t) => int(t.textContent)), at = +s.querySelector('path[fill]').getAttribute('d').match(/^M(\\d+)/)[1];
              return x + (y - x) * (at - 20) / 300 === int(q.answer);
            }
            if (/Entre/.test(goal)) { const [x, y] = q.answer.split(' et ').map(int), r = RANG[goal.match(/centaine|dizaine|millier/)[0]]; return x < int(txt) && int(txt) < y && y - x === r && x % r === 0; }
            if (/double/.test(goal)) return int(goal.match(/\\d+/)[0]) * 2 === int(q.answer) && val(txt.split('=')[0]) === int(q.answer);
            if (/moitié/.test(goal)) return int(q.answer) * 2 === int(txt);
            if (/en tout/.test(goal)) return Math.floor(int(txt) / RANG[goal.match(/centaine|dizaine/)[0]]) === int(q.answer);
            if (/Quel est le chiffre/.test(goal)) return Math.floor(int(txt) / RANG[goal.match(/unité|centaine|dizaine|millier/)[0]]) % 10 === int(q.answer);
            if (/Combien vaut/.test(goal)) return [1, 10, 100, 1000].some((r) => Math.floor(int(txt) / r) % 10 === int(q.answer) / r) && q.answer[0] === goal.match(/\\d/)[0];
            if (id.includes('lettres')) return txt === enLettres(+q.answer) || int(txt) === int(q.answer);
            if (/centaine/.test(txt)) return rangs(txt) === int(q.answer);
            const [g, d] = txt.replace('?', q.answer).split('=');
            return val(g) === val(d);
          };
          for (const l of LEVELS) {
            for (let k = 0; k < 300; k++) {
              const round = makeRound(l);
              if (new Set(round.map((q) => q.goal + q.stage)).size !== 8) pb.push([l.id, 'question répétée']);
              for (const q of round) {
                n++;
                const keys = q.options.map((o) => o.key), hints = q.order ? q.order.map((_, i) => q.hint('', i).html) : [q.hint(keys.find((x) => x !== q.answer)).html];
                const bad = (why) => pb.push([l.id, why, el(q.goal + ' ' + q.stage).textContent, q.answer, keys, hints]);
                const nbKeys = q.layout === 'three' ? 3 : q.layout === 'chiffres' ? 10 : 4;
                if (keys.length !== nbKeys || new Set(keys).size !== nbKeys) bad('réponses différentes');
                if (q.order ? !q.order.every((x) => keys.includes(x)) : q.options.filter((o) => o.correct).length !== 1 || !q.options.find((o) => o.correct && o.key === q.answer)) bad('bonne réponse');
                if (!juste(q, l.id)) bad('réponse fausse');
                const txt = el([q.goal, q.stage, q.good.html, ...hints, ...q.options.map((o) => o.html)].join(' ')).textContent;
                if (hints.some((h) => !h) || /undefined|NaN|null|÷|\\d[.,]\\d|-\\d/.test(txt)) bad('texte');
                const egal = el(q.good.html).textContent.split('=').map(val);
                if (egal.length === 2 && egal[0] !== egal[1]) bad('explication fausse');
                if (q.fill !== undefined && (q.stage.match(/class="blank/g) || []).length !== 1) bad('un seul trou');
              }
            }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 12).map((x) => x.join(' | '))];
        }""")
        for line in r: print(line)
        await b.close()
asyncio.run(main())
