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
            q.say = q.say.replaceAll('|', ''); // coupures des fichiers audio
            if (l.id === 'cp-fr-lettre' && q.answer === 'ch' && q.options.some(o => o.key === 'c')) bad(l, 'c est juste aussi', q);
            const keys = q.options.map(o => o.key);
            if (l.id === 'cp-fr-syllabe' && keys.some(k => k !== q.answer && (/^c(u|on)$/.test(k) || ['ci si', 'mai mé'].includes(q.answer + ' ' + k)))) bad(l, 'syllabe à éviter', q);
            const nombres = (t) => (t.match(/\\d+/g) || []).map(Number);
            if (l.id === 'cp-ma-ranger' && (q.order.length !== 5 || q.order.some((x, i) => i && (/petit au plus grand/.test(q.say) ? +q.order[i - 1] >= +x : +q.order[i - 1] <= +x)))) bad(l, 'mal rangé', q);
            if (l.id === 'cp-fr-ranger-mots' && (q.order.length !== 4 || q.order.some((x, i) => i && q.order[i - 1][0] >= x[0]))) bad(l, 'mal rangé', q);
            if (l.id === 'cp-ma-compter-de') { const v = nombres(q.stage.replace('?', q.answer).replace(/<[^>]*>/g, ' ')), pas = nombres(q.say)[0]; if (v.length !== 4 || v.some((x, i) => i && x - v[i - 1] !== pas)) bad(l, 'suite fausse', q); }
            if (l.id.startsWith('cp-ma-deux-chiffres')) { const [a, c] = nombres(q.say); if (a + c > 100 || (a % 10 + c % 10 > 9) !== l.id.endsWith('-2')) bad(l, 'dizaine de plus', q); }
            if (l.id === 'cp-ma-deux-etapes') {
              const [a, c, d] = nombres(q.say), [x, y] = /billes/.test(q.say) ? [1, -1] : /bus/.test(q.say) ? [-1, 1] : /fraises|euros/.test(q.say) ? [-1, -1] : [1, 1];
              if (+q.answer !== a + x * c + y * d || Math.max(a, a + x * c, +q.answer) > 30 || +q.answer < 1) bad(l, 'problème faux', q);
            }
            if (l.id === 'cp-ma-partager') { const [a, c] = nombres(q.say); if (+q.answer * c !== a) bad(l, 'partage faux', q); }
            if (l.id === 'cp-fr-alphabet') { const [, m, x] = q.say.match(/juste (après|avant) ([a-z]) /); if (q.answer.charCodeAt() - x.charCodeAt() !== (m === 'après' ? 1 : -1)) bad(l, 'lettre fausse', q); }
            if (l.id === 'cp-fr-feminin' && q.say.includes('une ') !== q.answer.endsWith('e')) bad(l, 'accord faux', q);
            if (l.id === 'cp-fr-verbe-pluriel' && q.stage.includes('Les ') !== q.answer.endsWith('ent')) bad(l, 'accord faux', q);
            if (q.order) { // étiquettes à poser dans l'ordre : toutes sont là, et les cases aussi
              const reste = [...keys]; q.order.forEach(x => { const i = reste.indexOf(x); if (i < 0) bad(l, 'étiquette absente', q); reste.splice(i, 1); });
              if (reste.some(x => q.order.includes(x))) bad(l, 'étiquette en trop déjà dans le mot', q);
              if (q.order.join(q.stage.includes('--mots') ? ' ' : '') !== q.answer || q.stage.split('<b></b>').length - 1 !== q.order.length) bad(l, 'ordre ou cases', q);
              if (!q.good.say || !q.say || /undefined|NaN|null/.test(q.say + q.stage + q.hint().say)) bad(l, 'texte', q);
              continue;
            }
            if (keys.length < 2 || keys.length > 4) bad(l, 'nombre de réponses', q);
            if (new Set(keys).size !== keys.length) bad(l, 'réponses en double', q);
            const faux = q.options.find(o => !o.correct).key, h2 = q.hint(faux);
            if (/undefined|NaN|null/.test(h2.html + h2.say)) bad(l, 'indice', q);
            if (q.options.filter(o => o.correct).length !== 1 || !q.options.find(o => o.correct && o.key === q.answer)) bad(l, 'bonne réponse', q);
            if (!q.say || !q.goal || !q.good?.html || !q.good?.say) bad(l, 'texte manquant', q);
            if (/undefined|NaN|null/.test(q.say + q.goal + q.stage + q.good.html + q.good.say + q.options.map(o => o.html).join(''))) bad(l, 'undefined/NaN dans le texte', q);
            if (l.id.startsWith('cp-ma-') && l.id !== 'cp-ma-comparer' && !keys.every(x => /^\\p{L}+$/u.test(x))) {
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
            const t = q.say.match(/^(\\d+) (plus|moins) (\\d+) \\?$/); if (t && +q.answer !== +t[1] + (t[2] === 'plus' ? +t[3] : -t[3])) bad(l, '± dizaines faux', q);
            const mo = q.say.match(/^(\\d+) moins (\\d+|combien) égale (\\d+|combien) \\?$/);
            if (mo) { const [a, bb, c] = mo.slice(1).map(x => x === 'combien' ? +q.answer : +x); if (a - bb !== c) bad(l, 'soustraction fausse', q); }
            const textes = (h) => [...h.matchAll(/argent\\/(\\d+)\\.svg/g)].reduce((s, x) => s + x[1] / 100, 0);
            if (l.id === 'cp-ma-monnaie') {
              if (q.stage ? textes(q.stage) !== +q.answer : q.options.some(o => textes(o.html) !== +o.key)) bad(l, 'somme fausse', q);
              if (!q.stage && +q.answer !== Math[/plus/.test(q.say) ? 'max' : 'min'](...keys)) bad(l, 'plus ou moins faux', q);
            }
            if (l.id === 'cp-ma-longueurs' && !q.stage && +q.answer !== Math[/long/.test(q.say) ? 'max' : 'min'](...keys)) bad(l, 'long ou court faux', q);
            const angle = (h) => (h.match(/data-hand="h" transform="rotate\\((\\d+)/)[1] / 30) || 12;
            if (l.id === 'cp-ma-heure' && (q.stage.includes('clock') ? angle(q.stage) !== +q.answer : q.options.some(o => angle(o.html) !== +o.key))) bad(l, 'heure fausse', q);
            const nom = (e) => WORDS.find(w => w.e === e)?.m, cellules = [...q.stage.matchAll(/<i class="[^"]*">([^<]+)</g)].map(x => nom(x[1]));
            if (l.id === 'cp-ma-places') {
              const i = cellules.findIndex(m => new RegExp(m + ' \\\\?$').test(q.say)), pas = /gauche/.test(q.say) ? -1 : /droite/.test(q.say) ? 1 : /dessus/.test(q.say) ? -3 : 3;
              if (cellules[i + pas] !== q.answer) bad(l, 'place fausse', q);
            }
            if (l.id === 'cp-ma-file') {
              const f = [...q.stage.matchAll(/<i>([^<]+)</g)].map(x => nom(x[1])), dit = f.findIndex(m => q.say.includes(' ' + m)) ;
              const r = q.layout === 'pics' ? f.indexOf(q.answer) : dit;
              const ord = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième'];
              if (q.layout === 'pics' ? !q.say.includes(ord[r]) : +q.answer !== r + (/place/.test(q.say) ? 1 : 0)) bad(l, 'rang faux', q);
            }
            const LJ = ['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'], LM = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'], LS = ['printemps','été','automne','hiver'];
            const liste = { 'cp-ma-jours': LJ, 'cp-ma-mois': LM, 'cp-ma-saisons': LS }[l.id];
            if (liste) {
              const at = (x) => liste.indexOf(x), N = liste.length, ok = at(q.answer);
              const v = q.say.match(/juste (après|avant) (?:l'|le )?(\\p{L}+)/u), e = q.say.match(/entre (\\p{L}+) et (\\p{L}+)/u);
              if (v && ok !== (at(v[2]) + (v[1] === 'après' ? 1 : N - 1)) % N) bad(l, 'voisin faux', q);
              if (e && (ok !== (at(e[1]) + 1) % N || ok !== (at(e[2]) + N - 1) % N)) bad(l, 'entre faux', q);
            }
            if (l.id === 'cp-ma-hier-demain') {
              const T = { Hier: -1, Aujourd: 0, Demain: 1 }, [a, c] = q.say.split('. ').map(x => T[x.match(/^\\p{L}+/u)[0]]);
              if (LJ.indexOf(q.answer) !== (LJ.indexOf(q.say.match(/(\\p{L}+)\\./u)[1]) + c - a + 7) % 7) bad(l, 'jour faux', q);
            }
            if (l.id === 'cp-ma-calendrier') {
              const c = document.createElement('div'); c.innerHTML = q.stage;
              const cases = [...c.querySelectorAll('i')], col = (d) => LJ[cases.findIndex(x => x.textContent === String(d)) % 7], nb = +cases.at(-1).textContent;
              const j = q.say.match(/semaine est le (\\d+)/), t = q.say.match(/tombe un (\\p{L}+)/u), s = q.say.match(/le (\\d+)\\. Quelle sera la date dans (une semaine|deux|trois)/);
              if (!j && !t && !s && +q.answer !== nb) bad(l, 'durée fausse', q);
              if (nb !== new Date(2027, LM.indexOf(c.querySelector('b').textContent) + 1, 0).getDate()) bad(l, 'mois trop long ou trop court', q);
              if (j && col(j[1]) !== q.answer) bad(l, 'jour faux', q);
              if (t && keys.some(k => (col(k) === t[1]) !== (k === q.answer))) bad(l, 'date fausse', q);
              if (s && +q.answer !== +s[1] + { 'une semaine': 7, deux: 2, trois: 3 }[s[2]]) bad(l, 'date fausse', q);
            }
            if (l.id === 'cp-ma-agenda') {
              const c = document.createElement('div'); c.innerHTML = q.stage;
              const pris = [...c.querySelectorAll('.cp-agenda > span')].map(x => [x.querySelector('small').textContent, x.querySelector('svg')?.getAttribute('aria-label')?.split(',')[0] || x.querySelector('.pic-emoji')?.textContent]).filter(x => x[1]);
              const nomDe = (x) => WORDS.find(w => w.e === x)?.m || x, qui = pris.map(([d, x]) => [d, nomDe(x)]);
              const dit = (re) => q.say.match(re)?.[1].replace(/^l[ea] /, '');
              const a = dit(/^Quel jour vient (.+) \\?/), b = dit(/Mahana le (.+) \\?/), d = dit(/juste après (.+) \\?/);
              const bon = a ? qui.find(x => x[1] === a)?.[0] : b ? qui.find(x => x[0] === b)?.[1] : qui[qui.findIndex(x => x[1] === d) + 1]?.[1];
              if (pris.length !== 4 || bon?.toLowerCase() !== q.answer) bad(l, 'agenda faux', q);
            }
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
