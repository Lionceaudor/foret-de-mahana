"""Fabrique beaucoup de questions de la Caverne aux Souvenirs et retrouve chaque réponse à partir de ce qui est à l'écran.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_histoire.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/ce2/histoire.js'), { makeRound } = await import('./js/cp/game.js');
          const pb = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/[\\u00a0]/g, ' ').replace(/\\u00ad/g, '').trim();
          const COLLE = /(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au) [aeiouéèêœ])/iu; // « de le », « la eau »
          const mots = (t) => t.split(','), noms = (l) => l.map((x) => texte(x.querySelector('small')));
          const ORDRES = ['à pied,à cheval,en train,en avion', "le feu,la bougie,l'ampoule", "la plume,le stylo,l'ordinateur", "la hutte,le château fort,l'immeuble", 'la radio,la cassette,le téléphone', 'la lettre,le téléphone fixe,le portable', "le tableau,l'appareil photo,le téléphone", 'la pirogue,le voilier,le paquebot', 'le soleil,le sablier,la montre'];
          const PERIODES = ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine'];
          const DATE = { 'Les grottes peintes': 0, 'La chasse au mammouth': 0, 'Vercingétorix': 1, 'Les thermes romains': 1, 'Les châteaux forts': 2, 'Les chevaliers': 2, 'La Joconde de Léonard de Vinci': 3, 'Louis XIV et Versailles': 3, 'La tour Eiffel': 4, 'La fusée': 4 };
          const TOUCHER = { nomades: "le feu,l'arc,des baies,la pierre taillée,le mammouth,le poisson pêché,l'aiguille en os", grottes: 'le taureau,le cheval,le cerf,le bouquetin,le bison' };
          const VILLAGE = /sèment|élèvent|construisent|fabriquent|tissent|gardent/, NOMADE = /suivent|replient|cueillent|chassent/;
          // Les questions de cours : la bonne réponse, d'après un mot de la question
          const COURS = {
            nomades: { nomade: "qui change souvent d'endroit", mangeaient: "ce qu'ils chassaient et cueillaient", feu: 'à cuire, chauffer et éclairer', outils: 'en pierre, en os et en bois' },
            grottes: { 'à Lascaux': 'des animaux', peignaient: 'des poudres de terre et du charbon', voyaient: 'avec des lampes à graisse', main: 'en soufflant la couleur autour', 'se trouve': 'en France', '1940': 'quatre jeunes', 'visite-t-on': 'notre souffle abîme les peintures' },
            gaulois: { réuni: 'Vercingétorix', commandait: 'Jules César', gagné: 'les Gaulois', perdu: 'à Alésia', devenue: "une partie de l'Empire romain", formaient: 'beaucoup de peuples différents', objet: 'le tonneau', maisons: 'en bois, en terre et en paille' },
            monuments: { laver: 'les thermes', "l'eau en ville": "l'aqueduc", gladiateurs: 'les arènes', dieux: 'le temple', chars: 'la voie romaine', 'pont du Gard': "l'aqueduc", Colisée: 'les arènes', piscine: 'les thermes', 'Maison carrée': 'le temple', relie: 'la voie romaine' },
            gallo: { langue: 'le latin', 'gallo-romain': 'à la fois gaulois et romain', libre: 'les esclaves', Paris: 'Lutèce', sol: 'avec des mosaïques', écrire: 'sur une tablette de cire', portaient: 'une toge', campagne: 'de grandes fermes, les villas' },
            sacre: { 'un sacre': 'on devient roi', ville: 'à Reims', 'après la mort': 'son fils aîné', armure: 'le chevalier', cultive: 'les paysans', recopie: 'les moines', monuments: 'les cathédrales', possède: 'le seigneur' },
            rois: { baptiser: 'Clovis', empereur: 'Charlemagne', '987': 'Hugues Capet', Angleterre: "Aliénor d'Aquitaine", 'Mère de Saint Louis': 'Blanche de Castille', chêne: 'Saint Louis', Louvre: 'Philippe Auguste', Orléans: "Jeanne d'Arc" },
          };
          const FORT = { donjon: 'donjon', 'pont-levis': 'pont', douves: 'douves', remparts: 'remparts', guet: 'tour', 'vit le seigneur': 'donjon', relève: 'pont', 'son eau': 'douves', 'entoure tout': 'remparts', surveille: 'tour' };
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
                if (id === 'ancien' && (!ORDRES.includes(q.order.join()) || all(s, '.cp-cases b').length !== q.order.length)) bad('ordre');
                else if (id === 'siecles') { const an = texte(s); if (/\\d/.test(an) ? Math.ceil(an / 100) !== parseInt(bonne) : Math.min(...cles) !== +q.answer) bad('siècle ' + an); }
                else if (id === 'periode') { const f = all(s, '.frise li').map((x) => texte(x.querySelector('small') || x)), i = f.length ? f.findIndex((x) => x === '?') : DATE[but.split(', c')[0]]; if (PERIODES[i] !== bonne || f.some((x, j) => j !== i && x !== PERIODES[j])) bad('période'); }
                else if (id === 'chateau') { if (parts.length !== 5 || touches.length !== 1 || cas(FORT) !== q.answer) bad('château'); }
                else if (id === 'villages') { if (VILLAGE.test(but) === NOMADE.test(but) || bonne !== (VILLAGE.test(but) ? 'les premiers villageois' : 'les nomades')) bad('village'); }
                else if (q.tous) { const T = mots(TOUCHER[id]); if (touches.length !== 3 || faux.length !== 3 || new Set(noms(parts)).size !== 6 || !noms(touches).every((x) => T.includes(x)) || noms(faux).some((x) => T.includes(x))) bad('à toucher'); }
                else if (id !== 'ancien' && cas(COURS[id]) !== bonne) bad('cours');
                const aides = q.touch ? faux.map((x) => q.hint(x.dataset.part).html) : q.order ? q.order.map((_, i) => q.hint(cles[0], i).html) : cles.filter((x) => x !== q.answer).map((x) => q.hint(x).html);
                if (id === 'ancien' && aides.some((x) => /inventé/.test(x))) bad('le soleil, le feu, la marche : personne ne les a inventés');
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
