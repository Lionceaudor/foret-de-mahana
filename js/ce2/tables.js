// Le Bois des Multiplications (CE2) : les doubles, le sens de la multiplication, puis les tables de 2 à 10 dans les deux sens.
// D'après le programme de mathématiques du cycle 2 (2024). Pas encore de signe ÷, pas de chronomètre.
// Les questions passent par le moteur du CP (cp/game.js).
import { pick, rand, shuffle, dots, num, numOptions } from '../cp/pics.js';

export const CHAPTERS = [
  { id: 'doubles', emoji: '👯', title: 'Les doubles', subtitle: 'Deux fois le même nombre' },
  { id: 'comprendre', emoji: '🧺', title: 'Comprendre', subtitle: 'Que veut dire « fois » ?' },
  { id: 'faciles', emoji: '🌱', title: 'Tables faciles', subtitle: 'La table de 5 et la table de 10' },
  { id: 'moyennes', emoji: '🌿', title: 'Tables moyennes', subtitle: 'Les tables de 3, 4 et 6' },
  { id: 'grandes', emoji: '🌳', title: 'Grandes tables', subtitle: 'Les tables de 7, 8 et 9' },
  { id: 'retrouver', emoji: '🍄', title: 'Tout retrouver', subtitle: 'Les tables dans les deux sens' },
];

const BLANK = '<span class="blank">?</span>';
const calc = (...parts) => `<div class="cp-calc">${parts.map((x) => (typeof x === 'number' ? num(x) : x === '?' ? BLANK : `<span class="cp-op">${x}</span>`)).join('')}</div>`;

// L'indice part toujours d'un calcul plus facile. b : l'autre nombre
const ASTUCES = {
  1: (b) => `<b>1 fois ${b}</b>, c'est ${b} tout seul !`,
  10: (b) => `<b>10 × ${b}</b>, c'est ${b} dizaine${b > 1 ? 's' : ''}.`,
  2: (b) => `<b>2 × ${b}</b>, c'est le double de ${b} : ${b} + ${b}.`,
  5: (b) => `Compte de 5 en 5, <b>${b} fois</b> : 5, 10, 15…`,
  9: (b) => `<b>10 × ${b} = ${10 * b}</b>. Enlève une fois ${b}.`,
  4: (b) => `<b>4 fois</b>, c'est le double du double : 2 × ${b} = <b>${2 * b}</b>, puis le double de ${2 * b}.`,
  3: (b) => `<b>2 × ${b} = ${2 * b}</b>. Ajoute encore ${b}.`,
  6: (b) => `<b>5 × ${b} = ${5 * b}</b>. Ajoute encore ${b}.`,
  8: (b) => `<b>4 × ${b} = ${4 * b}</b>. Prends le double.`,
  7: (b) => `<b>5 × ${b} = ${5 * b}</b> et <b>2 × ${b} = ${2 * b}</b>. Additionne !`,
};
const FACILE = [1, 10, 2, 5, 9, 4, 3, 6, 8, 7]; // du plus facile au plus difficile
const astuce = (a, b) => (FACILE.indexOf(a) < FACILE.indexOf(b) ? ASTUCES[a](b) : ASTUCES[b](a));
// Les pièges sont les voisins dans les tables, et l'addition à la place de la multiplication
const pieges = (a, b) => [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, a + b];

export function produit(a, b) {
  return {
    say: '',
    goal: 'Combien ça fait ?',
    stage: calc(a, '×', b, '=', '?'),
    options: numOptions(a * b, pieges(a, b), 1),
    answer: String(a * b), fill: a * b,
    good: { html: `<b>${a} × ${b} = ${a * b}</b>` },
    hint: () => ({ html: astuce(a, b) }),
  };
}

export const table = (n) => () => produit(...shuffle([n, rand(1, 10)]));

function double() {
  const n = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 20, 25, 30, 40, 50]);
  return {
    ...produit(2, n),
    goal: `Le double de <b>${n}</b> ?`,
    stage: calc(n, '+', n, '=', '?') + (n <= 10 ? `<div class="cp-double">${dots(n)}${dots(n, '#7cc576')}</div>` : ''),
    options: numOptions(2 * n, [n, 2 * n + 2, 2 * n - 2, n + 2]),
    good: { html: `${n} + ${n} = <b>2 × ${n} = ${2 * n}</b>` },
    hint: () => ({ html: n > 10 && n % 10 ? `Double d'abord <b>${n - n % 10}</b>, puis <b>${n % 10}</b>, et additionne.` : `Le double, c'est <b>deux fois</b> le même nombre : ${n} + ${n}.` }),
  };
}

// ---------- Comprendre ----------

const OBJETS = [['🍎', 'pommes'], ['🍓', 'fraises'], ['🌰', 'châtaignes'], ['🍄', 'champignons'], ['🍪', 'biscuits']];
export const groupes = (g, k, e) => `<div class="ce2-groupes">${`<span>${e.repeat(k)}</span>`.repeat(g)}</div>`;

export function groupesEgaux(objets = OBJETS) {
  const g = rand(2, 5), k = rand(3, 5), [e, nom] = pick(objets);
  const q = {
    ...produit(g, k),
    stage: groupes(g, k, e),
    fill: undefined,
    good: { html: `${g} groupes de ${k} : ${Array(g).fill(k).join(' + ')}<br><b>${g} × ${k} = ${g * k}</b>` },
    hint: () => ({ html: `Il y a <b>${g} groupes</b>, et <b>${k}</b> ${nom} dans chaque groupe.` }),
  };
  if (Math.random() < 0.5) return { ...q, goal: `Combien y a-t-il de ${nom} en tout ?` };
  const ans = `${g} × ${k}`;
  return {
    ...q,
    goal: 'Quel calcul va avec l\'image ?',
    options: shuffle([ans, `${g} + ${k}`, `${g + 1} × ${k}`, `${g} × ${k + 1}`]).map((x) => ({ key: x, html: num(x), correct: x === ans })),
    answer: ans,
  };
}

export function tourner() {
  const [a, b] = shuffle([2, 3, 4, 5, 6, 7, 8, 9]);
  const hint = () => ({ html: `<b>${a} lignes de ${b}</b> ou <b>${b} lignes de ${a}</b> : on tourne la grille, et il y en a autant !` });
  const good = { html: `<b>${a} × ${b} = ${b} × ${a} = ${a * b}</b>` };
  if (Math.random() < 0.5) {
    return { ...produit(a, b), goal: `Tu sais que <b>${b} × ${a} = ${a * b}</b>. Alors…`, good, hint };
  }
  return {
    say: '',
    goal: 'Trouve le nombre qui manque',
    stage: `<div class="ce2-grille" style="--n:${b}">${'<i></i>'.repeat(a * b)}</div>${calc(a, '×', b, '=', b, '×', '?')}`,
    options: numOptions(a, [b, a + b, a * b], 1),
    answer: String(a), fill: a, good, hint,
  };
}

// ---------- Tout retrouver ----------

export function nombreCache() {
  const a = rand(2, 9), b = rand(2, 9), p = a * b;
  return {
    say: '',
    goal: 'Trouve le nombre caché',
    stage: pick([calc(a, '×', '?', '=', p), calc('?', '×', a, '=', p), calc(p, '=', a, '×', '?')]),
    options: numOptions(b, [b + 1, b - 1, b + 2, b - 2], 1, 10),
    answer: String(b), fill: b,
    good: { html: `<b>${a} × ${b} = ${p}</b>` },
    hint: () => ({ html: `Récite la table de ${a} jusqu'à <b>${p}</b> : combien de fois ${a} ?` }),
  };
}

// n : le nombre de départ, f : « f fois plus »
const PROBLEMES = [
  (n, f) => ['🔵', `Tom a ${n} billes. Léa en a ${f} fois plus. Combien de billes a Léa ?`],
  (n, f) => ['📖', `Un cahier coûte ${n} euros. Un livre coûte ${f} fois plus cher. Combien d'euros coûte le livre ?`],
  (n, f) => ['🎀', `Le ruban rouge mesure ${n}\u00a0cm. Le ruban bleu est ${f} fois plus long. Combien de centimètres mesure le ruban bleu ?`],
  (n, f) => ['🐿️', `Le petit écureuil a ${n} noisettes. Sa maman en a ${f} fois plus. Combien de noisettes a sa maman ?`],
];
function foisPlus() {
  const n = rand(3, 9), f = rand(2, 6);
  const [e, texte] = pick(PROBLEMES)(n, f);
  return {
    ...produit(f, n),
    goal: 'Lis bien le problème 👀',
    stage: `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte}</p></div>`,
    fill: undefined,
    hint: () => ({ html: `« ${f} fois plus », ce n'est pas « ${f} de plus » !<br>C'est <b>${f} fois ${n}</b> : ${Array(f).fill(n).join(' + ')}.` }),
  };
}

// Le grand mélange se joue au pavé de chiffres : on ne peut pas deviner
const melange = () => ({ ...(Math.random() < 0.3 ? nombreCache() : produit(rand(2, 9), rand(2, 9))), pad: true });

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({
  id: `ce2-mu-${id}`, chapter, emoji, title, subtitle, make, example,
  intro: intro.replace(/ ([×+−]) /g, '\u00a0$1\u00a0'), // un calcul ne se coupe pas en fin de ligne
});
export const recite = (n) => `<div class="ce2-fois">${Array.from({ length: 10 }, (_, i) => `<span>${n} × ${i + 1} = <b>${n * (i + 1)}</b></span>`).join('')}</div>`;
const T = (n, chapter, intro) => L(`table-${n}`, chapter, `×${n}`, `La table de\u00a0${n}`, `de ${n} × 1 à ${n} × 10`, table(n), intro, recite(n));

export const LEVELS = [
  L('doubles', 'doubles', '👯', 'Les doubles', 'deux fois le même nombre', double,
    'Le <b>double</b> d\'un nombre, c\'est <b>deux fois</b> ce nombre. Le double de 6, c\'est 6 + 6. On l\'écrit aussi <b>2 × 6</b>, et on lit « 2 fois 6 ».',
    `<div class="cp-double">${dots(6)}${dots(6, '#7cc576')}</div>`),
  T(2, 'doubles', 'La table de 2, ce sont les <b>doubles</b> : tu la connais déjà ! 2 × 7, c\'est 7 + 7.'),

  L('groupes', 'comprendre', '🧺', 'Des groupes égaux', '3 groupes de 5', () => groupesEgaux(),
    'Quand on ajoute plusieurs fois le <b>même</b> nombre, on peut multiplier.<br><b>3 groupes de 5</b>, c\'est 5 + 5 + 5, donc <b>3 × 5 = 15</b>.',
    groupes(3, 5, '🍎')),
  L('tourner', 'comprendre', '🔁', 'On peut tourner', '3 × 5 = 5 × 3', tourner,
    '<b>3 lignes de 5</b> ou <b>5 lignes de 3</b> : il y en a autant ! Donc <b>3 × 5 = 5 × 3</b>.<br>Bonne nouvelle : il y a deux fois moins de calculs à apprendre !',
    '<div class="ce2-grille" style="--n:5">' + '<i></i>'.repeat(15) + '</div>'),

  T(5, 'faciles', 'Compte de 5 en 5, comme les minutes sur l\'horloge ! Les résultats finissent toujours par <b>0</b> ou <b>5</b>.'),
  T(10, 'faciles', '10 × 7, c\'est <b>7 dizaines</b> : 70. Les résultats finissent toujours par <b>0</b>.'),

  T(3, 'moyennes', 'Pars du double, et ajoute encore une fois le nombre : 3 × 7, c\'est 14 + 7 = <b>21</b>.'),
  T(4, 'moyennes', '4 fois, c\'est le <b>double du double</b> : pour 4 × 7, le double de 7 est 14, et le double de 14 est <b>28</b>.'),
  T(6, 'moyennes', 'Pars de la table de 5, et ajoute encore une fois le nombre : 6 × 7, c\'est 35 + 7 = <b>42</b>.'),

  T(7, 'grandes', 'Tu connais déjà presque tout grâce aux autres tables ! Le plus difficile, <b>7 × 8 = 56</b>, se retient avec 5, 6, 7, 8 : <b>56 = 7 × 8</b>.'),
  T(8, 'grandes', 'C\'est le double de la table de 4 : 4 × 6 = 24, donc 8 × 6 = <b>48</b>.'),
  T(9, 'grandes', 'Pars de la table de 10, et enlève une fois le nombre : 9 × 6, c\'est 60 − 6 = <b>54</b>.'),

  L('cache', 'retrouver', '🔎', 'Le nombre caché', '7 × ? = 42', nombreCache,
    'Un nombre s\'est caché sous un champignon ! Pour <b>7 × ? = 42</b>, récite la table de 7 jusqu\'à 42 : 7, 14, 21, 28, 35, <b>42</b>. C\'est 6 fois !'),
  L('fois-plus', 'retrouver', '🧩', 'Fois plus', 'petits problèmes', foisPlus,
    'Attention au piège ! Tom a 5 billes.<br><b>3 de plus</b>, c\'est 5 + 3 = 8 billes.<br><b>3 fois plus</b>, c\'est 3 × 5 = <b>15</b> billes !'),
  L('melange', 'retrouver', '🏆', 'Le grand mélange', 'toutes les tables', melange,
    'Toutes les tables sont mélangées, et cette fois tu <b>tapes</b> le résultat. Prends ton temps, tu as tout appris !'),
];
