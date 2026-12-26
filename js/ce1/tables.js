// La Ferme des Fois (CE1) : le sens de la multiplication, les tables de 0 à 10, puis des astuces.
// D'après le programme de mathématiques du cycle 2 (2024). Reprend les questions du Bois des Multiplications.
import { pick, rand, shuffle } from '../cp/pics.js';
import { b, calcul } from '../ce2/nombres.js';
import { kase, question, reponses } from '../ce2/cases.js';
import { groupes, groupesEgaux, nombreCache, produit, recite, table, tourner } from '../ce2/tables.js';
import { carte, fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'fois', emoji: '🥚', title: 'Que veut dire « fois » ?', subtitle: 'Des groupes tous pareils' },
  { id: 'petites', emoji: '🐣', title: 'Les petites tables', subtitle: '2, 10, 5, 4 et 3' },
  { id: 'grandes', emoji: '🐔', title: 'Les grandes tables', subtitle: '6, 7, 8 et 9' },
  { id: 'malin', emoji: '🚜', title: 'Le malin de la ferme', subtitle: 'Des astuces et tout retrouver' },
];

const OBJETS = [['🐞', 'coccinelles'], ['🐣', 'poussins'], ['🥕', 'carottes'], ['🍎', 'pommes'], ['🌻', 'tournesols']];

// 4 + 4 + 4 = 3 × 4 : écrire l'addition, puis la multiplication
function ecrire() {
  const g = rand(2, 5), k = rand(3, 6), [e, nom] = pick(OBJETS);
  if (g === k) return ecrire();
  return question('Remplis les cases.', `<div class="ce2-groupes">${`<span>${e.repeat(k)}</span>`.repeat(g)}</div><div class="cp-cases ce1-egal" role="group" aria-label="${g} groupes de ${k} ${nom}">${kase(0)}<i>×</i>${kase(1)}<i>=</i>${kase(2)}</div>`,
    [g, k, g * k], reponses([g, k, g * k], [g + k]),
    ['Combien y a-t-il de <b>groupes</b> ?', `Combien de ${nom} dans <b>un</b> groupe ?`, `Compte tout : ${Array(g).fill(k).join(' + ')}.`],
    `${g} groupes de ${k} ${nom} : ${b(`${g} × ${k} = ${g * k}`)}`);
}

function zeroUn() {
  const z = rand(0, 1), n = rand(2, 10), r = z * n;
  return calcul([...(Math.random() < 0.5 ? [z, '×', n] : [n, '×', z]), '=', '?'], r, [n, 0, 1, n + 1, 10 * n], `${z} × ${n} = ${b(r)}`,
    z ? `1 fois ${n}, c'est ${n} <b>tout seul</b>.` : `0 fois ${n} : il n'y a <b>aucun</b> groupe !`);
}

function foisDix() {
  const n = rand(11, 99);
  return calcul(Math.random() < 0.5 ? [n, '×', 10, '=', '?'] : [10, '×', n, '=', '?'], 10 * n, [n + 10, 10 * n + 10, 10 * n - 10, 100 + n], `10 × ${n} = ${n} dizaines = ${b(10 * n)}`,
    `10 fois ${n}, c'est <b>${n} dizaines</b>. Chaque chiffre avance d'un rang vers la gauche.`);
}

// 13 × 7 = 10 × 7 + 3 × 7
function couper() {
  const u = rand(2, 9), k = rand(3, 9), n = 10 + u;
  return question(`Coupe ${n} pour calculer <b>${n} × ${k}</b>.`, `<div class="cp-cases cp-moitie" role="group" aria-label="${n} fois ${k}"><span>${n} × ${k}</span><p><span>10 × ${k}</span>↓${kase(0)}</p><p><span>${u} × ${k}</span>↓${kase(1)}</p><p><small>en tout</small>${kase(2)}</p></div>`,
    [10 * k, u * k, n * k], reponses([10 * k, u * k, n * k], [u + k, 10 + k]),
    [`10 fois ${k}, c'est <b>${k} dizaines</b>.`, `Cherche dans la table de ${u} : <b>${u} × ${k}</b>.`, `Ajoute les deux morceaux : <b>${10 * k} + ${u * k}</b>.`],
    `${n} × ${k} = ${10 * k} + ${u * k} = ${b(n * k)}`);
}

// On range tout par paquets : combien de paquets ?
const RANGER = [
  (t, k) => ['🥚', `La fermière a ${t} œufs. Elle les range par ${k}. Combien de boîtes remplit-elle ?`, 'boîtes'],
  (t, k) => ['🥕', `Il y a ${t} carottes. Chaque lapin en mange ${k}. Combien de lapins se régalent ?`, 'lapins'],
  (t, k) => ['🌻', `Mahana a ${t} fleurs. Elle fait des bouquets de ${k} fleurs. Combien de bouquets fait-elle ?`, 'bouquets'],
  (t, k) => ['🍎', `On met ${t} pommes dans des paniers. Il en faut ${k} par panier. Combien de paniers sont pleins ?`, 'paniers'],
];
function paquets() {
  const g = rand(3, 9), k = pick([2, 3, 4, 5, 6, 10]), t = g * k, [e, texte, nom] = pick(RANGER)(t, k);
  return quatre('Lis bien le problème.', carte(`<span aria-hidden="true">${e}</span><p>${texte}</p>`), g, [...shuffle([g + 1, g - 1, g + 2]), t - k], `Cherche dans la table de ${k} : <b>? × ${k} = ${t}</b>.`, `${b(g)} × ${k} = ${t}, donc ${b(`${g} ${nom}`)}.`);
}

const melange = () => ({ ...(Math.random() < 0.3 ? nombreCache() : produit(rand(2, 9), rand(2, 10))), pad: true });

const L = niveaux('ce1-ta');
const T = (n, chapter, intro) => L(`table-${n}`, chapter, `×${n}`, `La table de\u00a0${n}`, `de ${n} × 1 à ${n} × 10`, table(n), intro, recite(n));

export const LEVELS = [
  L('groupes', 'fois', '🧺', 'Des groupes pareils', '3 groupes de 5', () => groupesEgaux(OBJETS), '<b>3 groupes de 5</b>, c\'est 5 + 5 + 5. On écrit plus court : <b>3 × 5</b>. On lit « 3 fois 5 ».', groupes(3, 5, '🥚')),
  L('ecrire', 'fois', '✏️', 'J\'écris le calcul', '3 × 5 = 15', ecrire, 'Compte d\'abord les <b>groupes</b>. Puis compte les œufs dans <b>un</b> groupe. Enfin, trouve combien il y en a en tout.', groupes(2, 4, '🥚') + fiche('<b>2</b> × <b>4</b> = <b>8</b>')),
  L('tourner', 'fois', '🔁', 'On peut tourner', '3 × 5 = 5 × 3', tourner, '3 lignes de 5 ou 5 lignes de 3 : il y en a <b>autant</b>. Tu apprends une table, tu en connais deux !', `<div class="ce2-grille" style="--n:5">${'<i></i>'.repeat(15)}</div>`),
  L('zero-un', 'fois', '0️⃣', 'Zéro fois, une fois', '0 × 7 et 1 × 7', zeroUn, '<b>1 fois 7</b>, c\'est 7. <b>0 fois 7</b>, c\'est zéro : il n\'y a rien du tout dans le panier !', fiche('1 × 7 = <b>7</b>', '0 × 7 = <b>0</b>')),

  T(2, 'petites', 'La table de 2, ce sont les <b>doubles</b>. Tu la connais déjà !'),
  T(10, 'petites', '10 fois 7, c\'est <b>7 dizaines</b>. Les résultats finissent toujours par <b>0</b>.'),
  T(5, 'petites', 'Compte de 5 en 5. Les résultats finissent toujours par <b>0</b> ou par <b>5</b>.'),
  T(4, 'petites', '4 fois, c\'est le <b>double du double</b>. Pour 4 × 7 : 7, puis 14, puis <b>28</b>.'),
  T(3, 'petites', 'Pars du double, puis ajoute encore une fois le nombre. 3 × 7, c\'est 14 + 7 = <b>21</b>.'),

  T(6, 'grandes', 'Pars de la table de 5, puis ajoute encore une fois le nombre. 6 × 7, c\'est 35 + 7 = <b>42</b>.'),
  T(9, 'grandes', 'Pars de la table de 10, puis enlève une fois le nombre. 9 × 6, c\'est 60 − 6 = <b>54</b>.'),
  T(8, 'grandes', 'C\'est le double de la table de 4. 4 × 6 = 24, donc 8 × 6 = <b>48</b>.'),
  T(7, 'grandes', 'Tu la connais presque toute, grâce aux autres ! Le plus dur : 5, 6, 7, 8… <b>56 = 7 × 8</b>.'),

  L('dix', 'malin', '🔟', 'Dix fois plus grand', '23 × 10', foisDix, '10 fois 23, c\'est <b>23 dizaines</b>, donc <b>230</b>. Les unités deviennent des dizaines, et les dizaines deviennent des centaines.', fiche('6 × 10 = <b>60</b>', '23 × 10 = <b>230</b>')),
  L('couper', 'malin', '✂️', 'Couper pour multiplier', '13 × 7', couper, '13 × 7 n\'est pas dans les tables. Coupe 13 en <b>10</b> et <b>3</b> : tu sais faire 10 × 7 et 3 × 7 !', fiche('10 × 7 = <b>70</b>', '3 × 7 = <b>21</b>', '70 + 21 = <b>91</b>')),
  L('cache', 'malin', '🔎', 'Le nombre caché', '7 × ? = 42', nombreCache, 'Récite la table de 7 jusqu\'à 42 : 7, 14, 21, 28, 35, <b>42</b>. Il a fallu <b>6</b> fois !', fiche('7 × <b>6</b> = 42')),
  L('paquets', 'malin', '📦', 'Combien de paquets ?', '24 œufs par 6', paquets, '24 œufs, rangés par 6. Cherche dans la table de 6 : <b>4</b> × 6 = 24. Il faut <b>4 boîtes</b>.', fiche('<b>?</b> × 6 = 24', '<b>4</b> × 6 = 24')),
  L('melange', 'malin', '🚜', 'La grande récolte', 'toutes les tables', melange, 'Toutes les tables sont mélangées. Cette fois, tu <b>écris</b> le résultat. Prends ton temps !'),
];
