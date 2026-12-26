"""Fabrique beaucoup de questions de La Place du Village et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_civique.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/civique.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/[\\u00a0]/g, ' ').replace(/\\u00ad/g, '').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          const ORDRES = { voter: "prendre les papiers,choisir en secret,mettre dans l'urne,signer la liste", traverser: "s'arrêter au bord,regarder des deux côtés,attendre que tout s'arrête,traverser en marchant" };
          const TOUCHER = { commun: "la fontaine,le toboggan du parc,l'arrêt de bus,la plage,le feu de la rue,la mairie,l'école publique,la bibliothèque", maire: "les murs de l'école,les mariages,les parcs,le ramassage des poubelles,les actes de naissance,les rues du village" };
          const DEVISE = ['Liberté', 'Égalité', 'Fraternité'];
          // Les panneaux, relus dans leur dessin : couleur et forme du fond
          const forme = (x) => (x.querySelector('path[stroke="#d3312f"]') ? 'un danger' : x.querySelector('circle[stroke="#d3312f"]') ? 'une interdiction' : x.querySelector('circle[fill="#1f5fae"]') ? 'une obligation' : x.querySelector('rect[fill="#1f5fae"]') ? 'une information' : '?');
          const SENS = { 'un danger': /^attention/, 'une interdiction': /interdit/, 'une obligation': /^(piste|chemin)/, 'une information': /^(passage|parking|hôpital)/ };
          // Les questions de cours : la bonne réponse, d'après un mot de la question
          const COURS = {
            commun: { papier: "je le garde jusqu'à la prochaine", empruntes: "j'en prends soin et je le rends", lumière: "je l'éteins", robinet: 'je le ferme', balançoire: 'je préviens un adulte', banc: '« Le banc est à tout le monde. »', bus: 'je lui laisse ma place' },
            aide: { fumée: 'les pompiers', chat: 'les pompiers', volé: 'la police', médecin: 'le SAMU', bébé: 'la mairie', roman: 'la bibliothèque', carte: 'la poste', 'pour un feu': '18', 'très malade': '15', Europe: '112', secours: "où l'on est et ce qui se passe", repas: 'une association' },
            devise: { pense: 'Liberté', métier: 'Liberté', croire: 'Liberté', loi: 'Égalité', filles: 'Égalité', Riche: 'Égalité', jouets: 'Fraternité', jambe: 'Fraternité', inondation: 'Fraternité' },
            maire: { travaille: 'à la mairie', "s'occupe-t-il": 'de sa commune', mariage: 'une écharpe bleu, blanc, rouge', décide: 'avec le conseil municipal', devient: 'on est élu', poule: 'la mairie' },
            president: { 'chef de': 'le président de la République', devient: 'on est élu par les citoyens', temps: '5 ans', travaille: "au palais de l'Élysée", femme: 'oui, comme un homme', armées: 'le président', gouverne: 'avec le gouvernement', loi: 'oui, comme tout le monde', fête: 'le 14 juillet' },
            voter: { âge: '18 ans', isoloir: 'à choisir sans être vu', enveloppe: "dans l'urne", fois: 'une seule fois', femmes: 'depuis 1944', compte: 'des citoyens, devant tout le monde', voisin: 'je respecte son choix' },
            traverser: { rouge: "j'attends", vert: 'je regarde, puis je traverse', ballon: "je m'arrête et j'appelle un adulte", 'traverses-tu': 'sur le passage piéton', 'le long': 'sur le trottoir, côté maisons', 'pas de trottoir': 'à gauche, face aux voitures', vélo: 'un casque', 'En voiture': "à l'arrière, attaché", nuit: 'avec un gilet qui brille' },
          };
          for (const l of LEVELS) {
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.variante)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), but = texte(el(q.goal)), id = l.id.slice(7), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cles = (q.options || []).map((o) => o.key), dit = (o) => { const e = el(o.html); return texte(e.querySelector('small') || e); }, bonne = q.options && !q.order && dit(q.options.find((o) => o.correct));
                if (q.options && (new Set(cles).size !== cles.length || new Set(q.options.map(dit)).size !== cles.length || !q.order && (q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer))) bad('réponses');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                const cas = (T) => T[Object.keys(T).find((x) => but.includes(x))];
                if (q.order) { if (q.order.join() !== ORDRES[id] || all(s, '.cp-cases b').length !== 4) bad('ordre'); }
                else if (q.tous) { const T = mots(TOUCHER[id]); if (touches.length !== 3 || faux.length !== 3 || new Set(noms(parts)).size !== 6 || !noms(touches).every((x) => T.includes(x)) || noms(faux).some((x) => T.includes(x))) bad('à toucher'); }
                else if (id === 'panneaux') {
                  if (q.touch) { const dit = but.match(/« (.*) »/)[1]; if (parts.length !== 6 || new Set(parts.map((x) => x.dataset.part)).size !== 6 || !SENS[forme(touches[0])].test(dit) || texte(el(q.good.html)).toLowerCase().indexOf(dit) !== 0 || new Set(parts.map((x) => x.innerHTML)).size !== 6) bad('panneau'); }
                  else if (/forme/.test(but) ? forme(s) !== bonne : !SENS[forme(s)].test(bonne)) bad('panneau ' + forme(s));
                }
                else if (s.querySelector('.fronton')) { const f = all(s, '.fronton > *').map(texte), i = f.indexOf('…'); if (f.length !== 3 || DEVISE[i] !== bonne || f.some((x, j) => j !== i && x !== DEVISE[j])) bad('devise'); }
                else if (s.querySelector('.voix')) { const l = all(s, 'li').map((x) => [parseInt(texte(x.querySelector('b'))), texte(x.querySelector('small'))]).sort((x, y) => y[0] - x[0]); if (l[0][0] === l[1][0] || l[0][1] !== bonne) bad('vote'); }
                else if (cas(COURS[id]) !== bonne) bad('cours');
                const aides = q.touch ? faux.map((x) => q.hint(x.dataset.part).html) : q.order ? q.order.map((_, i) => q.hint(cles[0], i).html) : cles.filter((x) => x !== q.answer).map((x) => q.hint(x).html);
                const tout = [but, texte(s), texte(el(q.good.html)), ...aides.map((x) => texte(el(x))), ...(q.options || []).map(dit)].join(' / ');
                if (aides.some((x) => !x) || /undefined|NaN|null|\\[object/.test(tout) || COLLE.test(tout)) bad('texte ' + tout.slice(Math.max(0, tout.search(COLLE) - 15)).slice(0, 40));
              }
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12)];
        }""")
        print(*r, sep='\n'); await b.close()
        assert r[1] == '0 problèmes', r[1]

asyncio.run(main())
