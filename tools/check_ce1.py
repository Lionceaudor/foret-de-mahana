"""Fabrique beaucoup de questions pour chaque niveau du CE1 et retrouve chaque réponse à partir de ce qui est à l'écran.
Les règles de chaque monde sont dans tools/ce1/<monde>.js : une fonction par niveau, qui dit si la réponse est juste.
Servir le dossier d'abord : python3 -m http.server 8765
Puis : uv run --with playwright==1.63.0 python tools/check_ce1.py [monde]"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

ICI = pathlib.Path(__file__).resolve().parent
JOUER = """async (seul) => {
  const { CE1 } = await import('/js/ce1/mondes.js'), { makeRound } = await import('/js/cp/game.js'), O = await import('/tools/ce1/outils.js'), { parts, voiceFile, plain } = await import('/js/anglais/voice.js');
  const pb = new Map(), noter = (l, why, q) => { const k = `${l.id} : ${why}`; if (!pb.has(k)) pb.set(k, `${k} | ${O.texte(O.el(q.goal))} | ${O.texte(O.el(q.stage || '')).slice(0, 160)} | ${q.answer} | ${q.options?.map((o) => o.key)} | ${O.el(q.good.html).textContent}`); };
  let n = 0; const vus = [], sons = new Map(); // ce qui se dit en anglais : [fichier, niveau]
  const ecouter = (l, t) => t && parts(plain(t), 'en').forEach(([x, lang]) => sons.set(voiceFile(x, lang), `${l.id} : pas de voix pour « ${x} »`));
  for (const w of CE1) {
    if (seul && w.id !== seul) continue;
    const { REGLES } = await import(`/tools/ce1/${w.id.replace('-ce1', '')}.js`);
    for (const l of w.levels) {
      if (l.game) continue; // un jeu sans questions (memory…)
      if (l.vocab) O.el(l.vocab()).querySelectorAll('[data-say]').forEach((x) => ecouter(l, x.dataset.say));
      const regle = REGLES[l.id.split('-').slice(2).join('-')];
      if (!regle) { pb.set(l.id, `${l.id} : pas de règle`); continue; }
      const R = Array.from({ length: 60 }, () => makeRound(l)); // makeRound ne finit pas s'il n'y a pas 8 questions différentes
      for (const q of R.flat()) {
        n++; ecouter(l, q.dit); ecouter(l, q.apres);
        const s = O.el(q.stage || ''), bad = (why) => noter(l, why, q), options = q.options || [];
        const keys = q.touch ? [...new Set([...s.querySelectorAll('[data-part]')].map((e) => e.dataset.part))].filter((k) => k !== q.answer) : options.map((o) => o.key);
        if (q.monter) { if (!s.querySelector('[data-i="0"]')) bad('pas de barre'); } else if (q.order) {
          if (!q.pad && q.layout !== 'chiffres' && q.order.some((x) => !keys.includes(x))) bad('réponse absente');
          q.order.forEach((_, i) => { if (!q.hint('', i).html) bad('pas d\\'indice'); });
          const c = [...s.querySelectorAll('.cp-cases b')].sort((x, y) => x.dataset.i - y.dataset.i || 0);
          if (q.layout !== 'etapes' && c.length !== q.order.length) bad('cases');
          c.forEach((x, i) => { x.textContent = q.order[i]; }); // on relit l'écran rempli
        } else if (q.touch) { if (!s.querySelector(`[data-part="${q.answer}"]`)) bad('rien à toucher'); if (!keys.length || keys.some((k) => !q.hint(k).html)) bad('pas d\\'indice'); } else if (q.options) {
          const justes = q.options.filter((o) => o.correct);
          if (justes.length !== 1 || justes[0].key !== q.answer || keys.length < 2) bad('bonne réponse');
          q.options.forEach((o) => { if (!o.correct && !q.hint(o.key).html) bad('pas d\\'indice'); });
        }
        if (new Set(keys).size !== keys.length) bad('réponse en double');
        if (new Set(options.map((o) => o.html)).size !== options.length) bad('réponses pareilles');
        const dit = O.texte(O.el([q.goal, q.stage, q.good.html, ...(q.order ? q.order.map((_, i) => q.hint('', i).html) : keys.filter((k) => k !== q.answer).map((k) => q.hint(k).html)), ...options.map((o) => o.html)].join(' | ')));
        const m = dit.match(/.{0,25}(undefined|(?<!\\p{L})(?:NaN|null)(?!\\p{L})|Infinity|\\d\\.\\d|(?<!\\p{L})(?:(?:de|à) les? |(?:de|que|le|la|du|au|je|ne|se) [aeiouéèêœ](?!nze|st un déterminant|u (?:tu|il|elle))|une? s )).{0,25}/iu);
        if (m) bad('texte abîmé « ' + m[0] + ' »');
        try { const ok = regle({ q, s, t: O.texte(s), but: O.texte(O.el(q.goal)), rep: q.answer, bon: O.texte(O.el(q.good.html)) }); if (ok !== true) bad('règle' + (ok ? ' ' + ok : '')); } catch (e) { bad(e.message); }
      }
      const q = R[0][0]; vus.push(`— ${l.id} : ${O.texte(O.el(q.goal))} // ${O.texte(O.el(q.stage || '')).slice(0, 110)} // ${q.answer} // ${O.texte(O.el(q.hint((q.touch ? O.el(q.stage).querySelector(`[data-part]:not([data-part="${q.answer}"])`).dataset.part : q.options?.find((o) => !o.correct)?.key) ?? '', 0).html))} // ${O.texte(O.el(q.good.html))}`);
    }
  }
  await Promise.all([...sons].map(async ([f, why]) => { if (!(await fetch('/' + f, { method: 'HEAD' })).ok) pb.set(f, why); }));
  return [vus, [...pb.values()], n];
}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://127.0.0.1:8765/')
        vus, pb, n = await pg.evaluate(JOUER, sys.argv[1] if len(sys.argv) > 1 else None)
        await b.close()
    print('\n'.join(vus)); print(n, 'questions jouées,', len(pb), 'problèmes'); print('\n'.join(pb[:40]))
    assert n and not pb

asyncio.run(main())
