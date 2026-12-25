"""Fabrique beaucoup de questions de La Cascade des Opérations et recalcule chaque case d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_operations.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/operations.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(), vues = {}; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          // « 24 × 13 », sans priorité à gérer : × et ÷ ne sont jamais mélangés à + ou −
          const val = (t) => { t = t.replace(/\\s|€/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); return /^[\\d*/+-]+$/.test(t) ? Function('return ' + t)() : NaN; };
          const egales = (t) => { const v = t.split('=').map(val); return v.length > 1 && v.every((x) => x === v[0]); };
          for (const l of LEVELS) for (let k = 0; k < 150; k++) {
            const R = makeRound(l);
            if (new Set(R.map((q) => q.goal + q.stage)).size !== 8) pb.add(l.id + ' : question répétée');
            for (const q of R) {
              n++;
              const s = el(q.stage), bad = (why) => pb.add([l.id, why, el(q.goal).textContent, s.textContent, q.order].join(' | '));
              const cases = [...s.querySelectorAll('.cp-cases b')].sort((x, y) => x.dataset.i - y.dataset.i);
              if (cases.length !== q.order.length || cases.some((c, i) => +c.dataset.i !== i)) bad('cases');
              cases.forEach((c, i) => { c.textContent = q.order[i]; });
              // Chaque case trouve sa réponse une seule fois parmi celles qu'on voit à son tour
              q.order.forEach((x, i) => { const vus = q.options.filter((o) => o.tour === undefined || o.tour === i).map((o) => o.key); if (vus.length !== (q.layout === 'chiffres' ? 10 : 4) || new Set(vus).size !== vus.length || !vus.includes(x)) bad('réponses ' + vus); });
              const t = el(q.goal).textContent, but = t.match(/([\\d×÷\\s]+)= \\?$/), good = el(q.good.html).textContent;
              const nombres = [...s.querySelectorAll('.bassin')].map((x) => val(x.textContent)), fois = [...s.querySelectorAll('.chute')].map((x) => x.textContent);
              if (but) { if (val(but[1]) !== val(q.order.at(-1))) bad('résultat'); }
              if (s.querySelector('.eau--bras')) { if (nombres[0] !== nombres[3] || nombres[1] + nombres[2] !== nombres[3] || val(fois[0]) !== nombres[1] || val(fois[1]) !== nombres[2]) bad('bras'); }
              else if (s.querySelector('.eau')) fois.forEach((f, i) => { if (nombres[i + 1] !== nombres[i] * (f === 'le double' ? 2 : +f.replace(/\\D/g, ''))) bad('cascade'); });
              s.querySelectorAll('.egalite').forEach((e) => { if (!egales(e.textContent)) bad('égalité'); });
              s.querySelectorAll('.cuve li').forEach((e) => { if (val(e.children[0].textContent) !== +e.children[1].textContent) bad('cuve'); });
              if (s.querySelector('.remonte') && nombres[0] * +fois[0].replace(/\\D/g, '') !== nombres[1]) bad('remonte');
              if (s.querySelector('.partage')) { const d = t.match(/\\d+/g).map(Number); if (s.querySelectorAll('.partage__banc svg').length !== d[0] || s.querySelectorAll('.bassin').length !== d[1] || s.querySelectorAll('.bassin svg').length !== d[0]) bad('poissons'); }
              const P = s.querySelector('.posee');
              if (P) {
                const lignes = [...P.children].filter((x) => !x.matches('.posee__ret')).map((x) => +x.textContent.replace(/\\D/g, '')), [x, y] = lignes, u = y % 10;
                if (lignes.at(-1) !== x * y || (y > 9 && (lignes[2] !== x * u || lignes[3] !== x * (y - u)))) bad('posée');
                const ret = P.querySelector('.posee__ret'), X = [...String(x)].reverse().map(Number); let r = 0;
                const R2 = ret ? [...ret.children].slice(1).reverse().map((c) => +c.textContent) : [];
                X.forEach((c, i) => { if ((R2[i] || 0) !== r) bad('retenue'); r = Math.floor((c * (y > 9 ? u : y) + r) / 10); });
                if (l.id.endsWith('sans') && ret || l.id.endsWith('avec') && !ret) bad('niveau');
              }
              if (s.querySelector('.plongeon')) {
                const enonce = s.querySelector('p').textContent, dits = enonce.match(/\\d+/g).map(Number), op = q.order[0].match(/\\d+/g).map(Number);
                if (!op.every((x) => dits.includes(x)) || q.order[0].includes('×') !== /en tout|œufs a-t-il|coûtent \\d+ entrées|a-t-elle lues|coûte la serviette|a faits Kai/.test(enonce)) bad('problème');
                vues[enonce.replace(/\\d+/g, '#')] ??= enonce + ' → ' + good;
              }
              good.split(/(?<=\\d)[.:,]|donc| et |\\. /i).filter((x) => x.includes('=')).forEach((x) => { const c = x.match(/[\\d×÷+\\s=]+/g).filter((y) => y.includes('='))[0]; if (!egales(c)) bad('explication ' + x); });
              const aides = q.order.map((_, i) => q.hint('', i).html), texte = el([q.goal, q.stage, q.good.html, ...aides].join(' ')).textContent;
              if (aides.some((x) => !x) || /undefined|NaN|null|Infinity|\\d\\.\\d/.test(texte)) bad('texte');
              if (k === 0 && q === R[0]) vues[l.id] = '— ' + l.id + ' : ' + el(q.goal).textContent + ' // ' + aides.map((x) => el(x).textContent).join(' / ') + ' // ' + good;
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12), ...Object.values(vues)];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
