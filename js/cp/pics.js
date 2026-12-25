// Dessins et outils partagés par les mondes du CP : barres de dizaines, cubes, nombres en lettres.
import { argent } from '../argent.js';

// Nombres en lettres, orthographe recommandée (traits d'union partout), comme dans le programme : « trente-et-un »
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix',
  'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };

export function enLettres(n) { // jusqu'à 9 999
  if (n <= 16) return UNITS[n];
  if (n < 20) return `dix-${UNITS[n - 10]}`;
  if (n >= 1000) return [n >= 2000 && UNITS[Math.floor(n / 1000)], 'mille', n % 1000 && enLettres(n % 1000)].filter(Boolean).join('-');
  if (n >= 100) return [n >= 200 && UNITS[Math.floor(n / 100)], n >= 200 && !(n % 100) ? 'cents' : 'cent', n % 100 && enLettres(n % 100)].filter(Boolean).join('-');
  const d = Math.floor(n / 10), u = n % 10;
  if (d === 7) return `soixante-${u === 1 ? 'et-onze' : enLettres(10 + u)}`;
  if (d === 8) return u === 0 ? 'quatre-vingts' : `quatre-vingt-${UNITS[u]}`;
  if (d === 9) return `quatre-vingt-${enLettres(10 + u)}`;
  if (u === 0) return TENS[d];
  return `${TENS[d]}-${u === 1 ? 'et-un' : UNITS[u]}`;
}

export const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// Une barre de dix cubes (une dizaine) et un cube seul (une unité), en flat design
const CUBE = 16;
const bar = (x) => `<g transform="translate(${x} 0)">${Array.from({ length: 10 }, (_, i) =>
  `<rect x="0" y="${i * CUBE}" width="${CUBE}" height="${CUBE}" rx="3" fill="#3a8ee6" stroke="#1d5fae" stroke-width="2"/>`).join('')}</g>`;
const cube = (x, y) => `<rect x="${x}" y="${y}" width="${CUBE}" height="${CUBE}" rx="3" fill="#ffc93c" stroke="#d99a00" stroke-width="2"/>`;

// d barres de dix + u cubes (rangés par colonnes de 5)
export function blocks(d, u, cls = '') {
  const gap = 8;
  const barsW = d * (CUBE + gap);
  const cols = Math.ceil(u / 5);
  const w = Math.max(barsW + cols * (CUBE + 4) + (d && u ? 10 : 0), CUBE);
  const units = Array.from({ length: u }, (_, i) => cube(barsW + (d ? 10 : 0) + Math.floor(i / 5) * (CUBE + 4), 10 * CUBE - (i % 5 + 1) * (CUBE + 4) + 4)).join('');
  return `<svg class="blocks ${cls}" viewBox="-2 -2 ${w + 4} ${10 * CUBE + 4}" aria-hidden="true">${Array.from({ length: d }, (_, i) => bar(i * (CUBE + gap))).join('')}${units}</svg>`;
}

// Une collection d'objets rangés par lignes de 5 (plus facile à compter)
export const collection = (n, emoji) =>
  `<div class="cp-count">${Array.from({ length: Math.ceil(n / 5) }, (_, r) =>
    `<span>${emoji.repeat(Math.min(5, n - r * 5))}</span>`).join('')}</div>`;

// Points d'un dé / d'une boîte de 10, pour les doubles
export const dots = (n, color = '#ff8fab', barres = 0) => // barres : les derniers sont barrés (soustraction)
  `<span class="cp-dots" style="--c:${color}">${'<i></i>'.repeat(n - barres)}${'<i class="is-out"></i>'.repeat(barres)}</span>`;

// ---------- Mesures et formes ----------

export const COULEURS = ['#e4574c', '#3a8ee6', '#f0a322', '#7b5cc4', '#3f9b4f'];

// Un crayon de n cm, et une règle de 12 cm (1 cm = 24 points)
const CM = 24;
const crayonG = (n, c) => { const w = n * CM; return `<rect width="10" height="20" rx="4" fill="#ff8fab"/><rect x="8" width="${w - 24}" height="20" fill="${c}"/><path d="M${w - 16} 0L${w} 10L${w - 16} 20Z" fill="#f2cf9b"/><path d="M${w - 6} 6.3L${w} 10L${w - 6} 13.7Z" fill="#4a3a2c"/>`; };
export const crayon = (n, c) => `<svg class="cp-crayon" viewBox="0 0 ${12 * CM} 20" aria-hidden="true">${crayonG(n, c)}</svg>`;
export const regle = (n, c) => `<svg class="cp-regle" viewBox="0 0 ${13 * CM} 88" role="img" aria-label="Un crayon posé sur une règle"><g transform="translate(${CM / 2} 0)">
  <rect x="-10" y="32" width="${12 * CM + 20}" height="52" rx="6" fill="#ffe08a" stroke="#c99a2e" stroke-width="2"/>
  <path d="M0 4V44M${n * CM} 10V44" stroke="#c0392b" stroke-width="2" stroke-dasharray="4 3"/>${crayonG(n, c)}
  ${Array.from({ length: 13 }, (_, i) => `<path d="M${i * CM} 32v16" stroke="#4a3a2c" stroke-width="2"/><text x="${i * CM}" y="68">${i}</text>`).join('')}</g></svg>`;

const TRIANGLES = ['50,14 90,82 10,82', '16,16 84,82 16,82', '30,20 94,78 8,78'];
const FORMES = {
  disque: () => '<circle cx="50" cy="50" r="40"/>',
  'carré': () => '<rect x="21" y="21" width="58" height="58"/>',
  rectangle: () => '<rect x="10" y="30" width="80" height="40"/>',
  triangle: () => `<polygon points="${pick(TRIANGLES)}"/>`,
};
// c : la couleur, au hasard si on ne la donne pas
export const forme = (nom, c) => `<svg class="cp-forme" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${pick([0, 0, 20, -20, 45])} 50 50)" fill="${c || pick(COULEURS)}" stroke="#4a3a2c" stroke-width="3" stroke-linejoin="round">${FORMES[nom]()}</g></svg>`;

// Les faces : la couleur, puis une plus claire (au-dessus) et une plus foncée (sur le côté)
const boite = (x, y, w, h, d) => `<path d="M${x} ${y}h${w}v${h}h${-w}z"/><path d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z"/><path class="clair" d="M${x} ${y}l${d} ${-d}h${w}l${-d} ${d}z"/><path d="M${x + w} ${y}l${d} ${-d}v${h}l${-d} ${d}z"/><path class="fonce" d="M${x + w} ${y}l${d} ${-d}v${h}l${-d} ${d}z"/>`;
const SOLIDES = {
  cube: boite(14, 36, 50, 50, 20),
  'pavé': boite(4, 48, 70, 32, 20),
  boule: '<circle cx="50" cy="50" r="40"/><path class="fonce" d="M78 22A40 40 0 0 1 22 78A44 44 0 0 0 78 22Z"/><ellipse class="clair" cx="36" cy="32" rx="12" ry="8" transform="rotate(-35 36 32)"/>',
  cylindre: '<path d="M22 22V78A28 11 0 0 0 78 78V22Z"/><path class="fonce" d="M60 32V88A28 11 0 0 0 78 78V22Z"/><ellipse cx="50" cy="22" rx="28" ry="11"/><ellipse class="clair" cx="50" cy="22" rx="28" ry="11"/>',
  'cône': '<path d="M50 6L82 78A32 12 0 0 1 18 78Z"/><path class="fonce" d="M50 6L82 78A32 12 0 0 1 60 89Z"/>',
};
export const solide = (nom) => `<svg class="cp-forme cp-solide" viewBox="0 0 100 100" aria-hidden="true"><g fill="${pick(COULEURS)}">${SOLIDES[nom]}</g></svg>`;

// Un diagramme en barres (CP et CE2)
// barres : [nom, valeur, nombre écrit au-dessus, classe] ; une valeur [i] est à faire monter. grad : ce que vaut un trait (0 : on ne sait pas encore)
export const diagramme = (grad, traits, barres) => `<div class="diag" style="--n:${traits}"><ol aria-label="Graduations">${Array.from({ length: traits + 1 }, (_, k) => `<li style="--k:${k}">${grad || !k ? grad * k : '?'}</li>`).join('')}</ol><div class="plot">${barres
  .map(([, v, dit = '', cls = '']) => `<div><i class="baton ${cls}" ${Array.isArray(v) ? `data-i="${v[0]}"` : `style="--v:${v / (grad * traits || 1)}"`}>${dit && `<span>${dit}</span>`}</i></div>`).join('')}</div><div class="noms">${barres.map(([nom]) => `<span>${nom}</span>`).join('')}</div></div>`;

// ---------- Les réponses ----------

// Un mot à lire
export const word = (s, cls = '') => `<span class="cp-word ${cls}">${s}</span>`;
export const num = (n) => `<span class="cp-num">${n}</span>`;
export const big = (html) => `<div class="cp-big">${html}</div>`;
export const plural = (n, s, p) => (n > 1 ? p : s);

// 4 réponses différentes (dont la bonne), entre min et max : d'abord les pièges choisis, puis les voisins
export function numOptions(answer, traps = [], min = 0, max = 100) {
  const set = [answer];
  const add = (v) => { if (Number.isInteger(v) && v >= min && v <= max && !set.includes(v) && set.length < 4) set.push(v); };
  shuffle(traps).forEach(add);
  [1, -1, 2, -2, 10, -10, 3, -3].forEach((k) => add(answer + k));
  return shuffle(set).map((v) => ({ key: String(v), html: num(v), correct: v === answer }));
}
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const avec = (unite, options) => options.map((o) => ({ ...o, html: `<span class="cp-unite">${o.html} ${unite}</span>` }));
// Des pièces et des billets, en euros (js/argent.js compte en centimes)
export const tas = (l) => `<span class="cp-argent">${l.map((v) => argent(v * 100)).join('')}</span>`;
export const somme = (l) => l.reduce((a, b) => a + b, 0);
