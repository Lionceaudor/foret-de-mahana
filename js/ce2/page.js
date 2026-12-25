// La page de lecture de la Veillée des Lucioles : le texte, ce qu'on y touche, et les lucioles qui éclairent les phrases utiles.
// Un texte : { titre, p: [paragraphe…] }, les phrases d'un paragraphe séparées par « / ».
// {mot} : un mot à toucher ; [il|mot] : le mot dont on parle dans la question numéro « marque », et sa réponse.

export const MARQUE = /\[(.+?)\|(.+?)\]/g;

export function page({ titre, p }, marque) {
  let n = 0;
  const phrase = (s) => `<span class="ph">${s
    .replace(/\{(.+?)\}([.,]?)/g, (_, mot, point) => (marque === undefined ? mot + point : `<span class="colle"><button class="mot" data-part="${mot}">${mot}</button>${point}</span>`))
    .replace(MARQUE, (_, mot) => (n++ === marque ? `<mark>${mot}</mark>` : mot))}</span>`;
  return `<article class="page" tabindex="0" aria-label="Le texte"><h2>${titre}</h2>${p.map((x) => `<p>${x.split(' / ').map(phrase).join(' ')}</p>`).join('')}</article>`;
}

// Deux lucioles se posent dans la marge, à côté de chaque phrase qui contient un des extraits ;
// la page défile jusqu'à la première, ou jusqu'au mot dont on parle
export function eclairer(stage, extraits) {
  const P = stage.querySelector('.page');
  if (!P) return;
  const dit = (e) => e.textContent.replace(/\u00a0/g, ' ');
  P.querySelectorAll('.luciole').forEach((x) => x.remove());
  P.querySelectorAll('.ph').forEach((e) => {
    const oui = extraits.some((x) => dit(e).includes(x));
    e.classList.toggle('est-clair', oui);
    if (oui) P.insertAdjacentHTML('beforeend', [2, 17].map((y) => `<i class="luciole" style="top:${e.offsetTop + y}px"></i>`).join(''));
  });
  const e = P.querySelector('.est-clair, .mot.is-good') || P.querySelector('mark');
  e?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
