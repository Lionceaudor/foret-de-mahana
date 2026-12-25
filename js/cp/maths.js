// Les maths du CP (Prairie des Nombres, Verger des Calculs, Potager de Mahana) : chapitres, niveaux et fabrication des questions.
// La suite des questions est dans maths2.js. D'après le programme de mathématiques du cycle 2 (2024), attendus du CP.
import { enLettres, rand, pick, shuffle, blocks, collection, dots, crayon, regle, forme, solide, COULEURS, num, big, plural, numOptions, cap, avec, tas, somme } from './pics.js';
import * as S from './maths2.js';
import { ANIMAUX, picOpt } from './francais.js';
import { createClock } from '../heure/clock.js';
import { AMIS, amiSVG } from '../amis.js'; // amis.js lit aussi LEVELS : ne s'en servir qu'au moment de fabriquer une question
import { current } from '../store.js';

export const CHAPTERS = [
  { id: 'nombres', monde: 'maths-cp', emoji: '🔢', title: 'Les nombres', subtitle: 'Compter, lire et comparer' },
  { id: 'ligne', monde: 'maths-cp', emoji: '📏', title: 'La ligne des nombres', subtitle: 'Placer, compter à l\'envers, les suites' },
  { id: 'enquete', monde: 'maths-cp', emoji: '📊', title: 'J\'enquête', subtitle: 'Compter des réponses, lire des barres' },
  { id: 'calcul', monde: 'calcul-cp', emoji: '➕', title: 'Calculer', subtitle: 'Additions, doubles, problèmes' },
  { id: 'malin', monde: 'calcul-cp', emoji: '🧠', title: 'Calculer malin', subtitle: 'Soustraire, jouer avec les dizaines' },
  { id: 'mesures', monde: 'mesures-cp', emoji: '🪙', title: 'Mesurer', subtitle: 'Les euros, l\'heure et la règle' },
  { id: 'espace', monde: 'mesures-cp', emoji: '🔎', title: 'Formes et places', subtitle: 'Les formes, la file, gauche et droite' },
  { id: 'temps', monde: 'mesures-cp', emoji: '⏳', title: 'Le temps qui passe', subtitle: 'Les jours, les mois, les saisons' },
];

// Une dizaine = une barre de dix cubes
const dizaines = (n) => {
  const d = Math.floor(n / 10), u = n % 10;
  return `${d} ${plural(d, 'dizaine', 'dizaines')} et ${u} ${plural(u, 'unité', 'unités')}`;
};

const OBJECTS = [
  ['🍎', 'pommes'], ['⭐', 'étoiles'], ['🐟', 'poissons'], ['🌸', 'fleurs'], ['🐞', 'coccinelles'],
  ['🎈', 'ballons'], ['🍪', 'biscuits'], ['🦆', 'canards'], ['🍓', 'fraises'], ['🐝', 'abeilles'],
];

// ---------- Les nombres ----------

function compter() {
  const n = rand(4, 20);
  const [e, name] = pick(OBJECTS);
  const de = /^[aeiouéèh]/.test(name) ? `d'${name}` : `de ${name}`;
  return {
    say: `Combien y a-t-il ${de} ?`,
    goal: `Combien y a-t-il ${de} ?`,
    stage: collection(n, e),
    options: numOptions(n, [n + 5, n - 5], 1, 30),
    answer: String(n),
    good: { html: `Il y a <b>${n}</b> ${name}.`, say: `Il y a ${n} ${name}.` },
    hint: () => ({ html: 'Compte en touchant chaque objet avec ton doigt.<br>Chaque ligne en a <b>5</b> !', say: 'Compte en touchant chaque objet avec ton doigt. Chaque ligne en a 5.' }),
  };
}

// 23 ≠ 32 : on choisit des nombres dont les deux chiffres sont différents, pour piéger l'inversion
function twoDigits(maxTens = 5) {
  for (;;) {
    const d = rand(1, maxTens), u = rand(1, 9);
    if (d !== u) return [d, u];
  }
}

function dizainesUnites() {
  const [d, u] = twoDigits();
  const n = d * 10 + u, swap = u * 10 + d;
  if (Math.random() < 0.5) {
    return {
      say: 'Combien y a-t-il de cubes ? Compte les dizaines, puis les unités.',
      goal: 'Combien de cubes ? Les barres sont des dizaines.',
      stage: blocks(d, u),
      options: numOptions(n, [swap, n + 10, n - 10, d + u]),
      answer: String(n),
      good: { html: `${dizaines(n)}, ça fait <b>${n}</b>.`, say: `${dizaines(n)}, ça fait ${n}.` },
      hint: (w) => ({ html: `Une barre, c'est <b>10</b> cubes.<br>Compte les barres : 10, 20, 30… puis les cubes jaunes.${Number(w) === swap ? `<br><b>${swap}</b>, ce serait ${dizaines(swap)} !` : ''}`,
        say: `Une barre, c'est 10 cubes. Compte les barres de 10 en 10, puis les cubes jaunes.` }),
    };
  }
  const opt = (dd, uu) => ({ key: String(dd * 10 + uu), html: `<span class="opt-pic">${blocks(dd, uu, 'blocks--opt')}</span>`, correct: dd === d && uu === u, say: String(dd * 10 + uu) });
  const others = [[u, d], [d + (d < 5 ? 1 : -1), u], [d, u === 9 ? 8 : u + 1]];
  return {
    say: `Touche le dessin qui montre ${n}.`,
    short: `${n}.`,
    goal: `Touche le dessin qui montre <b class="cp-inline">${n}</b>`,
    stage: big(num(n)),
    layout: 'pics',
    options: shuffle([opt(d, u), ...others.map(([a, b]) => opt(a, b))]),
    answer: String(n),
    good: { html: `<b>${n}</b>, c'est ${dizaines(n)}.`, say: `${n}, c'est ${dizaines(n)}.` },
    hint: (w) => ({ html: `Ce dessin montre <b>${w}</b>.<br>Dans <b>${n}</b>, le chiffre des dizaines est <b>${d}</b> : il faut <b>${d}</b> barres.`,
      say: `Ce dessin montre ${w}. Dans ${n}, le chiffre des dizaines est ${d} : il faut ${d} barres.` }),
  };
}

function lettres(min, max) {
  return () => {
    const n = rand(min, max);
    const near = [n + 10, n - 10, n + 1, n - 1, Number(String(n).split('').reverse().join(''))];
    if (Math.random() < 0.5) {
      return {
        say: 'Lis le nombre écrit en lettres, et touche le bon nombre.',
        goal: 'Lis le nombre écrit en lettres 👀',
        stage: big(`<span class="cp-word">${enLettres(n)}</span>`),
        options: numOptions(n, near, 0, 99),
        answer: String(n),
        good: { html: `<b>${enLettres(n)}</b>, c'est <b>${n}</b>.`, say: `${n}.` },
        hint: () => ({ html: 'Lis le nombre doucement, morceau par morceau.', say: 'Lis le nombre doucement, morceau par morceau.' }),
      };
    }
    const set = numOptions(n, near, 0, 99);
    return {
      say: `Comment s'écrit ce nombre en lettres ?`,
      goal: 'Comment s\'écrit ce nombre en lettres ?',
      stage: big(num(n)),
      layout: 'words',
      options: set.map((o) => ({ ...o, html: `<span class="cp-word cp-word--opt">${enLettres(Number(o.key))}</span>` })),
      answer: String(n),
      good: { html: `<b>${n}</b> s'écrit <b>${enLettres(n)}</b>.`, say: `${n}.` },
      hint: (w) => ({ html: `Ça, c'est <b>${w}</b>.<br>Cherche <b>${n}</b> !`, say: `Ça, c'est ${w}. Cherche ${n}.` }),
    };
  };
}

const SIGN_SAY = { '<': 'est plus petit que', '>': 'est plus grand que', '=': 'est égal à' };
function comparer() {
  let a, b;
  const r = Math.random();
  if (r < 0.15) { a = b = rand(5, 99); }
  else if (r < 0.5) { const [d, u] = twoDigits(9); a = d * 10 + u; b = u * 10 + d; }
  else if (r < 0.75) { const d = rand(1, 9); a = d * 10 + rand(0, 9); b = d * 10 + rand(0, 9); if (a === b) b = a + 1; }
  else { a = rand(1, 99); b = rand(1, 99); }
  const sign = a < b ? '<' : a > b ? '>' : '=';
  const ta = Math.floor(a / 10), tb = Math.floor(b / 10);
  return {
    say: `Compare ${a}| et ${b}. Choisis le bon signe.`,
    short: `${a}| et ${b}.`,
    goal: 'Choisis le bon signe : &lt;, &gt; ou =',
    stage: big(`${num(a)}<span class="blank blank--sign">?</span>${num(b)}`),
    layout: 'three',
    options: ['<', '=', '>'].map((s) => ({ key: s, html: `<span class="cp-sign">${s === '<' ? '&lt;' : s === '>' ? '&gt;' : '='}</span>`, correct: s === sign })),
    answer: sign,
    fill: sign === '<' ? '&lt;' : sign === '>' ? '&gt;' : '=',
    good: { html: `<b>${a} ${sign === '<' ? '&lt;' : sign === '>' ? '&gt;' : '='} ${b}</b> : ${a} ${SIGN_SAY[sign]} ${b}.`, say: `${a}| ${SIGN_SAY[sign]} ${b}.` },
    hint: () => (ta !== tb
      ? { html: `Regarde d'abord les dizaines : <b>${ta}</b> et <b>${tb}</b>.<br>La pointe du signe montre toujours le plus petit.`, say: `Regarde d'abord les dizaines :| ${ta}| et ${tb}. La pointe du signe montre toujours le plus petit.` }
      : { html: `Les dizaines sont pareilles : regarde les unités, <b>${a % 10}</b> et <b>${b % 10}</b>.`, say: `Les dizaines sont pareilles. Regarde les unités :| ${a % 10}| et ${b % 10}.` }),
  };
}

function avantApres() {
  const kind = pick(['apres', 'apres', 'avant', 'entre']);
  // les passages de dizaine (39 → 40, 60 ← 59) sont les plus utiles à travailler
  const n = Math.random() < 0.4 ? (kind === 'avant' ? rand(1, 9) * 10 : rand(1, 9) * 10 - 1) : rand(2, 98);
  if (kind === 'entre') {
    const a = n - 1, c = n + 1;
    return {
      say: `Quel nombre se trouve entre ${a} et ${c} ?`,
      short: `Entre ${a} et ${c} ?`,
      goal: 'Quel nombre manque ?',
      stage: `<div class="cp-band">${num(a)}<span class="blank">?</span>${num(c)}</div>`,
      options: numOptions(n, [n + 10, n - 10, a, c], 0, 100),
      answer: String(n), fill: n,
      good: { html: `<b>${a}, ${n}, ${c}</b>`, say: `${a},| ${n},| ${c}.` },
      hint: () => ({ html: `Compte à voix haute à partir de <b>${a}</b>.`, say: `Compte à voix haute à partir de ${a}.` }),
    };
  }
  const after = kind === 'apres';
  const ans = after ? n + 1 : n - 1;
  return {
    say: after ? `Quel nombre vient juste après ${n} ?` : `Quel nombre vient juste avant ${n} ?`,
    short: `Juste ${after ? 'après' : 'avant'} ${n} ?`,
    goal: after ? `Juste <b>après</b> ${n} ?` : `Juste <b>avant</b> ${n} ?`,
    stage: `<div class="cp-band">${after ? `${num(n)}<span class="blank">?</span>` : `<span class="blank">?</span>${num(n)}`}</div>`,
    options: numOptions(ans, [after ? n - 1 : n + 1, n + 10, n - 10, after && n % 10 === 9 ? Number(`${Math.floor(n / 10)}10`) : null], 0, 100),
    answer: String(ans), fill: ans,
    good: { html: after ? `Après <b>${n}</b>, il y a <b>${ans}</b>.` : `Avant <b>${n}</b>, il y a <b>${ans}</b>.`, say: after ? `Après ${n},| il y a ${ans}.` : `Avant ${n},| il y a ${ans}.` },
    hint: () => (after
      ? { html: `Juste après, c'est <b>un de plus</b>.${n % 10 === 9 ? '<br>Après 9 unités, on passe à la dizaine suivante !' : ''}`, say: `Juste après, c'est un de plus.${n % 10 === 9 ? ' Après 9 unités, on passe à la dizaine suivante.' : ''}` }
      : { html: `Juste avant, c'est <b>un de moins</b>.${n % 10 === 0 ? '<br>On casse une dizaine : il reste 9 unités.' : ''}`, say: `Juste avant, c'est un de moins.${n % 10 === 0 ? ' On casse une dizaine : il reste 9 unités.' : ''}` }),
  };
}

function rangerNombres() {
  const [d, u] = twoDigits(9), set = new Set([d * 10 + u, u * 10 + d, d * 10 + rand(0, 9)]); // 23, 32 et 27 : il faut regarder les deux chiffres
  while (set.size < 5) set.add(rand(1, 99));
  const melange = shuffle([...set]).map(String), [de, a] = shuffle(['petit', 'grand']);
  const order = [...melange].sort((x, y) => (de === 'petit' ? x - y : y - x));
  return {
    say: `Range les nombres, du plus ${de} au plus ${a}.`,
    goal: `Du plus <b>${de}</b> au plus <b>${a}</b>`,
    stage: `<div class="cp-cases cp-cases--mots" role="group" aria-label="À ranger : ${melange.join(', ')}" aria-live="polite">${'<b></b>'.repeat(5)}</div>`,
    layout: 'tiles', order,
    options: melange.map((x) => ({ key: x, html: num(x) })),
    answer: order.join(' '),
    good: { html: `<b>${order.join(de === 'petit' ? ' &lt; ' : ' &gt; ')}</b>`, say: `${order.join(',| ')}.` },
    hint: () => ({ html: `Cherche le plus <b>${de}</b> des nombres qui restent.<br>Regarde d'abord les dizaines !`, say: `Cherche le plus ${de} des nombres qui restent. Regarde d'abord les dizaines.` }),
  };
}

function compterDe() {
  const pas = pick([2, 2, 10]), debut = rand(0, 100 - 3 * pas), i = rand(1, 3);
  const suite = [0, 1, 2, 3].map((k) => debut + k * pas), n = suite[i];
  return {
    say: `On compte de ${pas} en ${pas}. Quel nombre manque ?`,
    goal: `On compte de <b>${pas} en ${pas}</b>`,
    stage: `<div class="cp-band">${suite.map((x, k) => (k === i ? '<span class="blank">?</span>' : num(x))).join('')}</div>`,
    options: numOptions(n, [n + 1, n - 1, n + pas]),
    answer: String(n), fill: n,
    good: { html: `<b>${suite.join(', ')}</b>`, say: `${suite.join(',| ')}.` },
    hint: () => ({ html: `On ajoute <b>${pas}</b> à chaque fois : <b>${n - pas} + ${pas}</b> ?`, say: `On ajoute ${pas} à chaque fois. ${n - pas}| plus ${pas} ?` }),
  };
}

// ---------- Calculer ----------

// Égalités à trou : A + B = C (A et B de 0 à 10), on cache un des trois nombres
function tables(big) {
  return () => {
    let a, b;
    do { a = rand(big ? 2 : 0, 10); b = rand(big ? 2 : 0, 10); } while (big ? a + b <= 10 : a + b > 10 || a + b < 2);
    const c = a + b;
    const hide = pick(['c', 'c', 'a', 'b']);
    const flip = Math.random() < 0.25; // C = A + B
    const v = { a, b, c };
    const ans = v[hide];
    const show = (k) => (k === hide ? '<span class="blank">?</span>' : num(v[k]));
    const sayK = (k) => (k === hide ? 'combien' : String(v[k]));
    const line = flip ? `${show('c')}<span class="cp-op">=</span>${show('a')}<span class="cp-op">+</span>${show('b')}`
      : `${show('a')}<span class="cp-op">+</span>${show('b')}<span class="cp-op">=</span>${show('c')}`;
    const said = flip ? `${sayK('c')}| égale ${sayK('a')}| plus ${sayK('b')}` : `${sayK('a')}| plus ${sayK('b')}| égale ${sayK('c')}`;
    return {
      say: `${said[0].toUpperCase()}${said.slice(1)} ?`,
      goal: 'Trouve le nombre qui manque',
      stage: `<div class="cp-calc">${line}</div>`,
      options: numOptions(ans, [c, a + b + 1, hide === 'c' ? Math.abs(a - b) : c - ans + 1], 0, 20),
      answer: String(ans), fill: ans,
      good: { html: `<b>${a} + ${b} = ${c}</b>`, say: `${a}| plus ${b}| égale ${c}.` },
      hint: () => (hide === 'c'
        ? { html: `Pars du plus grand nombre, <b>${Math.max(a, b)}</b>, et avance de <b>${Math.min(a, b)}</b>.`, say: `Pars du plus grand nombre, ${Math.max(a, b)},| et avance de ${Math.min(a, b)}.` }
        : { html: `Combien faut-il ajouter à <b>${hide === 'a' ? b : a}</b> pour arriver à <b>${c}</b> ?<br>Compte sur tes doigts !`, say: `Combien faut-il ajouter à ${hide === 'a' ? b : a}| pour arriver à ${c} ? Compte sur tes doigts.` }),
    };
  };
}

const DOUBLES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50];
const MOITIES = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 40, 60, 80, 100];

function doubles() {
  const n = pick(DOUBLES), d = 2 * n;
  const reverse = Math.random() < 0.35;
  const pic = n <= 10 ? `<div class="cp-double">${dots(n)}${dots(n, '#7cc576')}</div>` : '';
  return reverse ? {
    say: `Le double de combien égale ${d} ?`,
    goal: `Le double de <b>?</b> = ${d}`,
    stage: `<div class="cp-calc"><span class="cp-txt">double de</span><span class="blank">?</span><span class="cp-op">=</span>${num(d)}</div>`,
    options: numOptions(n, [d, n + 2, n - 2], 0, 100),
    answer: String(n), fill: n,
    good: { html: `Le double de <b>${n}</b>, c'est <b>${d}</b> : ${n} + ${n} = ${d}.`, say: `Le double de ${n}, c'est ${d}. ${n} plus ${n} égale ${d}.` },
    hint: () => ({ html: `Quel nombre, ajouté à lui-même, fait <b>${d}</b> ?`, say: `Quel nombre, ajouté à lui-même, fait ${d} ?` }),
  } : {
    say: `Quel est le double de ${n} ?`,
    goal: `Le double de <b>${n}</b> ?`,
    stage: `<div class="cp-calc"><span class="cp-txt">double de</span>${num(n)}<span class="cp-op">=</span><span class="blank">?</span></div>${pic}`,
    options: numOptions(d, [n, d + 2, d - 2, n + 2], 0, 100),
    answer: String(d), fill: d,
    good: { html: `Le double de <b>${n}</b>, c'est <b>${d}</b> : ${n} + ${n} = ${d}.`, say: `Le double de ${n}, c'est ${d}. ${n} plus ${n} égale ${d}.` },
    hint: () => ({ html: `Le double, c'est <b>deux fois</b> le même nombre : ${n} + ${n}.`, say: `Le double, c'est deux fois le même nombre : ${n} plus ${n}.` }),
  };
}

function moities() {
  const n = pick(MOITIES), m = n / 2;
  const reverse = Math.random() < 0.35;
  const pic = n <= 20 ? `<div class="cp-double">${dots(m)}${dots(m, '#7cc576')}</div>` : '';
  return reverse ? {
    say: `La moitié de combien égale ${m} ?`,
    goal: `La moitié de <b>?</b> = ${m}`,
    stage: `<div class="cp-calc"><span class="cp-txt">moitié de</span><span class="blank">?</span><span class="cp-op">=</span>${num(m)}</div>`,
    options: numOptions(n, [m, n + 2, n - 2], 0, 100),
    answer: String(n), fill: n,
    good: { html: `La moitié de <b>${n}</b>, c'est <b>${m}</b> : ${m} + ${m} = ${n}.`, say: `La moitié de ${n}, c'est ${m}. ${m} plus ${m} égale ${n}.` },
    hint: () => ({ html: `Si la moitié est <b>${m}</b>, le nombre entier, c'est ${m} + ${m}.`, say: `Si la moitié est ${m}, le nombre entier, c'est ${m} plus ${m}.` }),
  } : {
    say: `Quelle est la moitié de ${n} ?`,
    goal: `La moitié de <b>${n}</b> ?`,
    stage: `<div class="cp-calc"><span class="cp-txt">moitié de</span>${num(n)}<span class="cp-op">=</span><span class="blank">?</span></div>`,
    options: numOptions(m, [n, n * 2, m + 2, m - 2], 0, 100),
    answer: String(m), fill: m,
    good: { html: `La moitié de <b>${n}</b>, c'est <b>${m}</b> : ${m} + ${m} = ${n}.${pic}`, say: `La moitié de ${n}, c'est ${m}. ${m} plus ${m} égale ${n}.` },
    hint: () => ({ html: `Partage <b>${n}</b> en deux parts égales.<br>Quel nombre ajouté à lui-même fait ${n} ?`, say: `Partage ${n} en deux parts égales. Quel nombre, ajouté à lui-même, fait ${n} ?` }),
  };
}

const plusMoins = (max) => () => { // max : nombre de dizaines à ajouter ou à enlever, au plus
  const k = max > 1 ? rand(2, max) : 1, t = 10 * k;
  const plus = Math.random() < 0.5;
  const n = plus ? rand(1, 99 - t) : rand(t + 1, 99);
  const ans = plus ? n + t : n - t;
  const une = k > 1 ? `${k} dizaines` : 'une dizaine';
  const d = Math.floor(n / 10), u = n % 10;
  return {
    say: plus ? `${n}| plus ${t} ?` : `${n}| moins ${t} ?`,
    goal: plus ? `J'ajoute ${une}` : `J'enlève ${une}`,
    stage: `<div class="cp-calc">${num(n)}<span class="cp-op">${plus ? '+' : '−'}</span>${num(t)}<span class="cp-op">=</span><span class="blank">?</span></div>${n < 60 ? blocks(d, u, 'blocks--small') : ''}`,
    options: numOptions(ans, [plus ? n + k : n - k, plus ? n - t : n + t, ans + 1, ans - 1], 0, 100),
    answer: String(ans), fill: ans,
    good: { html: `<b>${n} ${plus ? '+' : '−'} ${t} = ${ans}</b><br>${une[0].toUpperCase()}${une.slice(1)} de ${plus ? 'plus' : 'moins'} : seul le chiffre des dizaines change !`,
      say: `${n}| ${plus ? 'plus' : 'moins'} ${t}| égale ${ans}. Seul le chiffre des dizaines change.` },
    hint: () => ({ html: `${n}, c'est ${dizaines(n)}.<br>${plus ? 'Ajoute' : 'Enlève'} <b>${k > 1 ? `${k} barres` : 'une barre'}</b> : les unités ne bougent pas.`,
      say: `${n}, c'est ${dizaines(n)}. ${plus ? 'Ajoute' : 'Enlève'} ${une} : les unités ne bougent pas.` }),
  };
};

// Petits problèmes lus à voix haute (ajout, retrait, parties-tout, comparaison, groupes)
const KIDS = [['Léo', 'il'], ['Nina', 'elle'], ['Malik', 'il'], ['Jade', 'elle'], ['Hugo', 'il'], ['Aya', 'elle'], ['Sacha', 'il'], ['Lina', 'elle'], ['Noé', 'il'], ['Inès', 'elle']];
const PROBLEMS = [
  () => { const [k, il] = pick(KIDS); const a = rand(3, 9), b = rand(2, 8);
    return { e: '🔵', text: `${k} a ${a} billes. ${cap(il)} en gagne ${b}. Combien de billes a ${k} maintenant ?`, ans: a + b, calc: `${a} + ${b} = ${a + b}`, traps: [a, b, Math.abs(a - b)] }; },
  () => { const a = rand(6, 15), b = rand(2, a - 2);
    return { e: '🐦', text: `Il y a ${a} oiseaux sur l'arbre. ${b} oiseaux s'envolent. Combien d'oiseaux reste-t-il sur l'arbre ?`, ans: a - b, calc: `${a} − ${b} = ${a - b}`, traps: [a + b, b, a] }; },
  () => { const a = rand(3, 9), b = rand(3, 9);
    return { e: '🍎', text: `Dans le panier, il y a ${a} pommes rouges et ${b} pommes vertes. Combien de pommes y a-t-il en tout ?`, ans: a + b, calc: `${a} + ${b} = ${a + b}`, traps: [a, b, Math.abs(a - b)] }; },
  () => { const t = rand(8, 16), f = rand(2, t - 3);
    return { e: '🧒', text: `Dans la classe, il y a ${t} enfants. ${f} enfants sont des filles. Combien y a-t-il de garçons ?`, ans: t - f, calc: `${t} − ${f} = ${t - f}`, traps: [t + f, f, t] }; },
  () => { const [k] = pick(KIDS); const [k2] = pick(KIDS.filter((x) => x[0] !== k)); const a = rand(4, 10), b = rand(2, 6);
    return { e: '🃏', text: `${k} a ${a} cartes. ${k2} a ${b} cartes de plus| ${/^[AI]/.test(k) ? 'qu\'' : 'que '}${k}. Combien de cartes a ${k2} ?`, ans: a + b, calc: `${a} + ${b} = ${a + b}`, traps: [a - b, b, a] }; },
  () => { const n = rand(2, 4), each = rand(2, 5);
    return { e: '🍪', text: `Il y a ${n} assiettes. Sur chaque assiette, il y a ${each} biscuits. Combien de biscuits y a-t-il en tout ?`, ans: n * each, calc: `${Array(n).fill(each).join(' + ')} = ${n * each}`, traps: [n + each, n, each] }; },
  () => { const [k] = pick(KIDS); const a = rand(2, 5) * 10, b = rand(1, 9);
    return { e: '🪙', text: `${k} a ${a} euros dans sa tirelire. On lui donne encore ${b} euros. Combien d'euros a ${k} maintenant ?`, ans: a + b, calc: `${a} + ${b} = ${a + b}`, traps: [a + b * 10, a - b, a + b + 10] }; },
];

// a, puis deux changements (+ ou −) ; les pièges : s'arrêter après la première étape, ou se tromper de sens
const deuxEtapes = (e, texte, a, b, c) => {
  const signe = (x) => (x > 0 ? '+' : '−'), milieu = a + b, ans = milieu + c;
  return { e, text: texte, ans, calc: `${a} ${signe(b)} ${Math.abs(b)} ${signe(c)} ${Math.abs(c)} = ${ans}`,
    etapes: `${a} ${signe(b)} ${Math.abs(b)} = ${milieu}<br>${milieu} ${signe(c)} ${Math.abs(c)} = ${ans}`, traps: [milieu, milieu - c, a + c] };
};
const DEUX_ETAPES = [
  () => { const a = rand(5, 12), b = rand(2, 8), c = rand(2, 6);
    return deuxEtapes('🔵', `Mahana a ${a} billes. Elle en gagne ${b}. Puis elle en perd ${c}. Combien de billes a Mahana maintenant ?`, a, b, -c); },
  () => { const a = rand(8, 15), b = rand(2, 7), c = rand(2, 7);
    return deuxEtapes('🚌', `Il y a ${a} enfants dans le bus. ${b} enfants descendent. Puis ${c} enfants montent. Combien d'enfants y a-t-il dans le bus maintenant ?`, a, -b, c); },
  () => { const a = rand(12, 20), b = rand(2, 5), c = rand(2, 5);
    return deuxEtapes('🍓', `Lani a ${a} fraises. Elle en mange ${b}. Puis elle en donne ${c} à Bao. Combien de fraises lui reste-t-il ?`, a, -b, -c); },
  () => { const a = rand(3, 9), b = rand(3, 9), c = rand(2, 9);
    return deuxEtapes('🧺', `Dans le panier, il y a ${a} pommes. Il y a aussi ${b} oranges. Et il y a ${c} bananes. Combien de fruits y a-t-il en tout ?`, a, b, c); },
  () => { const a = rand(15, 25), b = rand(3, 7), c = rand(2, 6);
    return deuxEtapes('🪙', `Koa a ${a} euros. Il achète un livre à ${b} euros. Puis il achète un ballon à ${c} euros. Combien d'euros lui reste-t-il ?`, a, -b, -c); },
];

const probleme = (liste, aide) => () => {
  const p = pick(liste)();
  return {
    say: p.text,
    goal: 'Écoute le problème 👂',
    stage: `<div class="cp-problem"><span class="cp-problem__e">${p.e}</span><p>${p.text.replaceAll('|', '')}</p></div>`,
    options: numOptions(p.ans, p.traps, 0, 100),
    answer: String(p.ans),
    good: { html: `<b>${p.etapes || p.calc}</b>`, say: p.calc.replace(/ \+/g, '| plus').replace(/ −/g, '| moins').replace(/ =/g, '| égale') },
    hint: () => ({ html: `Écoute encore l'histoire, et imagine-la dans ta tête.<br>${aide}`, say: `Écoute encore. ${p.text}` }),
  };
};

const PARTAGES = [['🍪', 'biscuits', 'une', 'assiette', 'd\'assiettes'], ['🌸', 'fleurs', 'un', 'vase', 'de vases'], ['🍓', 'fraises', 'un', 'panier', 'de paniers']];

function partager() {
  const [e, quoi, un, boite, deBoites] = pick(PARTAGES), each = rand(2, 5), parts = rand(2, Math.floor(20 / each)), n = each * parts;
  return {
    say: `Il y a ${n} ${quoi}. On en met ${each} par ${boite}. Combien ${deBoites} faut-il ?`,
    goal: `<b>${each}</b> par ${boite}. Combien ${deBoites} ?`,
    stage: collection(n, e),
    options: numOptions(parts, [each, n - each, n], 1, 30),
    answer: String(parts),
    good: { html: `Il faut <b>${parts}</b> ${boite}s.<div class="cp-double">${`<span>${e.repeat(each)}</span>`.repeat(parts)}</div>`, say: `Il faut ${parts} ${boite}s.` },
    hint: () => ({ html: `Montre <b>${each}</b> ${quoi} avec ton doigt : ça remplit ${un} ${boite}.<br>Et on recommence jusqu'au bout !`, say: `Montre ${each} ${quoi} avec ton doigt : ça remplit ${un} ${boite}. Et on recommence jusqu'au bout.` }),
  };
}

// ---------- Calculer malin ----------

function soustraire() {
  const a = rand(4, 18), b = rand(Math.max(1, a - 10), Math.min(10, a - 1)), c = a - b;
  const cache = Math.random() < 0.25; // 13 − ? = 7
  const ans = cache ? b : c;
  const trou = '<span class="blank">?</span>';
  return {
    say: cache ? `${a}| moins combien| égale ${c} ?` : `${a}| moins ${b}| égale combien ?`,
    goal: cache ? 'Trouve le nombre qui manque' : 'Combien reste-t-il ?',
    stage: `<div class="cp-calc">${num(a)}<span class="cp-op">−</span>${cache ? trou : num(b)}<span class="cp-op">=</span>${cache ? num(c) : trou}</div>${a <= 10 && !cache ? dots(a, undefined, b) : ''}`,
    options: numOptions(ans, [a, a + b, cache ? c : b], 0, 20),
    answer: String(ans), fill: ans,
    good: { html: `<b>${a} − ${b} = ${c}</b>, car ${b} + ${c} = ${a}.`, say: `${a}| moins ${b}| égale ${c},| car ${b}| plus ${c}| égale ${a}.` },
    hint: () => ({ html: `Pense à l'addition : <b>${cache ? c : b} + ? = ${a}</b>`, say: `Pense à l'addition :| ${cache ? c : b}| plus combien| égale ${a} ?` }),
  };
}

function dizaineSuivante() {
  const d = rand(1, 9), u = rand(1, 9), n = d * 10 + u, ans = 10 - u, but = d * 10 + 10;
  return {
    say: `${n}| plus combien| égale ${but} ?`,
    goal: `Combien faut-il ajouter pour arriver à <b>${but}</b> ?`,
    stage: `<div class="cp-calc">${num(n)}<span class="cp-op">+</span><span class="blank">?</span><span class="cp-op">=</span>${num(but)}</div>${n < 60 ? blocks(d, u, 'blocks--small') : ''}`,
    options: numOptions(ans, [u, 10], 1, 10),
    answer: String(ans), fill: ans,
    good: { html: `<b>${n} + ${ans} = ${but}</b>, car ${u} + ${ans} = 10.`, say: `${n}| plus ${ans}| égale ${but},| car ${u}| plus ${ans}| égale 10.` },
    hint: () => ({ html: `Regarde les unités : <b>${u} + ? = 10</b>`, say: `Regarde les unités. ${u}| plus combien| égale 10 ?` }),
  };
}

function plus9() {
  const n = rand(2, 90), ans = n + 9;
  return {
    say: `${n}| plus 9 ?`,
    goal: 'J\'ajoute 9',
    stage: `<div class="cp-calc">${num(n)}<span class="cp-op">+</span>${num(9)}<span class="cp-op">=</span><span class="blank">?</span></div>`,
    options: numOptions(ans, [n + 10, n + 8, n + 11]),
    answer: String(ans), fill: ans,
    good: { html: `<b>${n} + 10 − 1 = ${ans}</b>`, say: `${n}| plus 10| moins 1| égale ${ans}.` },
    hint: () => ({ html: `Ajoute <b>10</b> : ça fait ${n + 10}.<br>Puis enlève <b>1</b>, car 9, c'est 10 − 1.`, say: 'Ajoute 10, puis enlève 1.' }),
  };
}

// retenue : les unités font une dizaine de plus (47 + 28)
const deuxChiffres = (retenue) => () => {
  let a, b, u, v;
  do { a = rand(11, 79); b = rand(11, 79); u = a % 10; v = b % 10; } while (!u || !v || a + b > 99 || (u + v > 9) !== retenue);
  const ans = a + b, d = a - u, e = b - v;
  return {
    say: `${a}| plus ${b} ?`,
    goal: 'Les dizaines, puis les unités',
    stage: `<div class="cp-calc">${num(a)}<span class="cp-op">+</span>${num(b)}<span class="cp-op">=</span><span class="blank">?</span></div><div class="cp-pair">${blocks(d / 10, u, 'blocks--small')}${blocks(e / 10, v, 'blocks--small')}</div>`,
    options: numOptions(ans, [ans - 10, ans + 10, ans + 1]), // le piège : oublier la dizaine de plus
    answer: String(ans), fill: ans,
    good: { html: `${d} + ${e} = <b>${d + e}</b> et ${u} + ${v} = <b>${u + v}</b><br><b>${a} + ${b} = ${ans}</b>`, say: `${a}| plus ${b}| égale ${ans}.` },
    hint: () => ({ html: `Les barres : <b>${d} + ${e}</b>. Les cubes : <b>${u} + ${v}</b>.${retenue ? '<br>Avec 10 cubes, on fait une barre de plus !' : ''}`,
      say: `Compte les barres, puis les cubes.${retenue ? ' Avec 10 cubes, on fait une barre de plus.' : ''}` }),
  };
};

// ---------- Mesurer ----------

const pieces = (n) => Array.from({ length: n }, () => rand(1, 2)).sort((a, b) => b - a);

function monnaie() {
  if (Math.random() < 0.3) { // un petit tas peut valoir plus qu'un grand
    let a, b;
    do { a = [pick([5, 10]), ...pieces(rand(0, 2))]; b = pieces(rand(4, 6)); } while (somme(a) === somme(b));
    const plus = Math.random() < 0.5;
    const [ok, ko] = (somme(a) > somme(b)) === plus ? [a, b] : [b, a];
    const opt = (l) => ({ key: String(somme(l)), html: tas(l), correct: l === ok });
    return {
      say: `Où y a-t-il le ${plus ? 'plus' : 'moins'} d'argent ?`,
      goal: `Où y a-t-il le <b>${plus ? 'plus' : 'moins'}</b> d'argent ?`,
      stage: '',
      layout: 'two',
      options: shuffle([opt(ok), opt(ko)]),
      answer: String(somme(ok)),
      good: { html: `<b>${somme(ok)} €</b>, c'est ${plus ? 'plus' : 'moins'} que <b>${somme(ko)} €</b>.`, say: `${somme(ok)} euros,| c'est ${plus ? 'plus' : 'moins'} que ${somme(ko)} euros.` },
      hint: () => ({ html: '', say: '' }),
    };
  }
  const l = [...Array(rand(0, 4)).fill(10), ...(Math.random() < 0.5 ? [5] : []), ...pieces(rand(1, 3))];
  const n = somme(l);
  return {
    say: 'Combien d\'euros y a-t-il ?',
    goal: 'Combien d\'euros y a-t-il ?',
    stage: `<div class="cp-big">${tas(l)}</div>`,
    options: avec('€', numOptions(n, [l.length, n + 10, n - 10], 1, 99)),
    answer: String(n),
    good: { html: `<b>${l.join(' + ')}${l.length > 1 ? ` = ${n}` : ''}</b> euros`, say: `Il y a ${n} euros.` },
    hint: () => ({ html: 'Compte d\'abord les <b>billets</b>, puis ajoute les <b>pièces</b>.<br>Regarde bien le nombre écrit dessus !', say: 'Compte d\'abord les billets, puis ajoute les pièces. Regarde bien le nombre écrit dessus.' }),
  };
}

const horloge = (h) => createClock({ h }).el.outerHTML;
const heures = (h) => (h === 12 ? 'midi' : `${h} heure${h > 1 ? 's' : ''}`);

function heurePile() {
  const h = rand(1, 12);
  const good = { html: `La petite aiguille montre <b>${h}</b> : il est <b>${heures(h)}</b>.`, say: `La petite aiguille montre ${h}. Il est ${heures(h)}.` };
  const set = numOptions(h, [12, h + 6, h - 6], 1, 12);
  if (Math.random() < 0.5) {
    return {
      say: 'Quelle heure est-il ?',
      goal: 'Quelle heure est-il ?',
      stage: horloge(h),
      options: set.map((o) => ({ ...o, html: `<span class="cp-word cp-word--opt">${heures(Number(o.key))}</span>` })),
      answer: String(h), good,
      hint: () => ({ html: 'Regarde la <b>petite aiguille orange</b> : c\'est elle qui montre l\'heure.', say: 'Regarde la petite aiguille orange : c\'est elle qui montre l\'heure.' }),
    };
  }
  return {
    say: `Touche l'horloge qui montre ${heures(h)}.`,
    goal: 'Touche la bonne horloge',
    stage: big(`<span class="cp-word">${heures(h)}</span>`),
    layout: 'pics',
    options: set.map((o) => ({ ...o, html: `<span class="opt-pic">${horloge(Number(o.key))}</span>` })),
    answer: String(h), good,
    hint: (k) => ({ html: `Cette horloge montre <b>${heures(Number(k))}</b>.<br>Cherche la petite aiguille orange sur le <b>${h}</b>.`, say: `Cette horloge montre ${heures(Number(k))}. Cherche la petite aiguille orange sur le ${h}.` }),
  };
}

function longueurs() {
  if (Math.random() < 0.3) {
    const long = Math.random() < 0.5, mot = long ? 'long' : 'court';
    const l = shuffle([3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 4), ok = Math[long ? 'max' : 'min'](...l);
    const c = shuffle(COULEURS);
    return {
      say: `Touche le crayon le plus ${mot}.`,
      goal: `Touche le crayon le plus <b>${mot}</b>`,
      stage: '',
      layout: 'words',
      options: l.map((n, i) => ({ key: String(n), html: crayon(n, c[i]), correct: n === ok })),
      answer: String(ok),
      good: { html: `C'est le crayon le plus <b>${mot}</b> !`, say: `C'est le crayon le plus ${mot}.` },
      hint: () => ({ html: `Les crayons commencent tous au même endroit.<br>Lequel va le <b>${long ? 'plus' : 'moins'} loin</b> ?`, say: `Les crayons commencent tous au même endroit. Lequel va le ${long ? 'plus' : 'moins'} loin ?` }),
    };
  }
  const n = rand(2, 12);
  return {
    say: 'Combien de centimètres mesure le crayon ?',
    goal: 'Combien mesure le crayon ?',
    stage: `<div class="cp-big">${regle(n, pick(COULEURS))}</div>`,
    options: avec('cm', numOptions(n, [n + 1, n - 1], 1, 12)),
    answer: String(n),
    good: { html: `Le crayon va de 0 à <b>${n}</b> : il mesure <b>${n} cm</b>.`, say: `Le crayon va de zéro à ${n}. Il mesure ${n} centimètres.` },
    hint: () => ({ html: 'Le crayon commence à <b>0</b>.<br>Quel nombre y a-t-il sous sa pointe ?', say: 'Le crayon commence à zéro. Quel nombre y a-t-il sous sa pointe ?' }),
  };
}

// ---------- Formes et places ----------

const NOMS_FORMES = { disque: 'tout rond, sans côté', 'carré': '4 côtés de la même longueur', rectangle: '4 côtés : 2 longs et 2 courts', triangle: '3 côtés' };
const NOMS_SOLIDES = { boule: 'toute ronde : elle roule', cube: 'des faces carrées, comme un dé', 'pavé': 'comme une boîte à chaussures', cylindre: 'comme une boîte de conserve', 'cône': 'comme un chapeau pointu' };
const leNom = (n) => `${n === 'boule' ? 'la' : 'le'} ${n}`;

// Trouver la forme dont on dit le nom, ou le nom de la forme dessinée
function reconnaitre(noms, dessin, quoi) {
  const [n, ...autres] = shuffle(Object.keys(noms));
  const set = shuffle([n, ...autres.slice(0, 3)]);
  const good = { html: `C'est <b>${leNom(n)}</b> : ${noms[n]}.`, say: `C'est ${leNom(n)} : ${noms[n]}.` };
  const hint = (k) => ({ html: `Ça, c'est <b>${leNom(k)}</b> : ${noms[k]}.`, say: `Ça, c'est ${leNom(k)} : ${noms[k]}.` });
  if (Math.random() < 0.4) {
    return {
      say: `Touche ${leNom(n)}.`, goal: 'Lis et touche le bon dessin', stage: big(`<span class="cp-word">${leNom(n)}</span>`), layout: 'pics',
      options: set.map((k) => ({ key: k, html: `<span class="opt-pic">${dessin(k)}</span>`, correct: k === n })),
      answer: n, good, hint,
    };
  }
  return {
    say: `Comment s'appelle ${quoi} ?`, goal: `Comment s'appelle ${quoi} ?`, stage: `<div class="cp-pic">${dessin(n)}</div>`, optSay: true,
    options: set.map((k) => ({ key: k, html: `<span class="cp-word cp-word--opt">${k}</span>`, correct: k === n, say: k })),
    answer: n, good, hint: (k) => ({ html: `${leNom(k)[0].toUpperCase()}${leNom(k).slice(1)}, c'est ${noms[k]}.`, say: `${leNom(k)}, c'est ${noms[k]}.` }),
  };
}

function formes() {
  if (Math.random() < 0.7) return reconnaitre(NOMS_FORMES, forme, 'cette forme');
  const n = pick(['carré', 'rectangle', 'triangle']), c = n === 'triangle' ? 3 : 4;
  const mot = pick(['côtés', 'sommets']);
  return {
    say: `Combien de ${mot} a ce ${n} ?`,
    goal: `Combien de <b>${mot}</b> a ce ${n} ?`,
    stage: `<div class="cp-pic">${forme(n)}</div>`,
    options: numOptions(c, [], 2, 5),
    answer: String(c),
    good: { html: `Un ${n} a <b>${c} côtés</b> et <b>${c} sommets</b>.`, say: `Un ${n} a ${c} côtés, et ${c} sommets.` },
    hint: () => (mot === 'côtés'
      ? { html: 'Les <b>côtés</b> sont les traits droits. Suis-les avec ton doigt !', say: 'Les côtés sont les traits droits. Suis-les avec ton doigt.' }
      : { html: 'Les <b>sommets</b> sont les pointes. Compte-les avec ton doigt !', say: 'Les sommets sont les pointes. Compte-les avec ton doigt.' }),
  };
}

const OBJETS = [['⚽', 'le ballon', 'boule'], ['🌍', 'la Terre', 'boule'], ['🍊', 'l\'orange', 'boule'], ['🎲', 'le dé', 'cube'], ['🥁', 'le tambour', 'cylindre'], ['🎄', 'le sapin', 'cône']];

function solides() {
  if (Math.random() < 0.6) return reconnaitre(NOMS_SOLIDES, solide, 'ce solide');
  const [e, objet, n] = pick(OBJETS), a = objet.replace(/^(le )?/, (le) => (le ? 'au ' : 'à '));
  const set = shuffle([n, ...shuffle(Object.keys(NOMS_SOLIDES).filter((k) => k !== n)).slice(0, 3)]);
  return {
    say: `Quel solide ressemble ${a} ?`,
    goal: `Quel solide ressemble ${a} ?`,
    stage: `<div class="cp-pic"><span class="pic-emoji">${e}</span></div>`,
    layout: 'pics',
    options: set.map((k) => ({ key: k, html: `<span class="opt-pic">${solide(k)}</span>`, correct: k === n })),
    answer: n,
    good: { html: `${objet[0].toUpperCase()}${objet.slice(1)} ressemble à <b>${n === 'boule' ? 'une' : 'un'} ${n}</b>.`, say: `${objet} ressemble à ${n === 'boule' ? 'une' : 'un'} ${n}.` },
    hint: (k) => ({ html: `Ça, c'est <b>${leNom(k)}</b> : ${NOMS_SOLIDES[k]}.`, say: `Ça, c'est ${leNom(k)} : ${NOMS_SOLIDES[k]}.` }),
  };
}

const ORDINAUX = ['', 'premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième'];
const rangHTML = (r) => `${r}<sup>${r === 1 ? 'er' : 'e'}</sup>`;
const le = (w) => `${w.g === 'f' ? 'la' : 'le'} ${w.m}`;

function file() {
  const N = 7, animaux = shuffle(ANIMAUX).slice(0, N), r = rand(1, N), w = animaux[r - 1];
  const rangs = [...new Set([r, N + 1 - r, ...shuffle([1, 2, 3, 4, 5, 6, 7])])].slice(0, 4); // N + 1 − r : compté depuis le mauvais bout
  const base = {
    stage: `<div class="cp-file ${Math.random() < 0.5 ? 'cp-file--droite' : ''}"><b>🏠</b>${animaux.map((x) => `<i>${x.e}</i>`).join('')}</div>`,
    good: { html: `En partant de la maison, <b>${le(w)}</b> est <b>${rangHTML(r)}</b>.`, say: `En partant de la maison,| ${le(w)}| est à la ${r === 1 ? 'première' : ORDINAUX[r]} place.` },
    hint: () => ({ html: 'Le <b>1<sup>er</sup></b> est juste à côté de la maison 🏠.<br>Compte à partir de lui.', say: 'Le premier est juste à côté de la maison. Compte à partir de lui.' }),
  };
  const kind = rand(1, 3);
  if (kind === 1) {
    return { ...base, say: `Les animaux font la queue devant la maison. Qui est le ${ORDINAUX[r]} ?`, short: `Qui est le ${ORDINAUX[r]} ?`, goal: `Qui est le <b>${rangHTML(r)}</b> de la file ?`,
      layout: 'pics', options: shuffle(rangs).map((k) => picOpt(animaux[k - 1], k === r)), answer: w.m };
  }
  if (kind === 2) {
    return { ...base, say: `Les animaux font la queue devant la maison. À quelle place est ${le(w)} ?`, short: `À quelle place est ${le(w)} ?`, goal: `À quelle place est <b>${le(w)}</b> ?`,
      options: shuffle(rangs).map((k) => ({ key: String(k), html: `<span class="cp-num">${rangHTML(k)}</span>`, correct: k === r })), answer: String(r) };
  }
  return { ...base, say: `Les animaux font la queue devant la maison. Combien d'animaux sont devant ${le(w)} ?`, short: `Combien d'animaux sont devant ${le(w)} ?`, goal: `Combien d'animaux sont devant <b>${le(w)}</b> ?`,
    options: numOptions(r - 1, [r, N - r], 0, N), answer: String(r - 1),
    good: { html: `${cap(le(w))} est <b>${rangHTML(r)}</b> : il y a <b>${r - 1}</b> ${plural(r - 1, 'animal', 'animaux')} devant.`, say: `Il y a ${r - 1} ${plural(r - 1, 'animal', 'animaux')} devant ${le(w)}.` },
    hint: () => ({ html: `Devant, c'est entre <b>${le(w)}</b> et la maison 🏠.`, say: `Devant, c'est entre ${le(w)} et la maison.` }) };
}

// [mot, ligne, colonne, indice] : où regarder depuis l'animal de départ
const PLACES = [
  ['à gauche', 0, -1, 'Écarte tes pouces, le dos de tes mains vers toi : ta main <b>gauche</b> dessine un <b>L</b>.'],
  ['à droite', 0, 1, 'Écarte tes pouces, le dos de tes mains vers toi : ta main gauche dessine un L. La <b>droite</b>, c\'est l\'autre côté.'],
  ['au-dessus', -1, 0, '<b>Au-dessus</b>, c\'est plus haut.'],
  ['en dessous', 1, 0, '<b>En dessous</b>, c\'est plus bas.'],
];

function places() {
  const g = shuffle(ANIMAUX).slice(0, 9), [mot, dl, dc, aide] = pick(PLACES);
  const l = dl ? 1 : rand(0, 2), c = dc ? 1 : rand(0, 2);
  const at = (k) => g[(l + k * dl) * 3 + c + k * dc];
  const ref = at(0), ok = at(1), autre = at(-1);
  const de = `${mot} ${ref.g === 'f' ? 'de la' : 'du'} ${ref.m}`;
  return {
    say: `Qui est juste ${de} ?`,
    goal: `Qui est juste <b>${mot}</b> ${ref.g === 'f' ? 'de la' : 'du'} ${ref.m} ?`,
    stage: `<div class="cp-grille">${g.map((w) => `<i class="${w === ref ? 'is-ref' : ''}">${w.e}</i>`).join('')}</div>`,
    layout: 'pics',
    options: shuffle([ok, autre, ...shuffle(g.filter((w) => ![ref, ok, autre].includes(w))).slice(0, 2)]).map((w) => picOpt(w, w === ok)),
    answer: ok.m,
    good: { html: `<b>${cap(le(ok))}</b> est juste ${de}.`, say: `${le(ok)}| est juste ${de}.` },
    hint: () => ({ html: `Pars ${ref.g === 'f' ? 'de la' : 'du'} <b>${ref.m}</b>. ${aide}`, say: `Pars ${ref.g === 'f' ? 'de la' : 'du'} ${ref.m}. ${aide.replace(/<[^>]*>/g, '')}` }),
  };
}

// ---------- Le temps qui passe ----------

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const mod = (i, n) => (i + n) % n;
const motOpt = (m, correct) => ({ key: m, html: `<span class="cp-word cp-word--opt">${m}</span>`, correct, say: m });
// 4 mots de la liste : le bon, les pièges choisis, puis d'autres au hasard
const motOptions = (liste, ok, pieges = []) =>
  shuffle([...new Set([ok, ...pieges, ...shuffle(liste)])].slice(0, 4)).map((m) => motOpt(m, m === ok));
const trouMot = '<span class="blank">?</span>';
const bande = (mots) => `<div class="cp-suite">${mots.map((m) => (m ? `<span>${m}</span>` : trouMot)).join('')}</div>`;

// Jours ou mois : ce qui vient juste après, juste avant, ou entre les deux
function suite(liste, quel, sens) {
  return () => {
    const n = liste.length, i = rand(0, n - 1), ok = liste[i];
    const avant = liste[mod(i - 1, n)], apres = liste[mod(i + 1, n)];
    const kind = pick(['apres', 'apres', 'avant', 'entre']);
    const base = { layout: 'mots', optSay: true, answer: ok, fill: ok };
    const chante = `Récite ${sens} dans l'ordre, depuis le début : ${liste.slice(0, 3).join(', ')}…`;
    if (kind === 'entre') {
      return { ...base, say: `Quel ${quel} se trouve entre ${avant} et ${apres} ?`, short: `Entre ${avant} et ${apres} ?`, goal: `Quel ${quel} manque ?`,
        stage: bande([avant, null, apres]), options: motOptions(liste, ok, [avant, apres]),
        good: { html: `<b>${avant}, ${ok}, ${apres}</b>`, say: `${avant}, ${ok}, ${apres}.` }, hint: () => ({ html: chante, say: chante }) };
    }
    const after = kind === 'apres', ref = after ? avant : apres, mot = after ? 'après' : 'avant';
    return { ...base, say: `Quel ${quel} vient juste ${mot} ${ref} ?`, short: `Juste ${mot} ${ref} ?`, goal: `Quel ${quel} vient juste <b>${mot}</b> ${ref} ?`,
      stage: bande(after ? [ref, null] : [null, ref]),
      options: motOptions(liste, ok, [liste[mod(i + (after ? -2 : 2), n)], ref]), // le piège : le voisin de l'autre côté
      good: { html: `Juste ${mot} <b>${ref}</b>, c'est <b>${ok}</b>.`, say: `Juste ${mot} ${ref}, c'est ${ok}.` }, hint: () => ({ html: chante, say: chante }) };
  };
}

function hierDemain() {
  const i = rand(0, 6), jour = (k) => JOURS[mod(i + k, 7)]; // jour(0) : aujourd'hui
  const [connu, cache] = pick([[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1]]); // [−1, 1] : hier → demain
  const PHRASE = { '-1': 'Hier, c\'était', 0: 'Aujourd\'hui, c\'est', 1: 'Demain, ce sera' };
  const ok = jour(cache);
  const carte = (k, nom) => `<span class="${k ? '' : 'is-jour'}"><small>${nom}</small>${k === connu ? `<b>${jour(k)}</b>` : k === cache ? trouMot : '<b>…</b>'}</span>`;
  const dit = `${PHRASE[-1]} ${jour(-1)}. ${PHRASE[0]} ${jour(0)}. ${PHRASE[1]} ${jour(1)}.`;
  const aide = { 1: 'Demain, c\'est le jour juste après aujourd\'hui.', '-1': 'Hier, c\'est le jour juste avant aujourd\'hui.', 0: connu < 0 ? 'Aujourd\'hui, c\'est le jour juste après hier.' : 'Aujourd\'hui, c\'est le jour juste avant demain.' }[cache];
  return {
    say: `${PHRASE[connu]} ${jour(connu)}. ${PHRASE[cache]} quel jour ?`,
    goal: 'Trouve le jour qui manque',
    stage: `<div class="cp-jours">${carte(-1, 'hier')}${carte(0, 'aujourd\'hui')}${carte(1, 'demain')}</div>`,
    layout: 'mots', optSay: true,
    options: motOptions(JOURS, ok, [jour(-cache || -connu), jour(connu)]),
    answer: ok, fill: ok,
    good: { html: `Hier : <b>${jour(-1)}</b>. Aujourd'hui : <b>${jour(0)}</b>. Demain : <b>${jour(1)}</b>.`, say: dit },
    hint: () => ({ html: aide, say: aide }),
  };
}

// a : avec son article · mois : seulement ceux qui sont en entier dans la saison (mars, juin, septembre et décembre en ont deux)
const SAISONS = [
  { m: 'printemps', a: 'le printemps', e: '🌸', mois: ['avril', 'mai'], c: [['🪺', 'Les oiseaux font leur nid.'], ['🌱', 'Les graines germent, et les feuilles repoussent sur les arbres.']] },
  { m: 'été', a: 'l\'été', e: '🌞', mois: ['juillet', 'août'], c: [['🏊', 'Il fait très chaud, on se baigne dans la mer.'], ['🎒', 'L\'école est finie : ce sont les grandes vacances.']] },
  { m: 'automne', a: 'l\'automne', e: '🍂', mois: ['octobre', 'novembre'], c: [['🌰', 'On ramasse les châtaignes dans la forêt.'], ['🍄', 'Les champignons poussent, et les feuilles tombent des arbres.']] },
  { m: 'hiver', a: 'l\'hiver', e: '⛄', mois: ['janvier', 'février'], c: [['🧣', 'Il fait très froid, on met une écharpe et des gants.'], ['🌙', 'La nuit tombe très tôt, et parfois il neige.']] },
];
const saisonHTML = (s) => `<span class="opt-pic"><span class="cp-saison">${s.e}<b>${s.m}</b></span></span>`;

function saisons() {
  const i = rand(0, 3), s = SAISONS[i];
  const base = { layout: 'pics', optSay: true, answer: s.m,
    options: shuffle(SAISONS).map((x) => ({ key: x.m, html: saisonHTML(x), correct: x === s, say: x.a })) };
  const kind = pick(['indice', 'indice', 'mois', 'suite']);
  if (kind === 'indice') {
    const [e, texte] = pick(s.c);
    return { ...base, say: `${texte} C'est quelle saison ?`, goal: 'C\'est quelle saison ?',
      stage: `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte}</p></div>`,
      good: { html: `C'est <b>${s.a}</b> !`, say: `C'est ${s.a}.` },
      hint: (k) => { const x = SAISONS.find((y) => y.m === k); return { html: `<b>${cap(x.a)}</b>, c'est plutôt ça : ${x.c[0][1]}`, say: `${cap(x.a)}, c'est plutôt ça :| ${x.c[0][1]}` }; } };
  }
  if (kind === 'mois') {
    const m = pick(s.mois);
    return { ...base, say: `Au mois ${/^[ao]/.test(m) ? 'd\'' : 'de '}${m}, c'est quelle saison ?`, goal: `Au mois ${/^[ao]/.test(m) ? 'd\'' : 'de '}<b>${m}</b>, c'est quelle saison ?`,
      stage: big(`<span class="cp-word">${m}</span>`),
      good: { html: `<b>${cap(m)}</b>, c'est <b>${s.a}</b>.`, say: `${cap(m)}, c'est ${s.a}.` },
      hint: () => ({ html: 'Quel temps fait-il ce mois-là ?<br>Janvier, c\'est l\'hiver. Juillet, c\'est l\'été.', say: 'Quel temps fait-il ce mois-là ? Janvier, c\'est l\'hiver. Juillet, c\'est l\'été.' }) };
  }
  const after = Math.random() < 0.5, ref = SAISONS[mod(i + (after ? -1 : 1), 4)], mot = after ? 'après' : 'avant';
  return { ...base, say: `Quelle saison vient juste ${mot} ${ref.a} ?`, goal: `Quelle saison vient juste <b>${mot}</b> ${ref.a} ?`,
    stage: `<div class="cp-suite">${after ? `<span>${ref.e} ${ref.m}</span>${trouMot}` : `${trouMot}<span>${ref.e} ${ref.m}</span>`}</div>`, fill: `${s.e} ${s.m}`,
    good: { html: `Juste ${mot} ${ref.a}, c'est <b>${s.a}</b>.`, say: `Juste ${mot} ${ref.a}, c'est ${s.a}.` },
    hint: () => ({ html: 'Printemps, été, automne, hiver… et ça recommence !', say: 'Printemps, été, automne, hiver, et ça recommence.' }) };
}

// Un mois : la colonne du premier jour (0 = lundi) et le nombre de jours ; ici : le jour à entourer
const DUREES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const calendrier = (nom, debut, duree, ici = 0) => `<div class="cp-cal"><b>${nom}</b>${JOURS.map((j) => `<small>${j.slice(0, 3)}</small>`).join('')}${'<i></i>'.repeat(debut)}${
  Array.from({ length: duree }, (_, k) => `<i${k + 1 === ici ? ' class="is-ici"' : ''}>${k + 1}</i>`).join('')}</div>`;

function calendrierQ() {
  const m = rand(0, 11), debut = rand(0, 6), duree = DUREES[m];
  const jourDu = (d) => JOURS[(debut + d - 1) % 7];
  const kind = pick(['jour', 'jour', 'date', 'plus', 'duree']);
  const cal = (ici) => calendrier(MOIS[m], debut, duree, ici);
  if (kind === 'jour') {
    const d = rand(2, duree), ok = jourDu(d), j = JOURS.indexOf(ok);
    return { say: `Quel jour de la semaine est le ${d} ?`, short: `Et le ${d} ?`, goal: `Quel jour de la semaine est le <b>${d}</b> ?`, stage: cal(),
      layout: 'mots', optSay: true, options: motOptions(JOURS, ok, [JOURS[mod(j - 1, 7)], JOURS[mod(j + 1, 7)]]), answer: ok,
      good: { html: `Le <b>${d}</b> est un <b>${ok}</b>.`, say: `Le ${d},| c'est un ${ok}.` },
      hint: () => ({ html: `Trouve le <b>${d}</b>, puis monte tout en haut de sa colonne.`, say: `Trouve le ${d},| puis monte tout en haut de sa colonne.` }) };
  }
  if (kind === 'date') {
    const d = rand(2, duree), ok = jourDu(d);
    const autres = shuffle(Array.from({ length: duree - 1 }, (_, k) => k + 2).filter((x) => jourDu(x) !== ok)).slice(0, 3);
    return { say: `Touche une date qui tombe un ${ok}.`, short: `Un ${ok}.`, goal: `Touche une date qui tombe un <b>${ok}</b>`, stage: cal(),
      options: shuffle([d, ...autres]).map((x) => ({ key: String(x), html: num(x), correct: x === d })), answer: String(d),
      good: { html: `Le <b>${d}</b> est un <b>${ok}</b>.`, say: `Le ${d},| c'est un ${ok}.` },
      hint: (k) => ({ html: `Le <b>${k}</b>, c'est un ${jourDu(+k)}.<br>Cherche dans la colonne « ${ok.slice(0, 3)} ».`, say: `Le ${k},| c'est un ${jourDu(+k)}. Cherche dans la colonne du ${ok}.` }) };
  }
  if (kind === 'plus') {
    const [t, quand] = pick([[7, 'dans une semaine'], [7, 'dans une semaine'], [2, 'dans deux jours'], [3, 'dans trois jours']]);
    const d = rand(2, duree - t), ans = d + t;
    return { say: `Aujourd'hui, c'est le ${d}.| Quelle sera la date ${quand} ?`, goal: `C'est le <b>${d}</b>. Quelle sera la date <b>${quand}</b> ?`, stage: cal(d),
      options: numOptions(ans, [d + 1, d + (t === 7 ? 6 : 7), d + 10], 1, duree), answer: String(ans),
      good: { html: `${cap(quand)}, ce sera le <b>${ans}</b>.`, say: `${cap(quand)}, ce sera| le ${ans}.` },
      hint: () => (t === 7
        ? { html: 'Une semaine, c\'est <b>7 jours</b>.<br>Descends d\'une ligne : c\'est le même jour !', say: 'Une semaine, c\'est 7 jours. Descends d\'une ligne : c\'est le même jour.' }
        : { html: `Pars du <b>${d}</b> et avance de <b>${t}</b> cases.`, say: `Pars du ${d},| et avance de ${t} cases.` }) };
  }
  return { say: 'Combien de jours y a-t-il dans ce mois ?', goal: `Combien de jours y a-t-il en <b>${MOIS[m]}</b> ?`, stage: cal(),
    options: numOptions(duree, [28, 30, 31, 7], 1, 31), answer: String(duree),
    good: { html: `En <b>${MOIS[m]}</b>, il y a <b>${duree} jours</b>.`, say: `En ${MOIS[m]}, il y a| ${duree} jours.` },
    hint: () => ({ html: 'Regarde le <b>dernier</b> nombre du calendrier.', say: 'Regarde le dernier nombre du calendrier.' }) };
}

// Les visiteurs de Mahana : les amis déjà gagnés (les autres restent secrets), complétés par des animaux.
// Sans joueur (tools/voix.py, tools/check_cp.py) : tout le monde
const ami = (a) => ({ m: a.id, n: a.name, html: amiSVG(a, 60) });
const animal = (w) => ({ m: w.m, n: le(w), html: `<span class="pic-emoji">${w.e}</span>` });
function visiteurs() {
  const p = current(), gagnes = AMIS.filter((a) => !p || p.amis?.includes(a.id)).map(ami), animaux = ANIMAUX.map(animal);
  return p ? [...shuffle(gagnes), ...shuffle(animaux)].slice(0, 4) : shuffle([...gagnes, ...animaux]).slice(0, 4);
}
const agendaHTML = (jours, qui) => `<div class="cp-agenda">${JOURS.map((j, k) => `<span><small>${j}</small>${jours.includes(k) ? qui[jours.indexOf(k)].html : ''}</span>`).join('')}</div>`;

function agenda() {
  const qui = shuffle(visiteurs()), jours = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 4).sort((a, b) => a - b); // qui[i] vient le jours[i]
  const i = rand(0, 3), v = qui[i], jour = JOURS[jours[i]];
  const stage = agendaHTML(jours, qui);
  const good = { html: `<b>${cap(v.n)}</b> vient le <b>${jour}</b>.`, say: `${cap(v.n)}| vient le ${jour}.` };
  const pics = { layout: 'pics', optSay: true, options: shuffle(qui).map((x) => ({ key: x.m, html: `<span class="opt-pic">${x.html}</span>`, correct: x === v, say: x.n })), answer: v.m };
  const kind = pick(['jour', 'qui', 'apres']);
  if (kind === 'jour') {
    return { say: `Quel jour vient ${v.n} ?`, goal: `Quel jour vient <b>${v.n}</b> ?`, stage, good,
      layout: 'mots', optSay: true, options: motOptions(JOURS, jour, jours.filter((k) => k !== jours[i]).map((k) => JOURS[k]).slice(0, 2)), answer: jour,
      hint: () => ({ html: `Cherche <b>${v.n}</b>, puis lis le jour écrit au-dessus.`, say: `Cherche ${v.n},| puis lis le jour écrit au-dessus.` }) };
  }
  if (kind === 'qui' || !i) {
    return { ...pics, say: `Qui vient voir Mahana le ${jour} ?`, short: `Et le ${jour} ?`, goal: `Qui vient voir Mahana le <b>${jour}</b> ?`, stage, good,
      hint: () => ({ html: `Cherche la case où il est écrit <b>${jour}</b>.`, say: `Cherche la case où il est écrit ${jour}.` }) };
  }
  const avant = qui[i - 1];
  return { ...pics, say: `Qui vient juste après ${avant.n} ?`, goal: `Qui vient juste <b>après</b> ${avant.n} ?`, stage, good,
    hint: () => ({ html: `Trouve <b>${avant.n}</b>, puis avance, jour après jour, jusqu'au prochain visiteur.`, say: `Trouve ${avant.n},| puis avance, jour après jour, jusqu'au prochain visiteur.` }) };
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '', sayIntro = null) => ({ id: `cp-ma-${id}`, chapter, emoji, title, subtitle, make, intro, example, sayIntro });

export const LEVELS = [
  L('compter', 'nombres', '🐞', 'Compter', 'compter jusqu\'à 20', compter,
    'Compte bien chaque objet, un par un. Les objets sont rangés par lignes de <b>5</b> : c\'est plus facile !',
    collection(7, '🍎')),
  L('dizaines', 'nombres', '🧱', 'Dizaines et unités', '23 ou 32 ?', dizainesUnites,
    'Une barre bleue, c\'est une <b>dizaine</b> : 10 cubes. Un cube jaune, c\'est une <b>unité</b>.<br><b>23</b>, c\'est 2 dizaines et 3 unités. <b>32</b>, c\'est 3 dizaines et 2 unités. Ce n\'est pas pareil !',
    `<div class="cp-pair"><figure>${blocks(2, 3, 'blocks--small')}<figcaption>23</figcaption></figure><figure>${blocks(3, 2, 'blocks--small')}<figcaption>32</figcaption></figure></div>`),
  L('lettres-20', 'nombres', '✏️', 'En lettres (1)', 'les nombres jusqu\'à 20', lettres(0, 20),
    'Les nombres s\'écrivent aussi en lettres : <b>12</b> s\'écrit <b>douze</b>.',
    `<div class="cp-words">${[1, 2, 3, 10, 11, 12, 16, 17].map((n) => `<span><b>${n}</b> ${enLettres(n)}</span>`).join('')}</div>`),
  L('lettres-50', 'nombres', '🖊️', 'En lettres (2)', 'les nombres jusqu\'à 50', lettres(17, 50),
    'Après vingt, on assemble les mots avec des traits d\'union : <b>trente-quatre</b>.<br>Pour 21, 31, 41, on dit « et un » : <b>vingt-et-un</b>.',
    `<div class="cp-words">${[20, 21, 25, 30, 34, 40, 41, 50].map((n) => `<span><b>${n}</b> ${enLettres(n)}</span>`).join('')}</div>`),
  L('comparer', 'nombres', '🐊', 'Comparer', '&lt;, &gt; ou = ?', comparer,
    '<b>&lt;</b> veut dire « plus petit que », <b>&gt;</b> veut dire « plus grand que », <b>=</b> veut dire « égal à ».<br>La pointe du signe montre toujours le plus <b>petit</b> nombre. On regarde d\'abord les dizaines !',
    `<div class="cp-calc cp-calc--ex">${num(23)}<span class="cp-sign">&lt;</span>${num(32)}</div>`,
    'Pour comparer deux nombres, il y a trois signes : plus petit que, plus grand que, et égal. La pointe du signe montre toujours le plus petit nombre. On regarde d\'abord les dizaines !'),
  L('voisins', 'nombres', '👣', 'Avant, après', 'les nombres voisins', avantApres,
    'Juste <b>après</b> un nombre, il y a un de plus. Juste <b>avant</b>, il y a un de moins.<br>Attention : après <b>39</b>, il y a <b>40</b> !',
    `<div class="cp-band">${num(38)}${num(39)}${num(40)}${num(41)}</div>`),
  L('ranger', 'nombres', '🪜', 'Ranger les nombres', 'du plus petit au plus grand', rangerNombres,
    'Pour ranger des nombres, on regarde d\'abord les <b>dizaines</b>. Si elles sont pareilles, on regarde les <b>unités</b>.<br>Touche les nombres dans l\'ordre !',
    `<div class="cp-calc cp-calc--ex">${num(23)}<span class="cp-sign">&lt;</span>${num(27)}<span class="cp-sign">&lt;</span>${num(32)}</div>`),
  L('compter-de', 'nombres', '🐸', 'De 2 en 2, de 10 en 10', '14, 16, 18, 20', compterDe,
    'La grenouille saute par-dessus un nombre à chaque fois : 14, 16, 18, 20. Elle compte <b>de 2 en 2</b> !<br>On peut aussi compter <b>de 10 en 10</b> : 23, 33, 43, 53.',
    `<div class="cp-band">${num(14)}${num(16)}${num(18)}${num(20)}</div>`),

  L('ligne', 'ligne', '📏', 'Sur la ligne', 'trouver la place d\'un nombre', S.surLaLigne,
    'Sur cette ligne, les nombres sont rangés. À chaque trait, on avance de <b>1</b>.<br>La coccinelle est à 3 traits de 40 : elle est sur <b>43</b> !', S.ligne(40, 1, (k) => (k === 3 ? '<i>🐞</i>' : ''))),
  L('rebours', 'ligne', '🚀', 'Compter à l\'envers', '43, 42, 41, 40…', S.rebours,
    'Avant de partir, la fusée compte <b>à l\'envers</b> : 5, 4, 3, 2, 1… Décollage !<br>À chaque fois, il y a <b>un de moins</b>. Attention : juste avant <b>40</b>, c\'est <b>39</b> !', `<div class="cp-band">${num(42)}${num(41)}${num(40)}${num(39)}</div>`),
  L('rangs', 'ligne', '🧺', 'Jusqu\'au vingtième', 'le 7e, le 14e, le 20e', S.rangs,
    'Voici <b>20</b> paniers. On compte comme on lit : de gauche à droite, puis la ligne d\'en dessous.<br>Le lapin est dans le <b>septième</b> panier : 5 sur la première ligne, et encore 2.', S.paniers((k) => `<i>${k === 7 ? '🐰' : '🧺'}</i>`)),
  L('suites', 'ligne', '🔁', 'Les suites', 'carré, disque, carré, disque…', S.suites,
    'Ici, les formes se répètent toujours <b>dans le même ordre</b> : disque, carré, disque, carré… Trouve celle qui vient après !',
    `<div class="cp-motifs">${[0, 1, 2, 3, 4, 5].map((k) => `<span>${forme(k % 2 ? 'carré' : 'disque', COULEURS[k % 2])}<small>${k + 1}</small></span>`).join('')}</div>`),

  L('reponses', 'enquete', '🙋', 'Compter les réponses', 'combien ont choisi la fraise ?', S.compterReponses,
    'On demande aux enfants : quel est ton fruit préféré ? On dessine <b>un bâton</b> pour chaque réponse.<br>On les range par paquets de <b>5</b> : c\'est plus facile à compter !', S.batons(12)),
  L('tableau', 'enquete', '📋', 'Le tableau', 'ranger les réponses', S.tableau,
    'Dans un tableau, chaque chose a sa case. Sur la ligne de la fraise, il y a 12 bâtons : on écrit <b>12</b> au bout de la ligne.', S.exempleReleve()),
  L('barres', 'enquete', '📊', 'Lire les barres', 'le plus, le moins', S.lireBarres,
    'Un cube, c\'est la réponse d\'<b>un enfant</b>. La barre de la fraise est la plus haute : c\'est le fruit que les enfants ont choisi <b>le plus</b> !', S.exempleCubes()),
  L('monter', 'enquete', '🧱', 'Monter les barres', 'un cube par enfant', S.monterBarres,
    'À toi de construire les barres ! Glisse ton doigt, ou touche les flèches, pour faire <b>monter</b> et <b>descendre</b> la barre.<br>Le nombre écrit en dessous dit combien il faut de cubes.', S.exempleCubes()),

  L('tables-10', 'calcul', '➕', 'Additions jusqu\'à 10', '4 + ? = 7', tables(false),
    'Trouve le nombre qui manque. Tu peux compter sur tes doigts !',
    `<div class="cp-calc cp-calc--ex">${num(4)}<span class="cp-op">+</span>${num(3)}<span class="cp-op">=</span>${num(7)}</div>`),
  L('tables-20', 'calcul', '🔟', 'Additions jusqu\'à 20', '8 + ? = 13', tables(true),
    'Astuce : pour <b>8 + 5</b>, on fait d\'abord <b>8 + 2 = 10</b>, puis il reste <b>3</b> : ça fait <b>13</b>.',
    `<div class="cp-calc cp-calc--ex">${num(8)}<span class="cp-op">+</span>${num(5)}<span class="cp-op">=</span>${num(13)}</div>`),
  L('doubles', 'calcul', '👯', 'Les doubles', 'double de 6 = 12', doubles,
    'Le <b>double</b> d\'un nombre, c\'est ce nombre ajouté à lui-même : le double de 6, c\'est 6 + 6 = <b>12</b>.',
    `<div class="cp-double">${dots(6)}${dots(6, '#7cc576')}</div>`),
  L('moities', 'calcul', '🍰', 'Les moitiés', 'moitié de 8 = 4', moities,
    'La <b>moitié</b>, c\'est partager en deux parts égales : la moitié de 8, c\'est <b>4</b>, car 4 + 4 = 8.',
    `<div class="cp-double">${dots(4)}${dots(4, '#7cc576')}</div>`),
  L('dix', 'calcul', '🧱', 'Plus 10, moins 10', '37 + 10 = 47', plusMoins(1),
    'Ajouter 10, c\'est ajouter <b>une dizaine</b> : 37 + 10 = <b>47</b>. Enlever 10, c\'est enlever une dizaine : 37 − 10 = <b>27</b>.<br>Seul le chiffre des dizaines change !',
    `<div class="cp-pair"><figure>${blocks(3, 7, 'blocks--small')}<figcaption>37</figcaption></figure><figure>${blocks(4, 7, 'blocks--small')}<figcaption>47</figcaption></figure></div>`),
  L('problemes', 'calcul', '🧩', 'Petits problèmes', 'écouter et calculer', probleme(PROBLEMS, 'On en <b>ajoute</b> ou on en <b>enlève</b> ?'),
    'Mahana va te lire une petite histoire. Écoute bien : est-ce qu\'on <b>ajoute</b> ou est-ce qu\'on <b>enlève</b> ?<br>Tu peux réécouter avec le bouton 🔊.'),
  L('deux-etapes', 'calcul', '🚌', 'Problèmes en deux étapes', 'd\'abord… et puis…', probleme(DEUX_ETAPES, 'Que se passe-t-il <b>d\'abord</b> ? Et <b>après</b> ?'),
    'Dans ces histoires, il se passe <b>deux choses</b>. Calcule la première, puis la deuxième.<br>8 billes, 5 de plus, ça fait 13. Puis 3 de moins : il en reste <b>10</b>.'),
  L('partager', 'calcul', '🍪', 'Partager', '12 biscuits, 3 par assiette', partager,
    'On a 6 biscuits, et on en met <b>2 par assiette</b>. On remplit une assiette, puis une autre, jusqu\'au bout : il faut <b>3 assiettes</b> !',
    `<div class="cp-examples">${'<span>🍪🍪<b>2</b></span>'.repeat(3)}</div>`),

  L('part', 'calcul', '🧒', 'Trouver une part', '12 fraises pour 3 enfants', S.part,
    'On partage 6 biscuits entre <b>2 enfants</b>. On en donne un à chacun, puis encore un, jusqu\'au bout : chacun en a <b>3</b> !',
    `<div class="cp-examples">${'<span>🧒<b>🍪🍪🍪</b></span>'.repeat(2)}</div>`),

  L('moins', 'malin', '🍪', 'Soustraire', '13 − 7 = 6', soustraire,
    'Soustraire, c\'est <b>enlever</b>. J\'ai 8 points, j\'en barre 3 : il en reste <b>5</b>.<br>Astuce : 8 − 3 = 5, car 3 + 5 = 8.',
    `<div class="cp-calc cp-calc--ex">${num(8)}<span class="cp-op">−</span>${num(3)}<span class="cp-op">=</span>${num(5)}${dots(8, undefined, 3)}</div>`,
    'Soustraire, c\'est enlever. J\'ai 8 points, j\'en barre 3 : il en reste 5. Astuce : 8 moins 3 égale 5, car 3 plus 5 égale 8.'),
  L('dizaine-suivante', 'malin', '🎯', 'Jusqu\'à la dizaine', '37 + ? = 40', dizaineSuivante,
    'Pour aller de <b>37</b> à <b>40</b>, on regarde les unités : 7 et encore <b>3</b>, ça fait 10 !',
    `<div class="cp-calc cp-calc--ex">${num(37)}<span class="cp-op">+</span>${num(3)}<span class="cp-op">=</span>${num(40)}</div>`),
  L('dizaines-entieres', 'malin', '🚀', 'Des dizaines d\'un coup', '76 − 30 = 46', plusMoins(8),
    'Pour enlever <b>30</b>, on enlève <b>3 dizaines</b> : 7 dizaines moins 3 dizaines, il en reste 4. Donc 76 − 30 = <b>46</b>.<br>Les unités ne bougent pas !',
    `<div class="cp-calc cp-calc--ex">${num(76)}<span class="cp-op">−</span>${num(30)}<span class="cp-op">=</span>${num(46)}</div>`,
    'Pour enlever 30, on enlève 3 dizaines : 7 dizaines moins 3 dizaines, il en reste 4. Donc 76 moins 30 égale 46. Les unités ne bougent pas !'),
  L('plus-9', 'malin', '🪄', 'Ajouter 9', '34 + 9 = 43', plus9,
    '9, c\'est presque 10 ! Pour ajouter <b>9</b>, on ajoute <b>10</b>, puis on enlève <b>1</b>.',
    `<div class="cp-calc cp-calc--ex">${num(34)}<span class="cp-op">+</span>${num(10)}<span class="cp-op">−</span>${num(1)}<span class="cp-op">=</span>${num(43)}</div>`),
  L('deux-chiffres', 'malin', '🧮', 'Grandes additions (1)', '34 + 25 = 59', deuxChiffres(false),
    'On ajoute les <b>dizaines</b> ensemble : 30 et 20, ça fait 50. Puis les <b>unités</b> : 4 et 5, ça fait 9. En tout : <b>59</b> !',
    `<div class="cp-pair"><figure>${blocks(3, 4, 'blocks--small')}<figcaption>34</figcaption></figure><figure>${blocks(2, 5, 'blocks--small')}<figcaption>25</figcaption></figure></div>`),
  L('deux-chiffres-2', 'malin', '💪', 'Grandes additions (2)', '47 + 28 = 75', deuxChiffres(true),
    'Les dizaines : 40 et 20, ça fait 60. Les unités : 7 et 8, ça fait <b>15</b>. C\'est une dizaine de plus, et 5 unités !<br>60 et 15, ça fait <b>75</b>.',
    `<div class="cp-pair"><figure>${blocks(4, 7, 'blocks--small')}<figcaption>47</figcaption></figure><figure>${blocks(2, 8, 'blocks--small')}<figcaption>28</figcaption></figure></div>`),

  L('passer', 'malin', '🐸', 'Passer par la dizaine', '47 + 8 = 47 + 3 + 5', S.passer,
    'Pour faire <b>47 + 8</b>, on saute d\'abord jusqu\'à la dizaine : 47 et 3, ça fait <b>50</b>. Il reste 5 à ajouter : 50 et 5, ça fait <b>55</b> !',
    '<div class="cp-cases cp-sauts"><span>47</span><i>+<b>3</b></i><span>50</span><i>+<b>5</b></i><b>55</b></div>'),
  L('casser', 'malin', '🔨', 'Casser une dizaine', '50 − 6 = 44', S.casser,
    'Pour faire <b>50 − 6</b>, on casse une barre : elle devient <b>10 cubes</b>. On en enlève 6, il en reste 4. Et il reste 4 barres : ça fait <b>44</b> !',
    blocks(4, 10, 'blocks--small'),
    'Pour faire 50 moins 6, on casse une barre : elle devient 10 cubes. On en enlève 6, il en reste 4. Et il reste 4 barres : ça fait 44 !'),
  L('grande-moitie', 'malin', '🍐', 'La moitié des grands nombres', 'moitié de 46 = 23', S.grandeMoitie,
    'Pour trouver la moitié de <b>46</b>, on coupe le nombre : 40 et 6. La moitié de 40, c\'est 20. La moitié de 6, c\'est 3. Ça fait <b>23</b> !',
    '<div class="cp-cases cp-moitie"><span>46</span><p><span>40</span>↓<b>20</b></p><p><span>6</span>↓<b>3</b></p><p><small>en tout</small><b>23</b></p></div>'),
  L('posee', 'malin', '✍️', 'L\'addition posée', 'les unités sous les unités', S.posee,
    'On écrit les <b>unités</b> sous les unités, et les <b>dizaines</b> sous les dizaines. On commence à droite : 7 et 8, ça fait <b>15</b>.<br>On écrit 5 en bas, et la dizaine en haut : c\'est la <b>retenue</b>. Puis on compte les dizaines : 1, 4 et 2, ça fait 7 !',
    S.addition(47, 28, true)),

  L('monnaie', 'mesures', '🪙', 'La monnaie', 'compter des euros', monnaie,
    'Regarde bien le nombre écrit sur chaque pièce et chaque billet. Ici : 10, et 2, et 1, ça fait <b>13 euros</b>.',
    tas([10, 2, 1])),
  L('heure', 'mesures', '🕐', 'L\'heure pile', 'il est 3 heures', heurePile,
    'La <b>petite aiguille orange</b> montre l\'heure. Quand la grande aiguille bleue est sur le 12, c\'est une heure pile. Ici, il est <b>3 heures</b>.',
    horloge(3)),
  L('longueurs', 'mesures', '✏️', 'La règle', 'mesurer en centimètres', longueurs,
    'Pour mesurer, on place le début du crayon sur le <b>0</b>. Puis on lit le nombre sous la pointe : ce crayon mesure <b>7 centimètres</b>.',
    regle(7, COULEURS[1])),

  L('metre', 'mesures', '🦒', 'Mètre ou centimètre ?', 'petit ou grand ?', S.metre,
    'Pour les petites choses, on compte en <b>centimètres</b> : c\'est la largeur de ton doigt. Pour les grandes, on compte en <b>mètres</b> : c\'est un très grand pas.<br>Dans 1 mètre, il y a <b>100 centimètres</b> !',
    '<div class="cp-examples"><span>🐞<b>1 cm</b></span><span>🦒<b>5 m</b></span></div>'),
  L('prix', 'mesures', '🏷️', 'Plus cher, moins cher', 'comparer des prix', S.prix,
    'Le robot coûte 34 euros, et le livre 9 euros. 34, c\'est plus que 9 : le robot est <b>plus cher</b>, et le livre est <b>moins cher</b>.', S.exemplePrix()),
  L('payer', 'mesures', '👛', 'Préparer une somme', 'donner 17 euros', S.payer,
    'Pour donner <b>17 euros</b>, on prend un billet de 10, un billet de 5 et une pièce de 2.<br>Touche les pièces et les billets, puis touche « C\'est bon ».', tas([10, 5, 2])),
  L('rendre', 'mesures', '🛒', 'Rendre la monnaie', 'je donne 10 euros', S.rendre,
    'Les carottes coûtent <b>7 euros</b>. Tu donnes un billet de <b>10 euros</b> : c\'est trop ! De 7 à 10, il y a 3 : on te rend <b>3 euros</b>.', tas([10])),

  L('formes', 'espace', '🎨', 'Les formes', 'carré, triangle, disque…', formes,
    'Le <b>triangle</b> a 3 côtés. Le <b>carré</b> a 4 côtés pareils. Le <b>rectangle</b> a 2 côtés longs et 2 côtés courts. Le <b>disque</b> est tout rond.<br>Même penché, un carré reste un carré !',
    `<div class="cp-examples">${Object.keys(NOMS_FORMES).map((n) => `<span>${forme(n)}<b>${n}</b></span>`).join('')}</div>`),
  L('solides', 'espace', '🎲', 'Les solides', 'cube, boule, cône…', solides,
    'Les <b>solides</b>, on peut les prendre dans la main : une <b>boule</b> comme un ballon, un <b>cube</b> comme un dé, un <b>pavé</b> comme une boîte à chaussures.',
    `<div class="cp-examples">${Object.keys(NOMS_SOLIDES).map((n) => `<span>${solide(n)}<b>${n}</b></span>`).join('')}</div>`),
  L('file', 'espace', '🏠', 'Dans la file', 'premier, deuxième…', file,
    'Les animaux font la queue. Le <b>premier</b> est juste à côté de la maison. Attention : la maison peut être à gauche ou à droite !',
    `<div class="cp-file"><b>🏠</b>${ANIMAUX.slice(0, 3).map((w) => `<i>${w.e}</i>`).join('')}</div>`),
  L('places', 'espace', '✋', 'Gauche ou droite ?', 'à côté, au-dessus…', places,
    'Pour trouver ta <b>gauche</b>, écarte tes pouces, le dos de tes mains vers toi : la main gauche dessine un <b>L</b> !',
    `<div class="cp-calc cp-calc--ex"><span class="cp-txt">gauche</span><span class="cp-op">← →</span><span class="cp-txt">droite</span></div>`),

  L('faces', 'espace', '📦', 'Les faces du cube', 'fabriquer un cube, un pavé', S.faces,
    'Un cube et un pavé ont <b>6 faces</b> : dessus, dessous, devant, derrière, et les deux côtés.<br>Les faces du <b>cube</b> sont des carrés. Celles du <b>pavé</b> sont des rectangles.', `<div class="cp-examples">${['cube', 'pavé'].map((n) => `<span>${solide(n)}<b>${n}</b></span>`).join('')}</div>`),
  L('points', 'espace', '📐', 'Des points bien placés', 'alignés, ou dans les coins', S.points,
    'Des points sont <b>alignés</b> quand une règle passe par tous les points.<br>Et avec 4 points bien placés, on dessine un carré ou un rectangle !', `<span class="is-good">${S.troisPoints([[0, 2], [2, 0], [1, 1]])}</span>`),
  L('chemin', 'espace', '🧭', 'Le chemin du lapin', 'suivre les flèches', S.deplacement,
    'Une flèche, c\'est <b>une case</b>. Ici, le lapin avance de deux cases à droite, puis d\'une case en bas.', S.fleches(['→', '→', '↓'])),

  L('jours', 'temps', '🌞', 'Les jours', 'lundi, mardi, mercredi…', suite(JOURS, 'jour', 'les jours'),
    'Dans une semaine, il y a <b>7 jours</b> : lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.<br>Après <b>dimanche</b>, ça recommence : c\'est <b>lundi</b> !',
    `<div class="cp-words">${JOURS.map((j) => `<span>${j}</span>`).join('')}</div>`),
  L('hier-demain', 'temps', '👣', 'Hier et demain', 'hier, aujourd\'hui, demain', hierDemain,
    '<b>Hier</b>, c\'est le jour juste avant aujourd\'hui. <b>Demain</b>, c\'est le jour juste après.<br>Si aujourd\'hui c\'est mardi, hier c\'était lundi, et demain ce sera mercredi.',
    '<div class="cp-jours"><span><small>hier</small><b>lundi</b></span><span class="is-jour"><small>aujourd\'hui</small><b>mardi</b></span><span><small>demain</small><b>mercredi</b></span></div>'),
  L('mois', 'temps', '🎂', 'Les mois', 'janvier, février, mars…', suite(MOIS, 'mois', 'les mois'),
    'Dans une année, il y a <b>12 mois</b> : janvier, février, mars, avril, mai, juin, juillet, août, septembre, octobre, novembre, décembre.<br>Et toi, quel est le mois de ton anniversaire ?',
    `<div class="cp-words">${MOIS.map((m, i) => `<span><b>${i + 1}</b> ${m}</span>`).join('')}</div>`),
  L('saisons', 'temps', '🍂', 'Les saisons', 'printemps, été, automne, hiver', saisons,
    'Dans une année, il y a <b>4 saisons</b> : le printemps, l\'été, l\'automne et l\'hiver. Après l\'hiver, le printemps revient !',
    `<div class="cp-examples">${SAISONS.map((s) => `<span>${s.e}<b>${s.m}</b></span>`).join('')}</div>`),
  L('calendrier', 'temps', '📅', 'Le calendrier', 'trouver une date', calendrierQ,
    'Sur un calendrier, chaque ligne est une <b>semaine</b>, et chaque colonne est un <b>jour</b>.<br>Pour savoir quel jour est le <b>14</b>, trouve le 14, puis monte en haut de sa colonne : c\'est un <b>jeudi</b> !',
    calendrier('octobre', 4, 31, 14)),
  L('agenda', 'temps', '🐾', 'L\'agenda de Mahana', 'qui vient, et quel jour ?', agenda,
    'Toute la semaine, des amis viennent voir Mahana. Regarde bien l\'agenda : qui vient, et quel jour ?<br>Les amis que tu as gagnés viennent aussi !'),
];
