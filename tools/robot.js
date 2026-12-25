// Le robot de tools/test_robot.py, chargé dans la page du jeu : il joue en mode test, juste ou faux
const pause = (ms) => new Promise((r) => setTimeout(r, ms * 25)); // en vrai : ms, car test_robot.py accélère le temps 25 fois
const un = (s) => document.querySelector(s);
const tous = (s) => [...document.querySelectorAll(s)];
const va = async (h, s) => { // ouvre un écran et attend qu'il soit dessiné
  location.hash = h; await pause(25);
  for (let i = 0; i < 200 && !un(s); i++) await pause(10);
};
const tirage = (a) => a[Math.floor(Math.random() * a.length)];
const MAUVAIS = /.{0,50}(undefined|NaN|\[object|null).{0,40}/;

function faux() { // une mauvaise réponse
  const a = un('.game [data-stage]').dataset.answer;
  const fiches = tous('.ocard:not(.is-placed)');
  if (fiches.length > 1) return fiches.sort((x, y) => y.dataset.t - x.dataset.t)[0].click();
  if (un('[data-pay]')) {
    const v = tous('[data-v]').filter((b) => !('ok' in b.dataset));
    (tirage(v) || un('[data-v]')).click();
    return un('[data-pay]').click();
  }
  if (un('[data-haut]')) { un('[data-d="1"]').click(); return un('[data-haut]').click(); }
  if (un('[data-check]')) return un('[data-check]').click();
  if (un('.gate__pad')) {
    const n = String(Math.floor(Math.random() * (Math.random() < 0.3 ? 10000 : 100)));
    return [...n, 'OK'].forEach((k) => un(`[data-k="${k}"]`).click());
  }
  const parts = tous('.game [data-part]'); // le jeu accepte un doigt pour la main, un orteil pour le pied
  if (parts.length) {
    const x = parts.filter((e) => ![a, { hand: 'finger', foot: 'toe' }[a]].includes(e.dataset.part) && !e.matches('.is-bad,.is-good'));
    return x.length ? tirage(x).dispatchEvent(new MouseEvent('click', { bubbles: true })) : un('[data-solve]').click();
  }
  const o = tous('.option').filter((e) => !('ok' in e.dataset) && e.dataset.key !== a && !e.disabled && !e.hidden && !e.classList.contains('is-bad'));
  return (o.length ? tirage(o) : un('[data-solve]')).click();
}

window.joue = async (id, mode) => {
  const p = (await import('/js/store.js')).current(), pb = [];
  p.levels[id] = { stars: 0, plays: 0 };
  const manches = p.stats.rounds, ratees = p.stats.wrong;
  await va(`#/lecon/${id}`, '[data-play]');
  if (!un('[data-play]')) pb.push('pas de leçon');
  const l = document.body.innerText.match(MAUVAIS); if (l) pb.push(`leçon : ${l[0]}`);
  await va(`#/jeu/${id}`, '.game');
  const cartes = !!un('.mcard, .ocard'); // un robot qui se trompe peut y avoir de la chance
  let n = 0;
  while (!un('.end') && n++ < 400) {
    if (!un('.game')) { pb.push('plus de jeu'); break; }
    const t = un('.game').textContent.match(MAUVAIS); if (t) pb.push(`texte : ${t[0]}`);
    const rate = !(un('.ocard') && n > 60) && !un('.sheet.is-open .btn') && !un('[data-lu]') && (mode === 'faux' || (mode === 'mix' && Math.random() < 0.5));
    const cachees = tous('.mcard:not(.is-matched):not(.is-open)');
    if (rate && cachees.length > 2 && n < 60) { tirage(cachees).click(); await pause(70); } else if (rate && !un('.mcard')) faux(); else un('[data-solve]').click();
    await pause(un('.memory') ? 70 : 14);
    if (un('.game__panel')) {
      const bas = Math.round(un('.game__panel').getBoundingClientRect().bottom);
      if (bas > innerHeight + 1 && !pb.some((x) => x.startsWith('hors'))) pb.push(`hors écran ${bas} ${un('[data-goal]').textContent.slice(0, 70)}`);
    }
    if (document.documentElement.scrollWidth > innerWidth + 1 && !pb.some((x) => x.startsWith('large'))) pb.push(`large ${document.documentElement.scrollWidth}`);
  }
  if (!un('.end')) pb.push('PAS FINI');
  else {
    const s = p.levels[id].stars, f = p.stats.wrong - ratees;
    if (p.stats.rounds !== manches + 1) pb.push(`manches ${p.stats.rounds - manches}`);
    if (mode === 'juste' && s !== 3) pb.push(`sans faute : ${s} étoiles, ${f} erreurs`);
    if (mode === 'faux' && s !== 1 && !cartes) pb.push(`tout faux : ${s} étoiles, ${f} erreurs`);
  }
  if (p.errors.length > 30) pb.push('plus de 30 erreurs');
  return [...new Set(pb)];
};

window.revoit = async () => { // tout corriger dans « Revoir mes erreurs »
  const p = (await import('/js/store.js')).current(), pb = [];
  for (let k = 0; k < 8 && p.errors.length; k++) {
    const avant = p.errors.length, ref = JSON.stringify(p.errors[0]);
    await va('#/accueil', '.matiere');
    await va('#/revoir', '.game');
    for (let s = 0; s < 300 && !un('.end'); s++) { un('[data-solve]').click(); await pause(12); }
    if (!un('.end')) { pb.push(`révision pas finie ${ref}`); break; }
    if (avant - p.errors.length !== Math.min(8, avant)) pb.push(`révision ${avant} puis ${p.errors.length} ${ref}`);
  }
  if (p.errors.length) { pb.push(`restent ${p.errors.length}`); p.errors = []; }
  return pb;
};
