"""Fabrique beaucoup de questions du Bus Rouge et vérifie que chaque réponse correspond à ce que dit la voix.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_bus.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/anglais/bus.js'), { makeRound } = await import('./js/cp/game.js'), { parts, voiceFile, plain } = await import('./js/anglais/voice.js');
          const pb = new Set(), vues = {}, sons = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ');
          const J = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], N = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
          const T = { '☀️': 'sunny', '🌧️': 'raining', '💨': 'windy', '❄️': 'snowing', '☁️': 'cloudy', '⛈️': 'stormy' };
          for (const l of LEVELS) {
            // Le vocabulaire de la leçon : [anglais, image]
            const lecon = el(l.vocab()), mots = Object.fromEntries(all(lecon, '.vocab__item').map((x) => [x.querySelector('b').textContent, x.querySelector('.pic-emoji')?.textContent]));
            all(lecon, '[data-say]').forEach((x) => sons.add(x.dataset.say));
            for (let k = 0; k < 150; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), id = l.id.slice(7), dit = (q.dit || '').replaceAll('|', ''), bad = (why) => pb.add([l.id, why, texte(el(q.goal)), dit, q.answer].join(' | '));
                [q.dit, q.apres].forEach((t) => t && sons.add(t));
                const bouton = s.querySelector('.parole');
                if (q.dit && (bouton?.dataset.say !== q.dit || texte(bouton.querySelector('[lang]')) !== dit)) bad('bulle');
                const cases = all(s, '.cp-cases b').sort((x, y) => x.dataset.i - y.dataset.i), order = q.order || [], cles = (q.options || []).map((o) => o.key);
                if (cases.length !== order.length || cases.some((c, i) => +c.dataset.i !== i)) bad('cases');
                cases.forEach((c, i) => { c.textContent = order[i]; });
                if (new Set(cles).size !== cles.length || order.some((x) => !cles.includes(x))) bad('choix ' + cles);
                if (q.options && !q.order && (q.options.filter((o) => o.correct).length !== 1 || new Set(q.options.map((o) => o.html)).size !== cles.length)) bad('une seule bonne réponse');
                if (q.touch && all(s, `[data-part="${q.answer}"]`).length !== (q.tous ? 3 : 1)) bad('à toucher');
                if (id === 'ticket' && !(dit.includes(` ${order[0]}.`) && dit.endsWith(`I'm ${N[order[1]]}.`))) bad('ticket');
                if (id === 'photo' && ({ mum: 'mother', dad: 'father' }[dit.match(/(\\w+)\\.$/)[1]] || dit.match(/(\\w+)\\.$/)[1]) !== q.answer) bad('personne');
                if (['presenter', 'il-elle'].includes(id)) {
                  if (texte(s.querySelector('.carte p')) !== q.apres) bad('phrase ' + q.apres);
                  if (id === 'presenter' && mots[order[0]] !== s.querySelector('.bus-image').textContent) bad('image');
                  if (id === 'il-elle' && (order[0] === 'She') !== /mother|sister/.test(order[1])) bad('il ou elle');
                }
                if (id === 'sac') all(s, '[data-part]').forEach((x) => { const m = x.querySelector('small').textContent; if (dit.includes(` a ${m}`) && !new RegExp(` a ${m}\\\\b`).test(dit)) return; if (new RegExp(` a ${m}\\\\b`).test(dit) !== (x.dataset.part === 'oui')) bad('objet ' + m); });
                if (id === 'ou') { const bon = el(q.options.find((o) => o.correct).html).firstChild; if (!dit.includes(` ${bon.className.split('--')[1]} the `)) bad('place'); }
                if (id === 'semaine') { const L = all(s, 'li').map((x) => texte(x)); if (L.some((x, i) => i && J.indexOf(x) !== (J.indexOf(L[i - 1]) + 1) % 7) || q.apres !== L.join(', ') + '.') bad('semaine ' + L); }
                if (id === 'demain') { const L = all(s, 'li').map((x) => [...x.children].map(texte)); if (L.some(([, x], i) => i && J.indexOf(x) !== (J.indexOf(L[i - 1][1]) + 1) % 7) || !L.some(([a, x]) => dit.startsWith(a) && dit.endsWith(` ${x}.`))) bad('jours ' + L); }
                if (id === 'meteo') all(s, 'li').forEach((x) => { const [j, t] = [...x.children].map(texte); if (!dit.includes(`On ${j}, it's ${T[t]}.`)) bad('temps ' + j); });
                if (id === 'mois' && dit !== `My birthday is in ${q.answer}.`) bad('mois');
                if (id === 'aimer') { const nom = (e) => Object.keys(mots).find((m) => mots[m] === e), [oui, non] = dit.split(' but '); all(s, 'li').forEach((x) => { const [e, v] = [...x.children].map(texte); if (!(v === '💚' ? oui : non).includes(nom(e))) bad('goût ' + nom(e)); }); }
                if (id === 'do' && (s.querySelector('.bus-image').textContent === '😋') !== (q.answer === 'Yes, I do.')) bad('goût');
                if (id === 'phrase' && order.join(' ').replace(' but', ', but') + '.' !== q.apres.replaceAll('|', '')) bad('ordre');
                const aides = q.touch ? all(s, '[data-part]').map((x) => x.dataset.part).filter((x) => x !== q.answer).map((x) => q.hint(x).html) : (q.order || [0]).map((_, i) => q.hint(cles[0], i).html);
                const tout = [q.goal, q.stage, q.good.html, ...aides].map((x) => texte(el(x))).join(' ');
                if (aides.some((x) => !x) || /undefined|NaN|null|\\|/.test(tout)) bad('texte');
                if (k < 20) vues[l.id + dit + q.answer] ??= [l.id, texte(el(q.goal)), dit, q.answer, aides.map((x) => texte(el(x))).join(' / '), texte(el(q.good.html))].join(' | ');
              }
            }
          }
          // Chaque phrase a son fichier audio
          const fichiers = new Set([...sons].flatMap((t) => parts(plain(t), 'en')).map(([t, x]) => voiceFile(t, x)));
          const manque = (await Promise.all([...fichiers].map(async (f) => ((await fetch(f, { method: 'HEAD' })).ok ? 0 : f)))).filter(Boolean);
          return [n + ' questions jouées, ' + fichiers.size + ' voix', manque.length + ' voix manquantes', pb.size + ' problèmes', ...[...pb].slice(0, 12), ...Object.values(vues)];
        }""")
        for line in r: print(line)
        await b.close()
        assert r[1][0] == r[2][0] == '0', r[:15]
asyncio.run(main())
