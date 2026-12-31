// La Mare aux Découvertes (sciences CE2) : naître et grandir, qui mange qui, se déplacer, le corps, l'eau et l'air, le circuit électrique.
// D'après le programme « Questionner le monde » du cycle 2 (2020).
import { pick, shuffle } from '../cp/pics.js';
import { autres, tire } from '../anglais/bus.js';
import { b, kase, question } from './cases.js';
import { BRAS, EAU, GRENOUILLE, PAPIER, PAPILLON, circuit, plante } from './croquis.js';

export const CHAPTERS = [
  { id: 'naitre', emoji: '🌱', title: 'Naître et grandir', subtitle: 'Les plantes et les animaux' },
  { id: 'manger', emoji: '🦊', title: 'Qui mange qui ?', subtitle: 'Régimes et chaînes alimentaires' },
  { id: 'bouger', emoji: '🐟', title: 'Nager, voler, ramper', subtitle: 'Un corps pour chaque milieu' },
  { id: 'corps', emoji: '💪', title: 'Mon corps en action', subtitle: 'Muscles, cœur et bonnes habitudes' },
  { id: 'matiere', emoji: '🧊', title: 'Solide, liquide, gaz', subtitle: 'L\'eau et l\'air' },
  { id: 'lampe', emoji: '💡', title: 'La lampe s\'allume', subtitle: 'Le circuit électrique' },
];

export const maj = (t) => t[0].toUpperCase() + t.slice(1);
export const image = (x, nom) => `<span class="dessin">${x}</span><small>${nom}</small>`;
export const carte = (x, cls = '') => `<div class="carte ${cls}">${x}</div>`;
export const devient = (x, y) => carte(`${x}<i>➜</i>${y}`, 'carte--cote cp-cases');
export const grand = (e) => `<span class="grand">${e}</span>`;
// Des cases reliées par des flèches ; html : ce qui est déjà écrit
export const suite = (cases) => `<ol class="fleches cp-cases">${cases.map((x) => `<li>${x}</li>`).join('')}</ol>`;
// Trois dessins, une case sous chacun
export const plateau = (l) => `<ol class="plateau cp-cases">${l.map(([e, nom], i) => `<li>${grand(e)}<small>${nom}</small>${kase(i)}</li>`).join('')}</ol>`;
// Une bonne réponse parmi plusieurs : [clé, ce qui est écrit dessus]
export const choix = (goal, stage, bon, faux, aide, good, plus = {}) => ({
  say: '', goal, stage, answer: bon[0], good: { html: good }, hint: (k) => ({ html: typeof aide === 'string' ? aide : aide(k) }), layout: 'one',
  options: shuffle([bon, ...faux]).map((o) => ({ key: o[0], html: o[1] || o[0], correct: o === bon })), ...plus,
});
// Une question de cours : [question, dessin, bonne réponse, autres réponses, indice, explication]
export const cours = ([goal, dessin, bon, faux, aide, good]) => choix(goal, carte(dessin.startsWith('<') ? dessin : grand(dessin)), [bon], faux.map((x) => [x]), aide, good);
export const animaux = (l) => `<div class="mare">${l.map(([part, e, nom]) => `<button data-part="${part}">${grand(e)}<small>${nom}</small></button>`).join('')}</div>`;
export const toucher = (goal, consigne, stage, answer, hint, good, tous) => ({ say: '', touch: true, tous, goal, consigne, stage, answer, hint, good: { html: good } });

// ---------- Naître et grandir ----------

// Une vie à remettre dans l'ordre, en entier ou avec quelques étapes déjà posées. etapes : [clé, dessin, nom, indice]
function vie(de, etapes, trous, good) {
  const order = trous.map((i) => etapes[i][0]), poses = etapes.map(([, x, nom], i) => (trous.includes(i) ? kase(trous.indexOf(i)) : `<span class="pose">${image(x, nom)}</span>`));
  return {
    ...question(trous.length < etapes.length ? `Complète la vie ${de}.` : `Remets dans l'ordre la vie ${de}.`, suite(poses), order,
      shuffle(trous.map((i) => ({ key: etapes[i][0], html: image(etapes[i][1], etapes[i][2]) }))), trous.map((i) => etapes[i][3]), good),
    images: true, layout: trous.length % 2 ? 'three' : undefined,
  };
}
// Toutes les étapes, ou trois seulement
const manque = (n) => (Math.random() < 0.4 ? [...Array(n).keys()] : shuffle([...Array(n).keys()]).slice(0, 3).sort());

const PLANTES = [['d\'un plant de tomate', plante('#ffd23f', ['#e5473d', 11, 11])], ['d\'un plant d\'aubergine', plante('#b98be0', ['#5b3580', 8, 14])],
  ['d\'un plant de poivron', plante('#ffffff', ['#f2a51f', 10, 13])], ['d\'un plant de haricot', plante('#f6c6de', ['#6cae3e', 4.5, 16])]];
export function graine(pioche = []) {
  const [de, P] = tire(pioche, PLANTES);
  return vie(de, [
    ['graine', P.graine, 'la graine', 'Tout commence sous la terre.'],
    ['germe', P.germe, 'le germe', 'La graine se réveille : une petite racine et une petite tige sortent.'],
    ['plante', P.plante, 'la plante', 'La plante fait des feuilles avant de fleurir.'],
    ['fleur', P.fleur, 'la fleur', 'La fleur vient juste avant le fruit.'],
    ['fruit', P.fruit, 'le fruit', 'Le fruit vient en dernier, à la place de la fleur.'],
  ], manque(5), 'La fleur devient un <b>fruit</b>. Il contient des <b>graines</b>, et tout recommence !');
}

const VIES = [
  ['de la grenouille', [['oeufs', GRENOUILLE.oeufs, 'les œufs', 'La grenouille pond dans l\'eau.'], ['tetard', GRENOUILLE.tetard, 'le têtard', 'En sortant de l\'œuf, il a une queue et pas de pattes.'],
    ['pattes', GRENOUILLE.pattes, 'les pattes poussent', 'Les pattes arrière poussent, et la queue est encore là.'], ['grenouille', GRENOUILLE.grenouille, 'la grenouille', 'Adulte, elle n\'a plus de queue.']],
  'Le <b>têtard</b> est une larve. Il change de forme pour devenir adulte : c\'est la <b>métamorphose</b>.'],
  ['du papillon', [['oeufs', PAPILLON.oeufs, 'les œufs', 'Le papillon pond sur une feuille.'], ['chenille', '🐛', 'la chenille', 'En sortant de l\'œuf, elle mange beaucoup de feuilles.'],
    ['chrysalide', PAPILLON.chrysalide, 'la chrysalide', 'La chenille s\'enferme et ne bouge plus.'], ['papillon', '🦋', 'le papillon', 'Il sort de la chrysalide avec ses ailes.']],
  'La <b>chenille</b> est une larve. Elle change de forme pour devenir adulte : c\'est la <b>métamorphose</b>.'],
  ['de la poule', [['oeuf', '🥚', 'l\'œuf', 'La poule pond, puis elle couve.'], ['eclosion', '🐣', 'l\'œuf éclot', 'Le petit casse sa coquille.'],
    ['poussin', '🐥', 'le poussin', 'Il est sorti de sa coquille, mais il est encore tout petit.'], ['poule', '🐔', 'la poule', 'Elle est adulte : elle peut pondre à son tour.']],
  'Le poussin a déjà un bec, deux pattes et deux ailes : il grandit <b>sans métamorphose</b>.'],
];
function oeuf(pioche = []) {
  const [de, etapes, good] = tire(pioche, VIES);
  return vie(de, etapes, manque(4), good);
}

// [clé, dessin de l'adulte, l'adulte, le petit, un indice, le dessin du petit]. Les trois premiers sont des larves : ils se métamorphosent
const PETITS = [
  ['papillon', '🦋', 'un papillon', 'la chenille', 'Elle s\'enferme dans une chrysalide, puis elle en sort avec quatre grandes ailes.', '🐛'], ['grenouille', GRENOUILLE.grenouille, 'une grenouille', 'le têtard', 'Il vit dans l\'eau, ses pattes vont pousser et sa queue va disparaître.', GRENOUILLE.tetard],
  ['mouche', '🪰', 'une mouche', 'l\'asticot', 'C\'est une petite larve blanche. Un jour, elle aura deux ailes et fera « bzz ».'],
  ['poule', '🐔', 'une poule', 'le poussin', 'Il a déjà des plumes, deux pattes et un bec. Il picore des graines.', '🐥'], ['mouton', '🐑', 'un mouton', 'l\'agneau', 'Il bêle, et sa laine est toute douce.'], ['sanglier', '🐗', 'un sanglier', 'le marcassin', 'Il a des rayures, et il vit en forêt. Il fouille la terre avec son groin.'],
  ['cheval', '🐎', 'un cheval', 'le poulain', 'Il galope, et il a une crinière.'], ['cerf', '🦌', 'un cerf', 'le faon', 'Il vit en forêt, et il aura de grands bois sur la tête.'], ['loup', '🐺', 'un loup', 'le louveteau', 'Regarde le début de son nom.'], ['canard', '🦆', 'un canard', 'le caneton', 'Il nage très vite après sa naissance, derrière sa mère.'],
  ['chevre', '🐐', 'une chèvre', 'le chevreau', 'Il aime grimper. Un jour, il aura deux cornes et une barbichette.'], ['lapin', '🐇', 'un lapin', 'le lapereau', 'Regarde le début de son nom.'], ['aigle', '🦅', 'un aigle', 'l\'aiglon', 'Regarde le début de son nom.'],
];
export function deviendra(pioche = []) {
  const p = tire(pioche, PETITS), [k, , adulte, petit, aide, dessin] = p, larve = PETITS.indexOf(p) < 3, options = shuffle([p, ...autres(PETITS, p, 3)]);
  return {
    ...question(`Que deviendra ${b(petit)} ?`, devient(dessin ? grand(dessin) : `<strong>${petit}</strong>`, kase(0)), [k], options.map(([x, e, nom]) => ({ key: x, html: image(e, nom) })),
      [aide],
      `${maj(petit)} devient ${b(adulte)}, ${larve ? 'en changeant de forme : c\'est une <b>métamorphose</b>.' : 'sans changer de forme : il n\'y a pas de métamorphose.'}`),
    images: true,
  };
}

// ---------- Qui mange qui ? ----------

const REGIMES = { herbivore: 'des <b>végétaux</b> seulement', carnivore: 'des <b>animaux</b> seulement', omnivore: 'des végétaux <b>et</b> des animaux' };
const MENUS = [
  ['la vache', '🐄', 'herbivore', ['🌿', 'herbe'], ['🌾', 'foin'], ['🌽', 'maïs']],
  ['le lapin', '🐇', 'herbivore', ['🥕', 'carottes'], ['☘️', 'trèfle'], ['🥬', 'salade']],
  ['le koala', '🐨', 'herbivore', ['🍃', 'feuilles'], ['🌿', 'jeunes pousses']],
  ['l\'éléphant', '🐘', 'herbivore', ['🌿', 'herbe'], ['🍃', 'feuilles'], ['🍌', 'fruits']],
  ['le loup', '🐺', 'carnivore', ['🐗', 'sangliers'], ['🦌', 'cerfs'], ['🐇', 'lapins']],
  ['la chouette', '🦉', 'carnivore', ['🐁', 'souris'], ['🐸', 'grenouilles'], ['🐦', 'petits oiseaux']],
  ['la grenouille', '🐸', 'carnivore', ['🪰', 'mouches'], ['🪱', 'vers'], ['🐌', 'escargots']],
  ['le lion', '🦁', 'carnivore', ['🦓', 'zèbres'], ['🐃', 'buffles']],
  ['le renard', '🦊', 'omnivore', ['🐁', 'souris'], ['🍇', 'fruits'], ['🪱', 'vers']],
  ['le sanglier', '🐗', 'omnivore', ['🌰', 'glands'], ['🪱', 'vers'], ['🌽', 'maïs']],
  ['l\'ours brun', '🐻', 'omnivore', ['🐟', 'poissons'], ['🫐', 'baies'], ['🌿', 'herbe']],
  ['la poule', '🐔', 'omnivore', ['🌾', 'graines'], ['🪱', 'vers'], ['🐌', 'escargots']],
];
export function menu(pioche = []) {
  const [nom, e, regime, ...plats] = tire(pioche, MENUS);
  return choix(`Voici ce que mange ${b(nom)}. C'est un animal…`, carte(`${grand(e)}<p>${plats.map(([x, y]) => `<span>${x}<small>${y}</small></span>`).join('')}</p>`, 'carte--menu'),
    [regime], Object.keys(REGIMES).filter((x) => x !== regime).map((x) => [x]), (k) => `Un animal ${k} mange ${REGIMES[k]}. Regarde bien son menu.`,
    `${maj(nom)} mange ${REGIMES[regime]} : c'est un animal ${b(regime)}.`);
}

// [clé, dessin, avec l'article]
export const N = Object.fromEntries([['herbe', '🌿', 'l\'herbe'], ['feuille', '🍃', 'la feuille'], ['salade', '🥬', 'la salade'], ['ble', '🌾', 'le blé'], ['fleur', '🌸', 'la fleur'], ['gland', '🌰', 'le gland'],
  ['criquet', '🦗', 'le criquet'], ['grenouille', '🐸', 'la grenouille'], ['serpent', '🐍', 'le serpent'], ['chenille', '🐛', 'la chenille'], ['oiseau', '🐦', 'l\'oiseau'], ['aigle', '🦅', 'l\'aigle'], ['lapin', '🐇', 'le lapin'], ['renard', '🦊', 'le renard'],
  ['souris', '🐁', 'la souris'], ['chouette', '🦉', 'la chouette'], ['escargot', '🐌', 'l\'escargot'], ['herisson', '🦔', 'le hérisson'], ['blaireau', '🦡', 'le blaireau'], ['papillon', '🦋', 'le papillon'], ['araignee', '🕷️', 'l\'araignée'],
  ['sanglier', '🐗', 'le sanglier'], ['loup', '🐺', 'le loup'], ['zebre', '🦓', 'le zèbre'], ['lion', '🦁', 'le lion']].map((x) => [x[0], x]));
const CHAINES = ['herbe criquet grenouille serpent', 'feuille chenille oiseau aigle', 'herbe lapin renard', 'ble souris chouette', 'salade escargot herisson blaireau', 'fleur papillon araignee oiseau', 'gland sanglier loup', 'herbe zebre lion', 'feuille escargot oiseau aigle', 'ble souris serpent aigle']
  .map((l) => l.split(' ').map((k) => N[k]));
const sansArticle = (t) => t.replace(/^(l'|la |le )/, '');
function chaine(pioche = []) {
  const c = tire(pioche, CHAINES);
  return {
    ...question('Construis la chaîne alimentaire.', `${suite(c.map((_, i) => kase(i)))}<p class="legende"><i>➜</i> veut dire « est mangé par »</p>`, c.map(([k]) => k), shuffle(c).map(([k, e, nom]) => ({ key: k, html: image(e, sansArticle(nom)) })),
      c.map((_, i) => (i ? `Qui mange ${b(c[i - 1][2])} ?` : 'Une chaîne commence presque toujours par un <b>végétal</b>.')),
      `${c.slice(1).map(([, , nom], i) => `${maj(nom)} mange ${c[i][2]}.`).join(' ')}`),
    images: true, layout: c.length === 3 ? 'three' : 'quatre', variante: c.map(([k]) => k).join(),
  };
}

// [clé, dessin, « les », « de »] : que se passe-t-il si l'un disparaît ?
const TOUS = [[['🌿', 'l\'herbe', 'd\'herbe'], ['🐇', 'les lapins', 'de lapins'], ['🦊', 'les renards', 'de renards']], [['🌾', 'le blé', 'de blé'], ['🐁', 'les souris', 'de souris'], ['🦉', 'les chouettes', 'de chouettes']],
  [['🍃', 'les feuilles', 'de feuilles'], ['🐛', 'les chenilles', 'de chenilles'], ['🐦', 'les oiseaux', 'd\'oiseaux']], [['🌿', 'l\'herbe', 'd\'herbe'], ['🦓', 'les zèbres', 'de zèbres'], ['🦁', 'les lions', 'de lions']]];
function disparait(pioche = []) {
  const [c, i, j] = tire(pioche, TOUS.flatMap((t) => [[0, 1], [1, 0], [1, 2], [2, 1]].map(([x, y]) => [t, x, y]))), parti = c[i], reste = c[j], plus = i > j;
  const phrase = (k) => ({ plus: `il y aurait <b>plus</b> ${reste[2]}`, moins: `il y aurait <b>moins</b> ${reste[2]}`, pareil: 'rien ne changerait' })[k], rep = (k) => [k, `<span>${phrase(k)}</span>`];
  return choix(`S'il n'y avait plus ${b(parti[2])} dans cette chaîne…`, suite(c.map((x) => `<span class="pose ${x === parti ? 'est-parti' : ''}">${image(x[0], sansArticle(x[1].replace('les ', '')))}</span>`)) + '<p class="legende"><i>➜</i> veut dire « est mangé par »</p>',
    rep(plus ? 'plus' : 'moins'), [rep(plus ? 'moins' : 'plus'), rep('pareil')],
    plus ? `Qui mange ${b(reste[1])} ? Et sans eux ?` : `Que mangent ${b(reste[1])} ? Et s'il n'y en a plus ?`,
    `Sans ${parti[1]} ${plus ? `pour en manger, ${phrase('plus')}` : `à manger, ${phrase('moins')}`}. Dans une chaîne, <b>tout est lié</b>.`);
}

// ---------- Nager, voler, ramper ----------

// [dessin, nom, comment il se déplace]
const A = {
  chauve: ['🦇', 'la chauve-souris', 'vole : la peau de ses ailes est tendue entre ses doigts'], papillon: ['🦋', 'le papillon', 'vole avec ses quatre ailes'], chouette: ['🦉', 'la chouette', 'vole sans bruit'], abeille: ['🐝', 'l\'abeille', 'vole de fleur en fleur'], aigle: ['🦅', 'l\'aigle', 'vole avec ses grandes ailes'],
  poisson: ['🐟', 'le poisson', 'nage avec ses nageoires'], manchot: ['🐧', 'le manchot', 'ne vole pas : ses ailes lui servent à nager'], dauphin: ['🐬', 'le dauphin', 'nage avec ses nageoires'], requin: ['🦈', 'le requin', 'nage avec ses nageoires'], baleine: ['🐋', 'la baleine', 'nage avec ses nageoires'],
  serpent: ['🐍', 'le serpent', 'n\'a pas de pattes : il rampe'], escargot: ['🐌', 'l\'escargot', 'rampe sur son pied tout plat'], ver: ['🪱', 'le ver de terre', 'n\'a pas de pattes : il rampe'],
  kangourou: ['🦘', 'le kangourou', 'saute avec ses longues pattes arrière'], grenouille: ['🐸', 'la grenouille', 'saute avec ses longues pattes arrière'], lapin: ['🐇', 'le lapin', 'saute avec ses pattes arrière'], elephant: ['🐘', 'l\'éléphant', 'marche sur quatre grosses pattes'],
};
const FACONS = [
  ['volent', ['chauve', 'papillon', 'chouette', 'abeille', 'aigle'], ['manchot', 'manchot', 'poisson', 'serpent', 'escargot', 'kangourou', 'ver', 'lapin'], 'Pour voler, il faut des <b>ailes</b> assez grandes. Une aile qui sert de nageoire, comme celle du <b>manchot</b>, ne suffit pas !'],
  ['nagent', ['poisson', 'manchot', 'dauphin', 'requin', 'baleine'], ['papillon', 'escargot', 'abeille', 'chouette', 'ver', 'aigle'], 'Des <b>nageoires</b>, ou des ailes toutes plates : c\'est parfait pour pousser l\'eau.'],
  ['rampent', ['serpent', 'escargot', 'ver'], ['papillon', 'poisson', 'kangourou', 'aigle', 'lapin', 'elephant'], 'Ils n\'ont <b>pas de pattes</b> : ils avancent le ventre contre le sol.'],
  ['sautent', ['kangourou', 'grenouille', 'lapin'], ['escargot', 'ver', 'serpent', 'elephant', 'abeille', 'manchot'], 'De longues <b>pattes arrière</b> repliées, qui se détendent comme un ressort.'],
];
function deplacer(pioche = []) {
  const [verbe, oui, non, good] = tire(pioche, FACONS), bons = shuffle(oui).slice(0, 3), faux = [...new Set(shuffle(non))].slice(0, 3);
  return toucher(`Touche les ${b(3)} animaux qui ${b(verbe)}.`, 'Touche les dessins.', animaux(shuffle([...bons.map((k) => ['oui', ...A[k]]), ...faux.map((k) => [k, ...A[k]])])), 'oui',
    (k) => ({ html: `${b(maj(A[k][1]))} ${A[k][2]}.` }), good, true);
}

const ORGANES = [
  ['🦆', 'Le canard a des <b>pattes palmées</b>.', 'à nager', 'voler sauter grimper', 'Entre ses doigts, il y a de la peau : ça pousse l\'eau comme une rame.'],
  ['🐧', 'Le manchot a des <b>ailes courtes et plates</b>.', 'à nager', 'voler grimper creuser', 'Elles sont trop petites pour le porter dans les airs. Il vit au bord de la mer.'],
  ['🐬', 'Le dauphin a une <b>queue toute plate</b>.', 'à nager', 'voler sauter creuser', 'Il la bat de haut en bas dans l\'eau.'],
  ['🦅', 'L\'aigle a de <b>très grandes ailes</b>.', 'à voler', 'nager creuser grimper', 'Elles le portent sur l\'air.'],
  ['🦇', 'La chauve-souris a de la <b>peau tendue entre les doigts</b>.', 'à voler', 'nager creuser sauter', 'Ces mains-là sont devenues des ailes.'],
  ['🦘', 'Le kangourou a de <b>longues pattes arrière</b>.', 'à sauter', 'nager voler grimper', 'Elles se détendent d\'un coup, comme un ressort.'],
  ['🦗', 'Le criquet a de <b>grandes pattes repliées</b>.', 'à sauter', 'nager creuser ramper', 'Elles se détendent d\'un coup, comme un ressort.'],
  ['🐒', 'Le singe a de <b>longs bras</b> et des <b>mains</b>.', 'à grimper', 'nager voler creuser', 'Il attrape les branches.'],
  ['🐿️', 'L\'écureuil a des <b>griffes fines et pointues</b>.', 'à grimper', 'nager voler ramper', 'Elles s\'accrochent à l\'écorce des arbres.'],
  ['🦡', 'Le blaireau a de <b>fortes griffes</b>.', 'à creuser', 'nager voler sauter', 'Il vit dans un terrier, sous la terre.'],
];
const MILIEUX = [['dans l\'eau', [['🐟', 'des nageoires'], ['🐬', 'une queue plate'], ['🦈', 'des nageoires']]], ['dans l\'air', [['🦅', 'de grandes ailes'], ['🦋', 'quatre ailes'], ['🐝', 'des ailes fines']]], ['sur la terre', [['🐎', 'quatre sabots'], ['🐘', 'de grosses pattes'], ['🦌', 'des pattes fines']]]];
function organe(pioche = []) {
  if (Math.random() < 0.3) {
    const l = shuffle(MILIEUX).map(([ou, x]) => [ou, pick(x)]);
    return { ...question('Où se déplacent-ils ? Regarde leur corps.', plateau(l.map(([, x]) => x)), l.map(([ou]) => ou), shuffle(l).map(([ou]) => ({ key: ou, html: ou })),
      l.map(([, [, avec]]) => `Il a ${b(avec)}. Où est-ce utile ?`), 'Les <b>nageoires</b> poussent l\'eau, les <b>ailes</b> poussent l\'air, les <b>pattes</b> portent le corps sur le sol.'), layout: 'three' };
  }
  const [e, a, bon, faux, aide] = tire(pioche, ORGANES);
  return { ...choix(`${a} À quoi ça lui sert ?`, carte(grand(e)), [bon], faux.split(' ').map((x) => [`à ${x}`]), aide, `${aide} Ça lui sert ${b(bon)}.`), layout: undefined };
}

// ---------- Mon corps en action ----------

const MUSCLES = [
  ['Je <b>plie</b> le bras. Quel muscle se raccourcit et gonfle ?', BRAS, 'le biceps', ['le triceps'], 'Plie ton bras et pose ta main dessus : tu sens une boule sur le <b>devant</b>.', 'Le <b>biceps</b> se raccourcit et plie le bras.'],
  ['Je <b>tends</b> le bras. Quel muscle se raccourcit ?', BRAS, 'le triceps', ['le biceps'], 'Le biceps sert à plier. Pour tendre, c\'est l\'autre, <b>derrière</b> le bras.', 'Le <b>triceps</b> se raccourcit et tend le bras.'],
  ['Je <b>plie</b> le bras. Que fait le <b>triceps</b> ?', BRAS, 'il s\'allonge', ['il se raccourcit', 'il disparaît'], 'Quand un muscle se raccourcit, l\'autre fait le contraire.', 'Le biceps se raccourcit, et le <b>triceps s\'allonge</b>.'],
  ['Je <b>tends</b> le bras. Que fait le <b>biceps</b> ?', BRAS, 'il s\'allonge', ['il se raccourcit', 'il disparaît'], 'C\'est le triceps qui se raccourcit. L\'autre fait le contraire.', 'Le triceps se raccourcit, et le <b>biceps s\'allonge</b>.'],
  ['Où se plie la jambe, en son milieu ?', '🦵', 'au genou', ['au coude', 'à la cheville', 'au poignet'], 'Assieds-toi et regarde : ta jambe se plie à un seul endroit.', 'Le <b>genou</b> est une articulation : deux os peuvent y bouger.'],
  ['Où le pied tourne-t-il ?', '🦶', 'à la cheville', ['au genou', 'à l\'épaule', 'au poignet'], 'C\'est juste au-dessus du pied.', 'La <b>cheville</b> est une articulation : elle relie la jambe et le pied.'],
  ['Où la main tourne-t-elle ?', '✋', 'au poignet', ['au coude', 'à l\'épaule', 'à la cheville'], 'C\'est là qu\'on met une montre.', 'Le <b>poignet</b> est une articulation : il relie l\'avant-bras et la main.'],
  ['Qu\'est-ce qui tire sur les os pour les faire bouger ?', '🦴', 'les muscles', ['les cheveux', 'les dents', 'la peau'], 'Ils se raccourcissent et ils gonflent.', 'Les <b>muscles</b> tirent sur les os. Sans eux, le squelette ne bouge pas.'],
  ['Quels os protègent le cerveau ?', '🧠', 'les os du crâne', ['les côtes', 'les os du bras'], 'Tapote doucement ta tête : c\'est dur !', 'Le <b>crâne</b> protège le cerveau comme un casque.'],
  ['Quels os protègent le cœur et les poumons ?', '🫁', 'les côtes', ['les os du crâne', 'les os de la jambe'], 'Pose tes mains sur les côtés de ta poitrine.', 'Les <b>côtes</b> forment une cage autour du cœur et des poumons.'],
];
const muscle = (pioche = []) => cours(tire(pioche, MUSCLES));

// Les battements par minute d'un enfant, en gros
const EFFORTS = [[70, 'Au repos, le cœur bat <b>lentement</b>.', [['😴', 'il dort'], ['📖', 'il lit'], ['🛋️', 'il se repose']]], [100, 'Pour un petit effort, le cœur accélère <b>un peu</b>.', [['🚶', 'il marche'], ['🧹', 'il balaie']]], [150, 'Gros effort : c\'est là que le cœur bat le <b>plus vite</b>.', [['🏃', 'il court'], ['🏊', 'il nage vite'], ['🚴', 'il pédale fort']]]];
const COEUR = [
  ['À quoi sert le cœur ?', '🫀', 'à envoyer le sang partout', ['à digérer', 'à respirer'], 'Il pompe sans jamais s\'arrêter.', 'Le cœur est une <b>pompe</b> : il envoie le sang dans tout le corps.'],
  ['Où peux-tu sentir ton cœur battre avec deux doigts ?', '✌️', 'au poignet', ['au coude', 'au genou'], 'C\'est ce que fait le médecin avec sa montre.', 'Au <b>poignet</b>, on sent le sang qui pousse : c\'est le <b>pouls</b>.'],
  ['Tu as couru, puis tu t\'assieds. Ton cœur…', '🪑', 'ralentit', ['accélère encore', 's\'arrête'], 'Tes muscles ont moins besoin d\'air.', 'Au repos, le cœur <b>ralentit</b> petit à petit.'],
  ['Quand tu cours, ta respiration…', '🏃', 'accélère', ['ralentit', 'ne change pas'], 'Pense à la fin d\'une course : tu es essoufflé.', 'Les muscles ont besoin de plus d\'air : on respire <b>plus vite</b>, et le cœur accélère aussi.'],
  ['Où va l\'air que tu respires ?', '🌬️', 'dans les poumons', ['dans l\'estomac', 'dans le cerveau'], 'Respire fort : ta poitrine gonfle.', 'L\'air remplit les <b>poumons</b>, puis il ressort.'],
];
function coeur(pioche = []) {
  if (Math.random() < 0.35) return cours(tire(pioche, COEUR));
  const l = shuffle(EFFORTS).map(([n, aide, x]) => [n, aide, pick(x)]);
  return { ...question('Combien de battements du cœur en une minute ?', plateau(l.map(([, , x]) => x)), l.map(([n]) => n), [70, 100, 150].map((n) => ({ key: String(n), html: `💗 ${n}` })), l.map(([, aide]) => aide),
    'Quand on bouge, les muscles ont besoin de plus d\'air et d\'énergie : le cœur bat <b>plus vite</b>.'), layout: 'three' };
}

const HABITUDES = [[['🪥', 'se brosser les dents'], ['💧', 'boire de l\'eau'], ['😴', 'dormir assez'], ['🧼', 'se laver les mains'], ['🥦', 'manger des légumes'], ['🚲', 'bouger chaque jour'], ['🍎', 'manger des fruits']],
  [['🍬', 'bonbons toute la journée'], ['📱', 'écran avant de dormir'], ['🥤', 'soda à chaque repas'], ['🛋️', 'rester assis tout le jour'], ['🍟', 'frites tous les jours'], ['🌙', 'se coucher très tard']]];
const POURQUOI = { '🍬': 'Le sucre abîme les dents. Un bonbon de temps en temps, oui, mais pas toute la journée.', '📱': 'La lumière de l\'écran empêche de bien s\'endormir.', '🥤': 'Un soda est très sucré. Quand on a soif, la bonne boisson, c\'est l\'eau.', '🛋️': 'Le corps a besoin de bouger pour rester en forme.', '🍟': 'Les frites sont très grasses. C\'est bon parfois, mais pas tous les jours.', '🌙': 'À ton âge, il faut dormir environ 10 heures.' };
const SANTE = [
  ['Combien de fois par jour se brosse-t-on les dents ?', '🪥', '2 fois', ['jamais', 'une fois par semaine'], 'Le matin, et…', '<b>2 fois</b> par jour, le matin et le soir, pendant 2 minutes.'],
  ['Combien d\'heures faut-il dormir à ton âge ?', '😴', 'environ 10 heures', ['environ 5 heures', 'environ 2 heures'], 'Un enfant dort plus longtemps qu\'un adulte.', 'Environ <b>10 heures</b> : c\'est en dormant qu\'on grandit et qu\'on retient ses leçons.'],
  ['Quelle boisson est la meilleure pour le corps ?', '🥛', 'l\'eau', ['le soda', 'le sirop'], 'Elle n\'a pas de sucre du tout.', 'L\'<b>eau</b> suffit au corps. On peut en boire autant qu\'on veut.'],
  ['Pourquoi se laver les mains avant de manger ?', '🧼', 'pour enlever les microbes', ['pour avoir moins faim', 'pour avoir chaud'], 'Ils sont trop petits pour qu\'on les voie.', 'Le savon enlève les <b>microbes</b>, qui peuvent rendre malade.'],
];
export function habitude(pioche = []) {
  if (Math.random() < 0.35) return cours(tire(pioche, SANTE));
  const [oui, non] = HABITUDES.map((l) => shuffle(l).slice(0, 3));
  return toucher(`Touche les ${b(3)} bonnes habitudes.`, 'Touche les dessins.', animaux(shuffle([...oui.map((x) => ['oui', ...x]), ...non.map((x) => [x[0], ...x])])), 'oui',
    (k) => ({ html: POURQUOI[k] }), 'Bien manger, boire de l\'eau, bouger, dormir et se laver : le corps reste <b>en forme</b>.', true);
}

// ---------- Solide, liquide, gaz ----------

const VERBES = { fond: ['elle fond', 'La glace devient liquide : elle <b>fond</b>. L\'eau passe de solide à liquide.'], gele: ['elle gèle', 'L\'eau devient de la glace : elle <b>gèle</b>. Elle passe de liquide à solide.'], evapore: ['elle s\'évapore', 'L\'eau n\'a pas disparu : elle est partie dans l\'air, en <b>gaz</b> qu\'on ne voit pas. Elle s\'est évaporée.'] };
const AIDES = { fond: 'Avant, c\'est <b>solide</b>. Après, c\'est <b>liquide</b>.', gele: 'Avant, c\'est <b>liquide</b>. Après, c\'est <b>solide</b>.', evapore: 'On ne voit plus d\'eau. Où est-elle passée ?' };
const CHANGEMENTS = [
  ['On sort ce verre du congélateur.', EAU.glace, EAU.liquide, 'fond'], ['On met ce verre au congélateur.', EAU.liquide, EAU.glace, 'gele'], ['On oublie ce verre au soleil plusieurs jours.', EAU.liquide, EAU.vide, 'evapore'],
  ['Il fait doux, le bonhomme de neige disparaît.', '⛄', '💧', 'fond'], ['Je garde un glaçon dans ma main.', '🧊', '💧', 'fond'], ['En hiver, des gouttes pendent du toit.', '💧', '🧊', 'gele'],
  ['Il fait très froid, la mare devient dure.', '💧', '🧊', 'gele'], ['Le tee-shirt mouillé sèche au soleil.', '💦', '👕', 'evapore'], ['Après la pluie, le soleil sèche la flaque.', '💦', '☀️', 'evapore'],
];
const DEGRES = [
  ['À quelle température l\'eau gèle-t-elle ?', '🌡️', '0 °C', ['20 °C', '100 °C'], '20 °C, c\'est la température d\'une chambre.', 'L\'eau gèle à <b>0 °C</b>. Plus froid que ça, elle reste en glace.'],
  ['À quelle température l\'eau bout-elle ?', '🫖', '100 °C', ['0 °C', '20 °C'], 'L\'eau qui bout est très, très chaude.', 'L\'eau bout à <b>100 °C</b>. Attention, ça brûle !'],
];
function eau(pioche = []) {
  if (!pioche.length) pioche.push(...shuffle([...CHANGEMENTS, ...DEGRES]));
  const x = pioche.pop();
  if (DEGRES.includes(x)) return cours(x);
  const [goal, avant, apres, k] = x, dessin = (y) => (y.startsWith('<') ? y : grand(y));
  return choix(`${goal} Que fait l'eau ?`, devient(dessin(avant), dessin(apres)), [k, VERBES[k][0]], Object.keys(VERBES).filter((y) => y !== k).map((y) => [y, VERBES[y][0]]), AIDES[k], VERBES[k][1]);
}

const ETATS = [
  ['solide', 'On peut l\'attraper, et il garde sa forme.', [['🧊', 'le glaçon'], ['🪨', 'le caillou'], ['🔑', 'la clé'], ['🪵', 'la bûche'], ['🥄', 'la cuillère']]],
  ['liquide', 'Ça coule, et ça prend la forme du récipient.', [['🥛', 'le lait'], ['💧', 'l\'eau'], ['🧃', 'le jus de fruits'], ['🌧️', 'la pluie']]],
  ['gaz', 'C\'est de l\'air : on ne le voit pas, et il occupe toute la place.', [['🎈', 'l\'air du ballon'], ['🌬️', 'le vent'], ['🫧', 'l\'air de la bulle'], ['🚲', 'l\'air du pneu']]],
];
function etat() {
  const l = shuffle(ETATS).map(([k, aide, x]) => [k, aide, pick(x)]);
  return { ...question('Solide, liquide ou gaz ?', plateau(l.map(([, , x]) => x)), l.map(([k]) => k), ETATS.map(([k]) => ({ key: k, html: k })), l.map(([, aide]) => aide),
    'Un <b>solide</b> garde sa forme. Un <b>liquide</b> coule. Un <b>gaz</b> occupe toute la place.'), layout: 'three' };
}

const AIR = [
  ['Un papier est coincé au fond du verre. On plonge le verre dans l\'eau. Le papier…', `<div class="carte--cote">${PAPIER.join('<i>➜</i>')}</div>`, 'reste sec', ['est mouillé'], 'Le verre a l\'air vide, mais il est plein… d\'<b>air</b> !', 'L\'<b>air</b> occupe la place : l\'eau ne peut pas monter jusqu\'au papier.'],
  ['Qu\'y a-t-il dans un verre « vide » ?', EAU.vide, 'de l\'air', ['rien du tout', 'de l\'eau'], 'On ne le voit pas, mais il est partout autour de nous.', 'Le verre est plein d\'<b>air</b>. On ne le voit pas, mais il est là.'],
  ['Qu\'est-ce qui gonfle le ballon ?', '🎈', 'de l\'air', ['de l\'eau', 'rien du tout'], 'D\'où vient ton souffle ?', 'On y met de l\'<b>air</b>, et il occupe toute la place.'],
  ['On plonge une bouteille « vide » dans l\'eau. Que sont les bulles qui sortent ?', '🫧', 'de l\'air', ['du savon', 'de la glace'], 'L\'eau entre, et quelque chose doit sortir.', 'L\'eau prend la place de l\'<b>air</b>, qui remonte en bulles.'],
  ['Qu\'est-ce qui fait monter le cerf-volant ?', '🪁', 'le vent', ['le soleil', 'les nuages'], 'Sans lui, le cerf-volant retombe.', 'Le <b>vent</b>, c\'est de l\'air qui bouge. Il pousse les objets.'],
  ['Qu\'est-ce qui pousse le voilier ?', '⛵', 'le vent', ['la lumière', 'les poissons'], 'Regarde sa grande voile.', 'Le <b>vent</b>, c\'est de l\'air qui bouge. Il pousse dans la voile.'],
  ['Pourquoi le parachute descend-il doucement ?', '🪂', 'l\'air le retient', ['il est trop léger', 'le ciel est mou'], 'Quand tu cours avec un grand carton, que sens-tu ?', 'La grande toile appuie sur l\'<b>air</b>, qui la freine.'],
  ['Que respire le plongeur sous l\'eau ?', '🤿', 'l\'air de sa bouteille', ['de l\'eau', 'rien du tout'], 'Un être humain ne peut pas respirer l\'eau.', 'Il emporte de l\'<b>air</b>, serré dans une bouteille.'],
  ['On bouche une pompe à vélo et on appuie. Pourquoi ça résiste ?', '🚲', 'il y a de l\'air dedans', ['elle est en métal', 'elle est vide'], 'L\'air ne peut plus sortir.', 'L\'<b>air</b> occupe la place : on peut le serrer un peu, pas le faire disparaître.'],
  ['Comment sait-on que l\'air existe ?', '🍃', 'on le sent quand il bouge', ['on le voit', 'on ne peut pas le savoir'], 'Agite ta main devant ton visage.', 'L\'air est <b>invisible</b>, mais on le sent, et il fait bouger les feuilles.'],
];
const air = (pioche = []) => cours(tire(pioche, AIR));

// ---------- La lampe s'allume ----------

// Un circuit fermé, et deux qui ne marchent pas ; l'indice dit pourquoi
const OUVERTS = {
  droite: [{ droite: true }, 'Le fil rouge est <b>coupé</b> : l\'électricité ne passe pas.'], gauche: [{ gauche: true }, 'Le fil bleu est <b>coupé</b> : l\'électricité ne passe pas.'],
  meme: [{ meme: true }, 'Les deux fils partent de la même borne, le <b>+</b> : rien n\'arrive au −.'], inter: [{ inter: 'ouvert' }, 'L\'interrupteur est <b>ouvert</b> : il y a un trou dans le circuit.'],
};
export function allumee() {
  const bon = pick([{}, { inter: 'ferme' }]), l = shuffle([['ferme', bon], ...shuffle(Object.keys(OUVERTS)).slice(0, 2).map((k) => [k, OUVERTS[k][0]])]);
  return toucher(`Touche le circuit où la lampe ${b('s\'allume')}.`, 'Touche un circuit.', `<div class="circuits">${l.map(([k, o], i) => `<button data-part="${k}" aria-label="Circuit ${i + 1}">${circuit(o)}</button>`).join('')}</div>`, 'ferme',
    (k) => ({ html: OUVERTS[k][1] }), 'Le circuit est <b>fermé</b> : l\'électricité fait le tour, d\'une borne de la pile à l\'autre.');
}

const METAL = [['🔑', 'la clé en métal'], ['🥄', 'la cuillère en métal'], ['📎', 'le trombone en métal'], ['🪙', 'la pièce de monnaie'], ['🍴', 'les couverts en métal'], ['🔩', 'le boulon en acier']];
const ISOLANTS = [['📏', 'la règle en plastique'], ['🧶', 'la laine'], ['📄', 'le papier'], ['🪵', 'le bois sec'], ['🧦', 'la chaussette'], ['🪶', 'la plume'], ['🧱', 'la brique']];
const PRUDENCE = [
  ['Avec quoi peux-tu faire des expériences ?', '💡', 'avec une pile', ['avec une prise', 'avec un fil abîmé'], 'Il en faut une toute petite, sans danger.', 'Une <b>pile</b> est sans danger. Une <b>prise</b>, jamais : on peut en mourir.'],
  ['Tu vois un fil électrique abîmé. Que fais-tu ?', '🔌', 'je préviens un adulte', ['je le touche', 'je le coupe'], 'On n\'y touche surtout pas.', 'On ne touche à rien, et on <b>prévient un adulte</b>.'],
  ['Peux-tu toucher un interrupteur avec les mains mouillées ?', '💦', 'non, c\'est dangereux', ['oui, sans problème', 'oui, avec un seul doigt'], 'L\'eau du robinet laisse passer l\'électricité.', '<b>Non !</b> Avec de l\'eau, l\'électricité passe plus facilement dans le corps.'],
];
function conduit(pioche = []) {
  if (Math.random() < 0.2) return cours(pick(PRUDENCE));
  const metal = Math.random() < 0.65, [oui, non] = metal ? [METAL, ISOLANTS] : [ISOLANTS, METAL], bon = tire(pioche[+metal] ||= [], oui);
  const [juste, ...faux] = [bon, ...shuffle(non).slice(0, 3)].map(([e, nom]) => [nom, image(e, nom)]);
  const q = choix(metal ? 'Que mettre dans le trou pour <b>allumer</b> la lampe ?' : 'Un seul objet <b>ne laisse pas</b> passer l\'électricité. Lequel ?', carte(circuit({ trou: true }), metal ? '' : 'est-eteint'), juste, faux,
    metal ? 'L\'électricité passe bien dans les <b>métaux</b>.' : 'Les <b>métaux</b> laissent passer l\'électricité. Cherche ce qui n\'est pas en métal.',
    metal ? 'Le <b>métal</b> conduit l\'électricité. On joue avec une pile, <b>jamais avec une prise</b> : c\'est très dangereux !' : `${maj(bon[1])} ne conduit pas l'électricité : c'est un <b>isolant</b>.`);
  return { ...q, layout: undefined, images: true, variante: bon[1] };
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `ce2-sc-${id}`, chapter, emoji, title, subtitle, make, intro, example: example && `<div class="croquis-lecon">${example}</div>` });
export const montre = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('<i>➜</i>');
export const cote = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('');
export const T = PLANTES[0][1];

export const LEVELS = [
  L('graine', 'naitre', '🌱', 'De la graine au fruit', 'la vie d\'une plante', graine,
    'Avec de l\'eau et un peu de chaleur, une <b>graine</b> germe. La plante grandit, fleurit, puis la fleur devient un <b>fruit</b>.', montre([T.graine, 'la graine'], [T.fleur, 'la fleur'], [T.fruit, 'le fruit'])),
  L('oeuf', 'naitre', '🐸', 'De l\'œuf à la grenouille', 'la vie des animaux', oeuf,
    'Certains petits ne ressemblent pas à leurs parents : ce sont des <b>larves</b>. Elles changent de forme : c\'est la <b>métamorphose</b>.', montre([GRENOUILLE.tetard, 'le têtard'], [GRENOUILLE.grenouille, 'la grenouille'])),
  L('petits', 'naitre', '🐣', 'Que deviendra-t-il ?', 'le petit et l\'adulte', deviendra,
    'Le <b>poussin</b> grandit sans changer de forme. La <b>chenille</b>, elle, se transforme en papillon.', montre(['🐛', 'la chenille'], ['🦋', 'le papillon'])),

  L('menu', 'manger', '🍽️', 'Chacun son menu', 'herbivore, carnivore, omnivore', menu,
    '<b>Herbivore</b> : il mange des végétaux. <b>Carnivore</b> : il mange des animaux. <b>Omnivore</b> : il mange les deux.', cote(['🐇', 'herbivore'], ['🐺', 'carnivore'], ['🦊', 'omnivore'])),
  L('chaine', 'manger', '🔗', 'La chaîne alimentaire', 'qui est mangé par qui', chaine,
    'La flèche veut dire « <b>est mangé par</b> ». Le lapin mange l\'herbe, et le renard mange le lapin.', montre(['🌿', 'herbe'], ['🐇', 'lapin'], ['🦊', 'renard'])),
  L('disparait', 'manger', '❓', 'Et s\'il disparaissait ?', 'dans une chaîne, tout est lié', disparait,
    'Sans <b>renards</b>, les lapins seraient plus nombreux. Sans <b>herbe</b>, ils n\'auraient plus rien à manger.', montre(['🌿', 'herbe'], ['🐇', 'lapins'], ['🦊', 'renards'])),

  L('bouger', 'bouger', '🦇', 'Ailes, pattes, nageoires', 'comment ils se déplacent', deplacer,
    'Un animal peut <b>marcher</b>, <b>sauter</b>, <b>ramper</b>, <b>nager</b> ou <b>voler</b>. Regarde bien son corps !', cote(['🐟', 'il nage'], ['🐍', 'il rampe'], ['🦅', 'il vole'])),
  L('organe', 'bouger', '🦆', 'Un corps pour chaque milieu', 'palmes, griffes, grandes ailes', organe,
    'Le corps d\'un animal est fait pour l\'endroit où il vit. Avec ses <b>pattes palmées</b>, le canard pousse l\'eau.', cote(['🦆', 'des pattes palmées'])),

  L('bras', 'corps', '💪', 'Plier le bras', 'muscles, os et articulations', muscle,
    'Les muscles travaillent <b>par deux</b>. Quand l\'un se raccourcit, l\'autre s\'allonge, et l\'os bouge.', BRAS),
  L('coeur', 'corps', '💗', 'Le cœur accélère', 'au repos et pendant l\'effort', coeur,
    'Pose ta main sur ta poitrine : ton cœur bat. Plus tu fais d\'<b>efforts</b>, plus il bat <b>vite</b>.', cote(['😴', '70 par minute'], ['🏃', '150 par minute'])),
  L('sante', 'corps', '🍎', 'Bien dans mon corps', 'les bonnes habitudes', habitude,
    'Pour rester en forme, il faut <b>bien manger</b>, <b>bouger</b>, <b>dormir</b> et se <b>laver</b>.', cote(['🥦', 'manger'], ['🚲', 'bouger'], ['😴', 'dormir'], ['🧼', 'se laver'])),

  L('eau', 'matiere', '🧊', 'L\'eau change', 'fondre, geler, s\'évaporer', eau,
    'La glace <b>fond</b> et devient de l\'eau. Au congélateur, l\'eau <b>gèle</b>. Au soleil, elle <b>s\'évapore</b> : elle part dans l\'air.', montre([EAU.glace, 'solide'], [EAU.liquide, 'liquide'], [EAU.vide, 'dans l\'air'])),
  L('etats', 'matiere', '🥛', 'Les trois états', 'solide, liquide ou gaz', etat,
    'Un <b>solide</b> garde sa forme. Un <b>liquide</b> coule. Un <b>gaz</b> occupe toute la place, et souvent on ne le voit pas.', cote(['🪨', 'solide'], ['🥛', 'liquide'], ['🎈', 'gaz'])),
  L('air', 'matiere', '🎈', 'L\'air existe', 'on ne le voit pas, mais il est là', air,
    'L\'<b>air</b> est partout autour de nous. On ne le voit pas, mais il <b>prend de la place</b>, et on le sent quand il bouge.', cote(['🎈', 'il gonfle'], ['🪁', 'il pousse'], ['🫧', 'il remonte'])),

  L('allumee', 'lampe', '💡', 'Allumée ou éteinte ?', 'le circuit fermé', allumee,
    'La lampe s\'allume si le circuit est <b>fermé</b> : les fils font le tour, de la borne <b>+</b> à la borne <b>−</b>, sans trou.', circuit()),
  L('conduit', 'lampe', '🔑', 'Ça conduit ?', 'métal, bois, plastique…', conduit,
    'Certains objets laissent passer l\'électricité : ils <b>conduisent</b>. Les autres sont des <b>isolants</b>. On essaie avec une pile, <b>jamais avec une prise</b> !', circuit({ trou: true })),
];
