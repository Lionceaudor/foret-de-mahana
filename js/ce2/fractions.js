// Les fractions de la Montagne des Nombres (CE2) : jusqu'à 1, dénominateurs du programme (2, 3, 4, 5, 6, 8, 10 et 12).
import { pick, rand, shuffle } from '../cp/pics.js';
import { kase, question, reponses as nombresAuChoix } from './cases.js';
import { LECTURE, SIGNES, choix } from './mesures.js';

const BLANK = '<span class="blank">?</span>';
export const NOMS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 8: 'huitième', 10: 'dixième', 12: 'douzième' };
const PARTS = [3, 4, 5, 6, 8, 10, 12];
export const mots = (k, n) => `${k}\u00a0${NOMS[n]}${k > 1 && n !== 3 ? 's' : ''}`;
// Le « / » ne se voit pas : il devient la barre, et se lit quand même
export const frac = (k, n) => `<span class="ce2-frac"><span>${k}</span><i>/</i><span>${n}</span></span>`;
export const calc = (...parts) => `<div class="cp-calc ce2-fractions">${parts.map((x) => (x.length === 1 ? `<span class="cp-op">${x}</span>` : x)).join('')}</div>`;

const BLEU = '#7f9ad6', TRAIT = '#33406b';
const dessin = (k, n, box, corps, cls = '') => `<svg class="ce2-part ${cls}" viewBox="${box}" role="img" aria-label="${n} parts égales, ${k ? `${k} en couleur` : 'sans couleur'}"><g stroke="${TRAIT}" stroke-width="3" stroke-linejoin="round">${corps}</g></svg>`;
// Une bande coupée en n parts égales, k coloriées
export const bande = (k, n) => dessin(k, n, '0 0 304 40', Array.from({ length: n }, (_, i) => `<rect x="${2 + i * 300 / n}" y="2" width="${300 / n}" height="36" fill="${i < k ? BLEU : '#fff'}"/>`).join(''));
const disque = (k, n) => {
  const pt = (i) => { const t = 2 * Math.PI * i / n; return `${(60 + 56 * Math.sin(t)).toFixed(1)} ${(60 - 56 * Math.cos(t)).toFixed(1)}`; };
  return dessin(k, n, '0 0 120 120', Array.from({ length: n }, (_, i) => `<path d="M60 60L${pt(i)}A56 56 0 0 1 ${pt(i + 1)}Z" fill="${i < k ? BLEU : '#fff'}"/>`).join(''), 'ce2-part--disque');
};
const carte = (html) => `<div class="ce2-carte">${html}</div>`;

// Quatre fractions au choix, écrites [k, n] ; rendu : comment les montrer
export const reponses = (bonne, pieges, rendu = frac) => ({
  options: choix(bonne.join('/'), pieges.filter(([k, n]) => k > 0 && n > 1).map((f) => f.join('/'))).map((o) => ({ ...o, html: rendu(...o.key.split('/').map(Number)) })),
  answer: bonne.join('/'),
});

export function lire() {
  const type = pick(['dessin', 'dessin', 'choisir', 'mots']);
  const n = pick(type === 'choisir' ? [3, 4, 5, 6] : [2, ...PARTS]), k = rand(1, n - 1); // les petits dessins restent faciles à compter
  const q = {
    say: '', good: { html: `<b>${k}</b> part${k > 1 ? 's' : ''} sur <b>${n}</b> : ${frac(k, n)}, ${mots(k, n)}.` },
    hint: () => ({ html: 'En <b>bas</b>, le nombre de parts en tout. En <b>haut</b>, le nombre de parts en couleur.' }),
  };
  if (type === 'choisir') return { ...q, goal: 'Quel dessin montre cette fraction ?', stage: carte(`<span class="ce2-fractions">${frac(k, n)}</span>`), ...reponses([k, n], [[n - k, n], [k, n + 1], [k + 1, n], [k, n + 2], [k + 1, n + 1]], bande) };
  const r = reponses([k, n], [[n - k, n], [k, n - k], [n, k], [k + 1, n], [k, n + 1], [k, n + 2]]);
  if (type === 'mots') return { ...q, goal: 'Écris cette fraction', stage: carte(`<span class="cp-word">${mots(k, n)}</span>`), ...r, hint: () => ({ html: `<b>${NOMS[n][0].toUpperCase()}${NOMS[n].slice(1)}</b>, cela veut dire qu'on a coupé en <b>${n}</b> parts égales. Ce nombre s'écrit en bas.` }) };
  return { ...q, goal: 'Quelle part est en couleur ?', stage: carte((n > 8 ? bande : pick([bande, disque]))(k, n)), ...r };
}

// Une bande posée sur une ligne graduée en unités, chacune coupée en n parts
export function graduee(u, k, n) {
  const U = 140, X = (x) => 20 + x * U, fin = X(u + k / n);
  return `<svg class="ce2-dessin ce2-ligne" viewBox="0 0 320 112" role="img" aria-label="Une bande de 0 à ${u ? '1 unité et ' : ''}${k} trait${k > 1 ? 's' : ''}. Chaque unité est coupée en ${n} parts égales.">
    <rect x="20" y="12" width="${fin - 20}" height="30" fill="${BLEU}" stroke="${TRAIT}" stroke-width="3"/>
    <path d="M${fin} 42V66" stroke="#b4503b" stroke-width="2" stroke-dasharray="4 3"/>
    <path d="M20 66H300${Array.from({ length: 2 * n + 1 }, (_, i) => `M${X(i / n)} ${i % n ? 59 : 52}v${i % n ? 14 : 28}`).join('')}" stroke="#3b2f2a" stroke-width="3" stroke-linecap="round"/>
    ${[0, 1, 2].map((i) => `<text x="${X(i)}" y="102">${i}</text>`).join('')}</svg>`;
}
const mesure = (u, k, n) => `<span class="cp-word cp-word--opt">${u ? '1 unité et ' : ''}${frac(k, n)}${u ? '' : ' d\'unité'}</span>`;
export function mesurer() {
  const u = rand(0, 1), n = pick([2, 3, 4, 5, 6, 8]), k = rand(1, n - 1);
  const pieges = shuffle([[1 - u, k, n], [u, n - k, n], [u, k + 1, n], [u, k - 1, n], [u, k, n + 1]].filter(([, x, y]) => x > 0 && x < y));
  return {
    say: '',
    goal: 'Combien mesure la bande bleue ?',
    stage: graduee(u, k, n),
    layout: 'words',
    options: choix([u, k, n].join(' '), [...pieges, [1 - u, 1, n + 1], [u, 1, n + 2], [u, 2, n + 2]].map((f) => f.join(' '))).map((o) => ({ ...o, html: mesure(...o.key.split(' ').map(Number)) })),
    answer: [u, k, n].join(' '),
    good: { html: `La bande mesure <b>${u ? '1 unité et ' : ''}</b>${frac(k, n)}${u ? '' : ' d\'unité'}.` },
    hint: () => ({ html: `De 0 à 1, il y a <b>${n}</b> parts : chacune vaut ${frac(1, n)}.<br>${u ? 'Compte les parts <b>après 1</b>.' : 'Compte les parts depuis 0.'}` }),
  };
}

const EGALES = [[2, 4], [2, 6], [2, 8], [2, 10], [2, 12], [3, 6], [3, 12], [4, 8], [4, 12], [5, 10], [6, 12]];
export const deuxBandes = (a, b) => `<div class="ce2-bandes">${bande(...a)}${bande(...b)}</div>`;
export function egales() {
  const [n, m] = pick(EGALES), k = rand(1, n - 1), petite = [k, n], grande = [k * m / n, m];
  const [x, y] = Math.random() < 0.65 ? [petite, grande] : [grande, petite];
  const pieges = y === grande ? [[k, m], [y[0] + 1, m], [y[0] - 1, m], [y[0] + 2, m], [y[0] - 2, m]] : [[k, n + 1], [k + 1, n], [k, n + 2], [k + 1, n + 2], [k + 1, n + 3]];
  return {
    say: '',
    goal: 'Trouve la fraction <b>égale</b>',
    stage: carte(`${deuxBandes(x, [0, y[1]])}${calc(frac(...x), '=', BLANK)}`),
    ...reponses(y, pieges.filter(([a, b]) => a <= b && a * n !== k * b)),
    fill: frac(...y),
    good: { html: `${frac(...x)} = ${frac(...y)} : les deux bandes ont la même longueur en couleur.` },
    hint: () => ({ html: `La bande du bas est coupée en <b>${y[1]}</b> parts. Combien en faut-il pour faire la même longueur ?` }),
  };
}

export function comparer() {
  const type = pick(['parts', 'parts', 'taille', 'taille', 'egales']);
  let a, b;
  if (type === 'egales') { const [n, m] = pick(EGALES), k = rand(1, n - 1); [a, b] = [[k, n], [k * m / n, m]]; }
  else if (type === 'parts') { const n = pick(PARTS), [x, y] = shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)); [a, b] = [[x, n], [y, n]]; }
  else { const [n, m] = shuffle(PARTS), k = rand(1, Math.min(n, m) - 1); [a, b] = [[k, n], [k, m]]; }
  [a, b] = shuffle([a, b]);
  const s = String(Math.sign(a[0] * b[1] - b[0] * a[1]));
  return {
    say: '',
    goal: 'Mets le bon signe',
    stage: calc(frac(...a), '<span class="blank blank--sign">?</span>', frac(...b)),
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === s })),
    layout: 'three',
    answer: s, fill: SIGNES[s],
    good: { html: `${frac(...a)} est <b>${LECTURE[s]}</b> ${frac(...b)}.` },
    hint: () => ({ html: `${{ parts: 'Les parts ont la même taille : compte-les.', taille: 'Le même nombre de parts, mais pas la même taille ! Plus on coupe, plus les parts sont <b>petites</b>.', egales: 'Compare les longueurs en couleur.' }[type]}${deuxBandes(a, b)}` }),
  };
}

export function calculer() {
  const n = pick([4, 5, 6, 8, 10, 12]), type = pick(['+', '+', '++', '−', '−', 'trou']);
  const a = rand(1, n - (type === '++' ? 2 : 1)), b = rand(1, type === '−' ? a : type === '++' ? n - a - 1 : n - a), c = type === '++' ? rand(1, n - a - b) : 0;
  if (type === '−' && a === b) return calculer(); // 0 part : ce n'est plus une fraction
  const r = type === 'trou' ? n - a : type === '−' ? a - b : a + b + c;
  const parts = { '+': [[a, n], '+', [b, n]], '++': [[a, n], '+', [b, n], '+', [c, n]], '−': [[a, n], '−', [b, n]], trou: [[a, n], '+', BLANK] }[type];
  const dit = (f) => parts.map((x) => (Array.isArray(x) ? f(...x) : x === BLANK ? f(r, n) : x));
  const fin = type === 'trou' ? n : r;
  return {
    say: '',
    goal: type === 'trou' ? 'Trouve ce qui manque' : 'Calcule',
    stage: calc(...parts.map((x) => (Array.isArray(x) ? frac(...x) : x)), '=', type === 'trou' ? frac(n, n) : BLANK),
    ...reponses([r, n], [[type === '−' ? a + b : r, type === '−' ? n : 2 * n], [r + 1, n], [r - 1, n], [r + 2, n], [r, n + 1], [r, n + 2]]),
    fill: frac(r, n),
    good: { html: `${dit(mots).join(' ')} = <b>${mots(fin, n)}</b>${fin === n ? ', c\'est 1 unité entière !' : ''}` },
    hint: () => ({ html: `Les parts ont toutes la même taille : des <b>${NOMS[n]}${n > 3 ? 's' : ''}</b>. ${type === 'trou' ? `Il en faut ${n} pour faire l'unité, et il y en a déjà ${a}.` : `${type === '−' ? 'Enlève' : 'Ajoute'} seulement les nombres du <b>haut</b>.`}${bande(a, n)}` }),
  };
}

// 1/2 + 1/4 : on recoupe d'abord la première en parts plus petites
export function recouper() {
  const [n, m] = pick(EGALES), k = rand(1, n - 1), v = k * m / n, j = rand(1, m - 1), plus = Math.random() < 0.55;
  const devant = plus ? Math.random() < 0.5 : v > j, r = plus ? v + j : Math.abs(v - j); // devant : la fraction à recouper est écrite en premier
  if (r > m || r === 0 || r === v) return recouper();
  const signe = plus ? '+' : '−', somme = (x) => (devant ? [x, signe, frac(j, m)] : [frac(j, m), signe, x]);
  const calcul = devant ? `${v} ${signe} ${j}` : `${j} ${signe} ${v}`;
  return {
    ...question('Recoupe en parts pareilles, puis calcule.',
      `<div class="ce2-carte ce2-recouper cp-cases">${deuxBandes([k, n], [0, m])}${calc(...somme(frac(k, n)))}${calc('=', ...somme(frac(kase(0), m)), '=', frac(kase(1), m))}</div>`,
      [v, r], nombresAuChoix([v, r], shuffle([k, k + j, r + 1, v + 1, j + 2, v + 2])),
      [`La bande du bas est coupée en <b>${m}</b>. Combien de parts faut-il pour faire ${frac(k, n)} ?`, `Les parts ont la même taille : calcule <b>${calcul}</b>.`],
      `${frac(k, n)} = ${frac(v, m)}, et ${calcul} = <b>${r}</b> : cela fait ${frac(r, m)}${r === m ? ', 1 unité entière !' : '.'}`),
    layout: 'quatre',
  };
}
