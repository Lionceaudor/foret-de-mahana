"""Fabrique beaucoup de questions du Grand Ballon et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_ballon.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/cp/ballon.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          // Les questions de cours : la bonne réponse, d'après un mot de la question
          const COURS = {
            jour: { soleil: 'le jour', étoiles: 'la nuit', récréation: 'le jour', chouette: 'la nuit', cantine: 'le jour', dort: 'la nuit', abeilles: 'le jour', lampes: 'la nuit', Pourquoi: 'la Terre tourne', 'combien de temps': 'un jour et une nuit', "l'autre côté": 'il fait nuit' },
            hier: { Hier: "c'est déjà passé", 'année dernière': "c'est déjà passé", 'Avant-hier': "c'est déjà passé", longtemps: "c'est déjà passé", Demain: "ce n'est pas encore arrivé", Bientôt: "ce n'est pas encore arrivé", 'Après-demain': "ce n'est pas encore arrivé", grande: "ce n'est pas encore arrivé", "Aujourd'hui": "c'est aujourd'hui", 'En ce moment': "c'est aujourd'hui" },
            lieux: { mange: 'la cantine', récréation: 'la cour', lire: 'la classe', pipi: 'les toilettes', livre: 'la bibliothèque', galipettes: 'le gymnase', sortie: 'le portail', téléphone: 'le bureau de la directrice', mains: 'les toilettes', tableau: 'la classe' },
            ocean: { 'grande terre': 'un continent', 'le plus': "de l'eau", 'va-t-on': 'en bateau' },
            france: { 'est la France': "l'Europe", capitale: 'Paris', touche: "l'océan Atlantique", boule: 'un globe', plate: 'un planisphère', 'le plus': 'en Asie', Antarctique: 'il fait trop froid' },
          };
          const ORDRE = ['se lever,petit déjeuner,aller à l\\'école,déjeuner,goûter,dîner,dormir', 'le bébé,la fillette,la femme,la mamie', "le bébé,le garçon,l'homme,le papi"].map(mots);
          const LIEN = { 'la maman de maman': 'Rose', 'le papa de maman': 'Paul', 'la maman de papa': 'Jeanne', 'le papa de papa': 'Louis', 'la maman de Léa': 'maman', 'le papa de Léa': 'papa', 'la sœur de Tom': 'Léa', 'le frère de Léa': 'Tom', 'la fille de papa': 'Léa', 'le fils de maman': 'Tom' };
          const SVG = document.body.appendChild(el('')), terre = (s) => { // le ballon est-il sur un continent ? On le demande au dessin
            SVG.innerHTML = s.innerHTML; const [x, y] = SVG.querySelector('g').getAttribute('transform').match(/[\\d.]+/g).map(Number);
            const r = SVG.querySelector('.terre').isPointInFill(new DOMPoint(x, y)); SVG.innerHTML = ''; return r; };
          const CARTE = { europe: /Europe|France/, afrique: /Afrique|Sahara/, asie: /Asie|Chine/, amerique: /Amérique|Chili/, oceanie: /Océanie|kangourous/, antarctique: /Antarctique|glace/, pacifique: /Pacifique|plus grand/, atlantique: /Atlantique|touche la France/, indien: /Indien|l'Afrique, l'Asie/, france: /France/ };
          for (const l of LEVELS) {
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.variante)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), g = el(q.goal), id = l.id.slice(6), but = texte(g), gras = all(g, 'b').map(texte).at(-1), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cles = (q.options || []).map((o) => o.key), dit = (x) => { const e = el(x.html); return x.say || texte(e.querySelector('small') || e); }, bonne = q.options && !q.order && dit(q.options.find((o) => o.correct));
                if (q.options && !q.order && (q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer || new Set(cles).size !== cles.length || new Set(q.options.map(dit)).size !== cles.length)) bad('réponses');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                if (q.touch && q.tous && (touches.length !== 3 || faux.length !== 3 || new Set(noms(parts)).size !== 6)) bad('à toucher');
                const cas = (T) => T[Object.keys(T).find((x) => but.includes(x))], nom = (x) => x.getAttribute('aria-label');
                if (q.touch && (touches.length !== 1 || !faux.length)) bad('à toucher');
                if (id === 'journee') { const T = ORDRE.find((x) => q.order.every((y) => x.includes(y))), rangs = q.order.map((x) => T?.indexOf(x)); if (!T || rangs.some((x, i) => i && x <= rangs[i - 1]) || all(s, '.cp-cases b').length !== q.order.length || cles.length !== q.order.length) bad('ordre'); }
                else if (id === 'famille') { if (parts.length !== 8 || LIEN[gras] !== texte(touches[0].querySelector('small'))) bad('famille'); }
                else if (id === 'classe') {
                  const l = [...s.firstChild.children], i = l.findIndex((x) => x.matches('span')), d = { 'à gauche': -1, 'à droite': 1, 'au-dessus': -3, 'en dessous': 3 }[gras], de = but.split(gras)[1].slice(1, -1).replace(/^du /, 'le ').replace(/^des /, 'les ').replace(/^de /, '');
                  if (l.length !== 9 || new Set(l.map(nom)).size !== 9 || nom(l[i]) !== de || l[i + d] !== touches[0] || (Math.abs(d) === 1 && Math.floor(i / 3) !== Math.floor((i + d) / 3))) bad('plan de la classe');
                }
                else if (id === 'trajet') {
                  const l = [...s.firstChild.children]; let i = l.findIndex((x) => x.matches('span')), x = i % 4, y = (i - x) / 4;
                  for (const [, k, vers] of but.matchAll(/de (\\d) cases? vers (la droite|la gauche|le bas|le haut)/g)) { x += { 'la droite': +k, 'la gauche': -k }[vers] || 0; y += { 'le bas': +k, 'le haut': -k }[vers] || 0; }
                  if (l.length !== 16 || x < 0 || x > 3 || y < 0 || y > 3 || l[y * 4 + x] !== touches[0] || new Set(parts.map(nom)).size !== parts.length) bad('trajet');
                }
                else if (id === 'vue') { const e = q.options.find((o) => o.correct); if (/dessus d/.test(but) ? !e.html.includes('dessus') || q.options.some((o) => !o.html.includes('dessus')) || !texte(el(q.good.html)).includes(but.match(/dessus (?:du|de) ?(?:la |l')?(\\p{L}+)/u)[1]) : !texte(el(q.good.html)).includes(bonne)) bad('vu d\\'en haut'); }
                else if (id === 'survol') { if (terre(s) !== (q.answer === 'terre')) bad('terre ou mer'); }
                else if (q.touch) { if (!CARTE[q.answer].test(but) || CARTE[q.answer].test(nom(touches[0])) === false) bad('carte'); }
                else if (cas(COURS[id]) !== bonne) bad('cours');
                const aides = q.order ? q.order.map((_, i) => q.hint(null, i)) : (q.touch ? faux.map((x) => x.dataset.part) : cles.filter((x) => x !== q.answer)).map((x) => q.hint(x));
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
