// Le Moulin des Calculs (CE1) : calculer de tête, avec des astuces, puis en colonnes.
// D'après le programme de mathématiques du cycle 2 (2024) : tout reste sous 1 000.
import { pick, rand, shuffle } from '../cp/pics.js';
import { b, calc, calcul, etapes, grand, modele, parDizaine, posee } from '../ce2/nombres.js';
import { kase, question, reponses } from '../ce2/cases.js';
import { fiche, niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'tete', emoji: '🌾', title: 'Dans ma tête', subtitle: 'Des résultats à savoir vite' },
  { id: 'malin', emoji: '💡', title: 'Les astuces du meunier', subtitle: 'Un détour pour aller plus vite' },
  { id: 'poser', emoji: '✏️', title: 'En colonnes', subtitle: 'Poser une opération' },
  { id: 'melange', emoji: '🥖', title: 'La grande fournée', subtitle: 'Tous les calculs' },
];

// ---------- Dans ma tête ----------

function trou() {
  const x = rand(2, 9), y = rand(2, 9), s = x + y;
  const [parts, r] = pick([[[x, '+', '?', '=', s], y], [['?', '+', y, '=', s], x], [[s, '=', x, '+', '?'], y], [[x, '+', y, '=', '?'], s], [[s, '−', x, '=', '?'], y]]);
  const g = Math.max(x, y), aide = r === s ? (s > 10 ? `Va d'abord jusqu'à 10 : <b>${g} + ${10 - g}</b>.` : `Pars de <b>${g}</b> et avance de <b>${s - g}</b>.`) : `Pars de <b>${s - r}</b> et compte jusqu'à <b>${s}</b>. Combien as-tu ajouté ?`;
  return { ...calcul(parts, r, shuffle([r + 1, r - 1, r + 2, r === s ? s - 2 : s]), `${x} + ${y} = ${b(s)}`, aide), goal: 'Trouve le nombre caché.' };
}

// 234 + 60, 746 + 80, 541 − 20 ; puis 354 + 500, 765 − 200
const rangs = (f, nom) => () => {
  const plus = Math.random() < 0.6, k = f * rand(2, f === 10 ? 9 : 6), c = Math.floor(k / f);
  let n;
  do n = rand(110, 980); while (plus ? n + k >= 1000 : f === 10 ? Math.floor(n / 10) % 10 < c : n - k < 10);
  const r = plus ? n + k : n - k, d = Math.floor(n / f), passe = plus && f === 10 && d % 10 + c > 9;
  return calcul([n, plus ? '+' : '−', k, '=', '?'], r, shuffle([plus ? n + c : n - c, r + f, r - f, plus ? n + 10 * k : n + k, r + 10 * f]).filter((x) => x > 0 && x < 1000),
    `${d} ${nom}s ${plus ? '+' : '−'} ${c} ${nom}s = ${plus ? d + c : d - c} ${nom}s. Donc ${n} ${plus ? '+' : '−'} ${k} = ${b(r)}`,
    `${k}, c'est <b>${c} ${nom}s</b>. ${passe ? `Compte toutes les dizaines : <b>${d} + ${c}</b>.` : `Seul le chiffre des ${nom}s change.`}`);
};

const DOUBLES = [...Array.from({ length: 14 }, (_, i) => i + 2), 20, 25, 30, 35, 40, 45, 50, 100, 150, 200, 250, 300, 500];
const pasDe = (m) => (m % 50 === 0 && m > 50 ? 50 : m % 5 === 0 && m > 15 ? 5 : 1);
function double() {
  const m = pick(DOUBLES), n = 2 * m, u = pasDe(m);
  return { ...calcul([2, '×', m, '=', '?'], n, shuffle([m + 2, n + 2 * u, n - 2 * u, n + u]).filter((x) => x > 0), `${m} + ${m} = ${b(n)}`, m > 10 && m % 10 ? `Double ${b(m - (m % 10))}, puis double ${b(m % 10)}.` : `C'est <b>${m} + ${m}</b>.`), goal: `Quel est le <b>double</b> de ${m} ?` };
}
function moitie() {
  const m = pick([...DOUBLES.filter((x) => x <= 50 || x % 50 === 0)]), n = 2 * m, u = pasDe(m);
  return { ...calcul([2, '×', '?', '=', n], m, shuffle([n, m + u, m - u, m + 2 * u]).filter((x) => x > 0), `${m} + ${m} = ${n}, donc la moitié de ${n} est ${b(m)}`, `Quel nombre, ajouté à lui-même, fait ${b(n)} ?`), goal: `Quelle est la <b>moitié</b> de ${n} ?` };
}

// ---------- Les astuces ----------

const saut = (n, signe, morceaux) => `<div class="cp-cases cp-sauts" role="group" aria-label="${n} ${signe} ${morceaux.join(' ')}"><span>${n}</span><i>−${kase(0)}</i>${kase(1)}<i>−${kase(2)}</i>${kase(3)}</div>`;
// 523 − 7 : jusqu'à la dizaine d'en dessous, puis le reste
function parDessous() {
  const u = rand(1, 7), k = rand(u + 1, 8), n = 10 * rand(5, 60) + u, reste = k - u, rond = n - u, r = n - k;
  if (u === reste) return parDessous();
  return question(`Passe par la dizaine. ${n} − ${k} = ?`, saut(n, '−', [k]), [u, rond, reste, r], reponses([u, rond, reste, r], []),
    [`Combien enlever à ${b(n)} pour aller à la dizaine juste en dessous ?`, `${n} − ${u}, cela tombe juste sur une <b>dizaine</b>.`, `Il faut enlever ${b(k)} en tout. Tu as déjà enlevé ${b(u)}.`, `${rond} − ${reste} : enlève aux unités d'une dizaine cassée.`],
    `${n} − ${u} = ${rond}, puis ${rond} − ${reste} = ${b(r)}`);
}

// 470 = 400 + 70 : on partage chaque morceau
function grandeMoitie() {
  const c = 200 * rand(1, 4), d = pick([10, 30, 50, 70, 90, 20, 40, 60, 80]), n = c + d;
  return question(`Quelle est la <b>moitié</b> de ${n} ?`, `<div class="cp-cases cp-moitie" role="group" aria-label="La moitié de ${n}"><span>${n}</span><p><span>${c}</span>↓${kase(0)}</p><p><span>${d}</span>↓${kase(1)}</p><p><small>en tout</small>${kase(2)}</p></div>`,
    [c / 2, d / 2, n / 2], reponses([c / 2, d / 2, n / 2], [c / 2 + d, d]),
    [`Coupe ${b(n)} en ${c} et ${d}. La moitié de ${b(c)} ?`, `La moitié de ${b(d)} ?${d % 20 && d > 10 ? ` Pense à ${b(d - 10)}, puis à ${b(10)}.` : ''}`, `Ajoute les deux moitiés : <b>${c / 2} + ${d / 2}</b>.`],
    `La moitié de ${n}, c'est ${c / 2} + ${d / 2} = ${b(n / 2)}.`);
}

// ---------- En colonnes ----------

const poser = (signe, min, max, petit) => () => {
  for (;;) {
    const x = rand(110, 989), y = Math.random() < petit ? rand(12, 99) : rand(101, 889), r = signe === '+' ? x + y : x - y;
    if (r < 100 || r > 999) continue;
    const n = etapes(x, y, signe, undefined, 3).filter((c) => c.ligne === (signe === '+' ? 'haut' : 'dix')).length;
    if (n >= min && n <= max) return posee(x, y, signe, false, 3);
  }
};
function troisNombres() { // 568 + 76 + 7
  const x = rand(110, 600), y = rand(12, 280), z = rand(2, 95);
  return x + y + z < 1000 ? posee(x, [y, z], '+', false, 3) : troisNombres();
}

// ---------- La grande fournée ----------

const DE_TETE = [trou, rangs(10, 'dizaine'), rangs(100, 'centaine'), double, moitie, parDizaine('+', [9, 19, 29]), parDizaine('−', [9])];
const melange = () => ({ ...pick(DE_TETE)(), pad: true });

// ---------- Niveaux ----------

const L = niveaux('ce1-ca');
export const LEVELS = [
  L('trou', 'tete', '🕳️', 'Le nombre caché', 'les tables d\'addition', trou, 'Si tu sais que 8 + 5 = 13, tu sais aussi que 13 − 8 = <b>5</b>. Cherche le nombre caché sous le « ? ».', fiche('8 + 5 = <b>13</b>', '8 + <b>5</b> = 13', '13 − 8 = <b>5</b>')),
  L('dizaines', 'tete', '🔟', 'Des dizaines en plus', '234 + 60, 541 − 20', rangs(10, 'dizaine'), 'Pour ajouter 60, ajoute <b>6 dizaines</b>. Les unités ne bougent pas.', fiche('234 + 60 = <b>294</b>', '746 + 80 : 74 dizaines + 8 dizaines', '746 + 80 = <b>826</b>')),
  L('centaines', 'tete', '💯', 'Des centaines en plus', '354 + 500, 765 − 200', rangs(100, 'centaine'), 'Pour ajouter 500, ajoute <b>5 centaines</b>. Les dizaines et les unités ne bougent pas.', fiche('354 + 500 = <b>854</b>', '765 − 200 = <b>565</b>')),
  L('doubles', 'tete', '👯', 'Les doubles', 'de 2 à 500', double, 'Le <b>double</b>, c\'est deux fois le même nombre. Le double de 35, c\'est 35 + 35 = <b>70</b>.', fiche('30 + 30 = 60', '5 + 5 = 10', '60 + 10 = <b>70</b>')),
  L('moities', 'tete', '✂️', 'Les moitiés', 'partager en deux', moitie, 'La <b>moitié</b>, c\'est le contraire du double. Le double de 45 est 90. Alors la moitié de 90 est <b>45</b> !'),

  L('ajouter', 'malin', '➕', 'Ajouter 9, 19, 29', 'un de trop, on l\'enlève', parDizaine('+', [9, 19, 29]), 'Ajouter <b>30</b>, c\'est plus facile qu\'ajouter 29. Puis on enlève <b>1</b>, qu\'on avait mis en trop.', fiche('47 + 29', '47 + <b>30</b> = 77', '77 − <b>1</b> = <b>76</b>')),
  L('enlever', 'malin', '➖', 'Enlever 9', 'dix de moins, un de plus', parDizaine('−', [9]), 'Pour enlever 9, enlève <b>10</b>. C\'est 1 de trop : rajoute <b>1</b> !', fiche('84 − 9', '84 − <b>10</b> = 74', '74 + <b>1</b> = <b>75</b>')),
  L('dessous', 'malin', '🪜', 'Passer par la dizaine', '523 − 7', parDessous, 'Pour enlever 7 à 523, enlève d\'abord <b>3</b> : te voilà à 520. Il reste <b>4</b> à enlever.', fiche('523 − <b>3</b> = 520', '520 − <b>4</b> = <b>516</b>')),
  L('moitie-470', 'malin', '🍰', 'Couper pour partager', 'la moitié de 470', grandeMoitie, 'La moitié de 470 ? Coupe-le en <b>400</b> et <b>70</b>. Partage chaque morceau, puis réunis.', fiche('400 : la moitié est <b>200</b>', '70 : la moitié est <b>35</b>', '200 + 35 = <b>235</b>')),

  L('add', 'poser', '🧮', 'L\'addition posée', 'sans retenue', poser('+', 0, 0, 0.3), 'Commence toujours par les <b>unités</b>, à droite. Puis les dizaines, puis les centaines.', modele(243, 325, '+', false, 3)),
  L('add-retenue', 'poser', '🎒', 'Avec une retenue', '245 + 437', poser('+', 1, 2, 0.3), '5 + 7 = <b>12</b>. On écrit 2 en bas. La dizaine passe en haut de la colonne d\'à côté : c\'est la <b>retenue</b>.', modele(245, 437, '+', false, 3)),
  L('trois', 'poser', '🥨', 'Trois nombres', '568 + 76 + 7', troisNombres, 'On range bien les unités sous les unités. Avec trois nombres, la retenue peut valoir <b>2</b> !', modele(568, [76, 7], '+', false, 3)),
  L('sous', 'poser', '🧺', 'La soustraction posée', 'sans casser', poser('−', 0, 0, 0.3), 'Pars toujours du nombre du <b>haut</b>, et enlève celui du <b>bas</b>. Commence par les unités.', modele(687, 253, '−', false, 3)),
  L('casser', 'poser', '🔨', 'Casser une dizaine', '452 − 137', poser('−', 1, 2, 0.3), '2 − 7, on ne peut pas ! On <b>casse</b> une dizaine : il en reste 4, et on a 12 unités. 12 − 7 = 5.', modele(452, 137, '−', false, 3)),

  L('melange', 'melange', '🥖', 'La grande fournée', 'au pavé de chiffres', melange, 'Ici, pas de réponses à choisir. Calcule, puis <b>écris</b> le résultat. Prends ton temps !'),
];
