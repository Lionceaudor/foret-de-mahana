// La Cascade des Phrases (CE1) : la phrase et sa ponctuation, le sujet, le verbe et les compléments, les classes de mots, les accords.
// D'après le programme de français du cycle 2 (2024). Reprend des questions de la Ruche des Phrases, sans l'adverbe, vu au CE2.
import { pick } from '../cp/pics.js';
import { b } from '../ce2/cases.js';
import { BLANK, Q, accorderGroupe, cap, choix, html, melange, parRegle, word } from '../ce2/orthographe.js';
import { BANQUE, NATURES, accorder, bonDeterminant, communOuPropre, completer, fonction, nature, negation, quelPoint, quelType, ranger, trouver, trouverSujet } from '../ce2/phrases.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'phrase', emoji: '💬', title: 'La phrase', subtitle: 'La majuscule, le point, le sens' },
  { id: 'groupes', emoji: '🧩', title: 'Dans la phrase', subtitle: 'Le sujet, le verbe, les compléments' },
  { id: 'classes', emoji: '🧺', title: 'Les classes de mots', subtitle: 'Nom, déterminant, adjectif, verbe, pronom' },
  { id: 'accords', emoji: '🔗', title: 'Les accords', subtitle: 'Un ou plusieurs, masculin ou féminin' },
  { id: 'bilan', emoji: '🏆', title: 'La grande cascade', subtitle: 'Tout ce que tu sais faire' },
];

// ---------- La phrase ----------

// Un seul ordre possible, une fois posés la majuscule et le point
const ORDRE = [
  'Le chat dort sur mon lit.', 'Ma sœur joue avec son ballon.', 'Nous mangeons à la cantine.', 'Où est mon cartable bleu\u00a0?', 'Tom range ses livres dans son sac.', 'Je ne veux pas partir.',
  'La maîtresse raconte une histoire.', 'Ferme vite la porte\u00a0!', 'Mahana grimpe dans le bambou.', 'Les poules sont dans la cour.', 'Papa prépare un gâteau pour Léa.', 'Est-ce que tu as faim\u00a0?', 'Le petit train entre en gare.',
];

// Des phrases qui se suivent : on compte les points
const TEXTES = [
  ['Il pleut', 'Léa prend son parapluie', 'Elle court vers l\'école'], ['Le chat a faim', 'Il miaule devant la porte', 'Tom lui donne du lait'], ['Mamie arrive', 'Elle porte un grand panier', 'Que cache-t-elle dedans ?'],
  ['Nous sommes en hiver', 'La neige tombe sur les arbres', 'Quel froid !'], ['Bao plante une graine', 'Il l\'arrose tous les jours', 'Une petite feuille pousse'], ['Le bateau quitte le port', 'Les enfants font signe', 'Au revoir !'],
];
function combien() {
  const l = pick(TEXTES), n = pick([1, 2, 3]), i = pick([0, 1, 2].slice(0, 4 - n)), s = l.slice(i, i + n).map((x) => (/[?!]$/.test(x) ? x.replace(/ ([?!])$/, '\u00a0$1') : `${x}.`));
  return Q({
    goal: 'Combien y a-t-il de <b>phrases</b> ?', stage: html(s.join(' ')), layout: 'three', options: [1, 2, 3].map((k) => ({ key: String(k), html: word(k), correct: k === n })), answer: String(n),
    good: s.map((x, k) => `${b(k + 1)}. ${x}`).join('<br>'), hint: () => 'Une phrase commence par une <b>majuscule</b> et finit par un <b>point</b>. Compte les points : . ou ? ou !',
  });
}

// [la phrase, l'exclamation, la question]
const EXCLAMER = [
  ['Il fait froid.', 'Comme il fait froid !', 'Fait-il froid ?'], ['Cette tarte est bonne.', 'Que cette tarte est bonne !', 'Est-ce que cette tarte est bonne ?'], ['Tu as grandi.', 'Comme tu as grandi !', 'As-tu grandi ?'],
  ['C\'est un gros gâteau.', 'Quel gros gâteau !', 'Est-ce un gros gâteau ?'], ['C\'est une belle surprise.', 'Quelle belle surprise !', 'Est-ce une belle surprise ?'], ['Ce chien est rapide.', 'Que ce chien est rapide !', 'Ce chien est-il rapide ?'],
  ['Nous avons de la chance.', 'Quelle chance nous avons !', 'Avons-nous de la chance ?'], ['Il y a du monde.', 'Que de monde !', 'Y a-t-il du monde ?'], ['La mer est belle.', 'Comme la mer est belle !', 'La mer est-elle belle ?'],
].map((l) => l.map((x) => x.replace(/ ([?!])$/, '\u00a0$1')));
function exclamer() {
  const [s, ok, question] = pick(EXCLAMER), non = [s, question];
  return Q({
    goal: 'Quelle phrase montre une <b>émotion forte</b> ?', stage: '', variante: ok, layout: 'words', options: choix(ok, non), answer: ok, good: `${b(ok)}<br>C'est une phrase <b>exclamative</b>.`,
    hint: (k) => (k === s ? 'Cette phrase <b>raconte</b>, tout simplement. Cherche le point <b>!</b>' : 'Cette phrase <b>pose une question</b>. Cherche le point <b>!</b>'),
  });
}

// ---------- Dans la phrase ----------

const PRONOMS = { il: 'un seul, au masculin', elle: 'une seule, au féminin', ils: 'plusieurs, au masculin', elles: 'plusieurs, au féminin' };
const REMPLACER = [
  ['La maîtresse', 'raconte une histoire', 'elle'], ['Mon frère', 'joue au ballon', 'il'], ['Les poules', 'picorent du grain', 'elles'], ['Les garçons', 'courent dans la cour', 'ils'], ['Léa et Zoé', 'chantent ensemble', 'elles'],
  ['Tom et Léa', 'mangent une glace', 'ils'], ['Le vieux chien', 'dort au soleil', 'il'], ['Ma petite sœur', 'dessine un arbre', 'elle'], ['Mes cousines', 'habitent à Lyon', 'elles'], ['Les oiseaux', 'volent très haut', 'ils'],
  ['La lune', 'brille dans le ciel', 'elle'], ['Papa et maman', 'préparent le repas', 'ils'],
];
function remplacer() {
  const [s, suite, ok] = pick(REMPLACER), ensemble = /Tom et Léa|Papa et maman/.test(s);
  return Q({
    goal: 'Par quel <b>pronom</b> peut-on remplacer le sujet souligné ?', stage: html(`<u>${s}</u> ${suite}.`), layout: '', options: Object.keys(PRONOMS).map((k) => ({ key: k, html: word(k), correct: k === ok })), answer: ok,
    good: b(`${cap(ok)} ${suite}.`), hint: () => (ensemble ? 'Un garçon <b>et</b> une fille ensemble : on dit <b>ils</b>.' : `« ${s} », c'est ${b(PRONOMS[ok])}. Quel pronom va avec ?`),
  });
}

// ---------- Les classes de mots ----------

const CLASSES = ['d', 'n', 'N', 'a', 'v', 'p'], SANS_ADVERBE = BANQUE.filter((s) => !s.flat().some((m) => m.c === 'r'));

// ---------- Les accords ----------

const PLURIELS = 'chat fleur livre ballon jardin crayon poule arbre chaise pomme cahier route vélo lapin'.split(' ');
function pluriel() {
  const m = pick(PLURIELS), vers = Math.random() < 0.7, det = pick(['des', 'les', 'mes', 'ces']), ok = vers ? `${m}s` : m, un = /^(fleur|poule|chaise|pomme|route)$/.test(m) ? 'une' : 'un';
  return Q({
    goal: 'Quel mot va dans le trou ?', stage: html(vers ? `${un} ${m}<br>${det} ${BLANK}` : `${det} ${m}s<br>${un} ${BLANK}`), layout: 'words', options: choix(ok, [vers ? m : `${m}s`, `${m}nt`]), answer: ok, fill: ok,
    good: b(vers ? `${det} ${ok}` : `${un} ${ok}`), hint: (k) => (/nt$/.test(k) ? 'La fin <b>-nt</b>, c\'est pour les <b>verbes</b>. Au pluriel, un nom prend un <b>s</b>.' : vers ? `Avec « ${det} », il y en a <b>plusieurs</b> : le nom prend un <b>s</b>.` : `Avec « ${un} », il n'y en a qu'${b(un)} : pas de s à la fin.`),
  });
}

const FEMININS = [['Au féminin, on ajoute un <b>e</b> à la fin de l\'adjectif.', ...'grand petit vert bleu joli noir gris content rond lourd froid brun'.split(' ').map((m) => [m, `${m}e`, m, `${m}s`])]];
const feminin = parRegle(FEMININS, 'Mets l\'adjectif au <b>féminin</b>.', (m, f) => `Il est ${m}.<br>Elle est ${f}.`, (m, f) => `Il est ${m}. Elle est ${f}.`);

const GROUPES = [
  ['une', 'petite fleur jaune', 'petites fleurs jaunes'], ['une', 'grande porte verte', 'grandes portes vertes'], ['un', 'petit chat noir', 'petits chats noirs'], ['un', 'grand arbre vert', 'grands arbres verts'],
  ['une', 'jolie robe bleue', 'jolies robes bleues'], ['une', 'petite table ronde', 'petites tables rondes'], ['un', 'joli livre rouge', 'jolis livres rouges'], ['un', 'petit ballon rond', 'petits ballons ronds'],
  ['une', 'grande chaise rouge', 'grandes chaises rouges'], ['un', 'gentil lapin brun', 'gentils lapins bruns'], ['une', 'jolie poule noire', 'jolies poules noires'],
];

// « Je suis bleue » : l'adjectif dit si c'est la mer ou l'océan. [ce qu'il dit, féminin, masculin]
const DEVINETTES = [
  ['bleu', 'la mer', 'l\'océan'], ['rond', 'la balle', 'le ballon'], ['vert', 'la feuille', 'le sapin'], ['grand', 'la girafe', 'l\'éléphant'], ['petit', 'la souris', 'le poussin'], ['lourd', 'la valise', 'le camion'],
  ['froid', 'la neige', 'le glaçon'], ['pointu', 'l\'aiguille', 'le clou'], ['noir', 'la nuit', 'le charbon'], ['joli', 'la rose', 'le papillon'], ['gourmand', 'la chèvre', 'l\'ours'], ['bruyant', 'la moto', 'le tambour'],
];
function devinette() {
  const [adj, f, m] = pick(DEVINETTES), fem = Math.random() < 0.5, ok = fem ? f : m;
  return Q({
    goal: 'Qui parle ? Regarde bien la fin du mot.', stage: html(`Je suis <u>${adj}${fem ? 'e' : ''}</u>.`), layout: 'words', options: choix(ok, [fem ? m : f]), answer: ok,
    good: `${b(cap(ok))} est ${b(adj + (fem ? 'e' : ''))}.`, hint: () => (fem ? 'Il y a un <b>e</b> à la fin : c\'est le <b>féminin</b>. Cherche un nom avec <b>une</b>.' : 'Pas de lettre <b>e</b> à la fin : c\'est le <b>masculin</b>. Cherche un nom avec <b>un</b>.'),
  });
}

const ACTIONS = [
  ['jouer', 'dans le jardin'], ['regarder', 'la lune'], ['sauter', 'dans les flaques'], ['écouter', 'de la musique'], ['danser', 'dans le salon'], ['chanter', 'une chanson'], ['dessiner', 'une maison'], ['parler', 'doucement'], ['être', 'sous le grand arbre'], ['avoir', 'très faim'],
];

// ---------- Niveaux ----------

const L = niveaux('ce1-gr');
const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map(([x, y]) => `<span>${x} : ${y}</span>`).join('')}</div>`;
export const LEVELS = [
  L('ordre', 'phrase', '🧩', 'La phrase en désordre', 'remettre les mots à leur place', ranger(ORDRE), 'Une phrase a un <b>sens</b>. Elle commence par une <b>majuscule</b> et finit par un <b>point</b>. Touche les mots dans l\'ordre !'),
  L('combien', 'phrase', '🔢', 'Combien de phrases ?', 'majuscule et point', combien, 'Un texte, c\'est souvent <b>plusieurs</b> phrases. Chaque phrase va de la <b>majuscule</b> au <b>point</b>.', html('Il pleut. Léa court.')),
  L('point', 'phrase', '❓', 'Quel point à la fin ?', '. ou ? ou !', quelPoint, 'Le <b>point</b> finit une phrase qui raconte. Le <b>point d\'interrogation</b> finit une question. Le <b>point d\'exclamation</b> montre une émotion.', html('Il pleut.<br>Est-ce qu\'il pleut\u00a0?<br>Quelle pluie\u00a0!')),
  L('type', 'phrase', '📣', 'À quoi sert la phrase ?', 'raconter, demander, ordonner', quelType, 'Une phrase peut <b>raconter</b>, <b>poser une question</b> ou <b>donner un ordre</b>. Chaque sorte a son nom.', html('Tu fermes la porte.<br>Fermes-tu la porte\u00a0?<br>Ferme la porte.')),
  L('exclamer', 'phrase', '😮', 'Quelle surprise !', 'la phrase exclamative', exclamer, 'La joie, la surprise, la peur : la phrase <b>exclamative</b> montre ce qu\'on ressent. Elle finit par <b>!</b>', html('Comme il fait chaud\u00a0!<br>Quel beau chat\u00a0!')),
  L('negation', 'phrase', '✋', 'Ne… pas', 'dire le contraire', negation, 'Pour dire le contraire, on met <b>ne</b> avant le verbe et <b>pas</b> après. Devant une voyelle, <b>ne</b> devient <b>n\'</b>.', html('Léa <b>ne</b> chante <b>pas</b>.<br>Tom <b>n\'</b>écoute <b>pas</b>.')),

  L('verbe', 'groupes', '🏃', 'Trouver le verbe', 'le mot qui change', trouver('v', SANS_ADVERBE), 'Dis la phrase avec <b>hier</b>, puis avec <b>demain</b>. Le mot qui change, c\'est le <b>verbe</b>.', html('Le chat <u>dort</u>.<br>Hier, le chat <u>dormait</u>.')),
  L('sujet', 'groupes', '👤', 'Trouver le sujet', 'qui fait l\'action ?', trouverSujet, 'Le <b>sujet</b> fait l\'action du verbe. C\'est un seul mot, ou tout un groupe. Il n\'est pas toujours au début !', html('Le matin, <u>le petit chat</u> dort.')),
  L('fonction', 'groupes', '🔎', 'Sujet, verbe, complément', 'le rôle de chaque groupe', fonction, 'Le <b>sujet</b> fait l\'action. Le <b>verbe</b> dit l\'action. Le <b>complément</b> ajoute une information : quoi, où, quand.', fiche(['<b>sujet</b>', 'Le chat'], ['<b>verbe</b>', 'mange'], ['<b>complément</b>', 'une souris'])),
  L('pronoms', 'groupes', '🔁', 'Il, elle, ils, elles', 'remplacer le sujet', remplacer, 'Pour ne pas répéter le sujet, on le remplace par un <b>pronom</b> : il, elle, ils ou elles.', html('<u>Ma sœur</u> chante.<br><u>Elle</u> chante.')),

  L('nom', 'classes', '🏰', 'Le nom', 'commun ou propre ?', melange(trouver('n', SANS_ADVERBE), () => communOuPropre(SANS_ADVERBE)), `Un <b>nom</b> désigne une personne, un animal, une chose ou un lieu.<br>${NATURES.N[1]}`, fiche(['<b>nom commun</b>', 'un panda'], ['<b>nom propre</b>', 'Mahana'])),
  L('determinant', 'classes', '👆', 'Le déterminant', 'le petit mot avant le nom', melange(trouver('d', SANS_ADVERBE), bonDeterminant), NATURES.d[1], html('<u>le</u> chat, <u>ma</u> pomme<br><u>ces</u> petits lapins')),
  L('adjectif', 'classes', '🎨', 'L\'adjectif', 'grand, rouge, gentil…', melange(trouver('a', SANS_ADVERBE), completer('a', SANS_ADVERBE, CLASSES)), NATURES.a[1], html('un <u>grand</u> bambou <u>vert</u>')),
  L('tri', 'classes', '🧺', 'Le grand tri', 'quelle est sa classe ?', () => nature(SANS_ADVERBE, CLASSES), 'Chaque mot a sa famille : <b>nom</b>, <b>déterminant</b>, <b>adjectif</b>, <b>verbe</b> ou <b>pronom</b>. À toi de trier !', fiche(['<b>déterminant</b>', 'le, une, mes'], ['<b>nom</b>', 'chat, Léa'], ['<b>adjectif</b>', 'petit, rouge'], ['<b>verbe</b>', 'dort, jouons'], ['<b>pronom</b>', 'je, elle, nous'])),

  L('pluriel', 'accords', '🎈', 'Un ou plusieurs ?', 'le s du pluriel', pluriel, 'Avec <b>des</b>, <b>les</b>, <b>mes</b> ou <b>ces</b>, il y en a plusieurs. Le nom prend un <b>s</b>, qu\'on n\'entend pas.', html('un chat<br>des chat<u>s</u>')),
  L('feminin', 'accords', '👗', 'Le e du féminin', 'il est grand, elle est grande', feminin, 'Au féminin, l\'adjectif prend souvent un <b>e</b>.', html('un chat noir<br>une poule noir<u>e</u>')),
  L('devinettes', 'accords', '🌊', 'La mer ou l\'océan ?', 'je suis bleue : qui suis-je ?', devinette, '« Je suis bleu<b>e</b> » : le <b>e</b> montre que c\'est le féminin. C\'est donc <b>la mer</b>, et pas l\'océan !'),
  L('groupe', 'accords', '🚂', 'Accorder tout le groupe', 'les petites fleurs jaunes', accorderGroupe(GROUPES), 'Le nom et ses adjectifs sont comme les wagons d\'un train. S\'il y en a <b>plusieurs</b>, chaque mot prend un <b>s</b>.', html('un petit chat noir<br>deux petit<u>s</u> chat<u>s</u> noir<u>s</u>')),
  L('verbe-nt', 'accords', '👯', 'Accorder le verbe', 'il joue, ils jouent', accorder(ACTIONS), 'Si le sujet est au <b>pluriel</b>, le verbe finit par <b>-nt</b>. On ne l\'entend pas toujours !', html('Le chat jou<u>e</u>.<br>Les chats jou<u>ent</u>.')),

  L('melange', 'bilan', '🏆', 'La grande cascade', 'tout mélangé', melange(quelPoint, quelType, exclamer, negation, trouver('v', SANS_ADVERBE), trouverSujet, fonction, remplacer, bonDeterminant, () => nature(SANS_ADVERBE, CLASSES), pluriel, feminin, devinette, accorderGroupe(GROUPES), accorder(ACTIONS)), 'La phrase, les mots, les accords : tout est mélangé ! Lis bien la consigne.'),
];
