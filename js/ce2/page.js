// La page de lecture de la Veillée des Lucioles : le texte, ce qu'on y touche, et les lucioles qui éclairent les phrases utiles.
// Un texte : { titre, p: [paragraphe…], h: [intertitre ou null…] }, les phrases d'un paragraphe séparées par « / ».
// À toucher selon la question : les mots (marque), les phrases ou les intertitres (data-part : leur numéro).
// {mot} : un mot à toucher ; [il|mot] : le mot dont on parle dans la question numéro « marque », et sa réponse.

export const MARQUE = /\[(.+?)\|(.+?)\]/g;

export const phrases = ({ p }) => p.flatMap((x) => x.split(' / '));

export function page({ titre, p, h = [] }, { marque, toucher } = {}) {
  let n = 0, i = 0;
  const bouton = (cls, part, html) => `<button class="${cls}" data-part="${part}">${html}</button>`;
  const phrase = (s) => {
    const html = s
      .replace(/\{(.+?)\}([.,]?)/g, (_, mot, point) => (marque === undefined ? mot + point : `<span class="colle">${bouton('mot', mot, mot)}${point}</span>`))
      .replace(MARQUE, (_, mot) => (n++ === marque ? `<mark>${mot}</mark>` : mot));
    return toucher === 'phrases' ? bouton('ph bloc', i++, html) : `<span class="ph">${html}</span>`;
  };
  const titreDe = (x, k) => (x ? `<h3>${toucher === 'parties' ? bouton('bloc', k, x) : x}</h3>` : '');
  return `<article class="page" tabindex="0" aria-label="Le texte"><h2>${titre}</h2>${p.map((x, k) => `${titreDe(h[k], k)}<p>${x.split(' / ').map(phrase).join(' ')}</p>`).join('')}</article>`;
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
  const e = P.querySelector('.est-clair, [data-part].is-good') || P.querySelector('mark');
  e?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
