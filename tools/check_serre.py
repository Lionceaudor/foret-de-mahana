"""Fabrique beaucoup de questions de la Serre des Curieux et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_serre.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/cp/serre.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          const VIVANT = mots("le chat,l'arbre,la fleur,le poisson,le champignon,l'escargot,l'abeille,le bébé");
          const VIENT = { "l'œuf": 'la poule', 'le lait': 'la vache', 'le miel': "l'abeille", 'la laine': 'le mouton', 'la toile': "l'araignée", 'le nid': "l'oiseau", 'la pomme': "l'arbre", 'la feuille morte': "l'arbre", 'la coquille vide': "l'escargot de mer" };
          const VIT = { 'dans la mare': 'le canard,la grenouille', 'dans la forêt': "l'écureuil,le cerf,le sanglier", 'dans la mer': 'le dauphin,le requin,la pieuvre,la baleine', 'sous la terre': 'le ver de terre', 'dans le pré': 'la vache,le mouton,le cheval' };
          const LIEU = { grenouilles: 'la mare', têtards: 'la mare', écureuil: 'le grand arbre', nid: 'le grand arbre', abeilles: 'les fleurs', légumes: 'le potager', classe: "l'école", asseoir: 'la chaise', papier: 'la poubelle', cloporte: 'le gros caillou' };
          const TOURNE = { tête: 'le cou', 'tout le bras': "l'épaule", 'plie le bras': 'le coude', main: 'le poignet', jambe: 'le genou', pied: 'la cheville' };
          const FAMILLE = { fruits: 'la pomme,la carotte,la banane,la tomate,le brocoli', laitiers: 'le lait,le fromage,le yaourt', viandes: "la viande,l'œuf,le poulet,le poisson", féculents: 'le pain,le riz,les pâtes,la pomme de terre' };
          const SOIN = { manger: 'me laver les mains', dents: 'me brosser les dents', soif: "de l'eau", fatigué: 'dormir', transpiré: 'prendre une douche', assis: 'bouger', soleil: 'une casquette', terre: 'me laver les mains', creux: 'un fruit' };
          const SOLIDE = mots('la neige,le glaçon,le bonhomme de neige,la glace de la patinoire,le sommet enneigé');
          const POIDS = mots('la plume,la pomme,la pile de livres,la pastèque,la chaise,le vélo,la voiture');
          const FABRIQUE = mots('les ciseaux,la chaise,le crayon,le parapluie,la clé,le vélo,le marteau,la chaussure');
          const SERT = { pleut: 'le parapluie', couper: 'les ciseaux', écrire: 'le crayon', fermée: 'la clé', nuit: 'la lampe', 'froid aux mains': 'les gants', heure: 'la montre', soupe: 'la cuillère', 'planter un clou': 'le marteau', miettes: 'le balai' };
          const BAC = { 'le bac jaune': 'le carton,le journal,la boîte de conserve,le flacon en plastique', 'le bac à verre': 'la bouteille en verre,le pot de confiture vide', 'le compost': 'la peau de banane,la salade abîmée,les feuilles mortes', 'la boîte à piles': 'la pile usée' };
          const BON = mots("je le ferme,j'éteins la lumière,je le mets à la poubelle,je la regarde sans la toucher,je dessine aussi derrière,j'y vais à pied,je m'éloigne sans bruit,j'arrose une plante,on le répare");
          const range = (T, x) => Object.keys(T).find((k) => mots(T[k]).includes(x));
          for (const l of LEVELS) {
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), g = el(q.goal), id = l.id.slice(6), but = texte(g), gras = all(g, 'b').map(texte).at(-1), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cles = (q.options || []).map((o) => o.key), dit = (x) => { const e = el(x.html); return x.say || texte(e.querySelector('small') || e); }, bonne = q.options && dit(q.options.find((o) => o.correct));
                if (q.options && (q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer || new Set(cles).size !== cles.length || new Set(q.options.map(dit)).size !== cles.length)) bad('réponses');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                if (q.touch && q.tous && (touches.length !== 3 || faux.length !== 3 || new Set(noms(parts)).size !== 6)) bad('à toucher');
                const seuls = (T) => noms(touches).every((x) => T.includes(x)) && !noms(faux).some((x) => T.includes(x)), sujet = but.match(/^(.*), c'est/)?.[1].toLowerCase();
                if (id === 'vivant' && VIVANT.includes(sujet) !== (q.answer === 'oui')) bad('vivant');
                if (id === 'etres' && !seuls(VIVANT)) bad('êtres vivants');
                if (id === 'produit' && VIENT[but.match(/vient (.*) \\?/)[1]] !== bonne) bad('vient de');
                if (id === 'habitat' && range(VIT, but.match(/vit (.*) \\?/)[1]) !== bonne) bad('milieu');
                if (id === 'ensemble' && !seuls(mots(VIT[gras]))) bad('ensemble');
                if (id === 'plan' && (parts.length !== 6 || new Set(parts.map((x) => x.ariaLabel)).size !== 6 || touches.length !== 1 || LIEU[gras] !== touches[0].getAttribute('aria-label'))) bad('plan');
                if (id === 'articulation') { const j = touches.map((x) => x.getAttribute('aria-label')); if (new Set(j).size !== 1 || (TOURNE[Object.keys(TOURNE).find((x) => but.includes(x))] || gras) !== j[0]) bad('articulation'); }
                if (id === 'aliments' && !seuls(mots(FAMILLE[Object.keys(FAMILLE).find((x) => but.includes(x))]))) bad('famille');
                if (id === 'sante' && SOIN[gras] !== bonne) bad('soin');
                if (id === 'glace' && SOLIDE.includes(sujet) !== (q.answer === 'solide')) bad('eau');
                if (id === 'thermometre') { const y = +q.stage.match(/M52 184V([\\d.]+)/)[1], t = all(s, 'text').map((x) => [+x.textContent, +x.getAttribute('y') - 7]), [[a, ya], [b, yb]] = t; if (a + (y - ya) * (b - a) / (yb - ya) !== +q.answer || bonne !== q.answer + '°') bad('degrés'); }
                if (id === 'lourd') { const b = s.querySelector('.balance'), [x, y] = all(b, 'span').map((e) => q.options.find((o) => el(o.html).querySelector('.dessin').innerHTML === e.innerHTML)), bas = b.matches('.balance--gauche') ? x : y, haut = bas === x ? y : x;
                  if (POIDS.indexOf(dit(bas)) <= POIDS.indexOf(dit(haut)) || (gras === 'lourd' ? bas : haut).key !== q.answer) bad('balance'); }
                if (id === 'fabrique' && !seuls(FABRIQUE)) bad('fabriqué');
                if (id === 'besoin' && SERT[gras] !== bonne) bad('objet');
                if (id === 'trier' && range(BAC, but.match(/jette-t-on (.*) \\?/)[1]) !== bonne) bad('bac');
                if (id === 'geste' && (!BON.includes(bonne) || q.options.some((o) => !o.correct && BON.includes(dit(o))))) bad('geste');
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
