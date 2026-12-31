"""Fabrique beaucoup de questions de la Mare aux Découvertes et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_sciences.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/sciences.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(',');
          const VIES = ['la graine,le germe,la plante,la fleur,le fruit', 'les œufs,le têtard,les pattes poussent,la grenouille', 'les œufs,la chenille,la chrysalide,le papillon', "l'œuf,l'œuf éclot,le poussin,la poule"].map(mots);
          const ADULTE = { 'la chenille': 'un papillon', 'le têtard': 'une grenouille', "l'asticot": 'une mouche', 'le poussin': 'une poule', "l'agneau": 'un mouton', 'le marcassin': 'un sanglier', 'le poulain': 'un cheval', 'le faon': 'un cerf', 'le louveteau': 'un loup', 'le caneton': 'un canard', 'le chevreau': 'une chèvre', 'le lapereau': 'un lapin', "l'aiglon": 'un aigle' };
          const VEGETAL = mots('herbe,foin,maïs,carottes,trèfle,salade,feuilles,jeunes pousses,fruits,glands,baies,graines'), ANIMAL = mots('sangliers,cerfs,lapins,souris,grenouilles,petits oiseaux,mouches,vers,escargots,zèbres,buffles,poissons');
          const MANGE = { criquet: 'herbe', grenouille: 'criquet', serpent: 'grenouille souris', chenille: 'feuille', oiseau: 'chenille araignée escargot', aigle: 'oiseau serpent', lapin: 'herbe', renard: 'lapin', souris: 'blé', chouette: 'souris', escargot: 'salade feuille', hérisson: 'escargot', blaireau: 'hérisson', papillon: 'fleur', araignée: 'papillon', sanglier: 'gland', loup: 'sanglier', zèbre: 'herbe', lion: 'zèbre' };
          const FAIT = { volent: "la chauve-souris,le papillon,la chouette,l'abeille,l'aigle", nagent: 'le poisson,le manchot,le dauphin,le requin,la baleine,le serpent,la grenouille', rampent: "le serpent,l'escargot,le ver de terre", sautent: 'le kangourou,la grenouille,le lapin' };
          const ETAT = { solide: "le glaçon,le caillou,la clé,la bûche,la cuillère", liquide: "le lait,l'eau,le jus de fruits,la pluie", gaz: "l'air du ballon,le vent,l'air de la bulle,l'air du pneu" };
          const COEUR = { 70: 'il dort,il lit,il se repose', 100: 'il marche,il balaie', 150: 'il court,il nage vite,il pédale fort' };
          const OU = { "dans l'eau": 'des nageoires,une queue plate', "dans l'air": 'de grandes ailes,quatre ailes,des ailes fines', 'sur la terre': 'quatre sabots,de grosses pattes,des pattes fines' };
          for (const l of LEVELS) {
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.variante)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), id = l.id.slice(7), but = texte(el(q.goal)), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cases = all(s, '.cp-cases b'), order = q.order || [], cles = (q.options || []).map((o) => o.key), dit = (k) => { const x = el(q.options.find((o) => o.key === k).html); return texte(x.querySelector('small') || x); };
                if (cases.length !== order.length || cases.some((c, i) => +c.dataset.i !== i && order.length > 1 && !cases.some((d) => +d.dataset.i === i))) bad('cases');
                if (new Set(cles).size !== cles.length || order.some((x) => !cles.includes(x))) bad('choix ' + cles);
                if (q.options && !q.order && q.options.filter((o) => o.correct).length !== 1) bad('une seule bonne réponse');
                if (q.options && new Set(q.options.map((o) => o.html)).size !== cles.length) bad('réponses en double');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                if (q.touch && (touches.length !== (q.tous ? 3 : 1) || new Set(parts.map((x) => x.innerHTML)).size !== parts.length)) bad('à toucher');
                cases.forEach((c) => { c.textContent = dit(order[c.dataset.i]); });
                const L = all(s, 'li').map((x) => texte(x.querySelector('b, small')));
                if (['graine', 'oeuf'].includes(id) && !VIES.some((v) => v.join() === L.join())) bad('ordre ' + L);
                if (id === 'petits' && ADULTE[texte(el(q.goal).querySelector('b'))] !== dit(order[0])) bad('adulte');
                if (id === 'petits' && /début de son nom/.test(q.hint(cles[0], 0).html)) { const debut = (x) => x.normalize('NFD').replace(/\\p{M}/gu, '').replace(/^(une? |le |la |l')/, '').slice(0, 3), petit = texte(el(q.goal).querySelector('b'));  // un seul adulte commence comme lui
                  if (cles.filter((x) => debut(dit(x)) === debut(petit)).length !== 1) bad('indice : ' + cles.map(dit)); }
                if (id === 'menu') { const M = all(s, 'p small').map(texte), v = M.filter((x) => VEGETAL.includes(x)).length, a = M.filter((x) => ANIMAL.includes(x)).length;
                  if (v + a !== M.length || q.answer !== (!a ? 'herbivore' : !v ? 'carnivore' : 'omnivore')) bad('régime ' + M); }
                if (['chaine', 'disparait'].includes(id)) { const C = L.map((x) => x.replace(/^(\\S+?)[sx]$/, (t, m) => (MANGE[m] || m === 'feuille' ? m : t))); if (C.slice(1).some((x, i) => !MANGE[x]?.split(' ').includes(C[i]))) bad('chaîne ' + C); }
                if (id === 'chaine') { const vus = [], P = (q.options.map((o) => dit(o.key)));  // un seul ordre possible
                  const suite = (c) => { if (c.length === P.length) return vus.push(c.join()); P.filter((x) => !c.includes(x) && (!c.length || MANGE[x]?.split(' ').includes(c.at(-1)))).forEach((x) => suite([...c, x])); };
                  suite([]); if (vus.length !== 1) bad('ordres possibles : ' + vus.join(' / ')); }
                if (id === 'disparait') { const li = all(s, 'li'), i = li.findIndex((x) => x.querySelector('.est-parti')), nom = dit('plus').replace(/.* (?:de |d')/, ''), j = L.indexOf(nom); if (Math.abs(i - j) !== 1 || q.answer !== (i > j ? 'plus' : 'moins')) bad('disparu ' + L[i] + ' / ' + nom); }
                if (id === 'bouger') { const F = FAIT[but.match(/qui (\\w+)/)[1]].split(','); if (touches.some((x) => !F.includes(texte(x.querySelector('small')))) || faux.some((x) => F.includes(texte(x.querySelector('small'))))) bad('animal'); }
                if (['etats', 'coeur', 'organe'].includes(id) && order.length) { const T = { etats: ETAT, coeur: COEUR, organe: OU }[id]; all(s, 'li').forEach((x, i) => { if (!T[order[i]].split(',').includes(texte(x.querySelector('small')))) bad('plateau ' + texte(x)); }); }
                if (id === 'allumee') { const ferme = (x) => !/M14 42|M69 78/.test(x.innerHTML) && (!/M106 40/.test(x.innerHTML) || /M106 62V40/.test(x.innerHTML)); if (!ferme(touches[0]) || faux.some(ferme)) bad('circuit'); }
                if (id === 'conduit' && q.images) { const M = cles.filter((x) => /métal|acier|monnaie/.test(x)), allume = !s.querySelector('.est-eteint'); if (M.length !== (allume ? 1 : 3) || M.includes(q.answer) !== allume) bad('métal'); }
                const aides = q.touch ? faux.map((x) => q.hint(x.dataset.part).html) : q.order ? q.order.map((_, i) => q.hint(cles[0], i).html) : cles.filter((x) => x !== q.answer).map((x) => q.hint(x).html);
                const tout = [q.goal, q.stage, q.good.html, ...aides, ...(q.options || []).map((o) => o.html)].map((x) => texte(el(x))).join(' ');
                if (aides.some((x) => !x) || /undefined|NaN|null|\\[object/.test(tout) || COLLE.test(tout)) bad('texte ' + tout.slice(Math.max(0, tout.search(COLLE) - 15)).slice(0, 40));
              }
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12)];
        }""")
        for line in r: print(line)
        await b.close()
        assert r[1].startswith('0 '), r
asyncio.run(main())
