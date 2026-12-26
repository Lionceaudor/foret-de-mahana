// La Rivière des Mesures (CE2) : longueurs, masses et contenances.
// D'après le programme de mathématiques du cycle 2 (2024) : pas de nombres à virgule ni de tableau de conversion,
// on passe d'une unité à l'autre avec les égalités connues (1 m = 100 cm). Les questions passent par le moteur du CP (cp/game.js).
import { pick, rand, shuffle } from '../cp/pics.js';

export const CHAPTERS = [
  { id: 'longueurs', emoji: '📏', title: 'Les longueurs', subtitle: 'mm, cm, dm, m et km' },
  { id: 'masses', emoji: '⚖️', title: 'Les masses', subtitle: 'g, kg et t' },
  { id: 'contenances', emoji: '💧', title: 'Les contenances', subtitle: 'cL, dL et L' },
  { id: 'melange', emoji: '🌊', title: 'Tout mélanger', subtitle: 'Problèmes et grand mélange' },
];

const BLANK = '<span class="blank">?</span>';
export const nombre = (n) => n.toLocaleString('fr').replace('\u202f', '\u00a0'); // l'espace fine se voit à peine
export const mes = (n, u) => `${nombre(n)}\u00a0${u}`; // une mesure ne se coupe pas en fin de ligne
export const calc = (gauche, signe, droite) => `<div class="cp-calc">${[gauche, signe, droite].map((x) => `<span class="ce2-mesure">${x}</span>`).join('')}</div>`;

// Quatre réponses : la bonne, puis les premiers pièges qui en sont différents
export const choix = (bonne, pieges) => shuffle([...new Set([bonne, ...pieges])].slice(0, 4)).map((v) => ({
  key: String(v), html: `<span class="cp-word cp-word--opt">${typeof v === 'number' ? nombre(v) : v}</span>`, correct: v === bonne,
}));

// Deux unités qui se suivent : [grande, petite, combien de petites dans une grande]
export const CM_MM = ['cm', 'mm', 10], DM_CM = ['dm', 'cm', 10], M_DM = ['m', 'dm', 10], M_CM = ['m', 'cm', 100], KM_M = ['km', 'm', 1000];
export const KG_G = ['kg', 'g', 1000], T_KG = ['t', 'kg', 1000];
const L_DL = ['L', 'dL', 10], DL_CL = ['dL', 'cL', 10], L_CL = ['L', 'cL', 100];

const egalite = ([U, u, f]) => `<b>1\u00a0${U} = ${mes(f, u)}</b>`;
// 215 cm s'écrit « 2 m 15 cm »
const compose = (n, [U, u, f]) => [[Math.floor(n / f), U], [n % f, u]].filter(([x]) => x).map(([x, v]) => mes(x, v)).join('\u00a0');

// ---------- Quelle unité ? ----------

const REPERES = {
  mm: "l'épaisseur d'une pièce", cm: "la largeur d'un doigt", m: 'un très grand pas', km: "un quart d'heure de marche",
  g: 'un trombone', kg: 'un paquet de sucre', t: 'une petite voiture',
  cL: 'une grande cuillère', dL: 'un tout petit verre', L: 'une brique de lait',
};
const reperes = (unites) => unites.map((u) => `<b>1\u00a0${u}</b> : ${REPERES[u]}`).join('<br>');

export const OBJETS_L = [
  ['🐜', 'Une fourmi mesure', 5, 'mm'], ['🐞', 'Une coccinelle mesure', 7, 'mm'], ['🐝', 'Une abeille mesure', 12, 'mm'],
  ['✏️', 'Un crayon neuf mesure', 17, 'cm'], ['🥕', 'Une carotte mesure', 18, 'cm'], ['📖', 'Un livre mesure', 25, 'cm'], ['🦶', "Le pied d'un enfant mesure", 21, 'cm'],
  ['🚌', 'Un bus mesure', 12, 'm'], ['🦒', 'Une girafe mesure', 5, 'm'], ['🏊', 'Une grande piscine mesure', 25, 'm'],
  ['🚲', 'En une heure de vélo, on parcourt', 15, 'km'], ['🚂', 'En une heure, un train rapide parcourt', 300, 'km'], ['🗺️', 'Par la route, de Paris à Marseille, il y a', 775, 'km'],
];
export const OBJETS_M = [
  ['🍎', 'Une pomme pèse', 150, 'g'], ['🍓', 'Une fraise pèse', 15, 'g'], ['✏️', 'Un crayon pèse', 5, 'g'], ['🥐', 'Un croissant pèse', 60, 'g'], ['🍫', 'Une tablette de chocolat pèse', 100, 'g'],
  ['🐱', 'Un chat pèse', 4, 'kg'], ['🧒', 'Un enfant de 8 ans pèse', 25, 'kg'], ['🚲', 'Un vélo pèse', 12, 'kg'], ['🐼', 'Un panda géant pèse', 100, 'kg'],
  ['🐘', 'Un éléphant pèse', 5, 't'], ['🚌', 'Un bus pèse', 12, 't'], ['🐳', 'Une baleine bleue pèse', 150, 't'],
];
const OBJETS_C = [
  ['🥛', 'Un verre contient', 20, 'cL'], ['🍼', 'Un biberon contient', 25, 'cL'], ['🎒', 'La gourde du cartable contient', 50, 'cL'], ['☕', 'Une petite tasse à café contient', 8, 'cL'], ['🥤', 'Une canette contient', 33, 'cL'],
  ['🥣', 'Un grand bol contient', 4, 'dL'], ['🧃', 'Une petite brique de jus contient', 2, 'dL'],
  ['🛁', 'Une baignoire contient', 150, 'L'], ['🪣', 'Un seau contient', 10, 'L'], ['🚗', "Le réservoir d'une voiture contient", 50, 'L'], ['🐟', 'Un grand aquarium contient', 100, 'L'], ['🍲', 'Une grosse marmite contient', 8, 'L'],
];

export const unite = (objets, unites) => () => {
  const [e, texte, n, u] = pick(objets);
  return {
    say: '',
    goal: 'Choisis la bonne unité',
    stage: `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte} environ <b>${nombre(n)}</b>\u00a0${BLANK}</p></div>`,
    options: unites.map((x) => ({ key: x, html: `<span class="cp-word cp-word--opt">${x}</span>`, correct: x === u })),
    layout: unites.length === 3 ? 'three' : '',
    answer: u, fill: u,
    good: { html: `${texte} environ <b>${mes(n, u)}</b>.` },
    hint: () => ({ html: reperes(unites) }),
  };
};

// ---------- Mesurer avec une règle ----------

// Un crayon posé au-dessus d'une règle de 10 cm ; from et len en millimètres
export function regle(from, len, couleur) {
  const X = (mm) => 14 + mm * 3.2, a = X(from), b = X(from + len);
  const traits = Array.from({ length: 101 }, (_, i) => `<path d="M${X(i)} 62v${i % 10 ? (i % 5 ? 9 : 14) : 20}"/>`).join('');
  return `<svg class="ce2-dessin" viewBox="0 0 348 112" role="img" aria-label="Un crayon au-dessus d'une règle graduée, de ${compose(from, CM_MM) || 0} à ${compose(from + len, CM_MM)}">
    <rect x="2" y="62" width="344" height="48" rx="8" fill="#ffe9a8" stroke="#d9a93a" stroke-width="2"/>
    <g stroke="#3b2f2a" stroke-width="1.2">${traits}</g>
    <g class="ce2-dessin__n">${Array.from({ length: 11 }, (_, i) => `<text x="${X(i * 10)}" y="101">${i}</text>`).join('')}</g>
    <path d="M${a} 30V62M${b} 30V62" stroke="#b4503b" stroke-width="1.5" stroke-dasharray="4 3"/>
    <path d="M${a + 9} 16H${b - 20}V44H${a + 9}Z" fill="${couleur}"/><path d="M${a + 9} 25H${b - 20}V34H${a + 9}Z" fill="#fff" opacity=".3"/>
    <rect x="${a}" y="16" width="10" height="28" rx="4" fill="#f48fb1"/>
    <path d="M${b - 20} 16L${b} 30L${b - 20} 44Z" fill="#f1d3ad"/><path d="M${b - 7} 25L${b} 30L${b - 7} 35Z" fill="#3b2f2a"/>
  </svg>`;
}
export const CRAYONS = ['#3a8ee6', '#43a047', '#ef6f6c', '#9a78d8'];

export function mesurer() {
  const from = pick([0, 0, 0, 1, 2, 3]), len = rand(3, 10 - from), fin = from + len;
  return {
    say: '',
    goal: 'Combien mesure le crayon ?',
    stage: regle(from * 10, len * 10, pick(CRAYONS)),
    options: choix(mes(len, 'cm'), [fin, len + 1, len - 1, len + 2].map((x) => mes(x, 'cm'))),
    answer: mes(len, 'cm'),
    good: { html: from ? `De ${from} à ${fin}, il y a <b>${mes(len, 'cm')}</b>.` : `Le crayon mesure <b>${mes(len, 'cm')}</b>.` },
    hint: () => ({ html: from ? `Attention, le crayon ne commence pas à 0 ! Compte les centimètres de <b>${from}</b> à <b>${fin}</b>.` : 'Le crayon commence à <b>0</b>. Lis le nombre sous sa pointe.' }),
  };
}

function millimetres() {
  const c = rand(3, 8), m = rand(1, 9);
  const dit = (x, y) => `${mes(x, 'cm')} ${mes(y, 'mm')}`;
  return {
    say: '',
    goal: 'Combien mesure le crayon, au millimètre près ?',
    stage: regle(0, c * 10 + m, pick(CRAYONS)),
    options: choix(dit(c, m), [dit(c, 10 - m), dit(m, c), dit(c + 1, m), dit(c - 1, m), dit(c + 2, m)]),
    answer: dit(c, m),
    good: { html: `<b>${dit(c, m)}</b>, c'est aussi ${mes(c * 10 + m, 'mm')}.` },
    hint: () => ({ html: `La pointe a dépassé le <b>${c}</b>. Compte les petits traits après ${c}. Le trait moyen, c'est ${mes(5, 'mm')}.` }),
  };
}

// ---------- Changer d'unité ----------

// 3 m = ? cm, ou 300 cm = ? m
export const convertir = (paires) => () => {
  const paire = pick(paires), [U, u, f] = paire, n = rand(2, 9);
  const versPetite = Math.random() < 0.6, r = versPetite ? n * f : n;
  return {
    say: '',
    goal: 'Complète',
    stage: versPetite ? calc(mes(n, U), '=', `${BLANK}\u00a0${u}`) : calc(mes(n * f, u), '=', `${BLANK}\u00a0${U}`),
    options: choix(r, [n, n * 10, n * 100, n * 1000]),
    answer: String(r), fill: nombre(r),
    good: { html: `<b>${mes(n, U)} = ${mes(n * f, u)}</b>` },
    hint: () => ({ html: `${egalite(paire)}<br>${versPetite ? `${mes(n, U)}, c'est <b>${n} fois</b> ${mes(f, u)}.` : `Combien de fois ${mes(f, u)} dans ${mes(n * f, u)} ?`}` }),
  };
};

// 2 m 15 cm = ? cm
export const assembler = (paires) => () => {
  const paire = pick(paires), [U, u, f] = paire;
  const x = rand(1, 9), y = f === 1000 ? pick([5, 20, 50, 100, 250, 400, 750]) : rand(1, f - 1), r = x * f + y;
  return {
    say: '',
    goal: `Écris tout en <b>${u}</b>`,
    stage: calc(compose(r, paire), '=', `${BLANK}\u00a0${u}`),
    options: choix(r, [Number(`${x}${y}`), x * f * 10 + y, x * f / 10 + y, x * f + y * 10, x + y]),
    answer: String(r), fill: nombre(r),
    good: { html: `${mes(x * f, u)} + ${mes(y, u)} = <b>${mes(r, u)}</b>` },
    hint: () => ({ html: `${egalite(paire)}, donc ${mes(x, U)} = ${mes(x * f, u)}.<br>Ajoute encore ${mes(y, u)}.` }),
  };
};

// 215 cm = 2 m 15 cm
export const separer = (paires) => () => {
  const paire = pick(paires), [U, u, f] = paire;
  const x = rand(1, 9), y = f === 1000 ? pick([20, 50, 100, 250, 400, 750]) : pick([...Array(f).keys()].filter((k) => k && k !== x)), r = x * f + y;
  const dit = (a, b) => `${mes(a, U)}\u00a0${mes(b, u)}`;
  return {
    say: '',
    goal: 'Trouve la même mesure',
    stage: calc(mes(r, u), '=', BLANK),
    options: choix(dit(x, y), [dit(y, x), dit(x * 10, y), dit(x + 1, y), dit(x, y * 10)]),
    answer: dit(x, y), fill: dit(x, y),
    good: { html: `${mes(r, u)} = ${mes(x * f, u)} + ${mes(y, u)} = <b>${dit(x, y)}</b>` },
    hint: () => ({ html: `${egalite(paire)}<br>Dans ${mes(r, u)}, il y a <b>${mes(x * f, u)}</b>, et il reste ${mes(y, u)}.` }),
  };
};

export const parmi = (...jeux) => () => pick(jeux)();

// ---------- Comparer ----------

const ANIMAUX = [['🐸', 'La grenouille'], ['🐰', 'Le lapin'], ['🐿️', "L'écureuil"], ['🦊', 'Le renard']];
export const SIGNES = { '-1': '&lt;', 0: '=', 1: '&gt;' };
export const LECTURE = { '-1': 'plus petit que', 0: 'égal à', 1: 'plus grand que' };

// 1 m 20 cm ? 95 cm ; saut : le pas entre deux mesures
export const signe = (paire, saut) => () => {
  const [, u, f] = paire;
  const n = f + saut * rand(1, 2 * f / saut), n2 = n + pick([0, saut, -saut, f, -f]);
  const [a, b] = shuffle([[n, compose(n, paire)], [n2, mes(n2, u)]]);
  const s = String(Math.sign(a[0] - b[0]));
  return {
    say: '',
    goal: 'Mets le bon signe',
    stage: calc(a[1], '<span class="blank blank--sign">?</span>', b[1]),
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === s })),
    layout: 'three',
    answer: s, fill: SIGNES[s],
    good: { html: `${a[1]} est <b>${LECTURE[s]}</b> ${b[1]}.` },
    hint: () => ({ html: `Écris tout en ${u} pour comparer :<br>${egalite(paire)}, donc ${compose(n, paire)} = <b>${mes(n, u)}</b>.` }),
  };
};

export const classer = (paire, saut, plus, moins) => () => {
  const [, u, f] = paire;
  const valeurs = Array.from({ length: 2 * f / saut }, (_, i) => f * 0.6 + i * saut);
  const grande = pick(valeurs.filter((x) => x > f));
  const n = [grande, ...shuffle(valeurs.filter((x) => x !== grande)).slice(0, 3)];
  // La première avec la grande unité, la deuxième avec la petite : il faut toujours convertir pour comparer
  const ecrit = n.map((x, i) => (i === 1 || (i && Math.random() < 0.5) ? mes(x, u) : compose(x, paire)));
  const ordre = shuffle([0, 1, 2, 3]), veutPlus = Math.random() < 0.5;
  const k = n.indexOf(veutPlus ? Math.max(...n) : Math.min(...n)), [, nom] = ANIMAUX[k];
  return {
    say: '',
    goal: veutPlus ? plus : moins,
    stage: `<div class="ce2-cartes">${ordre.map((i) => `<span>${ANIMAUX[i][0]} <b>${ecrit[i]}</b></span>`).join('')}</div>`,
    options: ordre.map((i) => ({ key: ANIMAUX[i][1], html: `<span class="cp-word cp-word--opt">${ANIMAUX[i][1]}</span>`, correct: i === k })),
    answer: nom,
    good: { html: `Dans l'ordre : ${[...n].sort((a, b) => a - b).map((x) => (x === n[k] ? `<b>${mes(x, u)}</b>` : mes(x, u))).join(', ')}.` },
    hint: () => ({ html: `Écris tout en ${u} pour comparer. ${egalite(paire)}` }),
  };
};

// ---------- Le périmètre ----------

const TRIANGLES = [[5, 4, 3], [6, 5, 5], [7, 5, 4], [8, 6, 5], [9, 7, 6], [6, 6, 6]]; // base, côté gauche, côté droit

function perimetre() {
  const forme = pick(['carré', 'rectangle', 'triangle']), u = pick(['cm', 'm']);
  const a = rand(5, 12), b = rand(3, a - 1);
  const cotes = { carré: [a, a, a, a], rectangle: [a, b, a, b], triangle: pick(TRIANGLES) }[forme];
  const p = cotes.reduce((s, c) => s + c), [x, y, z] = cotes;
  // Les sommets, à l'échelle, en partant du bas à gauche
  const h = forme === 'triangle' ? (x * x + y * y - z * z) / (2 * x) : 0;
  const pts = forme === 'triangle' ? [[0, 0], [x, 0], [h, Math.sqrt(y * y - h * h)]] : [[0, 0], [x, 0], [x, y], [0, y]];
  const haut = Math.max(...pts.map(([, q]) => q)), k = Math.min(190 / x, 110 / haut), gauche = 150 - x * k / 2;
  const P = ([q, r]) => [gauche + q * k, 28 + (haut - r) * k];
  const texte = ([q, r], n, ancre) => `<text x="${q}" y="${r}" text-anchor="${ancre}">${mes(n, u)}</text>`;
  const milieu = (i, j) => P([(pts[i][0] + pts[j][0]) / 2, (pts[i][1] + pts[j][1]) / 2]);
  const bas = milieu(0, 1), droite = milieu(1, 2), autre = milieu(0, 2);
  // Carré : un seul côté est écrit. Rectangle : deux. L'enfant sait que les autres sont égaux.
  const noms = [texte([bas[0], bas[1] + 23], x, 'middle'),
    forme === 'rectangle' && texte([droite[0] + 9, droite[1] + 6], y, 'start'),
    forme === 'triangle' && texte([droite[0] + 11, droite[1]], z, 'start') + texte([autre[0] - 11, autre[1]], y, 'end')].filter(Boolean).join('');
  const somme = cotes.join(' + ');
  return {
    say: '',
    goal: `Quel est le périmètre de ce ${forme} ?`,
    stage: `<div class="cp-calc"><svg class="ce2-dessin" viewBox="0 0 300 168" role="img" aria-label="Un ${forme}, côtés de ${[...new Set(cotes)].map((c) => mes(c, u)).join(', ')}">
      <path d="M${pts.map((q) => P(q).join(' ')).join('L')}Z" fill="#d3f0f2" stroke="#1c7582" stroke-width="5" stroke-linejoin="round"/>${noms}</svg></div>`,
    options: choix(mes(p, u), [x + y, forme === 'triangle' ? y + z : x * y, p - y, p + 2, p + 4].map((v) => mes(v, u))),
    answer: mes(p, u),
    good: { html: `Le tour du ${forme} : ${somme} = <b>${mes(p, u)}</b>` },
    hint: () => ({ html: `Le périmètre, c'est la longueur du <b>tour</b>. ${{ carré: 'Un carré a 4 côtés égaux.', rectangle: 'Un rectangle a 2 longueurs et 2 largeurs.', triangle: 'Additionne les 3 côtés.' }[forme]}` }),
  };
}

// ---------- La balance et le verre gradué ----------

const LEGERS = [['🍇', 'le raisin'], ['📖', 'le livre'], ['🥦', 'le brocoli'], ['🍰', 'le gâteau']];
const LOURDS = [['🎃', 'la citrouille'], ['🎒', 'le sac'], ['🍍', "l'ananas"]];

export function balance(gros = true) {
  const lourd = Math.random() < 0.5 && gros, [e, nom] = pick(lourd ? LOURDS : LEGERS);
  const poids = [...(lourd ? [pick([1000, 2000])] : []), ...shuffle([500, 200, 100, 50]).slice(0, rand(2, 3)).sort((a, b) => b - a)];
  const n = poids.reduce((s, x) => s + x), dit = (x) => compose(x, KG_G);
  const masse = (x, i) => {
    const h = 34 + 8 * Math.log10(x / 50), g = 246 - poids.length * 19 + i * 38;
    return `<g transform="translate(${g} 88)"><rect x="11" y="${-h - 9}" width="14" height="12" rx="5" fill="#c98f2b"/><rect x="1" y="${-h}" width="34" height="${h}" rx="5" fill="#ffd45c" stroke="#c98f2b" stroke-width="2"/><text x="18" y="${-h / 2 - 1}">${x < 1000 ? x : x / 1000}</text><text x="18" y="${-h / 2 + 14}">${x < 1000 ? 'g' : 'kg'}</text></g>`;
  };
  return {
    say: '',
    goal: `Combien pèse ${nom} ?`,
    stage: `<div class="cp-calc"><svg class="ce2-dessin ce2-balance" viewBox="0 0 334 150" role="img" aria-label="Une balance en équilibre. D'un côté ${nom}, de l'autre : ${poids.map(dit).join(', ')}">
      <path d="M88 96V112H246V96M167 112V138" fill="none" stroke="#8a5f45" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="112" y="134" width="110" height="13" rx="6" fill="#8a5f45"/><path d="M8 88H168L154 98H22ZM166 88H326L312 98H180Z" fill="#5fb9c4"/>
      <image href="${self.emojiFile(e)}" x="50" y="10" width="78" height="78"/>${poids.map(masse).join('')}</svg></div>`,
    options: choix(dit(n), [n + 100, n - 100, n + 50, gros ? n + 1000 : n + 10].map(dit)),
    answer: dit(n),
    good: { html: `${poids.map(dit).join(' + ')} = <b>${dit(n)}</b>` },
    hint: () => ({ html: `La balance est droite : c'est aussi lourd des deux côtés. <b>Additionne</b> toutes les masses.` }),
  };
}

// Un verre d'un litre, rempli jusqu'à n centilitres
function verre(n, u) {
  const Y = (cl) => 158 - cl * 1.35, pas = u === 'cL' ? 5 : 10;
  const traits = Array.from({ length: 100 / pas }, (_, i) => (i + 1) * pas).map((cl) => `<path d="M176 ${Y(cl)}h${cl % 10 ? -12 : cl % 20 ? -20 : -30}"/>`).join('');
  return `<div class="cp-calc"><svg class="ce2-dessin ce2-verre" viewBox="0 0 250 168" role="img" aria-label="Un verre gradué de 1 litre, rempli jusqu'à ${u === 'cL' ? n : n / 10}">
    <path d="M66 ${Y(n)}H178V152Q178 162 168 162H76Q66 162 66 152Z" fill="#7fd0ee"/><path d="M66 ${Y(n)}H178" stroke="#2b72ad" stroke-width="3"/>
    <path d="M56 10H66V152Q66 162 76 162H168Q178 162 178 152V10" fill="none" stroke="#6d8a99" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <g stroke="#3b2f2a" stroke-width="2">${traits}</g>
    <g>${[20, 40, 60, 80, 100].map((cl) => `<text x="186" y="${Y(cl) + 6}" text-anchor="start">${cl === 100 ? '1\u00a0L' : mes(u === 'cL' ? cl : cl / 10, u)}</text>`).join('')}</g></svg></div>`;
}

function verreGradue() {
  const u = pick(['cL', 'cL', 'dL']), n = u === 'cL' ? 5 * rand(3, 19) : 10 * rand(1, 9);
  const v = u === 'cL' ? n : n / 10, dessous = n - n % 20;
  const pieges = u === 'cL' ? [n + 10, n - 10, n + 5, n - 5] : [v + 1, v - 1, v + 2, v + 3].filter((x) => x);
  return {
    say: '',
    goal: "Combien y a-t-il d'eau dans le verre ?",
    stage: verre(n, u),
    options: choix(mes(v, u), pieges.map((x) => mes(x, u))),
    answer: mes(v, u),
    good: { html: `L'eau arrive à <b>${mes(v, u)}</b>.` },
    hint: () => ({ html: `${u === 'cL' ? `Un grand trait tous les ${mes(10, u)}, un petit trait à la moitié.` : `Il y a un trait pour chaque ${mes(1, u)}.`}${dessous ? `<br>Pars de <b>${mes(u === 'cL' ? dessous : dessous / 10, u)}</b> et avance trait par trait.` : ''}` }),
  };
}

// ---------- Problèmes ----------

// [émoji, texte, réponse, unité, pièges, indice]
const PROBLEMES = [
  () => { const a = 5 * rand(3, 17); return ['🎀', `Un ruban mesure 1\u00a0m. On coupe un morceau de ${mes(a, 'cm')}. Combien de centimètres reste-t-il ?`, 100 - a, 'cm', [100 + a, 1000 - a, a, 110 - a], `${egalite(M_CM)}. Enlève ${mes(a, 'cm')}.`]; },
  () => { const n = rand(2, 5), a = 100 * rand(2, 9); return ['🧺', `Un panier vide pèse ${mes(a, 'g')}. On y met ${mes(n, 'kg')} de pommes. Combien de grammes pèse le panier plein ?`, n * 1000 + a, 'g', [n + a, n * 100 + a, n * 1000, n * 1000 - a], `${egalite(KG_G)}, donc ${mes(n, 'kg')} = ${mes(n * 1000, 'g')}.`]; },
  () => { const n = rand(2, 6), a = 100 * rand(2, 9); return ['🐾', `La rivière est à ${mes(n, 'km')}. Mahana a déjà marché ${mes(a, 'm')}. Combien de mètres reste-t-il ?`, n * 1000 - a, 'm', [n * 1000 + a, n * 1000, a, n * 1000 - a - 1000], `${egalite(KM_M)}, donc ${mes(n, 'km')} = ${mes(n * 1000, 'm')}.`]; },
  () => { const v = pick([10, 20, 25, 50]), n = rand(1, 2), r = n * 100 / v; return ['🥛', `Une carafe contient ${mes(n, 'L')} d'eau. Combien de verres de ${mes(v, 'cL')} peut-on remplir ?`, r, 'verres', [r + 1, r * 10, r - 1, r + 2], `${egalite(L_CL)}. Compte de ${v} en ${v} jusqu'à ${mes(n * 100, 'cL')}.`]; },
  () => { const c = rand(5, 20); return ['🌱', `Le jardin est un carré de ${mes(c, 'm')} de côté. Quelle longueur de clôture faut-il pour en faire le tour ?`, 4 * c, 'm', [2 * c, 3 * c, c + 4, 4 * c + 4], 'Le tour, c\'est le <b>périmètre</b>. Un carré a 4 côtés égaux.']; },
  () => { const n = rand(2, 9), g = pick([100, 200, 250]); return ['🍫', `Une tablette pèse ${mes(g, 'g')}. Combien de grammes pèsent ${n} tablettes ?`, n * g, 'g', [n + g, n * g + g, n * g - g, n * g * 10], `C'est <b>${n} fois</b> ${mes(g, 'g')}.`]; },
];

function probleme() {
  const [e, texte, r, u, pieges, indice] = pick(PROBLEMES)();
  return {
    say: '',
    goal: 'Lis bien le problème 👀',
    stage: `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte}</p></div>`,
    options: choix(mes(r, u), pieges.map((x) => mes(x, u))),
    answer: mes(r, u),
    good: { html: `La réponse est <b>${mes(r, u)}</b>.` },
    hint: () => ({ html: indice }),
  };
}

// Le grand mélange se joue au pavé de chiffres : on ne peut pas deviner
const PAIRES = [CM_MM, M_CM, KM_M, KG_G, T_KG, L_DL, L_CL];
const melange = () => ({ ...parmi(convertir(PAIRES), assembler(PAIRES))(), pad: true });

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({ id: `ce2-me-${id}`, chapter, emoji, title, subtitle, make, intro, example });
const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>`;

export const LEVELS = [
  L('unite-l', 'longueurs', '🐜', 'Quelle unité ?', 'mm, cm, m ou km', unite(OBJETS_L, ['mm', 'cm', 'm', 'km']),
    'Pour mesurer une longueur, on choisit une unité : petite pour une fourmi, grande pour un voyage. Retiens ces repères !', fiche(reperes(['mm', 'cm', 'm', 'km']))),
  L('regle', 'longueurs', '✏️', 'Je mesure', 'avec une règle', mesurer,
    'On place le <b>0</b> de la règle au début du crayon, et on lit le nombre sous la pointe. Si le crayon ne commence pas à 0, on <b>compte</b> les centimètres.', regle(0, 70, CRAYONS[0])),
  L('regle-mm', 'longueurs', '🔎', 'Au millimètre près', '5 cm 3 mm', millimetres,
    `Entre deux nombres de la règle, il y a 10 petits espaces : chacun mesure <b>1\u00a0millimètre</b>. ${egalite(CM_MM)}.<br>Ce crayon mesure <b>5\u00a0cm 3\u00a0mm</b>.`, regle(0, 53, CRAYONS[1])),
  L('convertir-l', 'longueurs', '🔁', "Changer d'unité", '3 m = 300 cm', convertir([CM_MM, DM_CM, M_DM, M_CM, KM_M]),
    'La même longueur peut s\'écrire avec plusieurs unités. Il suffit de connaître ces égalités !', fiche(...[CM_MM, DM_CM, M_DM, M_CM, KM_M].map(egalite))),
  L('assembler-l', 'longueurs', '🧩', 'Deux unités ensemble', '2 m 15 cm = 215 cm', parmi(assembler([CM_MM, M_CM, KM_M]), separer([CM_MM, M_CM, KM_M])),
    `Pour écrire <b>2\u00a0m 15\u00a0cm</b> en centimètres : 2\u00a0m, c'est 200\u00a0cm. On ajoute 15\u00a0cm, et on trouve <b>215\u00a0cm</b>.<br>Attention au zéro caché : 2\u00a0m 5\u00a0cm, c'est <b>205\u00a0cm</b> !`),
  L('comparer-l', 'longueurs', '🐸', 'Le concours de sauts', 'comparer des longueurs', parmi(signe(M_CM, 5), classer(M_CM, 5, 'Qui a sauté le plus loin ?', 'Qui a sauté le moins loin ?')),
    'Pour comparer deux longueurs, on les écrit d\'abord dans la <b>même unité</b>.<br>1\u00a0m 20\u00a0cm, c\'est 120\u00a0cm. C\'est plus grand que 95\u00a0cm !', calc('1\u00a0m\u00a020\u00a0cm', '&gt;', '95\u00a0cm')),
  L('perimetre', 'longueurs', '🏞️', 'Le tour du jardin', 'le périmètre', perimetre,
    'Le <b>périmètre</b>, c\'est la longueur du tour. On additionne tous les côtés.<br>Un rectangle de 6\u00a0cm sur 4\u00a0cm : 6 + 4 + 6 + 4 = <b>20\u00a0cm</b>.'),

  L('unite-m', 'masses', '🐘', 'Quelle unité ?', 'g, kg ou t', unite(OBJETS_M, ['g', 'kg', 't']),
    'La <b>masse</b> dit si un objet est lourd ou léger. On la mesure en grammes, en kilogrammes ou en tonnes.', fiche(reperes(['g', 'kg', 't']))),
  L('balance', 'masses', '⚖️', 'La balance', 'lire une masse', () => balance(),
    'Quand la balance est droite, c\'est <b>aussi lourd</b> des deux côtés. On additionne les masses pour connaître la masse de l\'objet.<br>500\u00a0g + 200\u00a0g + 50\u00a0g = <b>750\u00a0g</b>.'),
  L('convertir-m', 'masses', '🔁', "Changer d'unité", '3 kg = 3 000 g', parmi(convertir([KG_G, T_KG]), assembler([KG_G, T_KG]), separer([KG_G, T_KG])),
    'Un kilogramme, c\'est mille grammes. Une tonne, c\'est mille kilogrammes !', fiche(egalite(KG_G), egalite(T_KG), '2\u00a0kg 350\u00a0g = <b>2\u00a0350\u00a0g</b>')),
  L('comparer-m', 'masses', '🧺', 'Les paniers', 'comparer des masses', parmi(signe(KG_G, 50), classer(KG_G, 50, 'Qui porte le panier le plus lourd ?', 'Qui porte le panier le plus léger ?')),
    'Pour comparer deux masses, on les écrit dans la <b>même unité</b>.<br>1\u00a0kg 50\u00a0g, c\'est 1\u00a0050\u00a0g. C\'est plus grand que 900\u00a0g !', calc('1\u00a0kg\u00a050\u00a0g', '&gt;', '900\u00a0g')),

  L('unite-c', 'contenances', '🛁', 'Quelle unité ?', 'cL, dL ou L', unite(OBJETS_C, ['cL', 'dL', 'L']),
    'La <b>contenance</b>, c\'est la quantité de liquide qu\'un récipient peut contenir. On la mesure en centilitres, en décilitres ou en litres.', fiche(reperes(['cL', 'dL', 'L']))),
  L('verre', 'contenances', '🥛', 'Le verre gradué', "mesurer l'eau", verreGradue,
    'On regarde où arrive l\'eau, puis on lit le trait. Ici, l\'eau arrive entre 60 et 80 : c\'est <b>70\u00a0cL</b>.', verre(70, 'cL')),
  L('convertir-c', 'contenances', '🔁', "Changer d'unité", '2 L = 200 cL', parmi(convertir([L_DL, L_CL, DL_CL]), assembler([L_DL, L_CL]), separer([L_DL, L_CL])),
    'Dans un litre, il y a dix décilitres, ou cent centilitres.', fiche(egalite(L_DL), egalite(L_CL), egalite(DL_CL), '7\u00a0L 80\u00a0cL = <b>780\u00a0cL</b>')),
  L('comparer-c', 'contenances', '🪣', "La corvée d'eau", 'comparer des contenances', parmi(signe(L_CL, 5), classer(L_CL, 5, "Qui rapporte le plus d'eau ?", "Qui rapporte le moins d'eau ?")),
    'Pour comparer deux contenances, on les écrit dans la <b>même unité</b>.<br>1\u00a0L 5\u00a0cL, c\'est 105\u00a0cL. C\'est plus petit que 150\u00a0cL !', calc('1\u00a0L\u00a05\u00a0cL', '&lt;', '150\u00a0cL')),

  L('problemes', 'melange', '🤔', 'Petits problèmes', 'choisir et calculer', probleme,
    'Regarde bien les <b>unités</b> du problème. Si elles sont différentes, écris tout dans la même unité avant de calculer.'),
  L('melange', 'melange', '🏆', 'Le grand mélange', 'toutes les unités', melange,
    'Longueurs, masses et contenances sont mélangées, et cette fois tu <b>tapes</b> le nombre. Prends ton temps, tu connais toutes les égalités !'),
];
