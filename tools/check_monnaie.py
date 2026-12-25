"""Fabrique beaucoup de questions du Marché des Écureuils et recalcule chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_monnaie.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/monnaie.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          // Tout montant écrit, en centimes : « 2,05 € », « 85 centimes », « 2 € et 5 centimes »
          const RX = /(\\d+)(?:,(\\d\\d))?\\s*€(?:\\s+et\\s+(\\d+)\\s*centimes?)?|(\\d+)\\s*centimes?/g;
          const montants = (t) => [...t.matchAll(RX)].map(([, e, v, et, c]) => (c ? +c : e * 100 + +(v || 0) + +(et || 0)));
          const pieces = (s) => [...s.querySelectorAll('.argent')].map((x) => x.alt.match(/\\d+/)[0] * (x.alt.includes('euro') ? 100 : 1));
          const sum = (l) => l.reduce((a, c) => a + c, 0);
          const faux = (html) => [...el(html.replace(/<br>/g, ' ; ')).textContent.split(/[;:,] | puis /)].some((t) => { // égalités fausses
            const parts = t.split('='); if (parts.length < 2) return false;
            const vals = parts.map((x) => { const f = x.match(/(\\d+) × (.*)/), m = f ? montants(f[2]) : montants(x); if (!m.length) return null; return f ? f[1] * m[0] : x.includes('−') ? m[0] - m[1] : sum(m); }).filter((v) => v !== null);
            return new Set(vals).size > 1;
          });
          // La réponse, recalculée depuis l'écran
          const juste = (q) => {
            const s = el(q.stage), a = q.answer, prix = [...s.querySelectorAll('figcaption')].map((x) => montants(x.textContent)[0]);
            const P = s.querySelector('.ce2-posee');
            if (P) { // l'opération posée : relue sur le papier, colonne par colonne, puis comparée aux prix de la consigne
              const lire = (k) => [...P.children].slice(1).map((c) => (k === 3 ? c.querySelector('.is-res')?.dataset.i : undefined) !== undefined ? q.order[c.querySelector('.is-res').dataset.i] : c.children[k].textContent).join('').replace(',', '');
              const [x, y] = montants(q.goal), moins = P.firstElementChild.textContent === '−';
              return +lire(1) === x && +lire(2) === y && +lire(3) === (moins ? x - y : x + y) && montants(q.good.html)[2] === +lire(3) && moins === q.goal.includes('reste');
            }
            const pb = s.querySelector('.cp-problem p');
            if (pb) {
              const t = pb.textContent, m = montants(t);
              return +a === (t.includes('rend-on') ? m[1] - m[0] * t.match(/achète (\\d)/)[1] : t.includes('reste-t-il') ? m[0] - m[1] - m[2] : t.includes('manque') ? m[0] - m[1] : sum(m));
            }
            const pm = [...s.querySelectorAll('.pm')].map((x) => sum(pieces(x)));
            if (pm.length) return a === (pm[0] === pm[1] ? 'pareil' : pm[0] > pm[1] ? 'rouge' : 'bleu');
            if (prix.length === 4) { const o = q.options.findIndex((x) => x.correct); return new Set(prix).size === 4 && prix[o] === (q.goal.includes('plus') ? Math.max : Math.min)(...prix); }
            if (prix.length === 2) return +a === sum(prix);
            const donne = pieces(s);
            if (prix.length) return +a === (donne.length ? donne[0] - prix[0] : prix[0]) && (!donne.length || montants(q.goal)[0] === donne[0]);
            if (q.goal.includes('Combien de pièces')) return a * donne[0] === montants(q.goal)[0];
            return +a === (donne.length ? sum(donne) : montants(s.textContent)[0]);
          };
          for (const l of LEVELS) for (let k = 0; k < 300; k++) {
            const round = makeRound(l);
            if (new Set(round.map((q) => q.goal + q.stage)).size !== 8) pb.push([l.id, 'question répétée']);
            for (const q of round) {
              n++;
              const keys = q.tray ? [5, 99999] : q.options.map((o) => o.key), hints = q.order ? q.order.map((_, i) => q.hint('', i).html) : keys.map((x) => q.hint(x).html);
              const bad = (why) => pb.push([l.id, why, el(q.goal + q.stage).textContent, q.answer, keys, q.good.html, hints[0]]);
              if (!juste(q)) bad('calcul faux');
              if (q.tray) {
                const t = el(q.tray), ok = [...t.querySelectorAll('[data-ok]')];
                if (sum(ok.map((x) => +x.dataset.v)) !== +q.answer) bad('la somme ne peut pas être faite');
                if (t.children.length > 9) bad('trop de pièces');
                if ([...t.children].some((x) => pieces(x)[0] !== +x.dataset.v)) bad('pièce mal dessinée');
              } else if (!q.order) {
                if (keys.length !== (q.layout === 'three' ? 3 : 4) || new Set(q.options.map((o) => el(o.html).textContent)).size !== keys.length) bad('réponses différentes');
                if (q.options.filter((o) => o.correct).length !== 1 || !q.options.find((o) => o.correct && o.key === q.answer)) bad('bonne réponse');
                if (q.options.some((o) => o.html.includes('prix') && /€|centime/.test(o.html) && montants(el(o.html).textContent)[0] !== +o.key)) bad('prix mal écrit');
              }
              if (faux(q.good.html)) bad('explication fausse');
              if (hints.some((h) => !h || faux(h)) || /undefined|NaN|null|false/.test(q.goal + q.stage + q.good.html + hints)) bad('texte');
            }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 10).map((x) => x.join(' | '))];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
