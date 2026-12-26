// La Pizzeria de Momo (CE1) : les fractions d'un tout, jusqu'à 1.
// D'après le programme de mathématiques du cycle 2 (2024) : dénominateurs 2, 3, 4, 5, 6, 8 et 10.
import { pick, rand, shuffle } from '../cp/pics.js';
import { b, kase, question } from '../ce2/cases.js';
import { calc, frac, mots, NOMS, reponses } from '../ce2/fractions.js';
import { LECTURE, SIGNES } from '../ce2/mesures.js';
import { carte, fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'couper', emoji: '🔪', title: 'Couper la pizza', subtitle: 'Des parts égales' },
  { id: 'ecrire', emoji: '✏️', title: 'Écrire une fraction', subtitle: 'Le nombre du haut, le nombre du bas' },
  { id: 'comparer', emoji: '⚖️', title: 'Comparer des parts', subtitle: 'Qui a la plus grande part ?' },
  { id: 'calculer', emoji: '🧮', title: 'Ajouter des parts', subtitle: 'Jusqu\'à la pizza entière' },
];

const PARTS = [2, 3, 4, 5, 6, 8, 10];
const s = (n) => (n > 1 ? 's' : '');

// ---------- Les pizzas ----------

const point = (t, r) => `${(60 + r * Math.sin(2 * Math.PI * t)).toFixed(1)} ${(60 - r * Math.cos(2 * Math.PI * t)).toFixed(1)}`;
// coupes : où passent les coups de couteau, en tours ; les k premières parts sont garnies, les autres sont mangées
const pizzaCoupee = (coupes, k, dit) => {
  const parts = coupes.map((x, i) => [x, coupes[i + 1] ?? 1]);
  const secteur = ([x, y], r) => `M60 60L${point(x, r)}A${r} ${r} 0 ${y - x > 0.5 ? 1 : 0} 1 ${point(y, r)}Z`;
  return `<svg class="ce1-pizza" viewBox="0 0 120 120" role="img" aria-label="${dit}"><circle cx="60" cy="60" r="57" fill="#fff" stroke="#8a6a4a" stroke-width="2"/>${parts.slice(0, k).map((p) => {
    const m = (p[0] + p[1]) / 2;
    return `<path d="${secteur(p, 55)}" fill="#d9954a"/><path d="${secteur(p, 47)}" fill="#ffd45e"/><circle cx="${point(m, 33).replace(' ', '" cy="')}" r="${Math.min(8, 40 * (p[1] - p[0]) + 2).toFixed(1)}" fill="#d8432f"/>`;
  }).join('')}<path d="${coupes.map((x) => `M60 60L${point(x, 57)}`).join('')}" stroke="#5a2f16" stroke-width="3" stroke-linecap="round"/></svg>`;
};
const pizza = (k, n) => pizzaCoupee(Array.from({ length: n }, (_, i) => i / n), k, `Pizza coupée en ${n} parts égales, il en reste ${k}`);
const gateau = (coupes, dit) => `<svg class="ce1-pizza" viewBox="0 0 120 120" role="img" aria-label="${dit}"><rect x="4" y="30" width="112" height="60" rx="6" fill="#c98a4b"/><rect x="8" y="34" width="104" height="52" rx="3" fill="#f7a9b8"/><path d="${coupes.filter(Boolean).map((x) => `M${(4 + 112 * x).toFixed(1)} 30V90`).join('')}" stroke="#5a2f16" stroke-width="3"/></svg>`;

// ---------- Couper ----------

// Un seul dessin a le bon nombre de parts, toutes égales
function egales() {
  const n = pick([2, 3, 4, 5, 6, 8]), rond = Math.random() < 0.6, droites = (k) => Array.from({ length: k }, (_, i) => i / k);
  const tordre = (k, f) => droites(k).map((x) => (x ? x ** f : 0)); // des parts de plus en plus petites, ou de plus en plus grandes
  const dessin = (coupes, dit) => (rond ? pizzaCoupee(coupes, coupes.length, `Pizza : ${dit}`) : gateau(coupes, `Gâteau : ${dit}`)), autre = n + (n > 5 ? -1 : 1);
  const O = shuffle([['bon', droites(n), `${n} parts égales`], ['tordu', tordre(n, 1.7), `${n} parts, pas toutes égales`], ['tordu2', tordre(n, 0.6), `${n} parts, pas toutes égales`], ['nombre', droites(autre), `${autre} parts égales`]]);
  return {
    say: '', layout: 'pics', goal: `${rond ? 'Quelle pizza est coupée' : 'Quel gâteau est coupé'} en ${b(`${n} parts égales`)} ?`, answer: 'bon',
    options: O.map(([key, c, dit]) => ({ key, html: dessin(c, dit), correct: key === 'bon' })),
    good: { html: `Il y a ${b(n)} parts, et elles ont toutes la même taille.` },
    hint: (k) => ({ html: k === 'nombre' ? `Compte bien : il y a ${b(autre)} parts ici.` : 'Regarde bien : une part est <b>plus grande</b> qu\'une autre.' }),
  };
}

// Un demi, un tiers, un quart…
function nommer() {
  const n = pick(PARTS), autres = shuffle(PARTS.filter((x) => x !== n)), un = (k) => `un ${NOMS[k]}`;
  const hint = `Compte les parts de la pizza entière. ${n > 4 ? `Quand il y en a ${n}, le nom finit par « ième ».` : 'Deux parts : un demi. Trois parts : un tiers. Quatre parts : un quart.'}`, good = `Une part sur ${n}, c'est ${b(un(n))} : ${frac(1, n)}.`;
  if (Math.random() < 0.6) return quatre('Quelle part reste-t-il ?', pizza(1, n), un(n), autres.slice(0, 3).map(un), hint, good);
  return { ...quatre(`Où reste-t-il ${b(un(n))} ?`, '', n, autres.slice(0, 3), hint, good), layout: 'pics', options: shuffle([n, ...autres.slice(0, 3)]).map((k) => ({ key: String(k), html: pizza(1, k), correct: k === n })) };
}

// ---------- Écrire ----------

const HAUT_BAS = 'En <b>bas</b>, le nombre de parts en tout. En <b>haut</b>, le nombre de parts qui restent.';
const tirer = () => { const n = pick(PARTS); return [rand(1, n - 1), n]; };
const pieges = (k, n) => [[n - k, n], [k, n - k], [k + 1, n], [k, n + 1], [k, n + 2], [k + 1, n + 1]];
const bon = (k, n) => ({ html: `${b(k)} part${s(k)} sur ${b(n)} : ${frac(k, n)}, ${mots(k, n)}.` });

function lire() {
  const [k, n] = tirer();
  return { say: '', goal: 'Quelle fraction de la pizza reste-t-il ?', stage: pizza(k, n), ...reponses([k, n], pieges(k, n)), good: bon(k, n), hint: () => ({ html: HAUT_BAS }) };
}
function dessiner() {
  const n = pick([3, 4, 5, 6, 8]), k = rand(1, n - 1);
  return { say: '', layout: 'pics', goal: `Où reste-t-il ${frac(k, n)} de la pizza ?`, ...reponses([k, n], [[n - k, n], [k, n + 1], [k + 1, n], [k, n + 2], [k + 1, n + 1], [k, n + 3]].filter(([x, y]) => x <= y), pizza), good: bon(k, n), hint: () => ({ html: `Il faut ${b(n)} parts en tout, et il doit en rester ${b(k)}.` }) };
}
// 3/4 : écrire le haut et le bas
function remplir() {
  const [k, n] = tirer(), order = [k, n];
  return question('Écris la fraction qui reste.', `<div class="ce1-pizzas">${pizza(k, n)}<div class="cp-cases ce1-fraction" role="group" aria-label="La fraction">${frac(kase(0), kase(1))}</div></div>`, order,
    [...new Set([k, n, n - k, n + 1, k + 1, n - 1, k + 2])].slice(0, 4).sort((x, y) => x - y).map((x) => ({ key: String(x), html: String(x) })),
    ['En haut : combien de parts <b>restent</b> ?', 'En bas : combien de parts en tout, <b>même celles qui sont mangées</b> ?'], bon(k, n).html);
}
function lettres() {
  const [k, n] = tirer();
  return { say: '', goal: 'Écris cette fraction.', stage: carte(`<span class="cp-word">${mots(k, n)}</span>`), ...reponses([k, n], pieges(k, n)), good: bon(k, n), hint: () => ({ html: `${b(NOMS[n][0].toUpperCase() + NOMS[n].slice(1))} : on a coupé en ${b(n)} parts. Ce nombre s'écrit en bas.` }) };
}
function vocabulaire() {
  const [k, n] = tirer(), haut = Math.random() < 0.5, [x, y] = haut ? [k, n] : [n, k];
  return quatre(`Quel est le ${b(haut ? 'numérateur' : 'dénominateur')} ?`, carte(`<span class="ce2-fractions">${frac(k, n)}</span>`), x, [y, k + n, n + 1, k + n + 1], 'Le <b>numérateur</b> est en haut : il compte les parts. Le <b>dénominateur</b> est en bas : il dit en combien on a coupé.', `Le ${haut ? 'numérateur' : 'dénominateur'} est ${b(haut ? 'en haut' : 'en bas')} : ${b(x)}.`);
}

// ---------- Comparer ----------

const deuxPizzas = (x, y) => `<div class="ce1-pizzas">${pizza(...x)}${pizza(...y)}</div>`;
const comparer = (tire, aide) => () => {
  const [x, y] = shuffle(tire()), r = String(Math.sign(x[0] * y[1] - y[0] * x[1]));
  return {
    say: '', layout: 'three', goal: 'Mets le bon signe.', stage: calc(frac(...x), '<span class="blank blank--sign">?</span>', frac(...y)), answer: r, fill: SIGNES[r],
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === r })),
    good: { html: `${frac(...x)} est ${b(LECTURE[r])} ${frac(...y)}.` }, hint: () => ({ html: `${aide}${deuxPizzas(x, y)}` }),
  };
};
const memeBas = () => { const n = pick(PARTS.slice(1)), [x, y] = shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)); return [[x, n], [y, n]]; };
const hautUn = () => shuffle(PARTS).slice(0, 2).map((n) => [1, n]);

function ranger() {
  const memes = Math.random() < 0.5, n = pick([5, 6, 8, 10]);
  const F = (memes ? shuffle(Array.from({ length: n - 1 }, (_, i) => i + 1)).slice(0, 3).map((k) => [k, n]) : shuffle(PARTS).slice(0, 3).map((x) => [1, x])).sort((x, y) => x[0] / x[1] - y[0] / y[1]);
  const cle = ([k, m]) => `${k}/${m}`;
  return { ...question(`Range de la plus ${b('petite')} à la plus ${b('grande')}.`, `<div class="cp-cases ce1-egal" role="group" aria-label="Les fractions rangées">${kase(0)}<i>&lt;</i>${kase(1)}<i>&lt;</i>${kase(2)}</div>`, F.map(cle),
    shuffle(F).map((f) => ({ key: cle(f), html: frac(...f) })), F.map((f, i) => `${memes ? 'Les parts ont la même taille : regarde le nombre du <b>haut</b>.' : 'Une seule part à chaque fois. Plus on coupe, plus la part est <b>petite</b> !'}${i < 2 ? '' : ' Il ne reste que la plus grande.'}`),
    `${F.map((f) => frac(...f)).join(' &lt; ')}`), layout: 'three', variante: F.map(cle).join() };
}

// ---------- Ajouter, enlever ----------

const memesParts = (n) => `Ce sont toujours des ${b(`${NOMS[n]}${n === 3 ? '' : 's'}`)} : compte seulement les parts, en <b>haut</b>.`;
const operation = (signe) => () => {
  const n = pick(PARTS.slice(1)), x = rand(signe === '+' ? 1 : 2, n - 1), y = rand(1, signe === '+' ? n - x : x - 1), r = signe === '+' ? x + y : x - y;
  return {
    say: '', goal: 'Calcule.', stage: calc(frac(x, n), signe, frac(y, n), '=', '<span class="blank">?</span>'), fill: frac(r, n),
    ...reponses([r, n], [signe === '+' ? [r, 2 * n] : [x + y, n], [r + 1, n], [r - 1, n], [r + 2, n], [r, n + 1], [r, n + 2]]),
    good: { html: `${mots(x, n)} ${signe} ${mots(y, n)} = ${b(mots(r, n))}${r === n ? ' : la pizza entière !' : ''}` }, hint: () => ({ html: `${memesParts(n)}${pizza(x, n)}` }),
  };
};
function manque() {
  const [k, n] = tirer(), r = n - k;
  return {
    say: '', goal: `Que manque-t-il pour faire ${b('une pizza entière')} ?`, stage: `${pizza(k, n)}${calc(frac(k, n), '+', '<span class="blank">?</span>', '=', '1')}`, fill: frac(r, n),
    ...reponses([r, n], [[k, n], [r + 1, n], [r - 1, n], [r, n + 1], [r, n + 2], [r + 2, n]]), good: { html: `${frac(k, n)} + ${frac(r, n)} = ${frac(n, n)} = ${b(1)}` },
    hint: () => ({ html: `Une pizza entière, c'est ${frac(n, n)}. Compte les parts <b>vides</b>.` }),
  };
}
const HISTOIRES = [
  (x, y, n) => ['+', `Bao mange ${frac(x, n)} de la pizza. Lani en mange ${frac(y, n)}. Quelle fraction ont-ils mangée ?`],
  (x, y, n) => ['−', `Il reste ${frac(x, n)} de la tarte. Hina en mange ${frac(y, n)}. Quelle fraction reste-t-il ?`],
  (x, y, n) => ['+', `Momo peint ${frac(x, n)} du mur le matin, puis ${frac(y, n)} le soir. Quelle fraction du mur est peinte ?`],
  (x, y, n) => ['−', `La bouteille est remplie aux ${frac(x, n)}. On en boit ${frac(y, n)}. Quelle fraction reste-t-il ?`],
];
function histoire() {
  const n = pick(PARTS.slice(2)), x = rand(2, n - 1), y = rand(1, Math.min(x - 1, n - x)), [signe, texte] = pick(HISTOIRES)(x, y, n), r = signe === '+' ? x + y : x - y;
  return { say: '', goal: 'Lis bien l\'histoire.', stage: carte(`<p>${texte}</p>`), ...reponses([r, n], [[signe === '+' ? x - y : x + y, n], [r + 1, n], [r - 1, n], [r, n + 1], [r + 2, n], [r, n + 2]]),
    good: { html: `${frac(x, n)} ${signe} ${frac(y, n)} = ${frac(r, n)}` }, hint: () => ({ html: `${signe === '+' ? 'On met les parts <b>ensemble</b>.' : 'On <b>enlève</b> des parts.'} ${memesParts(n)}` }) };
}

// ---------- Niveaux ----------

const L = niveaux('ce1-fr');
export const LEVELS = [
  L('egales', 'couper', '🔪', 'Des parts égales', 'toutes pareilles', egales, 'Pour partager sans se disputer, il faut des parts <b>égales</b> : elles ont toutes la même taille.', pizza(4, 4)),
  L('nommer', 'couper', '🍕', 'Un demi, un tiers, un quart', 'le nom d\'une part', nommer, 'On coupe en 2 : une part est <b>un demi</b>. En 3 : <b>un tiers</b>. En 4 : <b>un quart</b>. En 5 : <b>un cinquième</b>.', deuxPizzas([1, 2], [1, 4])),

  L('lire', 'ecrire', '👀', 'Lire la pizza', '3 parts sur 4', lire, 'La pizza est coupée en 4. Il reste 3 parts : on écrit <b>3</b> en haut et <b>4</b> en bas.', pizza(3, 4) + `<span class="ce2-fractions">${frac(3, 4)}</span>`),
  L('dessiner', 'ecrire', '🎨', 'Trouver la pizza', 'de la fraction au dessin', dessiner, `${frac(2, 5)} de la pizza : cherche une pizza coupée en <b>5</b>, où il reste <b>2</b> parts.`, pizza(2, 5)),
  L('remplir', 'ecrire', '✏️', 'Écrire la fraction', 'le haut, puis le bas', remplir, 'À toi d\'écrire ! D\'abord <b>en haut</b> : les parts qui restent. Puis <b>en bas</b> : toutes les parts, même les vides.', pizza(5, 6) + `<span class="ce2-fractions">${frac(5, 6)}</span>`),
  L('lettres', 'ecrire', '🔤', 'En lettres', 'trois quarts, deux tiers', lettres, `Trois quarts s'écrit ${frac(3, 4)}. Le mot « quart » dit qu'on a coupé en 4.`, fiche(`un demi : ${frac(1, 2)}`, `deux tiers : ${frac(2, 3)}`, `cinq huitièmes : ${frac(5, 8)}`)),
  L('vocabulaire', 'ecrire', '🏷️', 'Numérateur, dénominateur', 'le haut et le bas', vocabulaire, 'En haut, c\'est le <b>numérateur</b> : il compte les parts. En bas, c\'est le <b>dénominateur</b> : il dit en combien on a coupé.', fiche(`${frac(3, 4)} numérateur : <b>3</b>`, `${frac(3, 4)} dénominateur : <b>4</b>`)),

  L('meme-bas', 'comparer', '⚖️', 'Le même nombre en bas', '2/6 et 5/6', comparer(memeBas, 'Les parts ont la même taille. <b>Compte-les</b> !'), 'Quand le nombre du bas est le même, les parts ont la <b>même taille</b>. La plus grande fraction a le plus de parts.', deuxPizzas([2, 6], [5, 6])),
  L('haut-un', 'comparer', '🤏', 'Une seule part', '1/3 et 1/8', comparer(hautUn, 'Une seule part à chaque fois. Plus on coupe, plus la part est <b>petite</b> !'), `Attention au piège ! 8 est plus grand que 3. Mais ${frac(1, 8)} est plus <b>petit</b> que ${frac(1, 3)} : on a coupé en plus de parts.`, deuxPizzas([1, 3], [1, 8])),
  L('ranger', 'comparer', '📶', 'Ranger des fractions', 'de la plus petite à la plus grande', ranger, 'Même nombre en <b>bas</b> ? Regarde le haut. Toujours <b>1</b> en haut ? Plus le bas est grand, plus la part est petite.', fiche(`${frac(1, 8)} &lt; ${frac(1, 4)} &lt; ${frac(1, 2)}`)),

  L('ajouter', 'calculer', '➕', 'Ajouter des parts', '2/8 + 3/8', operation('+'), '2 huitièmes et 3 huitièmes, cela fait <b>5 huitièmes</b>. Le nombre du bas ne change pas !', fiche(`${frac(2, 8)} + ${frac(3, 8)} = ${frac(5, 8)}`)),
  L('enlever', 'calculer', '➖', 'Enlever des parts', '5/6 − 2/6', operation('−'), '5 sixièmes moins 2 sixièmes, il reste <b>3 sixièmes</b>. Le nombre du bas ne change pas !', fiche(`${frac(5, 6)} − ${frac(2, 6)} = ${frac(3, 6)}`)),
  L('manque', 'calculer', '🧩', 'Jusqu\'à la pizza entière', 'ce qui manque pour faire 1', manque, `Une pizza entière coupée en 4, c'est ${frac(4, 4)}, donc <b>1</b>. S'il reste ${frac(3, 4)}, il manque ${frac(1, 4)}.`, pizza(3, 4)),
  L('histoire', 'calculer', '📖', 'Des histoires de parts', 'ajouter ou enlever ?', histoire, 'Lis bien ! On met des parts <b>ensemble</b> : ajoute. On en mange, on en boit : <b>enlève</b>.'),
];
