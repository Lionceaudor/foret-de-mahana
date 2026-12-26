"""Fabrique beaucoup de questions de la Croisière des Dauphins et retrouve chaque réponse dans ce que dit la voix.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_croisiere.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS } = await import('./js/anglais/croisiere.js'), { makeRound } = await import('./js/cp/game.js'), { parts, voiceFile, plain } = await import('./js/anglais/voice.js');
          const pb = new Set(), fichiers = new Set(); let n = 0;
          const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html }), all = (e, s) => [...e.querySelectorAll(s)], texte = (e) => e.textContent.replace(/\\u00a0/g, ' ');
          const lire = (t, lang = 'fr') => parts(plain(t), lang).forEach(([s, x]) => fichiers.add(voiceFile(s, x)));
          const dessin = (e) => { const x = e.querySelector('svg.gateau, .pic-emoji'); return x ? x.innerHTML : e.innerHTML; }; // l'image d'une réponse, sans sa taille
          const N = { three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }, fini = (x) => x.replace(/[.!?]+$/, '');
          for (const l of LEVELS) {
            const id = l.id.slice(9);
            // La leçon : ce que dit chaque image
            const lecon = Object.fromEntries(all(el(l.vocab()), '[data-say]').map((x) => { lire(x.dataset.say, x.dataset.lang); return [fini(x.dataset.say.slice(1)), dessin(x.querySelector('.vocab__pic'))]; }));
            [l.sayIntro, l.title].forEach((t) => lire(t)); (l.words || []).forEach((w) => lire(w.en, 'en'));
            if (!l.make) continue;
            for (let k = 0; k < 100; k++) {
              const R = makeRound(l);
              if (new Set(R.map((q) => q.goal + q.stage + q.say)).size !== 8) pb.add(l.id + ' : question répétée');
              for (const q of R) {
                n++;
                const s = el(q.stage), dit = q.audio.replaceAll('|', '').replaceAll('~', ' ').trim(), bad = (why) => pb.add([l.id, why, q.goal, dit, q.answer].join(' | '));
                const options = q.options || [], bon = options.find((o) => o.correct), image = bon && dessin(el(bon.html)), cles = options.map((o) => o.key), touche = all(s, '[data-part]');
                const aides = q.touch ? touche.map((x) => x.dataset.part).filter((x) => x !== 'oui' && x !== q.answer).map((x) => q.hint(x)) : q.order ? q.order.map((_, i) => q.hint(null, i)) : options.filter((o) => !o.correct).map((o) => q.hint(o.key));
                [q.say, q.audio, q.good.say, ...aides.map((a) => a.say)].forEach((t) => lire(t));
                if (q.optSay) options.forEach((o) => { lire(o.say); if (texte(el(o.html)) !== o.say.slice(1)) bad('réponse mal lue'); });
                if (!q.say.endsWith(q.audio) || texte(s.querySelector('.parole [lang]')) !== dit) bad('bulle');
                if (new Set(options.map((o) => o.html)).size !== options.length || new Set(cles).size !== cles.length) bad('réponses en double');
                if (!q.touch && !q.order && options.filter((o) => o.correct).length !== 1) bad('une seule bonne réponse');
                if (q.touch && all(s, `[data-part="${q.answer}"]`).length !== (q.tous ? 2 : 1)) bad('à toucher');
                if (['saluer', 'humeur', 'capitaine'].includes(id) && lecon[fini(dit)] !== image) bad('image');
                if (id === 'saluer' && [['👋', '👣'], ['👋', '🌅']].some((L) => L.every((e) => options.some((o) => o.html.includes(e))))) bad('images trop proches');
                if (id === 'nom' && !dit.endsWith(` ${q.answer[0].toUpperCase()}${q.answer.slice(1)}.`)) bad('nom');
                if (id === 'animaux' && lecon[dit.match(/an? (\\w+)\\.$/)[1]] !== image) bad('animal');
                if (id === 'taille' && (bon.key !== dit || !bon.html.includes(`est-${dit.split(' ')[1]}"`) || new Set(options.map((o) => o.key.split(' ')[2])).size !== 2)) bad('taille');
                if (id === 'brume' && (lecon[dit.match(/an? (\\w+)\\?$/)[1]] === s.querySelector('.brume').innerHTML) !== (q.answer === 'oui')) bad('forme');
                if (id === 'photo' && !touche.find((x) => x.dataset.part === dit.match(/(\\w+)\\.$/)[1])?.textContent.includes(lecon[q.answer])) bad('personne');
                if (id === 'qui' && lecon[fini(q.answer)] !== s.querySelector('.portrait').innerHTML) bad('personne');
                if (id === 'age' && el(bon.html).querySelectorAll('[fill="#ffb21e"]').length !== N[dit.match(/(\\w+)\\.$/)[1]]) bad('bougies');
                if (id === 'aimer') all(s, 'li').forEach((x, i) => { const m = Object.keys(lecon).find((k) => lecon[k] === dessin(x)); if (!dit.includes(q.order[i] === '💚' ? `I like ${m}.` : `I don't like ${m}.`)) bad('goût ' + m); });
                if (id === 'boite') touche.forEach((x) => { const m = x.querySelector('small').textContent; if (new RegExp(` an? ${m}\\\\b`).test(dit) !== (x.dataset.part === 'oui')) bad('aliment ' + m); });
                if (id === 'do') { const L = all(s, '.carte .pic-emoji').map(texte); if ((L[0] === '😋') !== (q.answer === 'Yes, I do.') || lecon[dit.match(/like (.+)\\?$/)[1]] !== L[1]) bad('goût'); }
                if (aides.some((a) => !a.html) || /undefined|NaN|null|[|~\\[\\]]/.test([q.goal, q.stage, q.good.html, ...aides.map((a) => a.html)].map((x) => texte(el(x))).join(' '))) bad('texte');
              }
            }
          }
          // Chaque texte lu a son fichier audio
          const manque = (await Promise.all([...fichiers].map(async (f) => ((await fetch(f, { method: 'HEAD' })).ok ? 0 : f)))).filter(Boolean);
          return [n + ' questions jouées, ' + fichiers.size + ' voix', manque.length + ' voix manquantes', pb.size + ' problèmes', ...[...pb].slice(0, 12)];
        }""")
        for line in r: print(line)
        await b.close()
        assert r[1][0] == r[2][0] == '0', r
asyncio.run(main())
