// La Clairière des Heures (CE1) : lire l'heure pile, la demie et les quarts, puis mesurer une durée.
// D'après le programme de mathématiques du cycle 2 (2024). Reprend l'horloge de la Clairière du Temps.
import { pick, rand, shuffle } from '../cp/pics.js';
import { createClock, digitalHTML } from '../heure/clock.js';
import { fmtDur } from '../heure/durees.js';
import { spoken, written } from '../heure/format.js';
import { b, kase, question } from '../ce2/cases.js';
import { SIGNES } from '../ce2/mesures.js';
import { enonce } from '../ce2/problemes.js';
import { carte, fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'lire', emoji: '🕐', title: 'Lire l\'horloge', subtitle: 'Pile, et demie, et quart' },
  { id: 'jour', emoji: '🌞', title: 'La journée', subtitle: 'Du matin au soir, 24 heures' },
  { id: 'durees', emoji: '⏳', title: 'Combien de temps ?', subtitle: 'Les heures et les minutes' },
];

const horloge = (h, m) => createClock({ h, m }).el.outerHTML;
const norm = (h) => ((h + 11) % 12) + 1;
const PETITE = '<span class="tag tag--h">petite aiguille orange</span>', GRANDE = '<span class="tag tag--m">grande aiguille bleue</span>';
const dit = (t) => written(Math.floor(t / 60), t % 60);

// ---------- Lire l'horloge ----------

const OU = { 0: 'La grande aiguille est sur le <b>12</b> : c\'est une heure <b>pile</b>.', 15: 'La grande aiguille est sur le <b>3</b> : on dit <b>et quart</b>.', 30: 'La grande aiguille est sur le <b>6</b> : on dit <b>et demie</b>.', 45: 'La grande aiguille est sur le <b>9</b> : on dit <b>moins le quart</b>, avec l\'heure d\'après.' };
const aide = (h, m) => `La ${PETITE} dit les heures : elle est sur le <b>${h}</b>. ${OU[m]}`;
// Les heures proches : une de plus, une de moins, les aiguilles échangées
const proches = (h, m, minutes) => shuffle([[norm(h + 1), m], [norm(h - 1), m], [m / 5 || 12, h % 3 ? m : (h * 5) % 60], ...minutes.filter((x) => x !== m).map((x) => [h, x])].filter(([x, y]) => (x !== h || y !== m) && minutes.includes(y)));

const lire = (minutes) => () => {
  const h = rand(1, 12), m = pick(minutes);
  return quatre('Quelle heure est-il ?', horloge(h, m), spoken(h, m), proches(h, m, minutes).concat([[norm(h + 2), m], [norm(h + 5), m]]).map(([x, y]) => spoken(x, y)), aide(h, m), `Il est ${b(spoken(h, m))}.`, { layout: 'words' });
};
function choisir() {
  const minutes = [0, 15, 30, 45], h = rand(1, 12), m = pick(minutes), cle = ([x, y]) => `${x}:${y}`;
  const O = [...new Map([[h, m], ...proches(h, m, minutes), [norm(h + 4), m]].map((t) => [cle(t), t])).values()].slice(0, 4);
  return {
    say: '', layout: 'pics', goal: `Touche l'horloge qui montre ${b(spoken(h, m))}.`, stage: '', answer: cle([h, m]),
    options: shuffle(O).map((t) => ({ key: cle(t), html: `<span class="opt-pic">${horloge(...t)}</span>`, correct: cle(t) === cle([h, m]) })),
    good: { html: `${OU[m]}` }, hint: (k) => ({ html: `Cette horloge montre ${b(spoken(...k.split(':').map(Number)))}. ${OU[m]}` }),
  };
}
function reveil() {
  const minutes = [0, 15, 30, 45], h = rand(1, 12), m = pick(minutes), autres = proches(h, m, minutes).concat([[norm(h + 2), m]]);
  const hint = `La ${PETITE} donne le premier nombre : ${b(h)}. La ${GRANDE} donne les minutes : ${b(m || '00')}.`;
  return quatre('Qu\'affiche le réveil à la même heure ?', horloge(h, m), written(h, m), autres.map(([x, y]) => written(x, y)), hint, `${digitalHTML(h, m)} On lit ${b(written(h, m))}.`);
}

// ---------- La journée ----------

// [émoji, ce que fait Mahana, le moment, les heures de l'horloge, après-midi ou soir]
const SCENES = [
  ['🥐', 'Mahana prend son petit-déjeuner.', 'du matin', [7, 8], false], ['📚', 'Mahana est en classe.', 'du matin', [9, 10, 11], false], ['🎨', 'Mahana fait de la peinture.', 'de l\'après-midi', [1, 2, 3], true],
  ['🍪', 'Mahana prend son goûter.', 'de l\'après-midi', [4], true], ['⚽', 'Mahana joue au parc.', 'de l\'après-midi', [5], true], ['🛁', 'Mahana prend son bain.', 'du soir', [6, 7], true], ['🌙', 'Mahana va au lit.', 'du soir', [8, 9], true],
];
function vingtQuatre() {
  const [e, texte, moment, hs, soir] = pick(SCENES), h = pick(hs), r = soir ? h + 12 : h, quand = `${h} heure${h > 1 ? 's' : ''} ${moment}`;
  return quatre(`Il est ${b(quand)}. Qu'affiche le réveil ?`, enonce(e, texte), written(r, 0), shuffle([soir ? h : h + 12, r + 1, r - 1, soir ? h + 10 : h + 2]).map((x) => written(x, 0)),
    soir ? `Après midi, on continue à compter : ajoute <b>12</b>. ${h} + 12 = ?` : 'Le matin, le réveil affiche <b>le même nombre</b>.', soir ? `${h} + 12 = ${r}. Il est ${b(written(r, 0))}.` : `Le matin, on garde le même nombre : ${b(written(r, 0))}.`);
}

const JOURNEE = [[7 * 60 + 30, '🥐', 'le petit-déjeuner'], [8 * 60 + 30, '🎒', 'le départ à l\'école'], [10 * 60, '📚', 'la lecture'], [12 * 60, '🍽️', 'le repas de midi'], [14 * 60, '🎨', 'la peinture'], [16 * 60 + 30, '🍪', 'le goûter'], [17 * 60 + 15, '⚽', 'le parc'], [18 * 60 + 45, '🛁', 'le bain'], [20 * 60 + 30, '🌙', 'le coucher']];
function ranger() {
  const T = shuffle(JOURNEE).slice(0, 4), order = [...T].sort((x, y) => x[0] - y[0]);
  return question(`Range de ${b('la plus tôt')} à ${b('la plus tard')}.`, `<div class="ce2-cartes">${T.map(([t, e]) => `<span>${e} <b>${dit(t)}</b></span>`).join('')}</div><div class="cp-cases ce1-egal" role="group" aria-label="Dans l'ordre de la journée">${T.map((_, i) => kase(i)).join('')}</div>`,
    order.map((x) => x[1]), shuffle(T).map(([, e]) => ({ key: e, html: `<span class="ce1-emoji">${e}</span>` })), order.map((_, i) => `Quelle est la plus petite heure ${i ? 'qui reste' : 'de la journée'} ? Regarde le nombre <b>avant</b> le « h ».`), order.map((x) => dit(x[0])).join(', puis '));
}

const JOUR = [
  ['Combien d\'heures y a-t-il dans <b>un jour</b> ?', '24 heures', ['12 heures', '60 heures', '10 heures'], 'La petite aiguille fait 2 tours par jour : 12 + 12.'],
  ['Combien de minutes y a-t-il dans <b>une heure</b> ?', '60 minutes', ['100 minutes', '24 minutes', '30 minutes'], 'La grande aiguille fait un tour : compte de 5 en 5.'],
  ['Combien de minutes y a-t-il dans <b>une demi-heure</b> ?', '30 minutes', ['50 minutes', '15 minutes', '60 minutes'], 'C\'est la moitié de 60 minutes.'],
  ['Combien de minutes y a-t-il dans <b>un quart d\'heure</b> ?', '15 minutes', ['25 minutes', '4 minutes', '30 minutes'], 'La grande aiguille va du 12 au 3 : 5, 10, 15.'],
  ['Combien de minutes y a-t-il dans <b>trois quarts d\'heure</b> ?', '45 minutes', ['34 minutes', '30 minutes', '75 minutes'], 'C\'est 3 fois 15 minutes.'],
  ['Combien de minutes y a-t-il dans <b>deux heures</b> ?', '120 minutes', ['200 minutes', '60 minutes', '102 minutes'], 'Une heure, c\'est 60 minutes : 60 + 60.'],
  ['Combien de minutes y a-t-il dans <b>une heure et quart</b> ?', '75 minutes', ['115 minutes', '60 minutes', '90 minutes'], 'Une heure, c\'est 60 minutes. Ajoute 15 minutes.'],
  ['Combien de minutes y a-t-il dans <b>une heure et demie</b> ?', '90 minutes', ['130 minutes', '60 minutes', '75 minutes'], 'Une heure, c\'est 60 minutes. Ajoute 30 minutes.'],
  ['Combien de quarts d\'heure y a-t-il dans <b>une heure</b> ?', '4 quarts d\'heure', ['2 quarts d\'heure', '15 quarts d\'heure', '3 quarts d\'heure'], '15 + 15 + 15 + 15 = 60.'],
  ['Combien de demi-heures y a-t-il dans <b>une heure</b> ?', '2 demi-heures', ['30 demi-heures', '4 demi-heures', '3 demi-heures'], '30 + 30 = 60.'],
];
function egalites() {
  const [q, bonne, faux, indice] = pick(JOUR);
  return quatre(q, '', bonne, faux, indice, `${indice} Cela fait ${b(bonne)}.`, { layout: 'words' });
}

// ---------- Les durées ----------

const ACTIONS = [
  ['🪥', 'Se laver les dents dure', '3', 'minutes'], ['🎬', 'Un film dure', '2', 'heures'], ['😴', 'Une nuit de sommeil dure', '10', 'heures'], ['🏖️', 'Les vacances de Noël durent', '15', 'jours'],
  ['⚽', 'La récréation dure', '15', 'minutes'], ['🚗', 'Traverser la France en voiture dure', '9', 'heures'], ['🥚', 'Cuire un œuf dur prend', '10', 'minutes'], ['🏫', 'Une journée d\'école dure', '6', 'heures'],
  ['🌱', 'Faire germer un haricot prend', '7', 'jours'], ['👟', 'Mettre ses chaussures prend', '1', 'minute'], ['🤒', 'Un gros rhume dure', '8', 'jours'], ['🎵', 'Une chanson dure', '3', 'minutes'],
];
function unite() {
  const [e, texte, n, u] = pick(ACTIONS), s = n === '1' ? '' : 's';
  return { ...quatre('Quelle unité faut-il ?', enonce(e, `${texte} <b>${n}</b>\u00a0<span class="blank">?</span>`), u, ['minute', 'heure', 'jour'].map((x) => x + s), 'Une <b>minute</b> passe vite. Une <b>heure</b>, c\'est long comme une grande leçon. Un <b>jour</b> va d\'un matin au matin suivant.', `${texte} ${b(`${n}\u00a0${u}`)}.`, { layout: 'words' }), fill: u };
}

const EVENEMENTS = [['🎬', 'Le film'], ['⚽', 'Le match'], ['🎂', 'La fête'], ['🚂', 'Le voyage en train'], ['🧺', 'Le pique-nique'], ['🎹', 'La leçon de piano'], ['🏊', 'La séance de piscine']];
const DUREES = [15, 30, 45, 60, 90, 120, 180];
function evenement() {
  const [e, quoi] = pick(EVENEMENTS), d = pick(DUREES), debut = 60 * rand(9, 17) + (d % 60 ? pick([0, 0, 15, 30]) : pick([0, 15, 30]));
  return { e, quoi, d, debut, fin: debut + d };
}
const avance = (debut, d) => (d % 60 === 0 ? `Avance de ${b(fmtDur(d))} : seul le nombre <b>avant</b> le « h » change.` : d > 60 ? `Ajoute d'abord <b>1 heure</b>, puis <b>${d - 60} minutes</b>.` : `Avance de ${b(`${d} minutes`)}. À 60 minutes, on passe à l'heure suivante !`);
function fin() {
  const { e, quoi, d, debut, fin: f } = evenement();
  return quatre('À quelle heure est-ce que ça finit ?', enonce(e, `${quoi} commence à <b>${dit(debut)}</b> et dure <b>${fmtDur(d)}</b>.`), dit(f), shuffle([f + 60, f - 60 > debut ? f - 60 : f + 120, f + 15, f - 15 > debut ? f - 15 : f + 30]).map(dit), avance(debut, d), `${dit(debut)} + ${fmtDur(d)} = ${b(dit(f))}`);
}
function entre() {
  const { e, quoi, d, debut, fin: f } = evenement();
  return quatre('Combien de temps est-ce que ça dure ?', enonce(e, `${quoi} commence à <b>${dit(debut)}</b> et finit à <b>${dit(f)}</b>.`), fmtDur(d), shuffle([d + 15, d + 30, d + 60, d > 60 ? d - 60 : d + 45]).map(fmtDur), `Pars de ${b(dit(debut))} et avance jusqu'à ${b(dit(f))}. ${f % 60 === debut % 60 ? 'Les minutes sont les mêmes : compte les <b>heures</b>.' : 'Compte par quarts d\'heure : 15, 30, 45, 60.'}`, `De ${dit(debut)} à ${dit(f)}, il y a ${b(fmtDur(d))}.`);
}

// 1 h ou 45 min ? Tout en minutes pour comparer
const DITES = [[15, 'un quart d\'heure'], [30, 'une demi-heure'], [45, 'trois quarts d\'heure'], [60, 'une heure'], [90, 'une heure et demie'], [120, 'deux heures'], [20, '20 minutes'], [40, '40 minutes'], [50, '50 minutes'], [60, '60 minutes'], [30, '30 minutes'], [15, '15 minutes'], [100, '100 minutes'], [75, '75 minutes']];
function comparer() {
  const [x, y] = shuffle([pick(DITES.slice(0, 6)), pick(DITES.slice(6))]), r = String(Math.sign(x[0] - y[0]));
  return {
    say: '', layout: 'three', goal: 'Mets le bon signe.', stage: carte(`<span class="ce1-durees"><b>${x[1]}</b><span class="blank blank--sign">?</span><b>${y[1]}</b></span>`), answer: r, fill: SIGNES[r],
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === r })),
    good: { html: `${x[0]} minutes ${SIGNES[r]} ${y[0]} minutes` }, hint: () => ({ html: `Dis tout en <b>minutes</b> : ${x[1]}, c'est ${b(`${x[0]} minutes`)}. ${y[1][0].toUpperCase()}${y[1].slice(1)}, c'est ${b(`${y[0]} minutes`)}.` }),
  };
}

// Le tableau d'une gare, ou d'une piscine : attendre, arriver trop tard
const LIEUX = [['🚂', 'Le train', 'part'], ['🚌', 'Le bus', 'part'], ['🎭', 'Le spectacle', 'commence'], ['⛴️', 'Le bateau', 'part']];
function attendre() {
  const [e, quoi, verbe] = pick(LIEUX), d = pick([5, 10, 15, 20, 25, 30, 40, 45]), f = 60 * rand(9, 18) + pick([0, 0, 30, 45].filter((m) => m === 0 || m >= d)), debut = f - d;
  return quatre('Combien de temps faut-il attendre ?', enonce(e, `${quoi} ${verbe} à <b>${dit(f)}</b>. Mahana arrive à <b>${dit(debut)}</b>.`), fmtDur(d), shuffle([d + 5, d + 10, d > 5 ? d - 5 : d + 15, 60 - d === d ? d + 20 : 60 - d]).map(fmtDur), `Compte de 5 en 5, de ${b(dit(debut))} jusqu'à ${b(dit(f))}.`, `De ${dit(debut)} à ${dit(f)}, il y a ${b(fmtDur(d))}.`);
}

// ---------- Niveaux ----------

const L = niveaux('ce1-te');
const petite = (h, m) => `<div class="ce1-heure">${horloge(h, m)}</div>`;
export const LEVELS = [
  L('pile', 'lire', '🕐', 'Les heures pile', 'la grande aiguille sur le 12', lire([0]), `La ${PETITE} montre les heures. Quand la ${GRANDE} est tout en haut, il est une heure <b>pile</b>. Ici, il est <b>3 heures</b>.`, petite(3, 0)),
  L('demie', 'lire', '🌓', 'Et demie', 'la grande aiguille sur le 6', lire([0, 30, 30]), `La ${GRANDE} est en bas : elle a fait la <b>moitié</b> du tour. Il est <b>8 heures et demie</b>.`, petite(8, 30)),
  L('quarts', 'lire', '🍰', 'Et quart, moins le quart', 'sur le 3 ou sur le 9', lire([15, 45, 30]), 'Sur le <b>3</b> : <b>et quart</b>. Sur le <b>9</b> : il manque un quart d\'heure pour arriver à l\'heure suivante. On dit <b>moins le quart</b>.', petite(2, 45)),
  L('choisir', 'lire', '👆', 'La bonne horloge', 'toucher la bonne heure', choisir, 'Cette fois, c\'est toi qui choisis l\'horloge ! Regarde d\'abord la <b>petite</b> aiguille, puis la <b>grande</b>.', petite(5, 15)),
  L('reveil', 'lire', '⏰', 'L\'horloge et le réveil', '7 h 30 ou 7:30', reveil, 'Le réveil écrit l\'heure en chiffres : les <b>heures</b>, puis les <b>minutes</b>. Et quart, c\'est 15. Et demie, c\'est 30. Moins le quart, c\'est 45.', petite(7, 30) + digitalHTML(7, 30)),

  L('vingt-quatre', 'jour', '🌙', 'Matin ou soir ?', '3 h de l\'après-midi = 15 h', vingtQuatre, 'Un jour a <b>24 heures</b>. Après midi, on ne recommence pas à 1 : on continue. <b>13 h</b>, c\'est 1 heure de l\'après-midi.', fiche('2 + 12 = 14 : <b>14 h</b>', '8 + 12 = 20 : <b>20 h</b>')),
  L('ranger', 'jour', '🌞', 'La journée de Mahana', 'du matin au soir', ranger, 'Regarde le nombre avant le « h ». <b>8 h 30</b> vient avant <b>10 h</b>, et 10 h vient avant <b>16 h 30</b>.', fiche('8 h 30', '10 h', '16 h 30')),

  L('egalites', 'durees', '🔗', 'Heures et minutes', '1 heure = 60 minutes', egalites, 'Dans une heure, il y a <b>60 minutes</b>. Dans une demi-heure, <b>30</b>. Dans un quart d\'heure, <b>15</b>.', fiche('1 heure = <b>60 minutes</b>', '1 jour = <b>24 heures</b>')),
  L('unite', 'durees', '🐌', 'Long ou court ?', 'minutes, heures ou jours', unite, 'Se laver les dents, c\'est court : on compte en <b>minutes</b>. Une nuit, c\'est long : on compte en <b>heures</b>. Les vacances se comptent en <b>jours</b>.'),
  L('comparer', 'durees', '⚖️', 'Comparer deux durées', '45 minutes ou une heure ?', comparer, 'Pour comparer, dis tout en <b>minutes</b>. Une heure, c\'est 60 minutes : c\'est plus long que 45 minutes.', fiche('45 minutes &lt; 1 heure', '1 heure et demie &gt; 60 minutes')),
  L('fin', 'durees', '🏁', 'L\'heure de fin', 'début + durée', fin, 'Le film commence à 14 h et dure 2 h. On <b>avance</b> de 2 heures : il finit à <b>16 h</b>.', fiche('14 h + 2 h = <b>16 h</b>', '9 h 30 + 30 min = <b>10 h</b>')),
  L('entre', 'durees', '↔️', 'Du début à la fin', 'trouver la durée', entre, 'Pars du début et <b>avance</b> jusqu\'à la fin. De 9 h à 10 h 30, il y a 1 heure, puis encore 30 minutes.', fiche('de 9 h à 10 h 30 : <b>1 h 30 min</b>')),
  L('attendre', 'durees', '🚂', 'Combien de temps attendre ?', 'à la gare', attendre, 'Le train part à 11 h. Il est 10 h 45. Compte de 5 en 5 : 50, 55, 60. Il faut attendre <b>15 minutes</b>.'),
];
