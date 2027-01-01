// Le Petit Marché (CE1) : compter l'argent, lire un prix à virgule, comparer, payer et rendre la monnaie.
// D'après le programme de mathématiques du cycle 2 (2024). Reprend l'étal et des questions du Marché des Écureuils. Montants en centimes.
import { pick, rand, shuffle } from '../cp/pics.js';
import { b, kase, question } from '../ce2/cases.js';
import { centimes, choix, comparerPrix, compter, cts, etal, eur, marchand, panier, payer, payerEuros, payerPetit, pm, porteMonnaie, rendre, rendreCentimes, tas, vendre, virgule } from '../ce2/monnaie.js';
import { enonce } from '../ce2/problemes.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'pieces', emoji: '🪙', title: 'Pièces et billets', subtitle: 'Des euros et des centimes' },
  { id: 'comparer', emoji: '🔎', title: 'Comparer les prix', subtitle: 'Plus cher, moins cher' },
  { id: 'acheter', emoji: '🧺', title: 'Acheter', subtitle: 'Payer juste, rendre la monnaie' },
  { id: 'marche', emoji: '🏆', title: 'Le jour du marché', subtitle: 'Des problèmes et tout mélangé' },
];

// 1 € : combien de centimes manque-t-il ?
function unEuro() {
  const l = shuffle([50, 20, 20, 10, 10, 5]).slice(0, rand(2, 4)).sort((x, y) => y - x), t = l.reduce((x, y) => x + y);
  if (t >= 100) return unEuro();
  return {
    say: '', goal: `Combien manque-t-il pour faire ${b(eur(100))} ?`, stage: tas(l), ...choix(100 - t, [t, 110 - t, 90 - t], cts),
    good: { html: `${cts(t)} + ${b(cts(100 - t))} = ${cts(100)} = ${eur(100)}` }, hint: () => ({ html: `1\u00a0€, c'est <b>100 centimes</b>. Ici, il y a ${cts(t)}. Avance jusqu'à 100.` }),
  };
}

// Quatre prix, dont 3,05 € et 3,50 €
function ranger() {
  const e = rand(1, 7), d = rand(2, 9), P = [100 * e + d, 100 * e + 10 * d, 100 * (e + 1), 100 * (e + 1) + pick([20, 50, 80])], objets = vendre(P).map(([o]) => o);
  const rang = shuffle([0, 1, 2, 3]);
  return question(`Range du ${b('moins cher')} au ${b('plus cher')}.`, `${etal(rang.map((i) => [objets[i], eur(P[i])]))}<div class="cp-cases ce1-egal" role="group" aria-label="Du moins cher au plus cher">${rang.map((_, i) => kase(i)).join('')}</div>`,
    objets, shuffle(objets).map((o) => ({ key: o, html: `<span class="ce1-emoji">${o}</span>` })), [`Regarde d'abord les <b>euros</b>, avant la virgule. Autant d'euros ? Regarde les centimes : ${cts(d)}, c'est moins que ${cts(10 * d)}.`, 'Cherche le nombre d\'euros le plus petit parmi ceux qui restent.', `${eur(P[2])} et ${eur(P[3])} : autant d'euros. Mais dans ${eur(P[2])}, il n'y a <b>aucun centime</b> en plus.`, 'Il ne reste que le plus cher.'], P.map(eur).join(' &lt; '));
}

const PROBLEMES = [
  () => { const p = rand(2, 5) * 100, n = rand(3, 6); return ['🥖', `Un pain coûte ${eur(p)}. Mahana en achète ${n}. Combien paie-t-elle ?`, n * p, [p + 100 * n, n * p + p, n * p - p], `C'est <b>${n} fois</b> ${eur(p)}.`, `${n} × ${eur(p)} = ${eur(n * p)}`]; },
  () => { const x = rand(12, 40) * 100, y = rand(3, 11) * 100; return ['📖', `Bao a ${eur(x)}. Il achète un livre à ${eur(y)}. Combien lui reste-t-il ?`, x - y, [x + y, x - y + 100, x - y - 100], 'Il dépense de l\'argent : <b>enlève</b> le prix du livre.', `${eur(x)} − ${eur(y)} = ${eur(x - y)}`]; },
  () => { const x = rand(4, 15) * 100, y = rand(4, 15) * 100, z = rand(1, 5) * 100; return ['🧺', `Hina achète un gâteau à ${eur(x)}, des fleurs à ${eur(y)} et une pomme à ${eur(z)}. Combien paie-t-elle en tout ?`, x + y + z, [x + y, x + y + z + 100, y + z], 'Ajoute les <b>trois</b> prix.', `${eur(x)} + ${eur(y)} + ${eur(z)} = ${eur(x + y + z)}`]; },
  () => { const x = rand(5, 20) * 100, d = rand(2, 9) * 100; return ['⚽', `Un ballon coûte ${eur(x)}. Un puzzle coûte ${eur(d)} de plus. Combien coûte le puzzle ?`, x + d, [x - d > 0 ? x - d : x, x + d + 100, d], '« De plus » : le puzzle est plus <b>cher</b> que le ballon.', `${eur(x)} + ${eur(d)} = ${eur(x + d)}`]; },
  () => { const x = rand(3, 12) * 100, m = rand(2, 9) * 100; return ['🧩', `Le jeu coûte ${eur(x + m)}. Lani a ${eur(x)}. Combien lui manque-t-il ?`, m, [x, 2 * x + m, m + 100, m + 200], `Avance de ${eur(x)} jusqu'à ${eur(x + m)}.`, `${eur(x)} + ${eur(m)} = ${eur(x + m)}`]; },
];
function probleme() {
  const [e, texte, r, faux, indice, calcul] = pick(PROBLEMES)();
  return { say: '', goal: 'Lis bien le problème.', stage: enonce(e, texte), ...choix(r, faux), good: { html: b(calcul) }, hint: () => ({ html: indice }) };
}

const rendreEuros = () => rendre(rand(2, 19) * 100);
const melange = () => pick([compter, comparerPrix, panier, rendreCentimes, () => payer(payerPetit())])();

const L = niveaux('ce1-mo');
export const LEVELS = [
  L('compter', 'pieces', '💶', 'Compter les euros', 'billets et pièces', compter, 'Commence par <b>les plus grandes valeurs</b> : d\'abord les billets, puis les pièces. 20, puis 25, puis 27…', tas([2000, 1000, 500, 200, 100])),
  L('un-euro', 'pieces', '🪙', 'Cent centimes', '100 centimes = 1 €', unEuro, 'Il faut <b>100 centimes</b> pour faire <b>1\u00a0€</b>. Tu as 70 centimes ? Il en manque 30.', tas([50, 20, 10, 5])),
  L('centimes', 'pieces', '🔟', 'Des euros et des centimes', '345 centimes, c\'est combien ?', centimes, 'Dans 345 centimes, il y a <b>3 fois</b> 100 centimes. C\'est donc <b>3\u00a0€ et 45 centimes</b>.', tas([200, 100, 20, 20, 5])),
  L('virgule', 'pieces', '✏️', 'Le prix à virgule', '2,05 € ou 2,50 € ?', virgule, 'Avant la virgule, les <b>euros</b>. Après, les <b>centimes</b>, toujours avec deux chiffres. 2\u00a0€ et 5 centimes s\'écrit <b>2,05\u00a0€</b>.'),

  L('porte-monnaie', 'comparer', '👛', 'Le porte-monnaie', 'qui a le plus d\'argent ?', porteMonnaie, 'Attention ! Celui qui a le plus de <b>pièces</b> n\'a pas toujours le plus d\'<b>argent</b>. Il faut compter.', `<div class="porte-monnaies">${pm('rouge', [200, 200, 200])}${pm('bleu', [50, 50, 50, 50, 50])}</div>`),
  L('prix', 'comparer', '🍎', 'Plus cher, moins cher', 'comparer des prix', comparerPrix, 'Regarde d\'abord les <b>euros</b>, puis les centimes. 90 centimes, c\'est moins cher que 2\u00a0€ !'),
  L('ranger', 'comparer', '📶', 'Ranger les prix', 'du moins cher au plus cher', ranger, 'Même nombre d\'euros ? Compare les centimes. <b>3,05\u00a0€</b> est moins cher que <b>3,50\u00a0€</b>.'),

  L('payer', 'acheter', '🧺', 'Payer juste', 'avec des euros', () => payer(payerEuros()), 'Touche les billets et les pièces pour faire <b>exactement</b> le prix. Touche encore pour les reprendre.'),
  L('payer-centimes', 'acheter', '🥐', 'Payer les centimes', 'avec les petites pièces', () => payer(payerPetit()), 'Pour payer 3,70\u00a0€, fais d\'abord <b>3\u00a0€</b>. Puis fais <b>70 centimes</b> : 50 + 20.', tas([200, 100, 50, 20])),
  L('panier', 'acheter', '➕', 'Deux achats', 'ajouter deux prix', panier, 'Ajoute les <b>euros</b> ensemble, puis les <b>centimes</b> ensemble. 100 centimes font 1\u00a0€ de plus !'),
  L('rendre', 'acheter', '🐿️', 'Rendre la monnaie', 'payer avec un billet', rendreEuros, 'Le livre coûte 13\u00a0€. Tu donnes 20\u00a0€. Avance de 13 jusqu\'à 20 : on te rend <b>7\u00a0€</b>.'),
  L('marchand', 'acheter', '🌰', 'Tu tiens l\'étal', 'rends les bonnes pièces', marchand, 'C\'est toi qui vends ! Regarde le prix et le billet. Puis touche les pièces à <b>rendre</b>.'),

  L('problemes', 'marche', '🧩', 'Problèmes au marché', 'choisir le bon calcul', probleme, 'Lis bien l\'histoire. Faut-il <b>ajouter</b>, <b>enlever</b>, ou compter <b>plusieurs fois</b> le même prix ?'),
  L('melange', 'marche', '🏆', 'Le grand marché', 'tout mélangé', melange, 'Compter, comparer, payer, rendre : tout est mélangé ! Prends ton temps.'),
];
