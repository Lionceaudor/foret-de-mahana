// Le Gué des Mesures (CE1) : longueurs (cm, m, km) et masses (g, kg).
// D'après le programme de mathématiques du cycle 2 (2024) : 1 m = 100 cm, 1 km = 1 000 m, 1 kg = 1 000 g, sans virgule.
// Reprend les questions de la Rivière des Mesures.
import { pick, rand, shuffle } from '../cp/pics.js';
import { b, kase, question } from '../ce2/cases.js';
import { assembler, balance, calc, choix, classer, convertir, CRAYONS, KG_G, KM_M, M_CM, mes, mesurer, OBJETS_L, OBJETS_M, parmi, regle, separer, signe, unite } from '../ce2/mesures.js';
import { enonce } from '../ce2/problemes.js';
import { fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'longueurs', emoji: '📏', title: 'Long ou court ?', subtitle: 'Les longueurs en cm, m et km' },
  { id: 'metre', emoji: '🐸', title: 'Mètres et centimètres', subtitle: 'Un mètre, c\'est cent centimètres' },
  { id: 'masses', emoji: '⚖️', title: 'Lourd ou léger ?', subtitle: 'Les masses en g et kg' },
  { id: 'melange', emoji: '🌊', title: 'Traverser la rivière', subtitle: 'Des problèmes et tout mélangé' },
];

const sauf = (objets, ...unites) => objets.filter(([, , , u]) => !unites.includes(u));

// ---------- Longueurs ----------

// [émoji, l'objet, la bonne mesure, les autres]
const ESTIMER = [
  ['🚪', 'Une porte mesure', '2 m', ['2 cm', '20 m', '2 km']], ['✏️', 'Un crayon mesure', '15 cm', ['15 m', '150 m', '15 km']],
  ['🐘', 'Un éléphant est haut de', '3 m', ['3 cm', '30 cm', '3 km']], ['🐜', 'Une fourmi mesure moins d\'', '1 cm', ['1 m', '10 m', '1 km']],
  ['🏔️', 'Une haute montagne mesure', '4 km', ['4 cm', '4 m', '40 cm']], ['🥄', 'Une cuillère mesure', '18 cm', ['18 m', '1 cm', '18 km']],
  ['🚗', 'Une voiture mesure', '4 m', ['4 cm', '40 cm', '4 km']], ['🛏️', 'Un lit est long de', '2 m', ['20 cm', '20 m', '2 km']],
  ['📖', 'Un livre est haut de', '25 cm', ['2 cm', '25 m', '25 km']], ['🧒', 'Un enfant de CE1 mesure', '125 cm', ['12 cm', '125 m', '12 m']],
];
const colleMesure = (t) => t.replace(/(\d) (cm|m|km)$/, '$1\u00a0$2');
function estimer() {
  const [e, texte, bonne, faux] = pick(ESTIMER), dit = (r) => `${texte}${texte.endsWith('\'') ? '' : ' '}${r}`;
  return quatre('Quelle mesure est possible ?', enonce(e, dit('<span class="blank">?</span>')), colleMesure(bonne), faux.map(colleMesure), 'Un doigt est large de <b>1\u00a0cm</b>. Un grand pas fait <b>1\u00a0m</b>. En un quart d\'heure, on marche <b>1\u00a0km</b>.', `${dit(b(colleMesure(bonne)))}.`);
}

// La pointe tombe entre deux nombres
function encadrer() {
  const c = rand(2, 8), dit = (n) => `entre ${n} et ${n + 1}\u00a0cm`;
  return quatre('Le crayon mesure…', regle(0, 10 * c + pick([3, 4, 6, 7]), pick(CRAYONS)), dit(c), [dit(c + 1), dit(c - 1), dit(c + 2)], `La pointe a dépassé le <b>${c}</b>, mais elle n'arrive pas au <b>${c + 1}</b>.`, `La pointe est ${b(dit(c))}.`);
}

// ---------- Compléter : 1 km ou 1 kg ----------

const complement = ([U, u, f]) => () => {
  const n = 100 * rand(1, 9), r = f - n;
  return { ...quatre(`Combien manque-t-il pour faire ${b(mes(1, U))} ?`, calc(mes(n, u), '+', `<span class="blank">?</span>\u00a0${u}\u00a0=\u00a0${mes(1, U)}`), r, [n, r + 100, r - 100, r + 50], `${b(`${mes(1, U)} = ${mes(f, u)}`)}. Compte de 100 en 100, de ${n} jusqu'à ${mes(f, u)}.`, `${mes(n, u)} + ${b(mes(r, u))} = ${mes(f, u)}`), fill: r };
};

const PESES = [['🎁'], ['📦'], ['🧺'], ['🎒'], ['🧳']];
function ranger() {
  const O = shuffle(PESES).slice(0, 4), M = shuffle(Array.from({ length: 17 }, (_, i) => 50 * (i + 3))).slice(0, 3), kilo = Math.random() < 0.6;
  const T = [...M.map((g) => [g, mes(g, 'g')]), kilo ? [1000, mes(1, 'kg')] : [975, mes(975, 'g')]].map(([g, dit], i) => ({ g, dit, e: O[i][0] })), order = [...T].sort((x, y) => x.g - y.g);
  return question(`Range du plus ${b('léger')} au plus ${b('lourd')}.`, `<div class="ce2-cartes">${shuffle(T).map((x) => `<span>${x.e} <b>${x.dit}</b></span>`).join('')}</div><div class="cp-cases ce1-egal" role="group" aria-label="Du plus léger au plus lourd">${T.map((_, i) => kase(i)).join('')}</div>`,
    order.map((x) => x.e), shuffle(T).map((x) => ({ key: x.e, html: `<span class="ce1-emoji">${x.e}</span>` })), order.map((_, i) => (kilo && i > 1 ? '1\u00a0kg, c\'est <b>1\u00a0000\u00a0g</b> : c\'est plus que tous les autres.' : 'Ils sont tous en grammes : cherche le plus <b>petit</b> nombre qui reste.')), order.map((x) => x.dit).join(' &lt; '));
}

// ---------- Problèmes ----------

const PROBLEMES = [
  () => { const a = 5 * rand(3, 17); return ['🎀', `Un ruban mesure 1\u00a0m. On coupe ${mes(a, 'cm')}. Combien de centimètres reste-t-il ?`, 100 - a, 'cm', [100 + a, a, 110 - a, 90 - a], `1\u00a0m = <b>100\u00a0cm</b>. Enlève ${mes(a, 'cm')}.`]; },
  () => { const x = rand(115, 135), d = rand(3, 14); return ['🧒', `Hugo mesure ${mes(x, 'cm')}. Sa sœur mesure ${mes(d, 'cm')} de plus. Combien mesure sa sœur ?`, x + d, 'cm', [x - d, x + d + 10, x + d - 1], `« De plus » : elle est plus <b>grande</b>. Ajoute ${mes(d, 'cm')}.`]; },
  () => { const x = 50 * rand(2, 7), y = 50 * rand(2, 7); return ['🧺', `Mahana achète ${mes(x, 'g')} de cerises et ${mes(y, 'g')} de fraises. Combien pèsent les fruits en tout ?`, x + y, 'g', [x + y + 100, Math.abs(x - y) || 25, x + y - 50], `Mets tout ensemble : <b>${x} + ${y}</b>.`]; },
  () => { const n = rand(3, 9), k = rand(2, 9); return ['🚲', `Bao fait ${mes(k, 'km')} à vélo chaque jour. Combien de kilomètres fait-il en ${n} jours ?`, n * k, 'km', [n + k, n * k + k, n * k - k], `C'est <b>${n} fois</b> ${mes(k, 'km')}.`]; },
  () => { const a = 100 * rand(2, 8); return ['🐾', `La rivière est à 1\u00a0km. Mahana a déjà marché ${mes(a, 'm')}. Combien de mètres reste-t-il ?`, 1000 - a, 'm', [a, 1100 - a, 900 - a, 50], `1\u00a0km = <b>1\u00a0000\u00a0m</b>. Enlève ${mes(a, 'm')}.`]; },
  () => { const x = rand(20, 32), y = rand(11, 18); return ['🐕', `Lina pèse ${mes(x, 'kg')}. Son chien pèse ${mes(y, 'kg')}. Combien de kilogrammes Lina pèse-t-elle de plus ?`, x - y, 'kg', [x + y, x - y + 1, x - y + 10], `Cherche l'<b>écart</b> : ${x} − ${y}.`]; },
];
function probleme() {
  const [e, texte, r, u, faux, indice] = pick(PROBLEMES)();
  return quatre('Lis bien le problème.', enonce(e, texte), mes(r, u), [...faux, r + 5, r + 20].filter((x) => x > 0).map((x) => mes(x, u)), indice, `La réponse est ${b(mes(r, u))}.`);
}

const melange = () => ({ ...parmi(convertir([M_CM]), assembler([M_CM]), complement(KM_M), complement(KG_G))(), pad: true });

// ---------- Niveaux ----------

const L = niveaux('ce1-me');
export const LEVELS = [
  L('unite-l', 'longueurs', '🐾', 'Quelle unité ?', 'cm, m ou km', unite(sauf(OBJETS_L, 'mm'), ['cm', 'm', 'km']), 'Le <b>centimètre</b> sert pour les petites choses. Le <b>mètre</b> sert pour les grandes. Le <b>kilomètre</b> sert pour les voyages.', fiche('<b>1\u00a0cm</b> : la largeur d\'un doigt', '<b>1\u00a0m</b> : un très grand pas', '<b>1\u00a0km</b> : un quart d\'heure de marche')),
  L('estimer', 'longueurs', '👁️', 'À vue d\'œil', 'une mesure possible', estimer, 'Avant de mesurer, imagine ! Une porte de 2 cm ? Trop petite, même pour une souris. Une porte de <b>2\u00a0m</b> ? Oui !'),
  L('regle', 'longueurs', '✏️', 'Avec une règle', 'compter les centimètres', mesurer, 'Le <b>0</b> de la règle va au début du crayon. Lis le nombre sous la pointe. Si le crayon ne part pas de 0, <b>compte</b> les centimètres.', regle(0, 70, CRAYONS[0])),
  L('encadrer', 'longueurs', '↔️', 'Entre deux nombres', 'entre 5 et 6 cm', encadrer, 'Parfois, la pointe tombe entre deux nombres. Ici, elle a dépassé 5, mais pas 6 : le crayon mesure <b>entre 5 et 6\u00a0cm</b>.', regle(0, 56, CRAYONS[1])),

  L('metre', 'metre', '🔁', 'Du mètre au centimètre', '3 m = 300 cm', convertir([M_CM]), 'Dans <b>1\u00a0mètre</b>, il y a <b>100\u00a0centimètres</b>. Dans 3 mètres, il y en a 3 fois plus : 300.', fiche('1\u00a0m = <b>100\u00a0cm</b>', '3\u00a0m = <b>300\u00a0cm</b>')),
  L('ensemble', 'metre', '🧩', 'Mètres et centimètres', '1 m 25 cm = 125 cm', parmi(assembler([M_CM]), separer([M_CM])), '<b>1\u00a0m 25\u00a0cm</b>, c\'est 100\u00a0cm et 25\u00a0cm : <b>125\u00a0cm</b>. Attention : 1\u00a0m 5\u00a0cm, c\'est <b>105\u00a0cm</b> !', fiche('1\u00a0m 25\u00a0cm = <b>125\u00a0cm</b>', '1\u00a0m 5\u00a0cm = <b>105\u00a0cm</b>')),
  L('sauts', 'metre', '🐸', 'Le concours de sauts', 'comparer des longueurs', parmi(signe(M_CM, 5), classer(M_CM, 5, 'Qui a sauté le plus loin ?', 'Qui a sauté le moins loin ?')), 'Pour comparer, écris tout en <b>centimètres</b>. 1\u00a0m 20\u00a0cm, c\'est 120\u00a0cm. C\'est plus grand que 95\u00a0cm.', calc('1\u00a0m\u00a020\u00a0cm', '&gt;', '95\u00a0cm')),
  L('kilometre', 'metre', '🥾', 'Le kilomètre', '1 km = 1 000 m', complement(KM_M), 'Un <b>kilomètre</b>, c\'est <b>1\u00a0000\u00a0mètres</b>. Tu as marché 600\u00a0m ? Il en manque 400.', fiche('1\u00a0km = <b>1\u00a0000\u00a0m</b>', '600\u00a0m + 400\u00a0m = 1\u00a0km')),

  L('unite-m', 'masses', '🐘', 'Gramme ou kilo ?', 'choisir l\'unité', unite(sauf(OBJETS_M, 't'), ['g', 'kg']), 'Le <b>gramme</b> sert pour ce qui est léger. Le <b>kilogramme</b> sert pour ce qui est lourd. On dit souvent « un kilo ».', fiche('<b>1\u00a0g</b> : un trombone', '<b>1\u00a0kg</b> : un paquet de sucre')),
  L('balance', 'masses', '⚖️', 'La balance', 'ajouter les masses', () => balance(false), 'La balance est <b>droite</b> : c\'est aussi lourd des deux côtés. Ajoute toutes les masses pour savoir combien pèse l\'objet.', fiche('200\u00a0g + 100\u00a0g + 50\u00a0g = <b>350\u00a0g</b>')),
  L('kilo', 'masses', '🍬', 'Le kilogramme', '1 kg = 1 000 g', complement(KG_G), 'Un <b>kilogramme</b>, c\'est <b>1\u00a0000\u00a0grammes</b>. Tu as 700\u00a0g de sucre ? Il en manque 300.', fiche('1\u00a0kg = <b>1\u00a0000\u00a0g</b>', '700\u00a0g + 300\u00a0g = 1\u00a0kg')),
  L('ranger', 'masses', '🧺', 'Du plus léger au plus lourd', 'ranger des masses', ranger, 'Compare les nombres de grammes. Et souviens-toi : 1\u00a0kg, c\'est <b>1\u00a0000\u00a0g</b> !', fiche('80\u00a0g &lt; 250\u00a0g &lt; 900\u00a0g &lt; 1\u00a0kg')),

  L('problemes', 'melange', '🤔', 'Petits problèmes', 'choisir et calculer', probleme, 'Regarde bien les <b>unités</b>. S\'il y a des mètres et des centimètres, écris tout en centimètres avant de calculer.'),
  L('melange', 'melange', '🌊', 'Le grand mélange', 'au pavé de chiffres', melange, 'Longueurs et masses sont mélangées. Cette fois, tu <b>écris</b> le nombre. Prends ton temps !'),
];
