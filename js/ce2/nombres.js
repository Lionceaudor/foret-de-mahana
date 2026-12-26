// La Montagne des Nombres (CE2) : les nombres jusqu'à 10 000, le calcul malin et les opérations posées.
// Les problèmes sont dans problemes.js, les fractions dans fractions.js.
// D'après le programme de mathématiques du cycle 2 (2024). Les questions passent par le moteur du CP (cp/game.js).
import { enLettres, pick, rand, shuffle } from '../cp/pics.js';
import { LECTURE, SIGNES, choix, nombre } from './mesures.js';
import * as P from './problemes.js';
import { colle } from './cases.js';
import * as F from './fractions.js';

export const CHAPTERS = [
  { id: 'grands', emoji: '🏔️', title: 'Les grands nombres', subtitle: 'Lire et ranger jusqu\'à 10 000' },
  { id: 'malin', emoji: '🧠', title: 'Calculer malin', subtitle: 'Des astuces pour aller vite' },
  { id: 'poser', emoji: '✏️', title: 'Poser une opération', subtitle: 'En colonnes, comme sur le cahier' },
  { id: 'problemes', emoji: '💡', title: 'Les problèmes', subtitle: 'Bien lire, puis calculer' },
  { id: 'fractions', emoji: '🍕', title: 'Les fractions', subtitle: 'Des parts égales' },
  { id: 'sommet', emoji: '🚩', title: 'Le sommet', subtitle: 'Tout ce que tu sais faire' },
];

const BLANK = '<span class="blank">?</span>';
export const calc = (...parts) => `<div class="cp-calc">${parts.map((x) => (x === '?' ? BLANK : `<span class="${typeof x === 'number' ? 'ce2-mesure' : 'cp-op'}">${typeof x === 'number' ? nombre(x) : x}</span>`)).join('')}</div>`;
export const grand = (html) => `<div class="cp-big">${html}</div>`;
export const b = (n) => `<b>${nombre(n)}</b>`;
export const plural = (n, nom) => `${nombre(n)}\u00a0${nom}${n > 1 ? 's' : ''}`;
export const liste = (mots) => mots.join(', ').replace(/, ([^,]*)$/, ' et $1');

const RANGS = ['unité', 'dizaine', 'centaine', 'millier'];
const RANGS_EUROS = ['centime', 'dizaine de centimes', 'euro', 'dizaine d\'euros'];
const pluriel = (rang) => rang.replace(/^\S+/, '$&s'); // dizaines de centimes
// Les chiffres d'un nombre, en partant des unités
export const chiffres = (n) => [0, 1, 2, 3].map((i) => Math.floor(n / 10 ** i) % 10);

// Un nombre à 4 chiffres, avec un zéro une fois sur deux : c'est lui, le piège
function nombre4() {
  const c = [rand(1, 9), rand(1, 9), rand(1, 9), rand(1, 9)];
  if (Math.random() < 0.5) c[rand(0, 2)] = 0;
  return c.reduce((n, x, i) => n + x * 10 ** i, 0);
}

// Les pièges : deux chiffres échangés, un zéro oublié, puis les voisins
function pieges(n) {
  const s = [...String(n)], tous = [];
  s.forEach((x, i) => s.forEach((y, j) => { if (i < j) tous.push(Object.assign([...s], { [i]: y, [j]: x }).join('')); }));
  tous.push(String(n).replace('0', ''));
  return [...shuffle(tous.map(Number)), n + 100, n - 100, n + 10, n - 10, n - 1000, n - 1].filter((x) => x > 0 && x < 10000);
}

// ---------- Les grands nombres ----------

// Un cube de mille, une plaque de cent, une barre de dix, un petit cube : 4 points par unité
const grille = (w, h) => `<path d="${Array.from({ length: w / 4 - 1 }, (_, i) => `M${i * 4 + 4} 0v${h}`).join('')}${Array.from({ length: h / 4 - 1 }, (_, i) => `M0 ${i * 4 + 4}h${w}`).join('')}" stroke="#fff" stroke-opacity=".55" stroke-width=".7"/>`;
const bloc = (w, h, c) => `<rect width="${w}" height="${h}" rx="1" fill="${c}"/>${grille(w, h)}`;
const BLOCS = [
  ['petit cube', `<svg viewBox="0 0 4 4" width="9">${bloc(4, 4, '#d98a00')}</svg>`],
  ['barre', `<svg viewBox="0 0 4 40" width="5">${bloc(4, 40, '#2b72ad')}</svg>`],
  ['plaque', `<svg viewBox="0 0 40 40" width="46">${bloc(40, 40, '#3b7d36')}</svg>`],
  ['gros cube', `<svg viewBox="0 0 52 52" width="58"><path d="M0 12L12 0H52L40 12Z" fill="#e58a74"/><path d="M40 12L52 0V40L40 52Z" fill="#8f3a29"/><g transform="translate(0 12)">${bloc(40, 40, '#b4503b')}</g></svg>`],
];
const combien = (n, i) => plural(n, BLOCS[i][0]).replace('petit cubes', 'petits cubes');
// c : le nombre de blocs de chaque sorte ; il peut y en avoir plus de dix
export const blocs = (n, c = chiffres(n)) => {
  const rangs = c.map((k, i) => [k, i]).filter(([k]) => k).reverse();
  return `<div class="ce2-blocs" role="img" aria-label="${liste(rangs.map(([k, i]) => combien(k, i)))}">${rangs.map(([k, i]) => `<div>${BLOCS[i][1].repeat(k)}</div>`).join('')}</div>`;
};
export const valeurs = (n) => chiffres(n).map((c, i) => c * 10 ** i).reverse().filter(Boolean);
export const somme = (n) => valeurs(n).map(nombre).join(' + ');

function compterBlocs() {
  const c = [rand(1, 5), rand(1, 5), rand(1, 5), rand(1, 4)];
  if (Math.random() < 0.6) c[rand(0, 2)] = 0;
  const n = c.reduce((s, x, i) => s + x * 10 ** i, 0);
  return {
    say: '',
    goal: 'Quel est ce nombre ?',
    stage: blocs(n),
    options: choix(n, pieges(n)),
    answer: String(n),
    good: { html: `${somme(n)} = ${b(n)}` },
    hint: () => ({ html: `Un gros cube vaut <b>1\u00a0000</b>, une plaque <b>100</b>, une barre <b>10</b>.${c.includes(0) ? '<br>S\'il manque une sorte, écris un <b>0</b> à sa place !' : ''}` }),
  };
}

function lettres() {
  const enChiffres = Math.random() < 0.5;
  let n;
  do n = nombre4(); while (!enChiffres && enLettres(n).length > 32); // quatre réponses en lettres doivent tenir à l'écran
  const q = {
    say: '',
    answer: String(n),
    good: { html: `${b(n)} s'écrit <b>${enLettres(n)}</b>.` },
    hint: () => ({ html: `Cherche d'abord les milliers : <b>${enLettres(Math.floor(n / 1000) * 1000)}</b>. Puis lis la suite, et n'oublie pas les <b>zéros</b> : il faut 4 chiffres.` }),
  };
  if (enChiffres) return { ...q, goal: 'Écris ce nombre en chiffres', stage: grand(`<span class="cp-word">${enLettres(n)}</span>`), options: choix(n, pieges(n)) };
  return {
    ...q, goal: 'Lis ce nombre', stage: grand(`<span class="cp-num">${nombre(n)}</span>`), layout: 'words',
    options: choix(n, [...pieges(n), 1000 + n % 1000, 2000 + n % 1000].filter((x) => enLettres(x).length <= 32)).map((o) => ({ ...o, html: `<span class="cp-word cp-word--opt">${enLettres(Number(o.key))}</span>` })),
  };
}

function place() {
  const n = Number(shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).join('')); // quatre chiffres différents
  const c = chiffres(n), type = pick(['chiffre', 'valeur', 'combien']);
  const q = { say: '', stage: grand(`<span class="cp-num">${nombre(n)}</span>`) };
  if (type === 'combien') {
    const i = rand(1, 2), r = Math.floor(n / 10 ** i);
    return {
      ...q, goal: `Combien de <b>${RANGS[i]}s</b> en tout dans ce nombre ?`,
      options: choix(r, [c[i], Math.floor(n / 10 ** (3 - i)), n % 100, n % 1000]), answer: String(r),
      good: { html: `Dans ${b(n)}, il y a <b>${plural(r, RANGS[i])}</b> en tout.` },
      hint: () => ({ html: `On veut <b>toutes</b> les ${RANGS[i]}s, pas seulement un chiffre. ${i === 1 ? 'Une centaine, c\'est déjà 10 dizaines.' : 'Un millier, c\'est déjà 10 centaines.'}` }),
    };
  }
  const i = rand(0, 3), v = c[i] * 10 ** i, good = { html: `Dans ${b(n)}, le ${c[i]} est le chiffre des ${RANGS[i]}s : il vaut ${b(v)}.` };
  const hint = () => ({ html: 'De droite à gauche : les <b>unités</b>, les <b>dizaines</b>, les <b>centaines</b>, puis les <b>milliers</b>.' });
  if (type === 'chiffre') return { ...q, goal: `Quel est le chiffre des <b>${RANGS[i]}s</b> ?`, options: choix(c[i], c), answer: String(c[i]), good, hint };
  return { ...q, goal: `Combien vaut le chiffre <b>${c[i]}</b> ?`, options: choix(v, [1, 10, 100, 1000].map((x) => c[i] * x)), answer: String(v), good, hint };
}

function decomposer() {
  const type = pick(['somme', 'trou', 'rangs']);
  if (type === 'rangs') { // 3 dizaines, 46 centaines et 5 unités
    const c = rand(11, 98), d = rand(1, 9), u = rand(1, 9), n = c * 100 + d * 10 + u;
    return {
      say: '',
      goal: 'Quel est ce nombre ?',
      stage: grand(`<span class="cp-word">${liste(shuffle([plural(c, 'centaine'), plural(d, 'dizaine'), plural(u, 'unité')]))}</span>`),
      options: choix(n, pieges(n)),
      answer: String(n),
      good: { html: `${nombre(c * 100)} + ${d * 10} + ${u} = ${b(n)}` },
      hint: () => ({ html: `10 centaines, c'est 1 millier. Alors ${c} centaines, c'est ${b(c * 100)}.` }),
    };
  }
  const n = nombre4(), parts = valeurs(n), ordre = shuffle(parts);
  const plus = (xs) => xs.flatMap((x, i) => (i ? ['+', x] : [x]));
  const good = { html: `${b(n)} = ${somme(n)}` };
  if (type === 'somme') {
    return {
      say: '', goal: 'Quel est ce nombre ?', stage: calc(...plus(ordre), '=', '?'),
      options: choix(n, pieges(n)), answer: String(n), fill: nombre(n), good,
      hint: () => ({ html: 'Range d\'abord : les milliers, les centaines, les dizaines, puis les unités. S\'il manque un rang, écris <b>0</b>.' }),
    };
  }
  const i = rand(0, parts.length - 1), v = parts[i], c = v / 10 ** (String(v).length - 1);
  return {
    say: '', goal: 'Trouve ce qui manque', stage: calc(n, '=', ...plus(parts.map((x, j) => (j === i ? '?' : x)))),
    options: choix(v, [1, 10, 100, 1000].map((x) => c * x)), answer: String(v), fill: nombre(v), good,
    hint: () => ({ html: `Regarde ${b(n)}, chiffre par chiffre. Quel chiffre n'est pas encore compté ? Combien vaut-il ?` }),
  };
}

function comparer() {
  const n = nombre4();
  let g = [n, nombre(n)], d;
  if (Math.random() < 0.3) { // 4 000 + 50 et 4 500
    const m = rand(1, 9) * 1000, c = rand(1, 9);
    g = [m + c * 10, `${nombre(m)} + ${c * 10}`];
    d = pick([m + c * 100, m + c * 10, m + c]);
  } else d = pick([...pieges(n).filter((x) => x >= 1000), n, n + 1000 < 10000 ? n + 1000 : n - 1000]);
  const [x, y] = shuffle([g, [d, nombre(d)]]), s = String(Math.sign(x[0] - y[0]));
  return {
    say: '',
    goal: 'Mets le bon signe',
    stage: `<div class="cp-calc"><span class="ce2-mesure">${x[1]}</span><span class="blank blank--sign">?</span><span class="ce2-mesure">${y[1]}</span></div>`,
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === s })),
    layout: 'three',
    answer: s, fill: SIGNES[s],
    good: { html: `${x[1]} est <b>${LECTURE[s]}</b> ${y[1]}.` },
    hint: () => ({ html: `Compare d'abord les <b>milliers</b>. S'ils sont pareils, compare les centaines, puis les dizaines, puis les unités.${g[1].includes('+') ? `<br>${g[1]} = ${b(g[0])}` : ''}` }),
  };
}

function ranger() {
  const n = nombre4(), croissant = Math.random() < 0.5;
  const ns = [n];
  for (const x of shuffle(pieges(n))) if (ns.length < 4 && x >= 1000 && !ns.includes(x)) ns.push(x);
  const order = ns.sort((x, y) => (croissant ? x - y : y - x)).map(nombre), melanges = shuffle(order);
  return {
    say: '',
    goal: croissant ? 'Range du plus <b>petit</b> au plus <b>grand</b>' : 'Range du plus <b>grand</b> au plus <b>petit</b>',
    stage: `<div class="cp-cases cp-cases--mots" role="group" aria-label="À ranger : ${liste(melanges)}" aria-live="polite">${'<b></b>'.repeat(4)}</div>`,
    layout: 'tiles', order,
    options: melanges.map((x) => ({ key: x, html: `<span class="cp-word cp-word--opt">${x}</span>` })),
    answer: order.join(' '),
    good: { html: `<b>${order.join(croissant ? ' &lt; ' : ' &gt; ')}</b>` },
    hint: () => ({ html: `Cherche le plus <b>${croissant ? 'petit' : 'grand'}</b> de ceux qui restent : compare les milliers, puis les centaines, puis les dizaines.` }),
  };
}

// Une ligne de 10 pas, avec une flèche sous l'un des traits
export const ligne = (de, pas, k) => `<svg class="ce2-dessin ce2-ligne" viewBox="-16 0 372 100" role="img" aria-label="Une ligne graduée de ${nombre(de)} à ${nombre(de + 10 * pas)}, en 10 pas. La flèche est au trait ${k} après ${nombre(de)}.">
  <path d="M20 46H320${Array.from({ length: 11 }, (_, i) => `M${20 + i * 30} ${i % 10 ? 38 : 32}v${i % 10 ? 16 : 28}`).join('')}" stroke="#3b2f2a" stroke-width="3" stroke-linecap="round"/>
  <text x="20" y="22">${nombre(de)}</text><text x="320" y="22">${nombre(de + 10 * pas)}</text>
  <path d="M${20 + k * 30} 62l9 15h-6v16h-6v-16h-6Z" fill="#b4503b"/></svg>`;

function graduee() {
  if (Math.random() < 0.35) { // entre deux centaines qui se suivent
    const i = rand(1, 3), r = 10 ** i, n = r * rand(Math.ceil(1000 / r), 9000 / r - 1) + rand(1, r - 1), bas = n - (n % r);
    const entre = (x) => `${nombre(x)} et ${nombre(x + r)}`;
    return {
      say: '',
      goal: `Entre quelles <b>${RANGS[i]}s</b> se trouve ce nombre ?`.replace('quelles <b>milliers', 'quels <b>milliers'),
      stage: grand(`<span class="cp-num">${nombre(n)}</span>`),
      layout: 'words',
      options: choix(entre(bas), [bas - r, bas + r, bas + 2 * r].map(entre)),
      answer: entre(bas),
      good: { html: `${b(n)} est entre <b>${entre(bas)}</b>.` },
      hint: () => ({ html: `Compte de ${nombre(r)} en ${nombre(r)}, et arrête-toi juste <b>avant</b> ${nombre(n)}.` }),
    };
  }
  const pas = pick([1, 10, 100, 1000]), de = pas === 1000 ? 0 : 10 * pas * rand(Math.ceil(100 / pas), 1000 / pas - 1), k = rand(1, 9), n = de + k * pas;
  return {
    say: '',
    goal: 'Quel nombre montre la flèche ?',
    stage: ligne(de, pas, k),
    options: choix(n, shuffle([n + pas, n - pas, n + 2 * pas, n - 2 * pas, de + k * (pas === 1 ? 10 : pas / 10)].filter((x) => x >= de && x <= de + 10 * pas))),
    answer: String(n),
    good: { html: `De ${nombre(pas)} en ${nombre(pas)}, on arrive à ${b(n)}.` },
    hint: () => ({ html: `De ${nombre(de)} à ${nombre(de + 10 * pas)}, il y a <b>10 pas</b> : chaque pas vaut ${b(pas)}.` }),
  };
}

// ---------- Calculer malin ----------

// Un calcul à trou ; la réponse r remplace le « ? »
export const calcul = (parts, r, faux, good, indice) => ({
  say: '', goal: 'Calcule dans ta tête', stage: calc(...parts), options: choix(r, faux), answer: String(r), fill: nombre(r), good: { html: good }, hint: () => ({ html: indice }),
});

// 47 + 38 = 47 + 40 − 2, et 84 − 29 = 84 − 30 + 1
export const parDizaine = (signe, autres) => () => {
  const k = pick(autres), rond = Math.ceil(k / 10) * 10, ecart = rond - k, s = signe === '+' ? 1 : -1, inverse = s > 0 ? '−' : '+';
  const a = rand(s > 0 ? 14 : k + 11, s > 0 ? 160 : 190), r = a + s * k;
  return calcul([a, signe, k, '=', '?'], r, shuffle([a + s * rond, a + s * (rond + ecart), r + 10, r - 10]),
    `${a} ${signe} ${rond} ${inverse} ${ecart} = <b>${r}</b>`,
    `${k}, c'est presque ${rond}. ${s > 0 ? 'Ajoute' : 'Enlève'} <b>${rond}</b>, puis ${s > 0 ? 'enlève' : 'rajoute'} <b>${ecart}</b>.`);
};

function foisDix() {
  const f = pick([10, 100]), a = f === 10 ? rand(11, 999) : rand(2, 99), r = a * f;
  const egal = `${nombre(a)} × ${f} = `, zeros = f === 10 ? 'un zéro' : 'deux zéros';
  if (Math.random() < 0.3) {
    return calcul(['?', '×', f, '=', r], a, [a * 10, a * 100, a + 10, a + 1], `<b>${nombre(a)}</b> × ${f} = ${nombre(r)}`, `Quel nombre devient ${nombre(r)} quand on lui écrit <b>${zeros}</b> à droite ?`);
  }
  return calcul([a, '×', f, '=', '?'], r, [r * 10, r / 10, a + f, r + f], `${egal}<b>${nombre(r)}</b>`,
    `Chaque unité devient une <b>${f === 10 ? 'dizaine' : 'centaine'}</b> : tous les chiffres avancent de ${f === 10 ? '1 place' : '2 places'}, et on écrit ${zeros} à droite.`);
}

const MOITIES = [12, 14, 15, 16, 17, 18, 19, 25, 30, 35, 40, 45, 50, 60, 75, 100, 150, 200, 250, 300, 400, 500, 600]; // ceux du programme
function doublesMoities() {
  const m = pick(MOITIES), n = 2 * m, u = m >= 100 ? 50 : m % 5 ? 1 : 5;
  const good = `${b(m)} + ${b(m)} = ${b(n)}`;
  if (Math.random() < 0.35) {
    return { ...calcul([m, '+', m, '=', '?'], n, shuffle([m, n + 2 * u, n - 2 * u, n + 4 * u]), good, `Coupe ${m} en deux morceaux faciles, puis double chaque morceau.`), goal: `Le <b>double</b> de ${m} ?` };
  }
  return { ...calcul([], m, shuffle([n, m + u, m - u, m + 2 * u]), good, `Quel nombre, ajouté à lui-même, fait ${b(n)} ?`), goal: 'Quelle est la <b>moitié</b> de ce nombre ?', stage: grand(`<span class="cp-num">${nombre(n)}</span>`), fill: undefined };
}

// ---------- Poser une opération ----------

// Les cases d'une opération, dans l'ordre où l'enfant les remplit : { col, ligne, v, aide }
// y : le nombre du bas, ou plusieurs nombres à ajouter ; n : le nombre de colonnes
// ligne : 'res' (le résultat), 'haut' (la retenue, ou le chiffre qui reste après avoir cassé), 'dix' (le 1 devant le chiffre)
export function etapes(x, y, signe, rangs = RANGS, n = 4) {
  const h = chiffres(x), ys = [y].flat(), ls = ys.map(chiffres), [l] = ls, cases = [];
  const add = (col, ligne, v, aide) => cases.push({ col, ligne, v, aide });
  let retenue = 0;
  for (let i = 0; i < n; i++) {
    const rang = `Colonne des <b>${pluriel(rangs[i])}</b> :`;
    if (signe === '+') {
      const s = ls.reduce((t, m) => t + m[i], h[i] + retenue), vus = ls.filter((_, k) => n > 3 || !i || ys[k] >= 10 ** i).map((m) => ` + ${m[i]}`).join('');
      add(i, 'res', s % 10, `${rang} calcule ${h[i]}${vus}${retenue ? ` + ${retenue}, la retenue` : ''}. S'il y a deux chiffres, écris celui de <b>droite</b>.`);
      retenue = Math.floor(s / 10);
      if (retenue) add(i + 1, 'haut', retenue, `On a trouvé ${s}, c'est <b>${10 * retenue} ${pluriel(rangs[i])}</b> et ${s % 10}. Écris la retenue <b>${retenue}</b> dans la colonne des ${pluriel(rangs[i + 1])}.`);
      continue;
    }
    if (h[i] < l[i]) {
      // On casse le premier rang qui n'est pas vide ; les zéros traversés deviennent des 9
      let j = i + 1;
      while (!h[j]) j++;
      const debut = `${h[i]} − ${l[i]}, on ne peut pas.`;
      add(j, 'haut', --h[j], `${debut} On <b>casse</b> 1 ${rangs[j]} : il en reste ${h[j] + 1} − 1.`);
      while (--j > i) { h[j] = 9; add(j, 'haut', 9, `1 ${rangs[j + 1]} cassée, ce sont 10 ${pluriel(rangs[j])}. On en casse ${rangs[j] === 'euro' ? 'un' : 'une'} aussi : il en reste 10 − 1.`.replace(/(millier|euro) cassée/, '$1 cassé')); }
      add(i, 'dix', 1, `1 ${rangs[i + 1]}, ce sont 10 ${pluriel(rangs[i])} de plus : écris <b>1</b> devant le ${h[i]}.`);
      h[i] += 10;
    }
    add(i, 'res', h[i] - l[i], `${rang} calcule ${h[i]} − ${l[i]}.`);
  }
  return cases;
}

// euros : x et y sont en centimes, et une virgule se glisse avant les deux derniers chiffres
export function posee(x, y, signe, euros, n = 4) {
  const ys = [y].flat(), cases = etapes(x, y, signe, euros ? RANGS_EUROS : undefined, n), h = chiffres(x), r = signe === '+' ? ys.reduce((s, m) => s + m, x) : x - y;
  // data-i : le tour de la case ; les cases sont écrites colonne par colonne
  const kase = (col, ligne) => { const i = cases.findIndex((c) => c.col === col && c.ligne === ligne); return i < 0 ? '' : `<b class="is-${ligne}" data-i="${i}"></b>`; };
  const vide = (m, i) => i > (euros ? 2 : 0) && m < 10 ** i; // 4,56 € : pas de zéro devant
  const colonne = (i) => {
    const haut = kase(i, 'haut'), dix = kase(i, 'dix');
    return `<span><span class="ce2-posee__aide">${haut && dix}${haut}</span><span>${haut ? '' : dix}<i>${vide(x, i) ? '' : h[i]}</i></span>${ys.map((m) => `<span>${vide(m, i) ? '' : chiffres(m)[i]}</span>`).join('')}${kase(i, 'res')}</span>${euros && i === 2 ? '<span class="ce2-posee__virgule"><span></span><span>,</span><span>,</span><span>,</span></span>' : ''}`;
  };
  return {
    say: '',
    goal: 'Remplis la case jaune, en partant des <b>unités</b>',
    stage: `<div class="cp-cases ce2-posee ${signe === '−' ? 'ce2-posee--moins' : ''} ${ys[1] ? 'ce2-posee--trois' : ''}" role="group" aria-label="${[x, ...ys].map(nombre).join(` ${signe} `)}"><span>${signe}</span>${[3, 2, 1, 0].slice(4 - n).map(colonne).join('')}</div>`,
    layout: 'chiffres', order: cases.map((c) => String(c.v)),
    options: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ key: String(k), html: `<span class="cp-num">${k}</span>` })),
    answer: String(r),
    good: { html: `${[x, ...ys].map(nombre).join(` ${signe} `)} = ${b(r)}` },
    hint: (_, i) => ({ html: cases[i].aide }),
  };
}

// Tire deux nombres jusqu'à avoir le bon nombre de retenues ; le résultat a toujours 4 chiffres
const poser = (signe, min, max) => () => {
  for (;;) {
    const x = rand(1000, 9999), y = rand(100, 8999), r = signe === '+' ? x + y : x - y;
    if (r < 1000 || r > 9999 || y < 1000) continue;
    const n = etapes(x, y, signe).filter((c) => c.ligne === (signe === '+' ? 'haut' : 'dix')).length;
    if (n >= min && n <= max) return posee(x, y, signe);
  }
};
const melange = () => poser(pick(['+', '−']), 0, 3)();

// ---------- Les mots du calcul ----------

const dire = (t) => grand(`<span class="cp-word cp-word--opt">${t}</span>`);
const jaune = (n) => `<mark>${n}</mark>`;
// Un calcul dit avec des mots : on le reconnaît, on le calcule, ou on nomme un de ses nombres
function motsDuCalcul(signe, x, y) {
  const fois = signe === '×', r = { '+': x + y, '−': x - y, '×': x * y }[signe];
  const [nom, dit] = { '+': ['somme', `La somme de ${x} et de ${y}`], '−': ['différence', `La différence entre ${x} et ${y}`], '×': ['produit', `Le produit de ${x} et de ${y}`] }[signe];
  const quoi = `${fois ? 'Le' : 'La'} <b>${nom}</b>, c'est le résultat d'une ${{ '+': 'addition', '−': 'soustraction', '×': 'multiplication' }[signe]}`;
  const type = pick(['calcul', 'signe', 'nom']), bravo = `${dit.replace(nom, `<b>${nom}</b>`)} est ${b(r)} : ${colle(`${x} ${signe} ${y} = ${r}`)}`;
  if (type === 'signe') {
    const ok = `${x} ${signe} ${y}`;
    return { say: '', goal: 'Quel calcul faut-il faire ?', stage: dire(dit), options: choix(ok, [`${x} + ${y}`, `${Math.max(x, y)} − ${Math.min(x, y)}`, `${x} × ${y}`, `${x + y} − ${y}`]), answer: ok, good: { html: bravo }, hint: () => ({ html: `${quoi}.` }) };
  }
  if (type === 'nom') {
    const morceau = fois ? 'un facteur' : 'un terme', ok = Math.random() < 0.5 ? morceau : `${fois ? 'le' : 'la'} ${nom}`, premier = Math.random() < 0.5;
    const montre = ok === morceau ? [premier ? jaune(x) : x, premier ? y : jaune(y), r] : [x, y, jaune(r)];
    return {
      say: '', goal: 'Comment s\'appelle le nombre en jaune ?', stage: dire(`${montre[0]} ${signe} ${montre[1]} = ${montre[2]}`),
      options: choix(ok, [morceau, 'la somme', 'le produit', 'la différence', fois ? 'un terme' : 'un facteur'].filter((k) => k !== ok)), answer: ok,
      good: { html: `${x} et ${y} sont les <b>${fois ? 'facteurs' : 'termes'}</b>, et ${r} est ${fois ? 'le' : 'la'} <b>${nom}</b>.` },
      hint: () => ({ html: `${quoi}. Les nombres qu'on ${{ '+': 'ajoute', '−': 'soustrait', '×': 'multiplie' }[signe]} sont les <b>${fois ? 'facteurs' : 'termes'}</b>.` }),
    };
  }
  return { say: '', goal: 'Calcule', stage: dire(dit), options: choix(r, [x + y, fois ? x * y + x : Math.abs(x - y), r + 10, r + 1, r - 1]), answer: String(r), good: { html: bravo }, hint: () => ({ html: `${quoi} : <b>${x} ${signe} ${y}</b>.` }) };
}
const motsPlus = () => { const y = rand(5, 35); return motsDuCalcul(pick(['+', '−']), y + rand(4, 40), y); };

function multiple() {
  const d = pick([2, 2, 3, 4, 5, 10, 25]), n = d * rand(3, d === 25 ? 4 : 10), pairs = d === 2 ? 'Les multiples de 2 sont les <b>nombres pairs</b> : ils finissent par 0, 2, 4, 6 ou 8.' : `Les multiples de ${d}, c'est la table de ${d} : ${d}, ${2 * d}, ${3 * d}…`;
  const autres = (ok) => { const l = new Set(); while (l.size < 3) { const x = ok(); if (x) l.add(x); } return [...l]; };
  const q = { say: '', good: { html: `${n} = ${n / d} × ${d}, donc ${n} est un <b>multiple</b> de ${d}` }, hint: () => ({ html: pairs }) };
  if (Math.random() < 0.6) return { ...q, goal: `Trouve un multiple de\u00a0<b>${d}</b>`, stage: dire(`${d}, ${2 * d}, …`), options: choix(n, autres(() => { const x = n + rand(-9, 9); return x > 0 && x % d && x; })), answer: String(n) };
  return { ...q, goal: 'Complète la phrase', stage: dire(`${n} est un multiple de ${BLANK}`), options: choix(d, autres(() => { const x = rand(2, 12); return n % x && x; })), answer: String(d), fill: d, hint: () => ({ html: `Cherche dans les tables : ${n}, c'est combien de fois combien ?` }) };
}
const motsFois = () => (Math.random() < 0.4 ? multiple() : motsDuCalcul('×', rand(2, 9), pick([rand(2, 10), rand(2, 10), 25])));

// ---------- Le sommet ----------

const PROBLEMES = [P.reunir, P.plusMoins, P.foisPlusMoins, P.partager, P.SANS_TABLEAU];
const guide = () => P.probleme(...pick([PROBLEMES, P.DEUX_ETAPES, P.TROIS_ETAPES]))();

// Au pavé de chiffres : on ne peut pas deviner. Il faut donc une réponse en chiffres.
function sommet() {
  const make = pick([compterBlocs, place, decomposer, graduee, parDizaine('+', [9, 19, 29, 39]), parDizaine('−', [9, 19, 29, 39]), foisDix, doublesMoities, P.probleme(...PROBLEMES), P.probleme(...P.DEUX_ETAPES)]);
  let q;
  do q = make(); while (Number.isNaN(Number(q.answer)));
  return { ...q, pad: true, hint: () => ({ html: q.hint().html.split('<div class="ce2-barres')[0] }) }; // pas la place pour un schéma au-dessus du pavé
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({
  id: `ce2-nb-${id}`, chapter, emoji, title, subtitle, make, example,
  intro: intro.replace(/ ([×+−=]) /g, '\u00a0$1\u00a0'), // un calcul ne se coupe pas en fin de ligne
});
const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>`;
// Une opération déjà remplie, pour la leçon
export const modele = (x, y, signe, euros, n) => {
  const q = posee(x, y, signe, euros, n);
  return q.stage.replace(/data-i="(\d+)"><\/b>/g, (_, i) => `>${q.order[i]}</b>`);
};

export const LEVELS = [
  L('blocs', 'grands', '🧊', 'Mille, cent, dix, un', 'compter les blocs', compterBlocs,
    'Un gros cube vaut <b>1\u00a0000</b>, une plaque <b>100</b>, une barre <b>10</b> et un petit cube <b>1</b>.<br>Ici, il n\'y a pas de barre, alors on écrit un <b>0</b> à la place des dizaines : <b>2\u00a0305</b>.', blocs(2305)),
  L('lettres', 'grands', '📖', 'En lettres, en chiffres', 'lire et écrire', lettres,
    'Quand on lit <b>quatre-mille-trente-cinq</b>, on n\'entend pas les centaines. Il faut quand même écrire un <b>0</b> à leur place : <b>4\u00a0035</b>.'),
  L('place', 'grands', '🔎', 'La place des chiffres', '4 635, c\'est 46 centaines', place,
    'Dans <b>4\u00a0635</b>, le <b>chiffre</b> des centaines est <b>6</b>. Mais il y a <b>46 centaines</b> en tout, car les 4 milliers contiennent déjà 40 centaines !',
    fiche('4 <b>milliers</b>', '6 <b>centaines</b>', '3 <b>dizaines</b>', '5 <b>unités</b>')),
  L('decomposer', 'grands', '🧩', 'Décomposer', '4 000 + 600 + 30 + 5', decomposer,
    'On peut défaire un nombre, puis le refaire.<br>Attention, quand il n\'y a pas de centaines, il faut écrire un <b>0</b> à leur place !', fiche('4\u00a0000 + 600 + 30 + 5 = <b>4\u00a0635</b>', '4\u00a0000 + 30 + 5 = <b>4\u00a0035</b>')),
  L('comparer', 'grands', '⚖️', 'Plus grand, plus petit', '&lt;, &gt; ou =', comparer,
    'On compare d\'abord les <b>milliers</b>. S\'ils sont pareils, on compare les <b>centaines</b>, puis les <b>dizaines</b>, puis les <b>unités</b>.<br>6\u00a0243 est plus grand que 6\u00a0239, car 4 dizaines, c\'est plus que 3.',
    `<div class="cp-calc"><span class="ce2-mesure">6\u00a0243</span><span class="cp-op">&gt;</span><span class="ce2-mesure">6\u00a0239</span></div>`),
  L('ranger', 'grands', '🪜', 'Dans l\'ordre', 'ranger 4 nombres', ranger,
    'Touche les nombres un par un, dans l\'ordre. Lis bien la consigne : on range parfois du plus petit au plus grand, parfois du plus grand au plus petit !'),
  L('ligne', 'grands', '🚩', 'La ligne graduée', 'trouver sa place', graduee,
    'Sur cette ligne, il y a <b>10 pas</b> entre 3\u00a0000 et 4\u00a0000. Chaque pas vaut donc <b>100</b>. La flèche montre <b>3\u00a0400</b>.', ligne(3000, 100, 4)),

  L('ajouter', 'malin', '+9', 'Ajouter 9, 19, 38…', 'passer par la dizaine', parDizaine('+', [8, 9, 18, 19, 28, 29, 38, 39]),
    'Ajouter 38, c\'est difficile. Ajouter <b>40</b>, c\'est facile ! Alors on ajoute 40, puis on enlève <b>2</b>, qu\'on avait mis en trop.', fiche('47 + 38', '47 + <b>40</b> = 87', '87 − <b>2</b> = <b>85</b>')),
  L('enlever', 'malin', '−9', 'Enlever 9, 19, 29…', 'enlever trop, puis rajouter', parDizaine('−', [9, 19, 29, 39]),
    'Pour enlever 29, on enlève <b>30</b> : c\'est 1 de trop ! Alors on rajoute <b>1</b>.', fiche('84 − 29', '84 − <b>30</b> = 54', '54 + <b>1</b> = <b>55</b>')),
  L('fois-10', 'malin', '×10', 'Fois 10, fois 100', 'les chiffres avancent', foisDix,
    'Quand on multiplie par <b>10</b>, une unité devient une dizaine, une dizaine devient une centaine… Tous les chiffres avancent d\'une place. Avec <b>100</b>, ils avancent de deux places.', fiche('724 × 10 = <b>7\u00a0240</b>', '35 × 100 = <b>3\u00a0500</b>')),
  L('moities', 'malin', '½', 'Doubles et moitiés', 'dans les deux sens', doublesMoities,
    'La <b>moitié</b>, c\'est le contraire du <b>double</b>.<br>Le double de 75, c\'est 75 + 75 = <b>150</b>. Alors la moitié de 150, c\'est <b>75</b> !'),
  L('mots-plus', 'malin', '💬', 'Somme et différence', 'les mots du calcul', motsPlus,
    'La <b>somme</b>, c\'est le résultat d\'une addition. La <b>différence</b>, c\'est le résultat d\'une soustraction. Les nombres qu\'on ajoute ou qu\'on soustrait sont les <b>termes</b>.', fiche('12 + 25 = <b>37</b>, la somme', '60 − 37 = <b>23</b>, la différence')),
  L('mots-fois', 'malin', '🗣️', 'Produit et multiple', 'les mots de la multiplication', motsFois,
    'Le <b>produit</b>, c\'est le résultat d\'une multiplication. Les nombres qu\'on multiplie sont les <b>facteurs</b>. 75, c\'est 3 × 25 : 75 est un <b>multiple</b> de 25.', fiche('3 × 25 = <b>75</b>, le produit', '2, 4, 6, 8… : les <b>multiples de 2</b>')),

  L('add', 'poser', '➕', 'L\'addition posée', 'sans retenue', poser('+', 0, 0),
    'On commence toujours par la colonne des <b>unités</b>, à droite. Puis les dizaines, les centaines et les milliers.', modele(2341, 1526, '+')),
  L('add-retenue', 'poser', '🎒', 'Avec une retenue', 'l\'addition', poser('+', 1, 3),
    'Ici, 8 + 6 = <b>14</b>. On écrit <b>4</b> en bas, et on garde la dizaine : c\'est la <b>retenue</b>. On écrit 1 au-dessus des dizaines, et on n\'oublie pas de l\'ajouter !', modele(2478, 1356, '+')),
  L('sous', 'poser', '➖', 'La soustraction posée', 'sans retenue', poser('−', 0, 0),
    'On commence par les <b>unités</b>. On part toujours du nombre du <b>haut</b>, et on enlève celui du <b>bas</b>.', modele(3867, 1526, '−')),
  L('sous-retenue', 'poser', '🔨', 'Casser une dizaine', 'la soustraction', poser('−', 1, 3),
    '4 − 6, on ne peut pas ! Alors on <b>casse une dizaine</b> : on barre le 3, il reste <b>2</b> dizaines. Et on a 10 unités de plus : 4 devient <b>14</b>. Maintenant, 14 − 6 = <b>8</b>.', modele(3834, 1356, '−')),
  L('melange', 'poser', '🏆', 'Tout mélanger', 'additions et soustractions', melange,
    'Regarde bien le <b>signe</b> avant de commencer ! Avec +, on garde une retenue. Avec −, on casse une dizaine.'),

  L('sens', 'problemes', '🤔', 'Ajouter ou enlever ?', 'choisir le signe', () => P.sens(),
    'Mahana a donné 56 images. Il lui en reste 217. Combien en avait-elle <b>au début</b> ?<br>Elle a donné, mais on cherche le <b>tout</b> : il faut donc <b>ajouter</b> !', P.barres(['', ['? au début', 1]], ['', [217, 0.7], [56, 0.3]])),
  L('plus-moins', 'problemes', '📊', 'De plus, de moins', 'qui en a le plus ?', P.probleme(P.plusMoins),
    'Bao a 188 étoiles. C\'est 75 <b>de plus</b> que Lani. Attention au piège : c\'est <b>Bao</b> qui en a le plus ! Lani en a donc moins : 188 − 75 = <b>113</b>.', P.barres(['Bao', [188, 1]], ['Lani', ['?', 0.6], [75, 0.4, 'is-ecart']])),
  L('etapes', 'problemes', '👣', 'En deux étapes', 'la question cachée', P.probleme(...P.DEUX_ETAPES),
    'Il y a 83 livres. 18 arrivent, puis 27 partent.<br>On cherche d\'abord la <b>question cachée</b> : combien de livres quand les 18 sont arrivés ?', fiche('83 + 18 = <b>101</b>', '101 − 27 = <b>74</b>')),
  L('fois', 'problemes', '×3', 'Fois plus, fois moins', '« fois plus » ou « de plus »', P.probleme(P.foisPlusMoins),
    'Bao a 24 images. Lani en a <b>4 fois moins</b>. On coupe 24 en <b>4 parts pareilles</b> : 4 × 6 = 24, alors Lani en a <b>6</b>.', P.barres(['Bao', [6, 1], [6, 1], [6, 1], [6, 1]], ['Lani', ['?', 1], ['', 3, 'is-rien']])),
  L('partager', 'problemes', '🍪', 'Partager', 'avec les tables', P.probleme(P.partager),
    'On range 42 œufs dans des boîtes de 6. On cherche dans la table de 6 : combien de fois <b>6</b> pour faire <b>42</b> ?', fiche('5 × 6 = 30', '6 × 6 = 36', '<b>7 × 6 = 42</b> : 7 boîtes')),
  L('facons', 'problemes', '👕', 'Combien de façons ?', 'lire un tableau', P.probleme(P.AVEC_TABLEAU, P.SANS_TABLEAU),
    'Avec 3 pantalons et 4 tee-shirts, Mahana peut faire <b>4 tenues</b> par pantalon. Il y a 3 lignes : 3 × 4 = <b>12 tenues</b> !', P.TENUES),

  L('fraction', 'fractions', '🍕', 'Lire une fraction', '3 parts sur 8', F.lire,
    `On coupe en <b>8</b> parts égales, et on en colorie <b>3</b>. On écrit ${F.frac(3, 8)} : trois huitièmes.`, F.bande(3, 8)),
  L('bande', 'fractions', '📏', 'La bande graduée', 'plus qu\'une unité', F.mesurer,
    `De 0 à 1, c'est <b>1 unité</b>. Elle est coupée en 4 parts : chacune vaut ${F.frac(1, 4)}. La bande mesure <b>1 unité et</b> ${F.frac(3, 4)}.`, F.graduee(1, 3, 4)),
  L('egales', 'fractions', '👯', 'Fractions égales', 'découper autrement', F.egales,
    `On peut couper la même longueur en plus de parts. ${F.frac(1, 2)} et ${F.frac(4, 8)}, c'est <b>pareil</b> !`, F.deuxBandes([1, 2], [4, 8])),
  L('comparer-fractions', 'fractions', '⚖️', 'Comparer des fractions', '&lt;, &gt; ou =', F.comparer,
    `Plus on coupe en parts, plus les parts sont <b>petites</b>. Alors ${F.frac(5, 12)} est plus petit que ${F.frac(5, 8)}.`, F.deuxBandes([5, 12], [5, 8])),
  L('calculer-fractions', 'fractions', '🧮', 'Ajouter et enlever', 'des parts de même taille', F.calculer,
    `1 dixième + 3 dixièmes = <b>4 dixièmes</b>. On ajoute les nombres du <b>haut</b>. Celui du <b>bas</b> ne change pas : les parts ont toujours la même taille !`, F.bande(4, 10)),
  L('recouper', 'fractions', '✂️', 'Des parts différentes', 'un demi plus un quart', F.recouper,
    `Un demi et un quart n'ont pas la même taille. On <b>recoupe</b> : ${F.frac(1, 2)}, c'est ${F.frac(2, 4)}. Alors, un demi plus un quart, cela fait ${F.frac(3, 4)} !`, F.deuxBandes([1, 2], [2, 4])),

  L('guide', 'sommet', '🧭', 'Les problèmes du guide', 'jusqu\'à 3 étapes', guide,
    'Le guide de la montagne prend son temps : il lit le problème <b>deux fois</b>, il cherche la question cachée, puis il calcule. Fais comme lui !'),
  L('sommet', 'sommet', '🏁', 'Le grand mélange', 'au pavé de chiffres', sommet,
    'Te voilà tout près du sommet ! Nombres, calculs et problèmes : tape ta réponse avec les chiffres, puis touche <b>OK</b>.'),
];
