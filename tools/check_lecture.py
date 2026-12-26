"""Vérifie les textes de la Veillée des Lucioles (CE2) et des Lanternes du Soir (CE1) : les extraits à éclairer, les mots à toucher et les réponses, puis des manches entières.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_lecture.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const T = {}, { MARQUE, page } = await import('./js/ce2/page.js');
          for (const f of ['ce2/textes', 'ce2/enquetes', 'ce1/textes']) for (const [k, x] of Object.entries(await import(`./js/${f}.js`))) T[f + ' ' + k] = x;
          const LEVELS = [...(await import('./js/ce2/lecture.js')).LEVELS, ...(await import('./js/ce1/lecture.js')).LEVELS], { makeRound } = await import('./js/cp/game.js');
          const pb = [], mots = []; let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
          for (const [nom, textes] of Object.entries(T).filter(([, x]) => Array.isArray(x))) for (const t of textes) {
            const bad = (...x) => pb.push([nom, t.titre, ...x].join(' | ')), d = el(page(t)), ph = [...d.querySelectorAll('.ph')].map((e) => e.textContent);
            mots.push(d.textContent.split(/\\s+/).length);
            if (/[{}\\[\\]|]|undefined| \\/ /.test(d.textContent)) bad('signe resté dans le texte');
            const extrait = (x) => { const L = ph.flatMap((s, i) => (s.includes(x) ? [i] : [])); if (L.length !== 1) bad('extrait trouvé ' + L.length + ' fois', x); return L[0]; };
            const M = [...t.p.join(' ').matchAll(MARQUE)], touche = [...t.p.join(' ').matchAll(/\\{(.+?)\\}/g)].map((m) => m[1]);
            if (M.length) {
              if (M.length !== t.q.length) bad('mots marqués et questions');
              if (new Set(touche).size !== touche.length || touche.length < 3) bad('mots à toucher');
              M.forEach((m) => { if (!touche.includes(m[2])) bad('réponse introuvable', m[2]); });
              continue;
            }
            for (const q of t.q) {
              if (q.etapes) { const L = q.etapes.map(([, x]) => extrait(x)); if (L.some((x, i) => i && x < L[i - 1])) bad('étapes pas dans l\\'ordre du texte'); continue; }
              if (q.phrase) { extrait(q.phrase); if (!q.indice) bad('indice', q.goal); continue; }
              if (q.partie) { if (!t.h.includes(q.partie) || !q.indice) bad('partie', q.goal); continue; }
              q.lum.forEach(extrait);
              if (new Set([q.ok, ...q.faux]).size !== 4) bad('réponses', q.goal);
            }
          }
          for (const l of LEVELS) for (let k = 0; k < 150; k++) {
            const R = makeRound(l), suite = R.map((q) => q.lire).filter((x, i, a) => x !== a[i - 1]);
            if (new Set(suite).size !== suite.length) pb.push(l.id + ' : un texte revient deux fois');
            if (R.some((q) => q.encore().lire !== q.lire)) pb.push(l.id + ' : encore');
            for (const q of R) {
              n++;
              const s = el(q.stage), keys = q.touch ? [...s.querySelectorAll('[data-part]')].map((x) => x.dataset.part) : q.options.map((o) => o.key);
              if (q.touch ? !keys.includes(q.answer) || s.querySelectorAll('mark').length > 1 : !q.order && q.options.filter((o) => o.correct && o.key === q.answer).length !== 1) pb.push(l.id + ' : réponse ' + q.answer);
              const h = q.hint(keys[0], 0).html;
              if (!h || /undefined|null|[{}\\[\\]|]/.test([q.goal, q.stage, h, q.good.html, ...keys].join(' '))) pb.push(l.id + ' : texte ' + q.goal);
            }
          }
          return [`${mots.length} textes de ${Math.min(...mots)} à ${Math.max(...mots)} mots, ${n} questions jouées`, pb.length + ' problèmes', ...new Set(pb)];
        }""")
        for line in r[:30]: print(line)
        await b.close()
        assert r[1] == '0 problèmes'
asyncio.run(main())
