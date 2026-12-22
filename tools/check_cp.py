"""Génère 300 manches par niveau du CP (maths et français) et vérifie chaque question :
4 réponses au plus, toutes différentes, une seule juste et c'est la bonne, consigne à lire non vide,
nombres dans le champ du CP (0 à 100), réponse juste mathématiquement quand on peut la recalculer.
Usage : uv run --with playwright python tools/check_cp.py  (serveur local lancé sur le port 8765)"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS: MA } = await import('./js/cp/maths.js');
          const { LEVELS: FR, WORDS } = await import('./js/cp/francais.js');
          const { makeRound } = await import('./js/cp/game.js');
          const { enLettres } = await import('./js/cp/pics.js');
          const pb = []; let n = 0;
          const bad = (l, why, q) => pb.push([l.id, why, q.say, JSON.stringify(q.options.map(o => o.key))]);
          for (const l of [...MA, ...FR]) for (let k = 0; k < 300; k++) {
           const round = makeRound(l);
           if (new Set(round.map(q => q.goal + q.stage + q.audio)).size !== 8) bad(l, 'question répétée dans la manche', round[0]);
           for (const q of round) {
            n++;
            if (l.id === 'cp-fr-lettre' && q.answer === 'ch' && q.options.some(o => o.key === 'c')) bad(l, 'c est juste aussi', q);
            const keys = q.options.map(o => o.key);
            if (keys.length < 2 || keys.length > 4) bad(l, 'nombre de réponses', q);
            if (new Set(keys).size !== keys.length) bad(l, 'réponses en double', q);
            if (q.options.filter(o => o.correct).length !== 1 || !q.options.find(o => o.correct && o.key === q.answer)) bad(l, 'bonne réponse', q);
            if (!q.say || !q.goal || !q.good?.html || !q.good?.say) bad(l, 'texte manquant', q);
            if (/undefined|NaN|null/.test(q.say + q.goal + q.stage + q.good.html + q.good.say + q.options.map(o => o.html).join(''))) bad(l, 'undefined/NaN dans le texte', q);
            if (l.id.startsWith('cp-ma-') && l.id !== 'cp-ma-comparer') {
              if (keys.some(x => !/^\\d+$/.test(x) || +x > 100)) bad(l, 'nombre hors du champ du CP', q);
            }
            if (new Set(q.options.map(o => o.html)).size !== q.options.length) bad(l, 'réponses affichées en double', q);
            // chapitre « Je lis des phrases » : la consigne ne doit pas lire la phrase à la place de l'enfant
            if (l.chapter === 'phrases' && l.id !== 'cp-fr-histoires' && WORDS.some(w => q.say.split(/[^\\p{L}]+/u).includes(w.m))) bad(l, 'consigne qui lit la phrase', q);
            // recalcul de quelques réponses
            const m = q.say.match(/^(\\d+|[cC]ombien) plus (\\d+|combien) égale (\\d+|combien) \\?$/);
            if (m) { const [a, bb, c] = m.slice(1).map(x => /ombien/.test(x) ? +q.answer : +x); if (a + bb !== c) bad(l, 'addition fausse', q); }
            const cmp = q.say.match(/^Compare (\\d+) et (\\d+)/);
            if (cmp) { const [a, c] = [+cmp[1], +cmp[2]]; if ((a < c ? '<' : a > c ? '>' : '=') !== q.answer) bad(l, 'signe faux', q); }
            const d = q.say.match(/^Quel est le double de (\\d+)/); if (d && +q.answer !== 2 * d[1]) bad(l, 'double faux', q);
            const h = q.say.match(/^Quelle est la moitié de (\\d+)/); if (h && +q.answer * 2 !== +h[1]) bad(l, 'moitié fausse', q);
            const t = q.say.match(/^(\\d+) (plus|moins) 10 \\?$/); if (t && +q.answer !== +t[1] + (t[2] === 'plus' ? 10 : -10)) bad(l, '±10 faux', q);
            const ap = q.say.match(/juste (après|avant) (\\d+)/); if (ap && +q.answer !== +ap[2] + (ap[1] === 'après' ? 1 : -1)) bad(l, 'voisin faux', q);
            if (l.id.startsWith('cp-ma-lettres') && q.stage.includes('cp-word') && !q.stage.includes(enLettres(+q.answer))) bad(l, 'lettres', q);
           }
          }
          // les mots illustrés : images toutes différentes
          const em = WORDS.map(w => w.e); if (new Set(em).size !== em.length) pb.push(['WORDS', 'image en double']);
          const lt = [0,1,16,17,20,21,22,30,31,41,50,70,71,80,81,90,91,99,100].map(x => x + ' ' + enLettres(x));
          return [n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 8), lt.join(' | ')];
        }""")
        for line in r: print(line)
        await b.close()
asyncio.run(main())
