"""Fabrique beaucoup de questions de La Cour des Copains et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_copains.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/cp/copains.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          const SIGNE = { 'la joie': 'on sourit', 'la tristesse': 'les larmes coulent', 'la colère': 'le visage devient tout rouge', 'la peur': 'on ouvre grand la bouche et les yeux', 'le dégoût': 'on fait la grimace', 'la surprise': 'la bouche fait un petit rond' };
          const FACE = { '😊': 'la joie', '😢': 'la tristesse', '😡': 'la colère', '😱': 'la peur', '🤢': 'le dégoût', '😮': 'la surprise' };
          // Les questions de cours : la bonne réponse, d'après un mot de la question
          const COURS = {
            pourquoi: { doudou: 'la tristesse', Mamie: 'la joie', chien: 'la peur', château: 'la colère', soupe: 'le dégoût', lapin: 'la surprise', déménage: 'la tristesse', 'tout noir': 'la peur', bougies: 'la joie', poussant: 'la colère' },
            apaiser: { colère: 'je respire doucement', peur: "j'en parle à un adulte", pleure: 'je lui demande si ça va', exercice: "je réessaie, ou je demande de l'aide", jouer: 'je demande si je peux jouer', bousculé: "je m'excuse et je l'aide", moque: 'je le dis à un adulte', triste: 'je demande un câlin', lacets: 'bravo à moi !' },
            regle: { main: 'oui', escalier: 'non', range: 'oui', pousse: 'non', bonjour: 'oui', lunettes: 'non', partage: 'oui', goûter: 'non', table: 'non', "J'aide": 'oui' },
            adulte: { lire: 'la maîtresse', repas: 'le cuisinier', malades: "l'infirmière", nettoie: "l'agent d'entretien", toute: 'la directrice', piscine: 'le chauffeur du car', jeux: "l'animatrice", exercice: 'la maîtresse', ventre: "l'infirmière" },
            danger: { médicaments: 'je la donne à un adulte', casserole: 'je reste loin', connais: 'je dis non et je cours vers un adulte que je connais' },
            droit: { "droits de l'enfant": 'tous les enfants du monde', travailler: "non, il va à l'école" },
            drapeau: { Combien: '3', 'Où': "sur la mairie et sur l'école", Quand: 'le 14 juillet' },
            hymne: { quel: 'la France', Quand: "avant un match de l'équipe de France", 'fait-on': 'on se tient droit et on écoute', appelle: 'un hymne' },
          };
          const DROITS = ["aller à l'école", 'être soigné', 'manger à sa faim', 'jouer et se reposer', "avoir une famille ou quelqu'un qui l'aime", 'avoir un nom et un pays', 'être protégé', "dire ce qu'il pense"];
          const DANGERS = mots("le feu,le grand couteau,les médicaments,la prise,le produit ménager,la bougie allumée");
          // Le début des airs, en notes : la Marseillaise monte de ré à sol, la, puis ré aigu
          const AIR = { '2 2 2 7 7 9 9 14 11 7': 'La Marseillaise', '0 2 4 0 0 2 4 0 4 5': 'Frère Jacques', '0 0 0 2 4 2 0 4 2 2': 'Au clair de la lune', '0 0 7 7 9 9 7 5 5 4': 'Ah ! vous dirai-je, maman' };
          for (const l of LEVELS) {
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.variante)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), g = el(q.goal), id = l.id.slice(6), but = texte(g), gras = all(g, 'b').map(texte).at(-1), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cles = (q.options || []).map((o) => o.key), dit = (x) => { const e = el(x.html); return x.say || texte(e.querySelector('small') || e); }, bonne = q.options && dit(q.options.find((o) => o.correct));
                if (q.options && (q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer || new Set(cles).size !== cles.length || new Set(q.options.map(dit)).size !== cles.length)) bad('réponses');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                if (q.touch && q.tous && (touches.length !== 3 || faux.length !== 3 || new Set(noms(parts)).size !== 6)) bad('à toucher');
                const cas = (T) => T[Object.keys(T).find((x) => but.includes(x))];
                if (id === 'visage') { if (s.querySelector('.visages') ? SIGNE[gras] !== bonne : FACE[texte(s)] !== bonne) bad('visage'); }
                else if (q.tous) { if (!noms(touches).every((x) => DANGERS.includes(x)) || noms(faux).some((x) => DANGERS.includes(x))) bad('danger'); }
                else if (q.touch) { if (parts.length !== 6 || touches.length !== 1 || texte(touches[0]) !== '🇫🇷') bad('drapeau'); }
                else if (s.querySelector('.tricolore')) { const i = [...s.querySelector('.tricolore').children].findIndex((x) => x.matches('b')); if (['bleu', 'blanc', 'rouge'][i] !== bonne) bad('couleur'); }
                else if (q.air) { if (AIR[q.air.slice(0, 10).map(([x]) => x).join(' ')] !== bonne || !s.querySelector('[data-air]')) bad('air'); }
                else if (/droit de…/.test(but)) { if (!DROITS.includes(bonne) || q.options.some((o) => !o.correct && DROITS.includes(dit(o)))) bad('droit'); }
                else if (cas(COURS[id]) !== (id === 'regle' ? q.answer : bonne)) bad('cours');
                const aides = (q.touch ? faux.map((x) => x.dataset.part) : cles.filter((x) => x !== q.answer)).map((x) => q.hint(x));
                const tout = [but, texte(s), texte(el(q.good.html)), ...aides.map((x) => texte(el(x.html))), ...(q.options || []).map(dit)].join(' / ');
                if (!q.say || !q.good.say || aides.some((x) => !x.say)) bad('pas de voix');
                if (/undefined|NaN|null|\\[object/.test(tout) || COLLE.test(tout)) bad('texte ' + tout.slice(Math.max(0, tout.search(COLLE) - 15)).slice(0, 40));
              }
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12)];
        }""")
        print(*r, sep='\n'); await b.close()
        assert r[1] == '0 problèmes', r[1]

asyncio.run(main())
