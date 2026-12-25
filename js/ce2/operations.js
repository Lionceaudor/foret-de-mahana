// La Cascade des Opérations (CE2) : multiplier de tête, poser une multiplication, diviser, choisir l'opération.
// Multiplier, c'est l'eau qui descend de bassin en bassin ; diviser, c'est remonter.
// D'après le programme de mathématiques du cycle 2 (2024) : pas de division posée ni de reste.
import { pick, rand, shuffle } from '../cp/pics.js';
import { amiSVG, amiOf } from '../amis.js';
import { nombre } from './mesures.js';
import { barres } from './problemes.js';

export const CHAPTERS = [
  { id: 'tete', emoji: '💧', title: 'Multiplier de tête', subtitle: 'Le nombre descend la cascade' },
  { id: 'poser', emoji: '✏️', title: 'Multiplication posée', subtitle: 'Avec une retenue, puis par deux chiffres' },
  { id: 'diviser', emoji: '🐟', title: 'Diviser', subtitle: 'Le signe ÷ remonte la cascade' },
  { id: 'plongeon', emoji: '🏊', title: 'Le grand plongeon', subtitle: 'Choisir entre × et ÷' },
];

// Un calcul ne se coupe pas en fin de ligne
export const colle = (t) => t.replace(/ ([×÷+−=]) /g, '\u00a0$1\u00a0');
const ecrit = (x) => (typeof x === 'number' ? nombre(x) : x); // 2 400
export const b = (x) => `<b>${x}</b>`;

// Toutes les questions se jouent pareil : des cases à remplir dans l'ordre. aides : un indice par case
export const question = (goal, stage, order, options, aides, good) => ({
  say: '', goal: colle(goal), stage, order: order.map(ecrit), answer: order.map(ecrit).join(' '), options,
  good: { html: colle(good) }, hint: (_, i) => ({ html: colle(aides[i]) }),
});
// Les réponses : tout ce qu'il faut poser, et des pièges pour arriver à quatre
export const reponses = (order, faux, tour) => shuffle([...new Set([...order, ...faux.filter((x) => x > 0)])].slice(0, 4)).map(ecrit).map((x) => ({ key: x, html: x, tour }));

export const kase = (i) => `<b data-i="${i}"></b>`;
const bassin = (x, style = '') => `<div class="bassin ${typeof x === 'number' || /×/.test(x) ? 'is-plein' : ''}" style="${style}">${x}</div>`;
const chute = (t, style = '') => `<div class="chute" style="${style}"><span>${t}</span></div>`;
const nalu = () => amiSVG(amiOf('nalu'), 58);

// ---------- Multiplier de tête ----------

// n, puis [ce que fait la chute, le nombre du bassin d'après]
function cascade(n, chutes) {
  const marge = (k) => `margin-left:${(58 * k) / chutes.length}%`;
  return `<div class="eau cp-cases">${nalu()}${bassin(n)}${chutes.map(([t], i) => chute(t, marge(i + 0.5)) + bassin(kase(i), marge(i + 1))).join('')}</div>`;
}

function doubles() {
  const f = pick([4, 4, 8]), n = f === 4 ? rand(11, 50) : rand(5, 25), order = f === 4 ? [2 * n, 4 * n] : [2 * n, 4 * n, 8 * n];
  return question(`Pour multiplier par ${f}, double ${f === 4 ? 'deux' : 'trois'} fois. ${n} × ${f} = ?`, cascade(n, order.map((x) => ['le double', x])),
    order, reponses(order, [3 * n, 2 * n + 10, n + f]),
    order.map((x) => `Le double de ${x / 2}, c'est ${b(`${x / 2} + ${x / 2}`)}.`),
    `De double en double : ${[n, ...order.slice(0, -1)].join(', ')}, ${b(n * f)}. Donc ${n} × ${f} = ${b(n * f)}.`);
}

function dizaines() {
  const a = rand(2, 9), k = rand(2, 9), z = pick([10, 10, 100]), p = a * k;
  return question(`Descends la cascade. ${a} × ${k * z} = ?`, cascade(a, [[`× ${k}`, p], [`× ${z}`, p * z]]),
    [p, p * z], reponses([p, p * z], [p * (z === 10 ? 100 : 10), p + a, a + k * z]),
    [`Cherche dans la table de ${a} : ${b(`${a} × ${k}`)}.`, `${p} ${z === 10 ? 'dizaines' : 'centaines'} : écris ${b(z === 10 ? 'un zéro' : 'deux zéros')} à droite de ${p}.`],
    `${k * z}, c'est ${k} × ${z}. Donc ${a} × ${k * z} = ${p} × ${z} = ${b(nombre(p * z))}.`);
}

function couper() {
  const d = 10 * rand(1, 4), u = rand(2, 9), n = d + u, f = rand(3, 9), order = [d * f, u * f, n * f];
  return question(`Coupe ${n} en ${d} et ${u}. ${n} × ${f} = ?`,
    `<div class="eau eau--bras cp-cases">${nalu()}${bassin(colle(`${n} × ${f}`))}<div class="bras">${chute(colle(`${d} × ${f}`))}${chute(colle(`${u} × ${f}`))}</div><div class="bras">${bassin(kase(0))}<i>+</i>${bassin(kase(1))}</div>${chute('on réunit')}${bassin(kase(2))}</div>`,
    order, reponses(order, [d * f + u, n + f]),
    [`${d} × ${f}, c'est ${b(d > 10 ? `${d / 10} × ${f}` : f)} dizaines.`, `Cherche dans la table de ${f} : ${b(`${u} × ${f}`)}.`, `Réunis les deux bassins : ${b(`${d * f} + ${u * f}`)}.`],
    `${n} × ${f} = ${d * f} + ${u * f} = ${b(n * f)}.`);
}

// Les multiples de 25, et 60 = 4 × 15 : un seul est écrit, l'eau monte aux autres
function cuve() {
  const pas = pick([25, 25, 15, 20, 50]), la = rand(1, 4), vides = [1, 2, 3, 4].filter((k) => k !== la), order = vides.map((k) => k * pas);
  return question(`L'eau monte de ${pas} en ${pas}. Remplis les étiquettes.`,
    `<ol class="cuve cp-cases">${[1, 2, 3, 4].map((k) => `<li class="${k === la ? 'is-plein' : ''}"><small>${colle(`${k} × ${pas}`)}</small>${k === la ? `<span>${k * pas}</span>` : kase(vides.indexOf(k))}</li>`).join('')}</ol>`,
    order, reponses(order, [pick(order) + 5]),
    vides.map((k) => (k === 1 ? `Une seule fois ${pas}, c'est…` : `Encore ${pas} : ${b(`${(k - 1) * pas} + ${pas}`)}.`)),
    `${[1, 2, 3].map((k) => k * pas).join(', ')} et ${4 * pas} : ce sont des ${b(`multiples de ${pas}`)}.`);
}

// ---------- Multiplication posée ----------

const CHIFFRES = [...'0123456789'].map((k) => ({ key: k, html: `<span class="cp-num">${k}</span>` }));
const chiffres = (n) => [...String(n)].reverse().map(Number); // les unités d'abord

function posee(x, y) {
  const n = String(x * y).length, X = chiffres(x), Y = chiffres(y), order = [], aides = [], rangs = [];
  // Écrit la case d'une rangée (col : 0 pour les unités) et retient son tour
  const pose = (rang, col, v, aide) => { rang[col] = kase(order.length); order.push(v); aides.push(aide); };
  const droite = (calcul, v) => `${calcul}${v > 9 ? ` = ${v}. Écris le chiffre de ${b('droite')}` : ''}.`;
  const retenues = [];
  Y.forEach((f, k) => {
    const rang = [];
    let r = 0;
    if (k) pose(rang, 0, 0, `Maintenant, on multiplie par ${b(f > 1 ? `${f} dizaines` : '1 dizaine')} : il n'y a pas d'unité, écris ${b(0)}.`);
    X.forEach((c, i) => {
      const v = f * c + r;
      pose(rang, i + k, v % 10, droite(r ? `${f} × ${c}, et la retenue ${r} : ${b(`${f * c} + ${r}`)}` : b(`${f} × ${c}`), v));
      r = Math.floor(v / 10);
      if (r && i < X.length - 1) pose(retenues, i + 1, r, `Dans ${v}, tu as écrit le ${v % 10}. Écris l'autre chiffre au-dessus : c'est la ${b('retenue')}.`);
      else if (r) pose(rang, i + k + 1, r, `Il reste le premier chiffre de ${b(v)}.`);
    });
    rangs.push(rang);
  });
  if (Y.length > 1) {
    const A = chiffres(x * Y[0]), B = chiffres(10 * x * Y[1]), rang = [];
    let r = 0;
    B.forEach((c, i) => {
      const v = (A[i] || 0) + c + r;
      pose(rang, i, i === B.length - 1 ? v : v % 10, droite(`${i ? '' : 'On ajoute les deux lignes : '}${b(`${A[i] ?? 0} + ${c}`)}${r ? ', et la retenue 1' : ''}`, v));
      r = v > 9 ? 1 : 0;
    });
    rangs.push(rang);
  }
  const ligne = (cls, signe, rang) => `<div class="${cls}"><span>${signe}</span>${Array.from({ length: n }, (_, i) => `<span>${rang[n - 1 - i] ?? ''}</span>`).join('')}</div>`;
  const deux = Y.length > 1;
  return {
    ...question('Remplis la case jaune, en partant des <b>unités</b>.',
      `<div class="posee cp-cases ${deux ? 'posee--deux' : ''}" style="--n:${n}" role="group" aria-label="${x} × ${y}">${retenues.length ? ligne('posee__ret', '', retenues) : ''}${ligne('', '', X)}${ligne('posee__trait', '×', Y)}${rangs.map((r, i) => ligne(deux && i === 1 ? 'posee__trait' : '', deux && i === 1 ? '+' : '', r)).join('')}</div>`,
      order, CHIFFRES, aides, `${x} × ${y} = ${deux ? `${x * Y[0]} + ${10 * x * Y[1]} = ` : ''}${b(x * y)}`),
    layout: 'chiffres',
  };
}

const sansRetenue = () => { const y = rand(2, 4), c = (min) => rand(min, Math.floor(9 / y)); return posee(100 * c(1) + 10 * c(0) + c(1), y); };
function avecRetenue() {
  const y = rand(3, 9), u = rand(Math.ceil(10 / y), 9);
  return posee(10 * rand(1, 9) + u + (Math.random() < 0.3 ? 100 * rand(1, 3) : 0), y);
}
// La deuxième ligne n'a jamais de retenue : une seule rangée de retenues à la fois
function parDeux() {
  const d = rand(1, 3), c = () => rand(1, Math.floor(9 / d)), x = 10 * c() + c(), y = 10 * d + rand(2, 9);
  return chiffres(10 * d * x).length === 3 && 10 * d * x + (y % 10) * x < 1000 ? posee(x, y) : parDeux();
}

// ---------- Diviser ----------

const POISSON = '<svg class="poisson" viewBox="0 0 48 26" aria-hidden="true"><path d="M13 13 L1 3 Q5 13 1 23Z" fill="#e97a4f"/><ellipse cx="28" cy="13" rx="18" ry="11" fill="#ff9f6b"/><path d="M22 3 Q29 -4 35 4Z" fill="#e97a4f"/><circle cx="37" cy="10" r="3.5" fill="#fff"/><circle cx="38" cy="10" r="2" fill="#33231f"/></svg>';
const egalite = (...parts) => `<p class="egalite cp-cases">${colle(parts.join(' '))}</p>`;

function partager() {
  const n = rand(2, 4), q = rand(2, n === 4 ? 4 : 6), t = n * q;
  return question(`Partage ${t} poissons dans ${n} bassins, à égalité.`,
    `<div class="partage"><p class="partage__banc">${POISSON.repeat(t)}</p><div class="partage__parts">${bassin(POISSON.repeat(q)).repeat(n)}</div>${egalite(t, '÷', n, '=', kase(0))}</div>`,
    [q], reponses([q], shuffle([n, q + 1, q - 1, t - n, q + 2]).filter((x) => x !== q)),
    ['Mets-en 1 dans chaque bassin, puis recommence.'],
    `${t} ÷ ${n} = ${b(q)}. Le signe ${b('÷')} se lit « divisé par » : on partage en parts égales.`);
}

// La cascade à deux bassins : × descend, ÷ remonte
const remonte = (haut, f, bas, suite = '') => `<div class="remonte cp-cases">${bassin(haut)}<div class="bras">${chute(`×\u00a0${f}`)}<div class="monte"><span>÷\u00a0${f}</span></div></div>${bassin(bas)}${suite}</div>`;

function envers() {
  const f = rand(3, 9), n = rand(11, 25), t = f * n;
  return question('La division remonte la cascade. Complète.', remonte(n, f, t, `<div class="deux">${egalite(t, '÷', f, '=', kase(0))}${egalite(t, '÷', n, '=', kase(1))}</div>`),
    [n, f], reponses([n, f], [t - f, t + f, n + 1]),
    [`Pars de ${t} et remonte : tu retrouves le nombre ${b('du haut')}.`, `${f} × ${n} = ${t}. Le ${n} est déjà pris : quel est l'autre nombre ?`],
    `${f} × ${n} = ${t}, donc ${t} ÷ ${f} = ${b(n)} et ${t} ÷ ${n} = ${b(f)}.`);
}

function tables() {
  const f = rand(2, 9), q = rand(3, 10), t = f * q;
  return question(`Remonte la cascade. ${t} ÷ ${f} = ?`, remonte(kase(0), f, t), [q], reponses([q], shuffle([q + 1, q - 1, t - f, q + 2])),
    [`Cherche dans la table de ${f} : ${b(`${f} × … = ${t}`)}.`], `${f} × ${q} = ${t}, donc ${t} ÷ ${f} = ${b(q)}.`);
}

// ---------- Le grand plongeon ----------

const parts = (n, x) => Array.from({ length: n }, (_, i) => [i && x === '?' ? '\u00a0' : x, 1]);
// f : le nombre de parts ; q : ce qu'il y a dans une part ; t : le tout
// Un problème : [ce qu'on cherche, l'unité, le texte]
const PROBLEMES = [
  ['t', 'places', (f, q) => `Il y a ${b(`${f} barques`)} sur le lac. Dans chaque barque, il y a ${b(`${q} places`)}. Combien de places en tout ?`],
  ['t', 'œufs', (f, q) => `Koa achète ${b(`${f} boîtes`)} de ${b(`${q} œufs`)}. Combien d'œufs a-t-il ?`],
  ['t', '€', (f, q) => `Une entrée à la piscine coûte ${b(`${q} €`)}. Combien coûtent ${b(`${f} entrées`)} ?`],
  ['t', 'pages', (f, q) => `Hina lit ${b(`${q} pages`)} chaque jour, pendant ${b(`${f} jours`)}. Combien de pages a-t-elle lues ?`],
  ['q', 'galets', (f, q, t) => `Nalu range ${b(`${t} galets`)} dans ${b(`${f} paniers`)} pareils. Combien de galets dans un panier ?`],
  ['q', 'fraises', (f, q, t) => `${b(`${f} amis`)} se partagent ${b(`${t} fraises`)} à égalité. Combien de fraises pour chacun ?`],
  ['q', '€', (f, q, t) => `${b(`${f} seaux`)} pareils coûtent ${b(`${t} €`)}. Combien coûte un seau ?`],
  ['f', 'sachets', (f, q, t) => `Bao met ${b(`${t} noix`)} dans des sachets de ${b(`${q} noix`)}. Combien de sachets remplit-il ?`],
  ['f', 'équipes', (f, q, t) => `${b(`${t} enfants`)} font des équipes de ${b(q)}. Combien d'équipes y a-t-il ?`],
];
const COMPARER = [
  ['t', '€', (f, q) => `Un bonnet coûte ${b(`${q} €`)}. Une serviette coûte ${b(`${f} fois plus cher`)}. Combien coûte la serviette ?`],
  ['q', '€', (f, q, t) => `Une serviette coûte ${b(`${t} €`)}. Un bonnet coûte ${b(`${f} fois moins cher`)}. Combien coûte le bonnet ?`],
  ['t', 'plongeons', (f, q) => `Lani a fait ${b(`${q} plongeons`)}. Kai en a fait ${b(`${f} fois plus`)}. Combien de plongeons a faits Kai ?`],
  ['q', 'poissons', (f, q, t) => `Kai a vu ${b(`${t} poissons`)}. Poe en a vu ${b(`${f} fois moins`)}. Combien de poissons a vus Poe ?`],
];

function plonger([cherche, unite, texte], comparer) {
  const f = rand(3, 6), fois = cherche === 't', q = fois ? rand(11, 25) : rand(3, 10), t = f * q;
  const [x, op, y, r] = fois ? [q, '×', f, t] : cherche === 'q' ? [t, '÷', f, q] : [t, '÷', q, f];
  const choix = [op, '−', '+', fois ? '÷' : '×'].map((o) => `${x} ${o} ${y}`); // x est le plus grand : l'ordre ne trahit pas la bonne opération
  const schema = comparer ? barres([fois ? '?' : t, ...parts(f, fois ? q : '\u00a0')], ['\u00a0', [fois ? q : '?', 1], ['\u00a0', f - 1, 'is-rien']])
    : barres(['', [fois ? '?' : t, 1]], ['', ...(cherche === 'f' ? [[q, 1], [q, 1], ['…', 2, 'is-rien']] : parts(f, fois ? q : '?'))]);
  const euros = unite === '€';
  return question('Choisis l\'opération, puis calcule.', `<div class="plongeon"><p>${texte(f, q, t)}</p>${schema}${egalite(kase(0), '=', kase(1), euros ? '€' : '')}</div>`,
    [choix[0], r], [...shuffle(choix).map((k) => ({ key: k, html: colle(k), tour: 0 })), ...reponses([r], shuffle([r + 1, r - 1, x - y, r + 10]), 1)],
    [comparer ? `« ${f} fois ${fois ? 'plus' : 'moins'} », ce n'est pas « ${f} de ${fois ? 'plus' : 'moins'} ». Compte les ${b(`${f} parts`)} du dessin.`
      : fois ? `On prend ${b(`${f} fois`)} le nombre ${q}.` : cherche === 'q' ? `On ${b('partage')} ${t} en ${f} parts égales.` : `On cherche ${b('combien de fois')} il y a ${q} dans ${t}.`,
    fois ? `Coupe ${q} en 10 et ${q - 10} : ${b(`${f} × 10`)} et ${b(`${f} × ${q - 10}`)}.` : `Cherche dans la table de ${y} : ${b(`${y} × … = ${t}`)}.`],
    `${choix[0]} = ${b(`${r}\u00a0${unite}`)}`);
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, ...lignes) => ({
  id: `ce2-op-${id}`, chapter, emoji, title, subtitle, make, intro: colle(intro), example: `<div>${lignes.map((x) => `<p>${colle(x)}</p>`).join('')}</div>`,
});

export const LEVELS = [
  L('doubles', 'tete', '✌️', 'Double et double', 'multiplier par 4 et par 8', doubles,
    'Multiplier par 4, c\'est doubler <b>deux fois</b>. Multiplier par 8, c\'est doubler <b>trois fois</b>.', 'Pour 15 × 4 :', '15 ➜ 30 ➜ <b>60</b>'),
  L('dizaines', 'tete', '🔟', 'Les dizaines', '9 × 40', dizaines,
    'Pour multiplier par 40, multiplie d\'abord par <b>4</b>, puis par <b>10</b>.', '6 × 40 = 24 × 10 = <b>240</b>', '6 × 400 = 24 × 100 = <b>2\u00a0400</b>'),
  L('couper', 'tete', '✂️', 'Couper en deux', '23 × 7', couper,
    'Un grand nombre se coupe en <b>dizaines</b> et <b>unités</b>. On multiplie chaque morceau, puis on réunit.', '14 × 3 : 10 × 3 et 4 × 3', '30 + 12 = <b>42</b>'),
  L('cuve', 'tete', '📏', 'De 25 en 25', 'les multiples à connaître', cuve,
    '25, 50, 75, 100 : ce sont les <b>multiples de 25</b>. Ils servent tout le temps, avec les euros et les minutes !', '3 × 25 = <b>75</b>', '4 × 15 = <b>60</b>'),

  L('sans', 'poser', '✏️', 'Je pose', 'sans retenue', sansRetenue,
    'On commence par les <b>unités</b>, puis les dizaines, puis les centaines. Chaque chiffre du haut est multiplié par celui du bas.', '213 × 2 = <b>426</b>'),
  L('avec', 'poser', '🎈', 'La retenue', 'au-dessus des dizaines', avecRetenue,
    'Si on trouve deux chiffres, on écrit les unités et on <b>retient</b> les dizaines. La retenue s\'ajoute au calcul d\'après.', '26 × 3 : 3 × 6 = 18', 'J\'écris <b>8</b> et je retiens <b>1</b>.'),
  L('deux', 'poser', '🧗', 'Par deux chiffres', '24 × 13', parDeux,
    'Pour multiplier par 13, on multiplie par <b>3</b>, puis par <b>10</b>, et on ajoute les deux lignes.', '21 × 13 = 63 + 210 = <b>273</b>'),

  L('partager', 'diviser', '🐟', 'Partager', 'le signe ÷', partager,
    'Quand on partage en <b>parts égales</b>, on fait une <b>division</b>. Son signe est ÷, et il se lit « divisé par ».', '6 poissons dans 2 bassins :', '6 ÷ 2 = <b>3</b>'),
  L('envers', 'diviser', '🔄', 'À l\'envers', '7 × 13 = 91, donc 91 ÷ 7 = 13', envers,
    'La division fait le chemin <b>à l\'envers</b> de la multiplication.', '5 × 12 = 60', '60 ÷ 5 = <b>12</b> et 60 ÷ 12 = <b>5</b>'),
  L('tables', 'diviser', '🧠', 'Avec les tables', '56 ÷ 8', tables,
    'Pour diviser, cherche dans tes <b>tables</b> : 42 ÷ 6, c\'est « 6 fois combien font 42 ? ».', '6 × 7 = 42', '42 ÷ 6 = <b>7</b>'),

  L('choisir', 'plongeon', '🤔', 'Fois ou divisé ?', 'choisir l\'opération', () => plonger(pick(PROBLEMES)),
    'On cherche le <b>tout</b> ? C\'est une multiplication. On cherche une <b>part</b>, ou le nombre de parts ? C\'est une division.', '5 sacs de 12 billes : 12 × 5', '60 billes dans 5 sacs : 60 ÷ 5'),
  L('melange', 'plongeon', '🏆', 'Le grand plongeon', 'tout est mélangé', () => (Math.random() < 0.5 ? plonger(pick(COMPARER), true) : pick([couper, tables, () => plonger(pick(PROBLEMES))])()),
    'Attention : « 3 <b>fois moins</b> », ce n\'est pas « 3 <b>de moins</b> » ! On coupe en 3 parts égales.', '12 €, 3 fois moins cher :', '12 ÷ 3 = <b>4 €</b>'),
];
