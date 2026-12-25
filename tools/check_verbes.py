"""Jardin des Verbes (CE2) : vérifie des formes conjuguées connues, puis 300 manches par niveau
(2 à 4 réponses toutes différentes, une seule juste, aucun « undefined »).
Usage : uv run --with playwright python tools/check_verbes.py  (serveur local lancé sur le port 8765)"""
import asyncio
from playwright.async_api import async_playwright

# verbe, temps, personne (0 je … 5 ils), genre, forme attendue
KNOWN = [
    ('être', 'present', 3, 'm', 'sommes'), ('être', 'futur', 0, 'm', 'serai'), ('être', 'imparfait', 3, 'm', 'étions'),
    ('avoir', 'passe-compose', 0, 'm', 'ai eu'), ('aller', 'futur', 5, 'm', 'iront'), ('aller', 'passe-compose', 2, 'f', 'est allée'),
    ('aller', 'passe-compose', 3, '?', 'sommes allé(e)s'), ('faire', 'present', 4, 'm', 'faites'), ('dire', 'present', 4, 'm', 'dites'),
    ('faire', 'imparfait', 5, 'm', 'faisaient'), ('voir', 'imparfait', 3, 'm', 'voyions'), ('voir', 'futur', 1, 'm', 'verras'),
    ('venir', 'present', 5, 'm', 'viennent'), ('venir', 'passe-compose', 5, 'f', 'sont venues'), ('prendre', 'passe-compose', 2, 'm', 'a pris'),
    ('pouvoir', 'futur', 0, 'm', 'pourrai'), ('vouloir', 'present', 5, 'm', 'veulent'), ('partir', 'futur', 3, 'm', 'partirons'),
    ('chanter', 'present', 5, 'm', 'chantent'), ('jouer', 'futur', 0, 'm', 'jouerai'), ('écouter', 'imparfait', 4, 'm', 'écoutiez'),
    ('danser', 'passe-compose', 5, 'f', 'ont dansé'),
]

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async (known) => {
          const { LEVELS, form, table } = await import('./js/ce2/verbes.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          for (const [v, t, k, g, want] of known) if (form(v, t, k, g) !== want) pb.push(['forme', v, t, k, form(v, t, k, g), 'au lieu de', want]);
          if (!table('avoir', 'present').includes("j'<b>ai</b>")) pb.push(['tableau : j\\'ai']);
          const bad = (l, why, q) => pb.push([l.id, why, q.stage, JSON.stringify(q.options.map(o => o.key))]);
          for (const l of LEVELS) for (let k = 0; k < 300; k++) for (const q of makeRound(l)) {
            n++;
            const keys = q.options.map(o => o.key);
            if (keys.length < 2 || keys.length > 4) bad(l, 'nombre de réponses', q);
            if (new Set(keys).size !== keys.length) bad(l, 'réponses en double', q);
            if (q.options.filter(o => o.correct).length !== 1 || !q.options.find(o => o.correct && o.key === q.answer)) bad(l, 'bonne réponse', q);
            if (!q.goal || !q.good?.html || !q.hint(keys.find(x => x !== q.answer)).html) bad(l, 'texte manquant', q);
            if (/undefined|NaN|null/.test(q.goal + q.stage + q.good.html + q.hint(keys.find(x => x !== q.answer)).html)) bad(l, 'undefined', q);
            const txt = [q.say, q.goal, q.stage, q.good.html, q.good.say, q.hint(keys.find(x => x !== q.answer)).html].join(' ').replace(/<[^>]+>/g, '');
            if (/(^|[^\\p{L}])([ljd]'[bcdfgjklmnpqrstvwxz]|(au|le|la|du|de) [aeiouéèêh])/iu.test(txt)) bad(l, 'élision (l\\'futur, au imparfait…)', q);
            if (q.fill !== undefined && (q.stage.match(/class="blank"/g) || []).length !== 1) bad(l, 'un seul trou', q);
          }
          return [LEVELS.length + ' niveaux, ' + n + ' questions testées', pb.length + ' problèmes', ...pb.slice(0, 10).map(x => x.join(' | '))];
        }""", KNOWN)
        for line in r: print(line)
        await b.close()
        assert '0 problèmes' in r
asyncio.run(main())
