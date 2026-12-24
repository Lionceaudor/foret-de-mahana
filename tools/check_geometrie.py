"""Fabrique beaucoup de questions du Chantier des Castors et remesure chaque réponse sur le dessin affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_geometrie.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS, angleEn } = await import('./js/ce2/geometrie.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          // Les sommets d'un tracé « M0 0L1 1… »
          const pts = (path) => [...path.getAttribute('d').matchAll(/(-?[\\d.]+) (-?[\\d.]+)/g)].map((m) => [+m[1], +m[2]]);
          const dist = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1]), egal = (a, c) => Math.abs(a - c) < 1.2;
          const angles = (f) => f.map((_, i) => angleEn(f, i)), cotes = (f) => f.map((p, i) => dist(p, f[(i + 1) % f.length]));
          const droits = (f) => angles(f).filter((a) => Math.abs(a - 90) < 1.2).length;
          const nature = (f) => { const c = cotes(f), eg = c.every((x) => egal(x, c[0])), d = droits(f) === 4; return eg && d ? 'carré' : d ? 'rectangle' : eg ? 'losange' : 'autre'; };
          const COTES = { triangle: 3, quadrilatère: 4, pentagone: 5, hexagone: 6 };
          const juste = (q, id, s) => {
            const plein = s.querySelector('.geo-plein');
            switch (id) {
              case 'nommer': return pts(plein).length === COTES[q.answer];
              case 'reconnaitre': return nature(pts(plein)) === q.answer;
              case 'compter': return droits(pts(plein)) === +q.answer && s.querySelectorAll('.geo-code').length === +q.answer && angles(pts(plein)).every((a) => Math.abs(a - 90) < 1.2 || Math.abs(a - 90) > 12);
              case 'sorte': case 'droit': return (id === 'droit' ? q.options.map((o) => [o.key, el(o.html)]) : [[q.answer, s]]).every(([k, d]) => { const a = angleEn(pts(d.querySelector('.geo-trait')), 1); return k === 'droit' ? Math.abs(a - 90) < 1.2 : /aigu/.test(k) ? a < 70 : a > 110; });
              case 'triangle': return q.options.every((o) => (droits(pts(el(o.html).querySelector('.geo-plein'))) === 1) === o.correct);
              case 'polygone': return q.options.every((o) => { const d = el(o.html).querySelector('.geo-trait').getAttribute('d') || ''; return (/Z$/.test(d) && !/Q/.test(d)) === (o.key in COTES); });
              case 'sommet': return [...s.querySelectorAll('[data-part]')].every((g) => (nature(pts(g.querySelector('.geo-essai'))) === q.goal.match(/(\\S+)\\.$/)[1]) === (g.dataset.part === q.answer));
              case 'traits': {
                if (!/milieu/.test(q.goal)) return true;
                const [a, c] = pts(s.querySelector('.geo-trait')), ecart = (g) => { const o = g.querySelector('.geo-point'), m = [+o.getAttribute('cx'), +o.getAttribute('cy')]; return Math.abs(dist(m, a) - dist(m, c)); };
                return [...s.querySelectorAll('[data-part]')].every((g) => (ecart(g) < 1) === (g.dataset.part === q.answer) && (ecart(g) < 1 || ecart(g) > 30));
              }
              case 'codes': {
                if (!q.touch) return true;
                const long = (path) => dist(...pts(path)), rouge = long(s.querySelector('.geo-rouge'));
                return [...s.querySelectorAll('[data-part]')].every((g) => egal(long(g.querySelector('.geo-trait')), rouge) === (g.dataset.part === q.answer));
              }
              case 'diametre': { const [x, y] = [q.goal, q.answer].map((t) => +t.match(/\\d+/)[0]); return /^Le rayon/.test(q.goal) ? y === 2 * x : x === 2 * y; }
              default: return true; // mots, cercle, devinettes : relus à la main
            }
          };
          for (const l of LEVELS) for (let k = 0; k < 150; k++) for (const q of makeRound(l)) {
            n++;
            const id = l.id.replace('ce2-ge-', ''), s = el(q.stage), bad = (why) => pb.push([id, why, q.goal, q.answer]);
            const keys = q.touch ? [...new Set([...s.querySelectorAll('[data-part]')].map((g) => g.dataset.part))] : q.options.map((o) => o.key);
            if (new Set(keys).size !== keys.length || keys.length < 2 || !keys.includes(q.answer)) bad('réponses');
            if (!q.touch && (q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer)) bad('bonne réponse');
            const hints = keys.filter((x) => x !== q.answer).map((x) => q.hint(x).html);
            if (hints.some((h) => !h) || /undefined|NaN|null|Infinity/.test([q.goal, q.stage, q.good.html, ...hints, ...(q.options || []).map((o) => o.html)].join(' '))) bad('texte');
            if (!juste(q, id, s)) bad('réponse fausse');
            // Rien ne sort du cadre
            for (const d of [s, ...(q.options || []).map((o) => el(o.html))]) { const v = d.querySelector('svg')?.getAttribute('viewBox').split(' ').map(Number);
              if (v && [...d.querySelectorAll('path.geo-trait')].flatMap(pts).some(([x, y]) => x < 0 || y < 0 || x > v[2] || y > v[3])) bad('hors du cadre'); }
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 12).map((x) => x.join(' | '))];
        }""")
        for line in r: print(line)
        await b.close()
asyncio.run(main())
