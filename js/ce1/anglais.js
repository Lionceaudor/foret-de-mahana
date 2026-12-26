// Le Taxi Noir (anglais CE1) : saluer, dire comment on va, compter jusqu'à vingt, les couleurs, les vêtements, la maison,
// les animaux, ce qu'on sait faire, commander à manger, et un tour de Londres.
// D'après le programme de langues vivantes du cycle 2. Un passager parle en anglais ; ses questions viennent du Bus Rouge (js/anglais/bus.js).
import { pick, rand, shuffle } from '../cp/pics.js';
import { AMIS, amiOf, amiSVG } from '../amis.js';
import { b, kase, question } from '../ce2/cases.js';
import * as B from '../anglais/bus.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'hello', emoji: '👋', title: 'Hello!', subtitle: 'Se saluer, dire comment ça va' },
  { id: 'numbers', emoji: '🔢', title: 'Numbers and colours', subtitle: 'Compter, et les couleurs' },
  { id: 'things', emoji: '🏠', title: 'At home', subtitle: 'La maison, les habits, les animaux' },
  { id: 'can', emoji: '🏊', title: 'I can…', subtitle: 'Dire ce qu\'on sait faire' },
  { id: 'london', emoji: '💂', title: 'In London', subtitle: 'Commander, fêter, visiter' },
];

const { mot, tire, autres, ami, parle, image } = B;
// Un mot entendu, quatre images : liste de [anglais, français, émoji] ; phrase(anglais) : ce que dit le passager
const entendre = (liste, goal, phrase, traduire, qui = ami) => (pioche = []) => {
  const x = tire(pioche, liste), [m, fr, e] = x, dit = phrase(m);
  return B.choix(goal, dit, parle(qui(), dit), [fr, image(e, fr)], autres(liste, x, 3).map(([, y, z]) => [y, image(z, y)]), `${mot(dit)} ${traduire(fr, m)}`,
    (k) => `${B.maj(k)}, c'est ${mot(liste.find(([, y]) => y === k)[0])}. Écoute encore !`);
};

// ---------- Hello! ----------

const HUMEURS = [
  ['happy', 'content', '😀'], ['sad', 'triste', '😢'], ['tired', 'fatigué', '🥱'], ['angry', 'en colère', '😡'], ['cold', 'il a froid', '🥶'], ['hot', 'il a chaud', '🥵'], ['scared', 'il a peur', '😱'], ['sick', 'malade', '🤒'],
];

// ---------- Numbers and colours ----------

const NOMBRES = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
function numero(pioche = []) {
  const n = tire(pioche, NOMBRES.map((_, i) => i + 1).slice(4)), m = NOMBRES[n - 1], dit = `Taxi number| ${m}.`;
  // Les nombres qui se ressemblent : 13 et 3, 17 et 7
  const pres = shuffle([n > 12 ? n - 10 : n + 10, n + 1, n - 1, n + 2, n - 2].filter((x) => x > 0 && x < 21)).slice(0, 3);
  return B.choix('Écoute. Quel est le numéro du taxi ?', dit, parle(ami(), dit), [String(n), `<b class="cp-num">${n}</b>`], pres.map((x) => [String(x), `<b class="cp-num">${x}</b>`]), `${mot(m)}, c'est ${b(n)}.`,
    (k) => `${b(k)}, c'est ${mot(NOMBRES[k - 1])}. ${n > 12 && n < 20 ? `La fin ${mot('teen')} veut dire « plus dix ». ` : ''}Écoute encore !`);
}

const COMPTER = [['cats', 'chats', '🐈'], ['dogs', 'chiens', '🐕'], ['fish', 'poissons', '🐟'], ['birds', 'oiseaux', '🐦'], ['rabbits', 'lapins', '🐇']];
function combien() {
  const [m, fr, e] = pick(COMPTER), n = rand(2, 12), dit = `How many ${m}?`, ok = NOMBRES[n - 1];
  return B.choix('Compte, et réponds en anglais.', dit, `${parle(ami(), dit, true)}<div class="carte"><span class="troupeau" role="img" aria-label="${n} ${fr}">${e.repeat(n)}</span></div>`, [ok], shuffle(NOMBRES.slice(Math.max(0, n - 3), n + 2).filter((x) => x !== ok)).slice(0, 3).map((x) => [x]),
    `Il y a ${n} ${fr} : ${mot(ok)}.`, (k) => `${mot(k)}, c'est ${b(NOMBRES.indexOf(k) + 1)}. Compte encore les ${fr}.`, { apres: `${B.maj(ok)}!` });
}

const COULEURS = [['red', 'rouge', '#d8343f'], ['blue', 'bleu', '#2f6fd0'], ['green', 'vert', '#3f9a46'], ['yellow', 'jaune', '#ffd23f'], ['orange', 'orange', '#f58a1f'], ['purple', 'violet', '#8a4fc0'], ['pink', 'rose', '#f58fb8'], ['black', 'noir', '#2b2d38'], ['white', 'blanc', '#ffffff'], ['brown', 'marron', '#8a5a34'], ['grey', 'gris', '#9aa1ab']];
const taxi = (c) => `<svg class="taxi" viewBox="0 0 120 70" aria-hidden="true"><path d="M8 52V38q2-6 14-8l12-18q3-4 9-4h34q6 0 9 4l10 17q14 2 16 9v14q0 4-4 4H12q-4 0-4-4Z" fill="${c}" stroke="#26365f" stroke-width="3" stroke-linejoin="round"/><path d="M34 29l9-13h15v13ZM64 16h13l8 13H64Z" fill="#e8f6fd" stroke="#26365f" stroke-width="2.500"/><rect x="52" y="1" width="18" height="8" rx="3" fill="#ffb52e" stroke="#26365f" stroke-width="2"/><g fill="#2f3542" stroke="#fff" stroke-width="2"><circle cx="32" cy="56" r="11"/><circle cx="90" cy="56" r="11"/></g><g fill="#d9dee6"><circle cx="32" cy="56" r="4"/><circle cx="90" cy="56" r="4"/></g></svg>`;
function couleur(pioche = []) {
  const x = tire(pioche, COULEURS), [m, fr, c] = x, dit = `My taxi is ${m}.`;
  const choix = ([y, z, h]) => [y, `<span class="taxi-choix" role="img" aria-label="taxi ${z}">${taxi(h)}</span>`];
  return B.choix('Écoute. De quelle couleur est son taxi ?', dit, parle(ami(), dit), choix(x), autres(COULEURS, x, 3).map(choix), `${mot(m)}, c'est ${b(fr)}.`, (k) => `Ce taxi est ${COULEURS.find(([y]) => y === k)[1]} : ${mot(k)}. Écoute encore !`, { layout: 'pics' });
}

// ---------- At home ----------

const HABITS = [['hat', 'ton chapeau', '🎩'], ['shoes', 'tes chaussures', '👟'], ['dress', 'ta robe', '👗'], ['coat', 'ton manteau', '🧥'], ['scarf', 'ton écharpe', '🧣'], ['gloves', 'tes gants', '🧤'], ['socks', 'tes chaussettes', '🧦'], ['trousers', 'ton pantalon', '👖'], ['T-shirt', 'ton T-shirt', '👕'], ['cap', 'ta casquette', '🧢']];
const PIECES = [['kitchen', 'la cuisine', '🍳'], ['bathroom', 'la salle de bains', '🛁'], ['bedroom', 'la chambre', '🛏️'], ['living room', 'le salon', '🛋️'], ['garden', 'le jardin', '🌳'], ['garage', 'le garage', '🚗']];
function maison(pioche = []) {
  const x = tire(pioche, PIECES), [m, fr] = x, qui = ami(), dit = `I'm in the ${m}.`;
  return B.toucher(`Écoute. Où est ${qui.name} ?`, 'Touche la bonne pièce.', dit, parle(qui, dit) + B.cadre(PIECES.map(([y, , e]) => [y, e, y]), 'Pièce', 'cadre--photo'), m, `${mot(m)} : ${fr}.`,
    (k) => ({ html: `Ça, c'est ${mot(`the ${k}`)}, ${PIECES.find(([y]) => y === k)[1]}. Écoute encore !` }));
}
const ANIMAUX = [['dog', 'un chien', '🐕'], ['cat', 'un chat', '🐈'], ['fish', 'un poisson', '🐟'], ['rabbit', 'un lapin', '🐇'], ['mouse', 'une souris', '🐁'], ['bird', 'un oiseau', '🐦'], ['turtle', 'une tortue', '🐢'], ['horse', 'un cheval', '🐎']];

// ---------- I can… ----------

const ACTIONS = [['swim', 'nager', '🏊'], ['run', 'courir', '🏃'], ['dance', 'danser', '💃'], ['sing', 'chanter', '🎤'], ['ski', 'skier', '⛷️'], ['climb', 'grimper', '🧗'], ['draw', 'dessiner', '🎨'], ['read', 'lire', '📖'], ['cook', 'cuisiner', '🍳'], ['surf', 'faire du surf', '🏄']];
const SAIT = '✅', PAS = '❌';
function capable() {
  const qui = ami(), [x, y, z] = shuffle(ACTIONS), un = Math.random() < 0.5;
  const dit = un ? `I can ${x[0]},| but I can't ${y[0]}.| I can't ${z[0]}.` : `I can ${x[0]}.| I can ${y[0]},| but I can't ${z[0]}.`;
  const L = shuffle([[x, SAIT], [y, un ? PAS : SAIT], [z, PAS]]);
  return {
    ...question(`Écoute. Que sait faire ${qui.name} ?`, `${parle(qui, dit)}<ol class="plateau cp-cases">${L.map(([[, fr, e]], i) => `<li><span class='bus-image' role='img' aria-label='${fr}'>${e}</span>${kase(i)}</li>`).join('')}</ol>`, L.map(([, v]) => v),
      [[SAIT, 'I can'], [PAS, 'I can\'t']].map(([e, t]) => ({ key: e, html: `${e} ${B.en(t)}` })),
      L.map(([[m, fr]]) => `${B.maj(fr)}, c'est ${mot(m)}. Entends-tu ${mot('I can')} ou ${mot('I can\'t')} juste avant ce mot ?`), `${mot('I can')} : je sais. ${mot('I can\'t')} : je ne sais pas.`),
    dit, resservir: true,
  };
}
function phrase() {
  const [x, y] = shuffle(ACTIONS), qui = ami(), order = ['I can', x[0], 'but', 'I can\'t', y[0]];
  return {
    ...question('Écris la phrase dans l\'ordre.', `<div class="carte carte--cote">${amiSVG(qui, 72)}${[[SAIT, x], [PAS, y]].map(([e, o]) => `<span class='gout'>${e}<span class='bus-image' role='img' aria-label='${o[1]}'>${o[2]}</span></span>`).join('')}</div><div class="cp-cases cp-cases--mots">${order.map((_, i) => kase(i)).join('')}</div>`,
      order, B.etiquettes(shuffle(order)), [`Commence par ce que sait faire ${qui.name} : ${mot('I can')}.`, `La coche est à côté de quoi ? On cherche ${b(x[1])}.`, `${mot('but')} veut dire « mais ».`, `La croix veut dire « je ne sais pas » : ${mot('I can\'t')}.`, `Il reste ${b(y[1])}.`],
      `Je sais ${x[1]}, mais je ne sais pas ${y[1]}.`),
    layout: 'tiles', apres: `I can ${x[0]},| but I can't ${y[0]}.`,
  };
}

// ---------- In London ----------

const MENU = [['an apple', 'une pomme', '🍎'], ['a banana', 'une banane', '🍌'], ['some cheese', 'du fromage', '🧀'], ['some bread', 'du pain', '🍞'], ['an egg', 'un œuf', '🥚'], ['some milk', 'du lait', '🥛'], ['some chocolate', 'du chocolat', '🍫'], ['a tomato', 'une tomate', '🍅'], ['a cup of tea', 'une tasse de thé', '☕'], ['a sandwich', 'un sandwich', '🥪'], ['some water', 'de l\'eau', '💧']];
const FETES = [['Merry Christmas', 'Noël', '🎄'], ['Happy Halloween', 'Halloween', '🎃'], ['Happy Easter', 'Pâques', '🐣'], ['Happy New Year', 'le jour de l\'An', '🎆'], ['Happy birthday', 'un anniversaire', '🎂'], ['Happy Mother\'s Day', 'la fête des Mères', '💐']];
const LONDRES = [
  ['Big Ben', 'une grosse cloche', '🕰️', 'C\'est la cloche d\'une très haute tour, à Londres.'], ['Tower Bridge', 'un pont', '🌉', 'Ce pont s\'ouvre en deux pour laisser passer les bateaux.'], ['the London Eye', 'une grande roue', '🎡', 'De là-haut, on voit toute la ville.'],
  ['the King', 'le roi', '👑', 'Au Royaume-Uni, il y a un roi.'], ['a royal guard', 'un garde royal', '💂', 'Il garde le palais du roi, sans bouger.'], ['a red bus', 'un bus rouge', '🚌', 'Beaucoup de bus de Londres ont un étage !'], ['a black taxi', 'un taxi noir', '🚕', 'À Londres, beaucoup de taxis sont noirs.'],
  ['an umbrella', 'un parapluie', '☂️', 'Il pleut souvent à Londres, mais jamais très longtemps.'],
];

// ---------- Niveaux ----------

const N = niveaux('ce1-en'), L = (id, chapter, emoji, title, subtitle, make, intro, vocab) => ({ ...N(id, chapter, emoji, title, subtitle, make, intro), vocab });
const mots = (l) => B.mots(l.map(([m, fr, e]) => [m, fr, e]));
export const LEVELS = [
  L('saluer', 'hello', '👋', 'Bonjour, au revoir', 'les mots de politesse', B.saluer, 'Monte dans le taxi ! Touche 🔊 pour entendre chaque mot, et répète-le à voix haute.', B.phrases(B.SALUTS.flatMap(([, , , fr, t]) => t.map((x) => [x, fr])))),
  L('humeur', 'hello', '😀', 'Comment ça va ?', 'content, triste, fatigué', entendre(HUMEURS, 'Écoute. Comment va-t-il ?', (m) => `I'm ${m}.`, (fr, m) => `${mot(m)} : ${fr}.`, () => pick(AMIS.filter((a) => /^le /.test(a.animal)))), '<b lang="en">How are you?</b> veut dire « Comment vas-tu ? » On répond <b lang="en">I\'m…</b>', mots(HUMEURS)),
  L('repondre', 'hello', '💬', 'Je réponds', 'question et réponse', B.repondre, 'On te parle : à toi de choisir la bonne réponse.', B.phrases(B.REPONSES.slice(0, 5).flatMap(([q, r, a, z]) => [[q, a], [r, z]]))),

  L('numero', 'numbers', '🚕', 'Le bon taxi', 'les nombres jusqu\'à 20', numero, 'Écoute les nombres. Après douze, presque tous finissent par <b lang="en">teen</b>, qui veut dire « plus dix ».', B.mots(NOMBRES.slice(4).map((m, i) => [m, String(i + 5)]))),
  L('combien', 'numbers', '🐟', 'Combien ?', '« How many…? »', combien, '<b lang="en">How many cats?</b> veut dire « Combien de chats ? » Compte, puis lis les nombres.', B.mots(NOMBRES.slice(0, 12).map((m, i) => [m, String(i + 1)]))),
  L('couleur', 'numbers', '🎨', 'Les couleurs', 'rouge, bleu, vert…', couleur, 'Chaque taxi a sa <b>couleur</b>. Écoute bien !', () => `<div class="vocab">${COULEURS.map(([m, fr, c]) => `<button class='vocab__item' data-say='${m}'><span class='vocab__pic'>${taxi(c)}</span><span class='vocab__say'>🔊</span><b lang='en'>${m}</b><small>${fr}</small></button>`).join('')}</div>`),

  L('habits', 'things', '🧥', 'Je m\'habille', 'chapeau, robe, chaussures', entendre(HABITS, 'Écoute. Que faut-il mettre ?', (m) => `Put on your ${m}!`, (fr) => `Mets ${fr} !`), '<b lang="en">Put on your hat!</b> veut dire « Mets ton chapeau ! »', mots(HABITS)),
  L('maison', 'things', '🏠', 'Dans la maison', 'cuisine, chambre, jardin', maison, '<b lang="en">Where are you?</b> veut dire « Où es-tu ? » <b lang="en">I\'m in the garden.</b> : « Je suis dans le jardin. »', mots(PIECES)),
  L('animal', 'things', '🐕', 'Mon animal', '« I\'ve got a… »', entendre(ANIMAUX, 'Écoute. Quel est son animal ?', (m) => `I've got a ${m}.`, (fr) => `J'ai ${fr}.`), '<b lang="en">I\'ve got a dog.</b> veut dire « J\'ai un chien. »', mots(ANIMAUX)),

  L('sait', 'can', '🏊', 'Je sais nager', '« I can… »', entendre(ACTIONS, 'Écoute. Que sait faire ton passager ?', (m) => `I can ${m}.`, (fr) => `Je sais ${fr}.`), '<b lang="en">I can swim.</b> veut dire « Je sais nager. »', mots(ACTIONS)),
  L('capable', 'can', '✅', 'Je sais, je ne sais pas', '« I can », « I can\'t »', capable, '<b lang="en">I can swim</b> : je sais nager.<br><b lang="en">I can\'t swim</b> : je ne sais pas nager.', mots(ACTIONS)),
  L('phrase', 'can', '✍️', 'J\'écris ma phrase', 'une phrase avec « but »', phrase, 'Pour dire « mais », on dit <b lang="en">but</b>. Remets les mots dans l\'ordre.', B.phrases([['I can swim,| but I can\'t ski.', 'Je sais nager, mais je ne sais pas skier.']])),

  L('menu', 'london', '🥪', 'Au café', '« Can I have…, please? »', entendre(MENU, 'Écoute. Que demande ton passager ?', (m) => `Can I have ${m}, please?`, (fr) => `« Je voudrais ${fr}, s'il vous plaît. »`), 'Pour commander poliment, on dit <b lang="en">Can I have…, please?</b> N\'oublie pas <b lang="en">please</b> !', mots(MENU)),
  L('fetes', 'london', '🎄', 'Jours de fête', 'Noël, Halloween, Pâques', entendre(FETES, 'Écoute. Que fête-t-on ?', (m) => `${m}!`, (fr) => `C'est pour ${fr}.`), 'À chaque fête, ses mots. Écoute, et répète !', B.mots(FETES.map(([m, fr, e]) => [`${m}!`, fr, e]))),
  L('londres', 'london', '💂', 'Un tour de Londres', 'Big Ben, le roi, les taxis', entendre(LONDRES, 'Écoute. Que voit-on ?', (m) => `Look! It's ${m}.`, (fr) => `C'est ${fr}. ${LONDRES.find(([, y]) => y === fr)[3]}`, () => amiOf('kai')), 'Londres est la capitale du Royaume-Uni. Le taxi t\'emmène visiter la ville !', mots(LONDRES)),
];
