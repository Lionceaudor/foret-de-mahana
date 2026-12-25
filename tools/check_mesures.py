"""Fabrique beaucoup de questions de la Rivière des Mesures et recalcule chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_mesures.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/mesures.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          // Une mesure (« 2 m 15 cm », « 3 000 g ») en millimètres, grammes ou centilitres
          const BASE = { mm: 1, cm: 10, dm: 100, m: 1000, km: 1e6, g: 1, kg: 1000, t: 1e6, cL: 1, dL: 10, L: 100 };
          const val = (x) => { const all = [...x.matchAll(/(\\d[\\d\\s]*?)\\s*(mm|cm|dm|km|kg|cL|dL|m|g|t|L)(?![\\p{L}])/gu)]; return all.length ? all.reduce((s, [, k, u]) => s + Number(k.replace(/\\s/g, '')) * BASE[u], 0) : NaN; };
          const M = '\\d[\\d\\s]*(?:mm|cm|dm|km|kg|cL|dL|m|g|t|L)', S = `(${M}(?:\\s*[+]?\\s*${M})*)`, SOMME = new RegExp(`${S} = ${S}`, 'g'); // « 200 cm + 15 cm = 2 m 15 cm »
          const SIGNE = { '-1': (a, c) => a < c, 0: (a, c) => a === c, 1: (a, c) => a > c };
          const etiquettes = (s) => [...s.querySelectorAll('svg text')].map((t) => t.textContent);
          // La réponse, recalculée depuis l'écran
          const juste = (q, id) => {
            const s = el(q.stage), rep = val(q.answer), txt = s.textContent;
            if (s.querySelector('.blank--sign')) { const [a, c] = [...s.querySelectorAll('.ce2-mesure')].filter((x) => !x.querySelector('.blank')).map((x) => val(x.textContent)); return SIGNE[q.answer](a, c); }
            if (s.querySelector('.ce2-cartes')) {
              const NOMS = { '🐸': 'La grenouille', '🐰': 'Le lapin', '🐿️': "L'écureuil", '🦊': 'Le renard' };
              const m = [...s.querySelectorAll('.ce2-cartes span')].map((c) => [NOMS[c.firstChild.textContent.trim()], val(c.querySelector('b').textContent)]);
              const but = (/plus loin|plus lourd|le plus d/.test(q.goal) ? Math.max : Math.min)(...m.map((x) => x[1]));
              return m.filter((x) => x[1] === but).length === 1 && m.find((x) => x[1] === but)[0] === q.answer;
            }
            if (s.querySelector('.ce2-balance')) { const t = etiquettes(s); let g = 0; for (let i = 0; i < t.length; i += 2) g += val(t[i] + ' ' + t[i + 1]); return g === rep; }
            if (s.querySelector('.ce2-verre')) { // hauteur de l'eau comparée aux étiquettes 20 et 40
              const y = (i) => +s.querySelectorAll('svg text')[i].getAttribute('y') - 6, eau = +s.querySelector('path[stroke="#2b72ad"]').getAttribute('d').match(/ ([\\d.]+)H/)[1];
              return Math.abs(20 + 20 * (eau - y(0)) / (y(1) - y(0)) - rep) < 0.01;
            }
            if (id.includes('regle')) { const [, a, c] = s.querySelector('path[stroke-dasharray]').getAttribute('d').match(/M([\\d.]+) 30V62M([\\d.]+)/); return Math.abs((c - a) / 3.2 - rep) < 0.01; }
            if (id.includes('perimetre')) {
              const c = etiquettes(s).map(val), k = { carré: 4, rectangle: 2, triangle: 1 }[q.goal.match(/ce (\\S+)/)[1]];
              return c.length === { 4: 1, 2: 2, 1: 3 }[k] && k * c.reduce((a, x) => a + x) === rep;
            }
            if (id.includes('unite') || id.includes('problemes')) return true; // relus à la main
            const [g, d] = txt.split('=');
            return val(g) === val(d.replace('?', q.answer));
          };
          for (const l of LEVELS) for (let k = 0; k < 300; k++) {
            const round = makeRound(l);
            if (new Set(round.map((q) => q.goal + q.stage)).size !== 8) pb.push([l.id, 'question répétée']);
            for (const q of round) {
              n++;
              const keys = q.options.map((o) => o.key), hint = q.hint(keys.find((x) => x !== q.answer)).html;
              const bad = (why) => pb.push([l.id, why, el(q.goal + ' ' + q.stage).textContent, q.answer, keys, el(hint).textContent]);
              if (keys.length !== (q.layout === 'three' ? 3 : 4) || new Set(keys).size !== keys.length) bad('réponses différentes');
              if (q.options.filter((o) => o.correct).length !== 1 || !q.options.find((o) => o.correct && o.key === q.answer)) bad('bonne réponse');
              if (!juste(q, l.id)) bad('réponse fausse');
              const vals = keys.map(val).filter((x) => !Number.isNaN(x));
              if (!q.layout && new Set(vals).size !== vals.length) bad('deux réponses égales');
              const txt = el([q.goal, q.stage, q.good.html, hint, ...q.options.map((o) => o.html)].join(' ')).textContent;
              if (!hint || /undefined|NaN|null|÷|\\d[.,]\\d|-\\d|(^|\\s)0\\s(?!et|\\.|!)[a-zA-Z]/.test(txt)) bad('texte');
              for (const [, a, c] of el(`${hint} ; ${q.good.html}`.replaceAll('<br>', ' ; ')).textContent.matchAll(SOMME)) if (val(a) !== val(c)) bad('explication fausse');
              if (q.pad && !/^\\d{1,4}$/.test(q.answer)) bad('réponse impossible au pavé');
              if (q.fill !== undefined && (q.stage.match(/class="blank/g) || []).length !== 1) bad('un seul trou');
            }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 12).map((x) => x.join(' | '))];
        }""")
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
