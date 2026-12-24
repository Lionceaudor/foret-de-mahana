// La symétrie, au Chantier des Castors (CE2) : plier une figure, trouver ou colorier l'autre moitié.
import { pick, rand, shuffle } from '../cp/pics.js';
import { RAD, chemin, dessin, ligne, tire, uneOption } from './dessins.js';

const [W, H] = [300, 210], RAYON = 72;
const cotes = ([x, y]) => [W / 2 + x * RAYON, H / 2 + y * RAYON];
const tourner = (pts, tour) => pts.map(([x, y]) => [x * Math.cos(tour * RAD) - y * Math.sin(tour * RAD), x * Math.sin(tour * RAD) + y * Math.cos(tour * RAD)]);
const trait = (deg, r = 1.38) => ligne(chemin([[-r, 0], [r, 0]].map((p) => cotes(tourner([p], deg)[0])), false), 'geo-axe');

// Des figures centrées sur (0, 0). axes : tous leurs axes, en degrés ; pieges : des traits qui n'en sont pas
export const SYMETRIES = {
  'carré': { pts: [[-0.85, -0.85], [0.85, -0.85], [0.85, 0.85], [-0.85, 0.85]], axes: [0, 45, 90, 135], pieges: [22, 68] },
  rectangle: { pts: [[-1.15, -0.65], [1.15, -0.65], [1.15, 0.65], [-1.15, 0.65]], axes: [0, 90], pieges: [29.5, 150.5] },
  losange: { pts: [[-1.25, 0], [0, -0.7], [1.25, 0], [0, 0.7]], axes: [0, 90], pieges: [45, 135] },
  'triangle à 2 côtés égaux': { pts: [[0, -1.05], [0.65, 0.85], [-0.65, 0.85]], axes: [90], pieges: [0, 45] },
  'triangle à 3 côtés égaux': { pts: [[0, -1.1], [0.953, 0.55], [-0.953, 0.55]], axes: [30, 90, 150], pieges: [0, 60] },
  'cœur': { pts: Array.from({ length: 48 }, (_, i) => { const t = (i * Math.PI) / 24; return [Math.sin(t) ** 3 * 1.1, (-13 * Math.cos(t) + 5 * Math.cos(2 * t) + 2 * Math.cos(3 * t) + Math.cos(4 * t)) / 14.5]; }), axes: [90], pieges: [0, 45] },
  'flèche': { pts: [[-1.2, -0.3], [0.2, -0.3], [0.2, -0.8], [1.2, 0], [0.2, 0.8], [0.2, 0.3], [-1.2, 0.3]], axes: [0], pieges: [90, 45] },
  maison: { pts: [[0, -1.1], [0.9, -0.2], [0.9, 0.95], [-0.9, 0.95], [-0.9, -0.2]], axes: [90], pieges: [0, 45] },
  croix: { pts: [[-0.35, -1.05], [0.35, -1.05], [0.35, -0.35], [1.05, -0.35], [1.05, 0.35], [0.35, 0.35], [0.35, 1.05], [-0.35, 1.05], [-0.35, 0.35], [-1.05, 0.35], [-1.05, -0.35], [-0.35, -0.35]], axes: [0, 45, 90, 135], pieges: [22, 68] },
  'parallélogramme': { pts: [[-1.2, 0.6], [0.4, 0.6], [1.2, -0.6], [-0.4, -0.6]], axes: [], pieges: [0, 90, 153.4] },
};
const plein = (pts, cls = 'geo-plein') => ligne(chemin(pts.map(cotes)), cls);

// La partie de la figure d'un côté de l'axe (sens : 1 ou -1)
function moitieDe(pts, deg, sens) {
  const d = ([x, y]) => sens * (y * Math.cos(deg * RAD) - x * Math.sin(deg * RAD));
  return pts.flatMap((p, i) => {
    const q = pts[(i + 1) % pts.length], [a, b] = [d(p), d(q)], coupe = a * b < 0 ? [p.map((v, j) => v + ((q[j] - v) * a) / (a - b))] : [];
    return a >= 0 ? [p, ...coupe] : coupe;
  });
}

// Le trait rouge est-il un axe ? La réponse se voit : la figure se plie (.is-vu, css)
export function axe() {
  const nom = pick(Object.keys(SYMETRIES)), { pts, axes, pieges } = SYMETRIES[nom];
  const oui = axes.length > 0 && Math.random() < 0.5, tour = pick([0, 0, 90, 30, 330]), deg = pick(oui ? axes : pieges) + tour, f = tourner(pts, tour);
  const feuille = (cls, corps, style = '') => `<svg class="${cls}" viewBox="0 0 ${W} ${H}" ${style}>${corps}</svg>`;
  return {
    say: '', layout: 'two', answer: oui ? 'Oui' : 'Non',
    goal: 'Le trait rouge est-il un axe de symétrie ?',
    stage: `<div class="geo-pli">${feuille('geo-pli__ombre', plein(f))}${feuille('', plein(moitieDe(f, deg, 1)))}
      ${feuille('geo-pli__mobile', plein(moitieDe(f, deg, -1)), `style="--ax:${Math.cos(deg * RAD).toFixed(4)};--ay:${Math.sin(deg * RAD).toFixed(4)}"`)}${feuille('', trait(deg))}</div>`,
    options: ['Oui', 'Non'].map((k) => ({ key: k, html: k, correct: (k === 'Oui') === oui })),
    good: { html: oui ? 'On plie : les deux moitiés se posent <b>pile</b>. C\'est un axe de symétrie.' : 'On plie : ça <b>dépasse</b>. Ce n\'est pas un axe de symétrie.' },
    hint: () => ({ html: 'Plie la figure dans ta tête, le long du trait rouge.' }),
  };
}

const POURQUOI = {
  'carré': 'debout, couché, et ses 2 diagonales', rectangle: 'debout et couché. Ses diagonales n\'en sont pas', losange: 'ses 2 diagonales', croix: 'debout, couché, et 2 en biais',
  'triangle à 3 côtés égaux': 'un par sommet', 'parallélogramme': 'quand on plie, ça dépasse toujours',
};
export function combien(pioche = []) {
  const nom = tire(pioche, Object.keys(SYMETRIES)), { pts, axes } = SYMETRIES[nom], n = axes.length, tour = pick([0, 0, 90, 30, 330]);
  return {
    say: '', layout: 'quatre', answer: String(n),
    goal: 'Combien d\'axes de symétrie a cette figure ?',
    stage: dessin(W, H, plein(tourner(pts, tour)) + `<g class="geo-fin">${axes.map((a) => trait(a + tour)).join('')}</g>`),
    options: (n === 3 ? [0, 1, 2, 3] : [0, 1, 2, 4]).map((k) => ({ key: String(k), html: String(k), correct: k === n })),
    good: { html: `Cette figure a <b>${n} axe${n > 1 ? 's' : ''} de symétrie</b>${POURQUOI[nom] ? ` : ${POURQUOI[nom]}` : ''}.` },
    hint: () => ({ html: 'Plie la figure dans ta tête : debout, couchée, puis en biais.' }),
  };
}

// L'autre moitié : un bord découpé, sa largeur à chaque étage (1 à 3)
const bord = (L, sens, u, [x, y]) => chemin([[0, 0], ...L.map((l, i) => [l, i]), [0, L.length - 1]].map(([a, b]) => [x + sens * a * u, y + b * u]), false); // ouvert le long de l'axe
export function moitie() {
  let L;
  do L = Array.from({ length: 5 }, () => rand(1, 3)); while (new Set(L).size < 2 || L.join() === [...L].reverse().join());
  const i = rand(0, 4), autre = L.map((l, j) => (j === i ? (l % 3) + 1 : l));
  const rouge = (x, y0, y1) => ligne(`M${x} ${y0}V${y1}`, 'geo-axe'), droite = (M) => ligne(bord(M, 1, 19, [30, 7]), 'geo-plein') + rouge(30, 2, 88);
  const CHOIX = { moitie: droite(L), envers: droite([...L].reverse()), autre: droite(autre), copie: ligne(bord(L, -1, 19, [87, 7]), 'geo-plein') + rouge(30, 2, 88) };
  if (autre.join() === [...L].reverse().join()) delete CHOIX.autre;
  return {
    say: '', layout: 'pics', answer: 'moitie',
    goal: 'Trouve l\'autre moitié du dessin.',
    stage: dessin(W, 190, ligne(bord(L, -1, 38, [150, 19]), 'geo-plein') + `<g class="geo-fin">${ligne(bord(L, 1, 38, [150, 19]), 'geo-plein')}</g>` + rouge(150, 6, 184)),
    options: shuffle(Object.keys(CHOIX)).map((k) => uneOption(k, CHOIX[k], k === 'moitie')),
    good: { html: 'Quand on plie, les deux moitiés se posent <b>pile</b> l\'une sur l\'autre.' },
    hint: (k) => ({ html: { envers: 'Celle-ci a la tête en bas !', autre: 'Il y a une différence. Compare étage par étage.',
      copie: 'Le côté plat doit être <b>contre le trait rouge</b>.' }[k] }),
  };
}

// Colorier les cases de l'autre côté de l'axe. L : le nombre de cases à colorier, en partant de l'axe
export const completer = (debout) => () => {
  const n = debout ? 5 : 6;
  let L; // au moins 5 cases, et pas le même dessin la tête en bas
  do L = Array.from({ length: n }, () => rand(0, 3)); while (new Set(L).size < 3 || L.reduce((a, b) => a + b) < 6 || L.join() === [...L].reverse().join());
  const trou = rand(0, n - 1); // un trou contre l'axe : il ne suffit pas de compter
  const plein = (rang, loin) => loin < L[rang] && !(rang === trou && L[rang] > 1 && loin === 0);
  const [w, h] = debout ? [6, n] : [n, 6];
  const cases = Array.from({ length: w * h }, (_, i) => {
    const r = Math.floor(i / w), c = i % w, [rang, k] = debout ? [r, c] : [c, r], donne = k < 3, on = plein(rang, donne ? 2 - k : k - 3);
    return { donne, on, html: donne ? `<i class="${on ? 'on' : ''}"></i>` : `<button data-v="1" ${on ? 'data-ok' : ''} aria-pressed="false" aria-label="ligne ${r + 1}, colonne ${c + 1}"></button>` };
  });
  return {
    say: '', cases: true, answer: 'cases',
    goal: 'Complète le dessin pour qu\'il soit symétrique.',
    stage: `<div class="quad ${debout ? 'quad--debout' : ''}" style="--w:${w}"><div class="quad__cases">${cases.map((x) => x.html).join('')}</div>
      <div class="quad__pli" aria-hidden="true">${cases.filter((x) => x.donne).map((x) => x.html).join('')}</div><div class="quad__axe"></div></div>`,
    good: { html: 'On plie, et chaque case se pose <b>pile</b> sur une autre : c\'est symétrique !' },
    hint: () => ({ html: 'On plie le long du trait rouge : corrige les cases <b>entourées</b>.' }),
  };
};

// Pour les leçons : une petite figure et ses axes
export const exemple = (nom, ...traits) => { const { pts, pieges } = SYMETRIES[nom];
  return `<g transform="translate(-4 0) scale(.427)">${plein(pts)}${traits.map((a) => trait(a === 'piege' ? pieges[0] : a)).join('')}</g>`; };
