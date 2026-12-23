// La Montagne des Nombres (CE2) : les nombres jusqu'à 10 000, le calcul malin et les opérations posées.
// D'après le programme de mathématiques du cycle 2 (2024). Les questions passent par le moteur du CP (cp/game.js).
import { enLettres, pick, rand, shuffle } from '../cp/pics.js';
import { LECTURE, SIGNES, choix, nombre } from './mesures.js';

export const CHAPTERS = [
  { id: 'grands', emoji: '🏔️', title: 'Les grands nombres', subtitle: 'Lire et ranger jusqu\'à 10 000' },
  { id: 'malin', emoji: '🧠', title: 'Calculer malin', subtitle: 'Des astuces pour aller vite' },
  { id: 'poser', emoji: '✏️', title: 'Poser une opération', subtitle: 'En colonnes, comme sur le cahier' },
];

const BLANK = '<span class="blank">?</span>';
const calc = (...parts) => `<div class="cp-calc">${parts.map((x) => (x === '?' ? BLANK : `<span class="${typeof x === 'number' ? 'ce2-mesure' : 'cp-op'}">${typeof x === 'number' ? nombre(x) : x}</span>`)).join('')}</div>`;
const grand = (html) => `<div class="cp-big">${html}</div>`;
const b = (n) => `<b>${nombre(n)}</b>`;
const plural = (n, nom) => `${nombre(n)}\u00a0${nom}${n > 1 ? 's' : ''}`;
const liste = (mots) => mots.join(', ').replace(/, ([^,]*)$/, ' et $1');

const RANGS = ['unité', 'dizaine', 'centaine', 'millier'];
// Les chiffres d'un nombre, en partant des unités
const chiffres = (n) => [0, 1, 2, 3].map((i) => Math.floor(n / 10 ** i) % 10);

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
const blocs = (n) => {
  const rangs = chiffres(n).map((c, i) => [c, i]).filter(([c]) => c).reverse();
  return `<div class="ce2-blocs" role="img" aria-label="${liste(rangs.map(([c, i]) => combien(c, i)))}">${rangs.map(([c, i]) => `<div>${BLOCS[i][1].repeat(c)}</div>`).join('')}</div>`;
};
const valeurs = (n) => chiffres(n).map((c, i) => c * 10 ** i).reverse().filter(Boolean);
const somme = (n) => valeurs(n).map(nombre).join(' + ');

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
    options: choix(n, pieges(n).filter((x) => enLettres(x).length <= 32)).map((o) => ({ ...o, html: `<span class="cp-word cp-word--opt">${enLettres(Number(o.key))}</span>` })),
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
const ligne = (de, pas, k) => `<svg class="ce2-dessin ce2-ligne" viewBox="-16 0 372 100" role="img" aria-label="Une ligne graduée de ${nombre(de)} à ${nombre(de + 10 * pas)}, en 10 pas. La flèche est au trait ${k} après ${nombre(de)}.">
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
const calcul = (parts, r, faux, good, indice) => ({
  say: '', goal: 'Calcule dans ta tête', stage: calc(...parts), options: choix(r, faux), answer: String(r), fill: nombre(r), good: { html: good }, hint: () => ({ html: indice }),
});

// 47 + 38 = 47 + 40 − 2, et 84 − 29 = 84 − 30 + 1
const parDizaine = (signe, autres) => () => {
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
// ligne : 'res' (le résultat), 'haut' (la retenue, ou le chiffre qui reste après avoir cassé), 'dix' (le 1 devant le chiffre)
function etapes(x, y, signe) {
  const h = chiffres(x), l = chiffres(y), cases = [];
  const add = (col, ligne, v, aide) => cases.push({ col, ligne, v, aide });
  let retenue = 0;
  for (let i = 0; i < 4; i++) {
    const rang = `Colonne des <b>${RANGS[i]}s</b> :`;
    if (signe === '+') {
      const s = h[i] + l[i] + retenue;
      add(i, 'res', s % 10, `${rang} calcule ${h[i]} + ${l[i]}${retenue ? ' + 1, la retenue' : ''}. S'il y a deux chiffres, écris celui de <b>droite</b>.`);
      retenue = s > 9 ? 1 : 0;
      if (retenue) add(i + 1, 'haut', 1, `On a trouvé ${s}, c'est <b>10 ${RANGS[i]}s</b> et ${s - 10}. Écris la retenue <b>1</b> dans la colonne des ${RANGS[i + 1]}s.`);
      continue;
    }
    if (h[i] < l[i]) {
      // On casse le premier rang qui n'est pas vide ; les zéros traversés deviennent des 9
      let j = i + 1;
      while (!h[j]) j++;
      const debut = `${h[i]} − ${l[i]}, on ne peut pas.`;
      add(j, 'haut', --h[j], `${debut} On <b>casse</b> 1 ${RANGS[j]} : il en reste ${h[j] + 1} − 1.`);
      while (--j > i) { h[j] = 9; add(j, 'haut', 9, `1 ${RANGS[j + 1]} cassée, ce sont 10 ${RANGS[j]}s. On en casse une aussi : il en reste 10 − 1.`.replace('millier cassée', 'millier cassé')); }
      add(i, 'dix', 1, `1 ${RANGS[i + 1]}, ce sont 10 ${RANGS[i]}s de plus : écris <b>1</b> devant le ${h[i]}.`);
      h[i] += 10;
    }
    add(i, 'res', h[i] - l[i], `${rang} calcule ${h[i]} − ${l[i]}.`);
  }
  return cases;
}

function posee(x, y, signe) {
  const cases = etapes(x, y, signe), h = chiffres(x), l = chiffres(y), r = signe === '+' ? x + y : x - y;
  // data-i : le tour de la case ; les cases sont écrites colonne par colonne
  const kase = (col, ligne) => { const i = cases.findIndex((c) => c.col === col && c.ligne === ligne); return i < 0 ? '' : `<b class="is-${ligne}" data-i="${i}"></b>`; };
  const colonne = (i) => {
    const haut = kase(i, 'haut'), dix = kase(i, 'dix');
    return `<span><span class="ce2-posee__aide">${haut && dix}${haut}</span><span>${haut ? '' : dix}<i>${h[i]}</i></span><span>${l[i]}</span>${kase(i, 'res')}</span>`;
  };
  return {
    say: '',
    goal: 'Remplis la case jaune, en partant des <b>unités</b>',
    stage: `<div class="cp-cases ce2-posee ${signe === '−' ? 'ce2-posee--moins' : ''}" role="group" aria-label="${nombre(x)} ${signe} ${nombre(y)}"><span>${signe}</span>${[3, 2, 1, 0].map(colonne).join('')}</div>`,
    layout: 'chiffres', order: cases.map((c) => String(c.v)),
    options: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ key: String(k), html: `<span class="cp-num">${k}</span>` })),
    answer: String(r),
    good: { html: `${nombre(x)} ${signe} ${nombre(y)} = ${b(r)}` },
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

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({
  id: `ce2-nb-${id}`, chapter, emoji, title, subtitle, make, example,
  intro: intro.replace(/ ([×+−=]) /g, '\u00a0$1\u00a0'), // un calcul ne se coupe pas en fin de ligne
});
const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>`;
// Une opération déjà remplie, pour la leçon
const modele = (x, y, signe) => {
  const q = posee(x, y, signe);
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
];
