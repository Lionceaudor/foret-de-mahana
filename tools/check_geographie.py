"""Fabrique beaucoup de questions du Voyage des Cigognes et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_geographie.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/geographie.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => { const d = Object.assign(document.createElement('div'), { innerHTML: html }); document.body.append(d); return d; }, all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          // Le nom, ou un mot de l'indice, donne le lieu à toucher
          const LIEUX = {
            continent: { "l'Europe": 'europe', "l'Afrique": 'afrique', "l'Asie": 'asie', "l'Amérique": 'amerique', "l'Océanie": 'oceanie', "l'Antarctique": 'antarctique', France: 'europe', Sahara: 'afrique', Chine: 'asie', Canada: 'amerique', kangourous: 'oceanie', glace: 'antarctique' },
            ocean: { Pacifique: 'pacifique', Atlantique: 'atlantique', Indien: 'indien', Arctique: 'arctique', Austral: 'austral', 'plus grand': 'pacifique', "entre l'Amérique": 'atlantique', "entre l'Afrique": 'indien', 'pôle Nord': 'arctique', "l'Antarctique": 'austral' },
            europe: { Hexagone: 'france', 'sud-ouest': 'espagne', botte: 'italie', Rhin: 'allemagne', 'au nord': 'belgique', montagnes: 'suisse', Manche: 'royaume', Atlantique: 'portugal', 'la France.': 'france', "l'Espagne.": 'espagne', "l'Italie.": 'italie', "l'Allemagne.": 'allemagne', 'la Belgique': 'belgique', 'la Suisse': 'suisse', 'Royaume-Uni': 'royaume', 'le Portugal': 'portugal' },
            fleuve: { Seine: 'seine', Loire: 'loire', Garonne: 'garonne', Rhône: 'rhone', Rhin: 'rhin', Paris: 'seine', long: 'loire', Toulouse: 'garonne', Lyon: 'rhone', Allemagne: 'rhin' },
            montagne: { 'les Alpes.': 'alpes', Pyrénées: 'pyrenees', Massif: 'central', 'le Jura': 'jura', Vosges: 'vosges', 'mont Blanc': 'alpes', Espagne: 'pyrenees', volcans: 'central', Suisse: 'jura', Alsace: 'vosges' },
            ville: { capitale: 'paris', port: 'marseille', Rhône: 'lyon', avions: 'toulouse', Italie: 'nice', Loire: 'nantes', Rhin: 'strasbourg', 'sud-ouest': 'bordeaux', Belgique: 'lille', Paris: 'paris', Marseille: 'marseille', Lyon: 'lyon', Toulouse: 'toulouse', Nice: 'nice', Nantes: 'nantes', Strasbourg: 'strasbourg', Bordeaux: 'bordeaux', Lille: 'lille' },
          };
          const OU = { plage: 'le littoral', tramway: 'la ville', champ: 'la campagne', sommets: 'la montagne', église: 'le village', port: 'le littoral', magasins: 'la ville', vaches: 'la campagne', lacets: 'la montagne', habitants: 'le village' };
          const CHOSES = { 'en ville': "l'immeuble,le métro,le tramway,le grand magasin", 'à la campagne': 'le tracteur,le champ de blé,le troupeau de vaches,le poulailler', 'au bord de la mer': 'la plage,le port,le coquillage,le crabe', 'à la montagne': 'la piste de ski,le téléphérique,le sommet enneigé,le bouquetin' };
          const VIVRE = { pêcheur: 'sur le littoral', agriculteur: 'à la campagne', ski: 'à la montagne', immeubles: 'pour loger beaucoup de monde', déplace: 'en métro, en bus ou à pied', toits: 'pour que la neige glisse', phare: 'à guider les bateaux la nuit', maisons: 'la banlieue', commune: 'le maire' };
          const PAS = { nord: -4, sud: 4, est: 1, ouest: -1 };
          // Le milieu d'une partie de la carte, pour comparer deux lieux
          const milieu = (s, k, sel = '') => { const r = s.querySelector(`[data-part="${k}"] ${sel}`).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
          for (const l of LEVELS) {
            const id = l.id.slice(7);
            for (let k = 0; k < (LIEUX[id] ? 20 : 100); k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.variante)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), g = el(q.goal), but = texte(g), gras = all(g, 'b').map(texte), bad = (why) => pb.add([l.id, why, but, q.answer].join(' | '));
                const cles = (q.options || []).map((o) => o.key), dit = (o) => { const e = el(o.html), t = texte(e.querySelector('small') || e); e.remove(); return t; }, bonne = q.options && dit(q.options.find((o) => o.correct));
                if (q.options && (new Set(cles).size !== cles.length || q.options.filter((o) => o.correct).length !== 1 || q.options.find((o) => o.correct).key !== q.answer)) bad('réponses');
                const parts = all(s, '[data-part]'), touches = parts.filter((x) => x.dataset.part === q.answer), faux = parts.filter((x) => x.dataset.part !== q.answer);
                if (q.touch && !q.tous && (touches.length !== 1 || new Set(parts.map((x) => x.dataset.part)).size !== parts.length)) bad('à toucher');
                const cas = (T) => T[Object.keys(T).find((x) => but.includes(x))];
                if (LIEUX[id] && cas(LIEUX[id]) !== q.answer) bad('lieu');
                if (id === 'legende') { const li = all(s, '.legendes li').find((x) => texte(x) === gras[0]); if (li?.querySelector('svg').innerHTML !== touches[0].querySelector('svg').innerHTML || all(s, '.legendes li').length !== parts.length) bad('légende'); }
                if (id === 'orienter') { const d = q.touch ? gras[0].replace(/^(l'|le )/, '') : q.answer, e = s.querySelector('.au-' + d); if (d !== q.answer || !q.touch && texte(e.querySelector('small')) !== gras[0]) bad('direction'); }
                if (id === 'trajet') { const cases = all(s, '.quadrillage > *'), i = cases.findIndex((x) => x.tagName === 'SPAN'), pas = [...but.matchAll(/(\\d) cases? vers (?:l'|le )(\\p{L}+)/gu)], col = pas.find((x) => /est/.test(x[2])), fin = i + pas.reduce((t, x) => t + x[1] * PAS[x[2]], 0), c = i % 4 + col[1] * PAS[col[2]];
                  if (pas.length !== 2 || cases.length !== 16 || c < 0 || c > 3 || cases[fin]?.dataset.part !== q.answer) bad('trajet'); }
                if (id === 'paysage' && cas(OU) !== bonne) bad('paysage');
                if (id === 'vivre' && cas(VIVRE) !== bonne) bad('vivre');
                if (id === 'trouver') { const T = mots(CHOSES[gras[1]]); if (touches.length !== 3 || faux.length !== 3 || !noms(touches).every((x) => T.includes(x)) || noms(faux).some((x) => T.includes(x))) bad('choses'); }
                if (k === 0 && id === 'ville') { const m = (x) => milieu(s, x, '.bouee'); if (!(m('lille')[1] < m('paris')[1] && m('paris')[1] < m('lyon')[1] && m('lyon')[1] < m('marseille')[1] && m('nantes')[0] < m('paris')[0] && m('strasbourg')[0] > m('lyon')[0] && m('nice')[0] > m('marseille')[0] && m('bordeaux')[0] < m('toulouse')[0])) bad('carte'); }
                if (k === 0 && id === 'europe') { const m = (x) => milieu(s, x); if (!(m('portugal')[0] < m('espagne')[0] && m('espagne')[1] > m('france')[1] && m('belgique')[1] < m('suisse')[1] && m('suisse')[0] > m('france')[0] && m('italie')[1] > m('suisse')[1] && m('allemagne')[0] > m('belgique')[0] && m('royaume')[1] < m('france')[1])) bad('carte'); }
                const aides = (q.touch ? faux.map((x) => x.dataset.part) : cles.filter((x) => x !== q.answer)).map((x) => q.hint(x).html);
                const tout = [but, texte(s), ...[q.good.html, ...aides, ...(q.options || []).map((o) => o.html)].map((x) => { const e = el(x), t = texte(e); e.remove(); return t; })].join(' / ');
                if (aides.some((x) => !x) || /undefined|NaN|null|\\[object/.test(tout + q.stage) || COLLE.test(tout)) bad('texte ' + tout.slice(Math.max(0, tout.search(COLLE) - 15)).slice(0, 40));
                s.remove(); g.remove();
              }
            }
          }
          return [n + ' questions jouées', pb.size + ' problèmes', ...[...pb].slice(0, 12)];
        }""")
        print(*r, sep='\n'); await b.close()
        assert r[1] == '0 problèmes', r[1]

asyncio.run(main())
