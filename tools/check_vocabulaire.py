"""Vérifie les mots de l'Atelier du Caméléon (CE2) et de la Palette des Mots (CE1) : une seule bonne réponse, aucun doublon, des manches entières.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_vocabulaire.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const LEVELS = [...(await import('./js/ce2/vocabulaire.js')).LEVELS, ...(await import('./js/ce1/mots.js')).LEVELS], { makeRound } = await import('./js/cp/game.js'), M = await import('./js/ce2/mots.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), double = (a) => new Set(a).size !== a.length;
          for (const { tete, rac, mots, intrus } of M.FAMILLES) {
            if (mots.length < 4 || Object.keys(intrus).length < 2 || double([...mots, ...Object.keys(intrus)])) pb.add('famille ' + tete);
            mots.forEach((x) => { if (!x.includes(rac)) pb.add(`${x} : pas de « ${rac} »`); });
          }
          for (const { bouts, mots } of M.SUFFIXES) mots.forEach(([, bout]) => { if (!bouts.includes(bout) || bouts.length !== 4) pb.add('fin ' + bout); });
          const ordre = (...m) => m.every((x, i) => !i || m[i - 1].localeCompare(x, 'fr') < 0);
          for (const [debut, fin, ok, ...faux] of M.PAGES) if (!ordre(debut, ok, fin) || faux.some((x) => ordre(debut, x, fin))) pb.add('page ' + debut);
          for (const [mot, , sens, phrases] of M.DICO) if (sens.length !== 3 || phrases.length !== 3 || phrases.some((x) => !x.includes(`{${mot}}`))) pb.add('dictionnaire ' + mot);
          for (const l of LEVELS) for (let k = 0; k < 150; k++) {
            const R = makeRound(l);
            if (double(R.map((q) => q.goal + (q.tous || q.order ? q.answer : el(q.stage).textContent + (q.variante || ''))))) pb.add(l.id + ' : un mot revient deux fois');
            for (const q of R) {
              n++;
              const s = el(q.stage), keys = q.touch ? [...s.querySelectorAll('[data-part]')].map((x) => x.dataset.part) : q.options.map((o) => o.key);
              const bon = q.touch ? keys.length === (q.tous ? 6 : 3) && keys.filter((x) => x === q.answer).length === (q.tous ? 4 : 1)
                : q.order ? keys.length === 3 && !double(keys) && s.querySelectorAll('.cp-cases b').length === 3
                : keys.length === (q.layout === 'two' ? 2 : 4) && !double(keys) && q.options.filter((o) => o.correct && o.key === q.answer).length === 1 && !!s.querySelector('.blank') === (q.fill !== undefined);
              if (!bon) pb.add(`${l.id} : ${q.goal} ${keys}`);
              for (const x of keys.filter((x) => x !== q.answer)) {
                const texte = el([q.goal, q.stage, q.hint(x, 1).html || '', q.hint(x, 0).html || '', q.good.html, x].join(' ')).textContent;
                if (/undefined|null|NaN|[{}\\[\\]|]/.test(texte)) pb.add(`${l.id} : ${texte}`);
              }
            }
          }
          return [`${n} questions jouées`, pb.size + ' problèmes', ...pb];
        }""")
        for line in r[:30]: print(line)
        await b.close()
        assert r[1] == '0 problèmes'
asyncio.run(main())
