"""Fabrique beaucoup de questions de la Ruche des Phrases et vérifie chaque réponse d'après ce qui est affiché.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_phrases.py"""
import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        r = await pg.evaluate("""async () => {
          const { LEVELS, BANQUE, PHRASES, PAROLES, NATURES, ORDRE } = await import('./js/ce2/phrases.js');
          const { makeRound } = await import('./js/cp/game.js');
          const pb = []; let n = 0;
          const txt = (h) => Object.assign(document.createElement('div'), { innerHTML: h }).textContent;

          // Les phrases étiquetées : un seul verbe, un sujet juste avant, une même nature pour un même mot partout
          const DETS = 'le la les un une des ce cette mon ma mes ta son sa'.split(' '), PRON = 'je tu il elle nous vous ils elles'.split(' ');
          const nature = new Map();
          for (const s of BANQUE) {
            const v = s.findIndex((g) => g[0].c === 'v'), mots = s.flat(), nom = mots.map((m) => m.t).join(' ');
            if (v < 1 || mots.filter((m) => m.c === 'v').length !== 1 || 'r' === s[v - 1][0].c) pb.push(['verbe ou sujet', nom]);
            if (!/^[A-ZÉÀ]/.test(mots[0].t)) pb.push(['majuscule', nom]);
            mots.forEach((m, i) => {
              if (m.c && !NATURES[m.c]) pb.push(['étiquette', nom, m.c]);
              const t = m.t.toLowerCase();
              if (m.c && nature.has(t) && nature.get(t) !== m.c) pb.push(['deux natures', t]);
              if (m.c) nature.set(t, m.c);
              if ((m.c === 'd') !== DETS.includes(t) || (m.c === 'p') !== PRON.includes(t)) pb.push(['déterminant ou pronom', nom, t]);
              if (m.c === 'N' ? !/^[A-Z]/.test(m.t) : i && /^[A-Z]/.test(m.t)) pb.push(['nom propre', nom, t]);
            });
          }
          for (const s of ORDRE) if (!/^[A-ZÉÀ].*[.!?]$/.test(s)) pb.push(['ordre', s]);

          const vues = {};
          for (const l of LEVELS) {
            vues[l.id] = new Map();
            for (let i = 0; i < 300; i++) for (const q of makeRound(l)) {
              n++;
              const bad = (why) => pb.push([l.id, why, txt(q.stage), q.answer]);
              if (l.id === 'ce2-gr-paroles') { // les paroles rapportées
                const P = PAROLES.find(([a, d, m]) => txt(q.good.html).includes(m) && txt(q.good.html).startsWith(a)), cite = '«\\u00a0' + P[2] + '\\u00a0»';
                if (q.touch) { const L = [...Object.assign(document.createElement('div'), { innerHTML: q.stage }).querySelectorAll('[data-part]')]; if (L.length !== 3 || L.filter((x) => x.dataset.part === 'paroles').length !== 1 || !L.find((x) => x.dataset.part === 'paroles').textContent.startsWith('«\\u00a0' + P[2].replace(/\\.$/, '')) || !txt(q.goal).includes(P[0])) bad('paroles'); vues[l.id].set(q.goal + ' ' + txt(q.stage), 1); continue; }
                if (q.layout === 'words' ? !q.answer.endsWith(cite) || q.options.some((o) => (o.key.includes(cite)) !== o.correct) : q.answer !== P[0]) bad('paroles');
              }
              const keys = q.options.map((o) => o.key), stage = txt(q.stage), good = txt(q.good.html);
              if (/undefined|null|NaN/.test(q.goal + q.stage + q.good.html + q.options.map((o) => o.html).join(''))) bad('texte');
              const hints = q.order ? q.order.map((k, j) => q.hint(k, j).html) : keys.filter((k) => k !== q.answer).map((k) => q.hint(k).html);
              if (hints.some((h) => !h || /undefined/.test(h))) bad('indice');
              vues[l.id].set(q.goal + ' ' + stage + ' → ' + keys.join(' / ') + ' → ' + good, 1);
              if (q.order) { if (q.order.join(' ') !== q.answer || [...keys].sort().join() !== [...q.order].sort().join()) bad('étiquettes'); continue; }
              if (new Set(keys).size !== keys.length || keys.length < 2) bad('réponses en double');
              const ok = q.options.filter((o) => o.correct);
              if (ok.length !== 1 || ok[0].key !== q.answer) bad('bonne réponse');
              // On relit la nature de chaque mot proposé
              const c = Object.keys(NATURES).find((k) => q.goal.includes('<b>un ' + NATURES[k][0] + '</b>'));
              if (c) keys.forEach((k) => { if ((nature.get(k.toLowerCase()) === c) !== (k === q.answer)) bad('nature de ' + k); });
              const u = q.stage.match(/<u>(.*?)<\\/u>/)?.[1].toLowerCase();
              if (u && NATURES[q.answer] && nature.get(u) !== q.answer) bad('mot souligné');
              if (l.id === 'ce2-gr-point' && !PHRASES[q.answer].some((s) => stage.startsWith(s))) bad('point');
              if (l.id === 'ce2-gr-type' && (q.answer === 'interrogative') !== stage.endsWith('?')) bad('type');
              if (l.id === 'ce2-gr-negation' && !/(^| )(ne |n')\\S+ pas /i.test(q.answer)) bad('négation');
              if (q.good.html.includes('_')) bad('trou resté');
              // On remet la réponse à sa place : il ne reste ni trou ni lettre oubliée, et l'explication dit la même chose
              if (/ecrire|homophones/.test(l.chapter) && l.id !== 'ce2-gr-melange' && !good.startsWith(stage.replace('?', q.answer))) bad('explication');
              if (l.id === 'ce2-gr-son-an' && /[mb]$/.test(q.answer) !== /\\?[mbp]/.test(stage)) bad('m devant m, b, p');
              if (l.id === 'ce2-gr-son-s' && ((q.answer === 'ss') !== /[aeiouy]\\?[aeiou]/.test(stage) && !'cç'.includes(q.answer) || (q.answer === 'ç') && !/\\?[aou]/.test(stage) || (q.answer === 'c') && !/\\?[eéi]/.test(stage))) bad('son s');
              if (l.id === 'ce2-gr-accord') {
                const plusieurs = /^(Les|Mes|Ces|Tes) | et /.test(stage);
                if (/nt$/.test(q.answer) !== plusieurs) bad('accord');
              }
            }
          }
          return { n, pb: pb.slice(0, 20), nb: pb.length, vues: Object.fromEntries(Object.entries(vues).map(([k, m]) => [k, [...m.keys()]])) };
        }""")
        await b.close()
        for k, v in r['vues'].items(): print(k, len(v), 'questions différentes, par exemple :', *v[:3], sep='\n   ')
        print(r['n'], 'questions,', r['nb'], 'problèmes', r['pb'])
        assert not r['nb']
asyncio.run(main())
