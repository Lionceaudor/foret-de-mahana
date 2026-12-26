// La Serre des Curieux (sciences CP) : le vivant, les milieux de vie, le corps, l'eau et la température, les objets, protéger la nature.
// D'après le programme de sciences et technologie du cycle 2 (2026).
import { rand, shuffle } from './pics.js';
import { autres, tire } from '../anglais/bus.js';

export const CHAPTERS = [
  { id: 'vivant', emoji: '🌱', title: 'Vivant ou pas ?', subtitle: 'Reconnaître un être vivant' },
  { id: 'maison', emoji: '🏞️', title: 'Chacun sa maison', subtitle: 'La mare, la forêt, la mer, le sol' },
  { id: 'corps', emoji: '🧍', title: 'Mon corps', subtitle: 'Bouger, manger, rester en forme' },
  { id: 'eau', emoji: '💧', title: 'L\'eau et le chaud', subtitle: 'Glace, thermomètre et balance' },
  { id: 'objets', emoji: '🔧', title: 'À quoi ça sert ?', subtitle: 'Les objets fabriqués' },
  { id: 'nature', emoji: '🌍', title: 'Protéger la nature', subtitle: 'Trier et faire attention' },
];

export const maj = (t) => t[0].toUpperCase() + t.slice(1);
export const texte = (html) => html.replace(/<[^>]+>/g, '');
export const dire = (html) => ({ html, say: texte(html) });
export const grand = (e) => `<span class="grand">${e}</span>`;
export const image = (e, nom) => `<span class="dessin">${e}</span><small>${nom}</small>`;
export const carte = (x) => `<div class="carte">${x}</div>`;
export const base = (goal, stage, answer, good, aide) => ({ goal, say: texte(goal), stage, answer, good: dire(good), hint: (k) => dire(typeof aide === 'string' ? aide : aide(k)) });
// Quatre images, une bonne : [clé, image, nom]
export const images = (goal, stage, bon, faux, good, aide) =>
  ({ ...base(goal, stage, bon[0], good, aide), layout: 'pics', options: shuffle([bon, ...faux]).map((o) => ({ key: o[0], html: image(o[1], o[2]), correct: o === bon })) });
// Des réponses écrites, à écouter avant de choisir : [clé, émoji, texte]
export const ecouter = (goal, stage, bon, options, good, aide) =>
  ({ ...base(goal, stage, bon, good, aide), layout: 'one', optSay: true, options: options.map(([key, e, t]) => ({ key, html: `${e ? `${e} ` : ''}${t}`, say: t, correct: key === bon })) });
// Six dessins, trois à toucher ; oui et non : [clé, dessin, nom]
export const toucher = (goal, oui, non, good, aide) => ({
  ...base(goal, `<div class="mare">${shuffle([...shuffle(oui).slice(0, 3).map((x) => ['oui', ...x.slice(1)]), ...shuffle(non).slice(0, 3)]).map(([part, e, nom]) => `<button data-part="${part}">${grand(e)}<small>${nom}</small></button>`).join('')}</div>`, 'oui', good, aide),
  touch: true, tous: true, consigne: 'Touche les 3 dessins.',
});

// ---------- Vivant ou pas ? ----------

// [clé, dessin, nom, ce qu'il fait]
const VIVANTS = [
  ['chat', '🐈', 'le chat', 'il mange et il grandit'], ['arbre', '🌳', 'l\'arbre', 'il boit avec ses racines et il grandit'], ['fleur', '🌷', 'la fleur', 'elle boit et elle grandit'], ['poisson', '🐟', 'le poisson', 'il mange et il nage'],
  ['champignon', '🍄', 'le champignon', 'il se nourrit et il grandit'], ['escargot', '🐌', 'l\'escargot', 'il mange et il avance tout doucement'], ['abeille', '🐝', 'l\'abeille', 'elle mange et elle vole'], ['bebe', '👶', 'le bébé', 'il mange et il grandit'],
];
const INERTES = [
  ['caillou', '🪨', 'le caillou', 'il ne mange pas et il ne grandit pas'], ['velo', '🚲', 'le vélo', 'il roule, mais il ne grandit pas'], ['nuage', '☁️', 'le nuage', 'il bouge avec le vent, mais il ne mange pas'], ['ballon', '⚽', 'le ballon', 'il bouge seulement si on le pousse'],
  ['robot', '🤖', 'le robot', 'il bouge, mais il ne mange pas et il ne grandit pas'], ['livre', '📕', 'le livre', 'il ne mange pas et il ne grandit pas'], ['peluche', '🧸', 'la peluche', 'elle ne mange pas et elle ne grandit pas'], ['voiture', '🚗', 'la voiture', 'elle roule, mais elle n\'a pas de bébés'],
];
function vivant(pioche = []) {
  const x = tire(pioche, [...VIVANTS, ...INERTES]), [, e, nom, fait] = x, oui = VIVANTS.includes(x), f = fait.startsWith('elle') ? 'e' : '';
  return ecouter(`${maj(nom)}, c'est vivant ou pas ?`, carte(grand(e)), oui ? 'oui' : 'non', [['oui', '🌱', 'c\'est vivant'], ['non', '🪨', 'ce n\'est pas vivant']],
    `${maj(nom)} ${oui ? 'est' : 'n\'est <b>pas</b>'} ${oui ? `<b>vivant${f}</b>` : `vivant${f}`} : ${fait}.`, 'Un être vivant se nourrit, grandit, et peut faire des petits.');
}

const etres = () => toucher('Touche les <b>3</b> êtres vivants.', VIVANTS, INERTES, 'Un être vivant naît, se nourrit, grandit, fait des petits, puis meurt.', (k) => { const [, , nom, fait] = INERTES.find((x) => x[0] === k); return `${maj(nom)} n'est pas en vie : ${fait}.`; });

// [produit, dessin, son animal ou sa plante, dessin, nom] ; fait : la phrase de la fin
const PRODUITS = [
  ['l\'œuf', '🥚', 'poule', '🐔', 'la poule', 'La poule a pondu l\'œuf.'], ['le lait', '🥛', 'vache', '🐄', 'la vache', 'Le lait vient de la vache.'], ['le miel', '🍯', 'abeille', '🐝', 'l\'abeille', 'L\'abeille a fait le miel avec le nectar des fleurs.'],
  ['la laine', '🧶', 'mouton', '🐑', 'le mouton', 'La laine vient des poils du mouton.'], ['la toile', '🕸️', 'araignee', '🕷️', 'l\'araignée', 'L\'araignée a tissé la toile.'], ['le nid', '🪺', 'oiseau', '🐦', 'l\'oiseau', 'L\'oiseau a construit le nid.'],
  ['la pomme', '🍎', 'arbre', '🌳', 'l\'arbre', 'La pomme a poussé sur un arbre.'], ['la feuille morte', '🍂', 'arbre', '🌳', 'l\'arbre', 'La feuille est tombée de l\'arbre.'], ['la coquille vide', '🐚', 'mollusque', '🐌', 'l\'escargot de mer', 'La coquille était la maison d\'un escargot de mer.'],
];
function produit(pioche = []) {
  const p = tire(pioche, PRODUITS), [nom, e, k, ...qui] = p, faux = autres(PRODUITS.filter((x, i, l) => x[2] !== k && !(k === 'oiseau' && x[2] === 'arbre') && l.findIndex((y) => y[2] === x[2]) === i), p, 3);
  return images(`D'où vient ${nom} ?`, carte(grand(e)), [k, qui[0], qui[1]], faux.map(([, , x, y, z]) => [x, y, z]), `${qui[2]} ${maj(nom)} n'est pas en vie, mais ça vient d'un <b>être vivant</b>.`,
    (x) => { const y = PRODUITS.find((z) => z[2] === x); return y[5]; });
}

// ---------- Chacun sa maison ----------

const paysage = (x) => `<svg class="croquis paysage" viewBox="0 0 100 74" aria-hidden="true"><rect width="100" height="74" rx="10" fill="#c9ecfb"/>${x}</svg>`;
const SAPIN = (x, y, k = 1) => `<path d="M${x} ${y - 38 * k}l${15 * k} ${22 * k}h-${7 * k}l${11 * k} ${16 * k}h-${38 * k}l${11 * k}-${16 * k}h-${7 * k}z" fill="#3f8f5a"/><rect x="${x - 3 * k}" y="${y}" width="${6 * k}" height="${8 * k}" fill="#8a5f3c"/>`;
// [clé, dessin, où, ses animaux]
const MILIEUX = [
  ['mare', paysage('<path d="M0 34h100v30q0 10-10 10H10Q0 74 0 64z" fill="#9dd07c"/><ellipse cx="50" cy="55" rx="40" ry="14" fill="#5fb9e0"/><ellipse cx="38" cy="57" rx="10" ry="4" fill="#4d8c2f"/><path d="M82 50V20M88 52V28" stroke="#5a8f3c" stroke-width="3"/><path d="M82 24v-10M88 32v-9" stroke="#8a5a34" stroke-width="6" stroke-linecap="round"/>'), 'dans la mare', [['canard', '🦆', 'le canard'], ['grenouille', '🐸', 'la grenouille']]],
  ['foret', paysage(`<path d="M0 50h100v14q0 10-10 10H10Q0 74 0 64z" fill="#7fbb55"/>${SAPIN(22, 58)}${SAPIN(78, 58)}${SAPIN(50, 62, 1.1)}`), 'dans la forêt', [['ecureuil', '🐿️', 'l\'écureuil'], ['cerf', '🦌', 'le cerf'], ['sanglier', '🐗', 'le sanglier']]],
  ['mer', paysage('<path d="M0 30q8-8 17 0t17 0 17 0 17 0 17 0 15 0v34q0 10-10 10H10Q0 74 0 64z" fill="#2f86c8"/><path d="M14 48q6-5 12 0t12 0M58 58q6-5 12 0t12 0" stroke="#cfeafb" stroke-width="3" fill="none"/><circle cx="80" cy="14" r="8" fill="#ffd45c"/>'), 'dans la mer', [['dauphin', '🐬', 'le dauphin'], ['requin', '🦈', 'le requin'], ['pieuvre', '🐙', 'la pieuvre'], ['baleine', '🐋', 'la baleine']]],
  ['sol', paysage('<path d="M0 24h100v40q0 10-10 10H10Q0 74 0 64z" fill="#9a6b45"/><path d="M0 24h100v7H0z" fill="#7fbb55"/><path d="M20 30q2 18 20 18t22 14" stroke="#5f3f25" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="76" cy="46" r="4" fill="#c9a27a"/><circle cx="16" cy="60" r="3" fill="#c9a27a"/>'), 'sous la terre', [['ver', '🪱', 'le ver de terre']]],
  ['pre', paysage('<path d="M0 36q50-12 100 0v28q0 10-10 10H10Q0 74 0 64z" fill="#a9d86e"/><path d="M4 50h92M4 60h92M18 42v26M50 42v26M82 42v26" stroke="#a9774b" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="38" r="3" fill="#fff"/><circle cx="66" cy="38" r="3" fill="#ffd45c"/>'), 'dans le pré', [['vache', '🐄', 'la vache'], ['mouton', '🐑', 'le mouton'], ['cheval', '🐎', 'le cheval']]],
];
function habitat(pioche = []) {
  const [m, a] = tire(pioche, MILIEUX.flatMap((x) => x[3].map((y) => [x, y])));
  return images(`Où vit ${a[2]} ?`, carte(grand(a[1])), m, autres(MILIEUX, m, 3), `${maj(a[2])} vit <b>${m[2]}</b>.`, (k) => { const [, , ou, [y]] = MILIEUX.find((x) => x[0] === k); return `${maj(ou)}, on trouve plutôt ${y[2]}.`; });
}

function ensemble() {
  const m = MILIEUX[[1, 2, 4][rand(0, 2)]], ailleurs = MILIEUX.filter((x) => x !== m);
  return toucher(`Touche les <b>3</b> animaux qui vivent <b>${m[2]}</b>.`, m[3], ailleurs.flatMap((x) => x[3]), `Ces animaux vivent <b>${m[2]}</b> : ils y trouvent à manger et un abri.`,
    (k) => { const x = ailleurs.find((y) => y[3].some(([z]) => z === k)); return `${maj(x[3].find(([z]) => z === k)[2])} vit ${x[2]}.`; });
}

// Le plan du jardin de l'école : [clé, dessin, le lieu]
const LIEUX = [['mare', '🪷', 'la mare'], ['arbre', '🌳', 'le grand arbre'], ['fleurs', '🌻', 'les fleurs'], ['ecole', '🏫', 'l\'école'], ['potager', '🥕', 'le potager'], ['banc', '🪑', 'la chaise'], ['poubelle', '🗑️', 'la poubelle'], ['caillou', '🪨', 'le gros caillou']];
const VISITES = [
  ['Où vas-tu pour voir des <b>grenouilles</b> ?', 'mare', 'Les grenouilles aiment l\'eau.'], ['Où vas-tu pour voir un <b>écureuil</b> ?', 'arbre', 'L\'écureuil grimpe et saute de branche en branche.'], ['Où vas-tu pour voir des <b>abeilles</b> ?', 'fleurs', 'Les abeilles cherchent le nectar.'],
  ['Où vas-tu pour voir pousser des <b>légumes</b> ?', 'potager', 'On y plante des carottes et des salades.'], ['Où est ta <b>classe</b> ?', 'ecole', 'Cherche le grand bâtiment.'], ['Où peux-tu t\'<b>asseoir</b> ?', 'banc', 'Elle a quatre pieds et un dossier.'],
  ['Où jettes-tu ton <b>papier</b> ?', 'poubelle', 'On ne le laisse pas par terre.'], ['Où peut se cacher un <b>cloporte</b> ?', 'caillou', 'Il aime l\'ombre et l\'humidité, bien caché dessous.'], ['Où vas-tu pour voir des <b>têtards</b> ?', 'mare', 'Les têtards nagent.'], ['Où l\'oiseau peut-il faire son <b>nid</b> ?', 'arbre', 'Il l\'installe en hauteur, dans les branches.'],
];
function plan(pioche = []) {
  const [goal, k, aide] = tire(pioche, VISITES), bon = LIEUX.find((x) => x[0] === k);
  return { ...base(goal, `<div class="plan">${shuffle([bon, ...autres(LIEUX, bon, 5)]).map(([part, e, nom]) => `<button data-part="${part}" aria-label="${nom}">${grand(e)}</button>`).join('')}</div>`, k, `C'est ici : <b>${bon[2]}</b>. ${aide}`, aide), touch: true, consigne: 'Touche le bon endroit sur le plan.' };
}

// ---------- Mon corps ----------

// Un pantin articulé : [clé, nom, ce qu'on y plie ou tourne, points]
const JOINTS = [
  ['cou', 'le cou', 'l\'endroit où tourne la <b>tête</b>', [[100, 76]]], ['epaule', 'l\'épaule', 'l\'endroit où tourne tout le <b>bras</b>', [[58, 96], [142, 96]]], ['coude', 'le coude', 'l\'endroit où se plie le <b>bras</b>', [[38, 146], [162, 146]]],
  ['poignet', 'le poignet', 'l\'endroit où tourne la <b>main</b>', [[24, 196], [176, 196]]], ['genou', 'le genou', 'l\'endroit où se plie la <b>jambe</b>', [[74, 238], [126, 238]]], ['cheville', 'la cheville', 'l\'endroit où tourne le <b>pied</b>', [[72, 290], [128, 290]]],
];
const membre = (d, c, l) => `<path d="${d}" stroke="${c}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const pantin = (touche) => `<svg class="pantin" viewBox="0 0 200 318" ${touche ? '' : 'aria-hidden="true"'}>${membre('M58 96L38 146 24 196M142 96L162 146 176 196', '#e8b088', 19)}${membre('M58 96L46 126M142 96L154 126', '#3f8fc0', 25)}${membre('M80 176L74 238 72 290M120 176L126 238 128 290', '#e8b088', 22)}${membre('M80 180L76 214M120 180L124 214', '#5a4c9c', 32)}
  <circle cx="20" cy="210" r="11" fill="#e8b088"/><circle cx="180" cy="210" r="11" fill="#e8b088"/><path d="M50 304q0-10 14-10h18v16H54q-4 0-4-6zM150 304q0-10-14-10h-18v16h28q4 0 4-6z" fill="#c0504a"/>
  <path d="M100 60v30" stroke="#e8b088" stroke-width="22"/><path d="M62 86h76q8 0 8 8l-8 88H62l-8-88q0-8 8-8z" fill="#4fa3d6"/><circle cx="100" cy="40" r="32" fill="#f0bd96"/><path d="M68 38Q66 4 100 6t32 32q-10-14-32-14T68 38z" fill="#6b4226"/><circle cx="89" cy="42" r="3.5" fill="#33231f"/><circle cx="111" cy="42" r="3.5" fill="#33231f"/><path d="M90 54q10 8 20 0" stroke="#33231f" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${JOINTS.map(([k, nom, , pts]) => pts.map(([x, y]) => `<g ${touche ? `data-part="${k}" role="button" tabindex="0" aria-label="${nom}"` : ''}><circle cx="${x}" cy="${y}" r="22" fill="#fff" opacity="0"/><circle class="joint" cx="${x}" cy="${y}" r="11"/></g>`).join('')).join('')}</svg>`;
function articulation(pioche = []) {
  const [[k, nom, ou], parNom] = tire(pioche, JOINTS.flatMap((j) => [[j, true], [j, false]]));
  return { ...base(parNom ? `Touche <b>${nom}</b>.` : `Touche ${ou}.`, pantin(true), k, `C'est <b>${nom}</b> : ${texte(ou)}.`, (x) => { const j = JOINTS.find((y) => y[0] === x); return `Ça, c'est ${j[1]}, ${texte(j[2])}.`; }), touch: true, consigne: 'Touche un rond jaune.' };
}

const YAOURT = '<svg class="yaourt" viewBox="0 0 60 60" aria-hidden="true"><path d="M10 16h40l-5 36q-1 5-6 5H21q-5 0-6-5z" fill="#fff" stroke="#8fb4cc" stroke-width="3"/><path d="M12 28h36l-2 16H14z" fill="#5aa9dc"/><path d="M8 16q2-9 12-8t10-3 10 3 12 8z" fill="#fffdf4" stroke="#8fb4cc" stroke-width="3"/></svg>';
// [la consigne, l'explication, ses aliments, son nom]
const FAMILLES = [
  ['des <b>fruits et des légumes</b>', 'Les fruits et les légumes donnent des vitamines.', [['pomme', '🍎', 'la pomme'], ['carotte', '🥕', 'la carotte'], ['banane', '🍌', 'la banane'], ['tomate', '🍅', 'la tomate'], ['brocoli', '🥦', 'le brocoli']], 'les fruits et les légumes'],
  ['des <b>produits laitiers</b>', 'Les produits laitiers sont faits avec du lait.', [['lait', '🥛', 'le lait'], ['fromage', '🧀', 'le fromage'], ['yaourt', YAOURT, 'le yaourt']], 'les produits laitiers'],
  ['des <b>viandes, des poissons ou des œufs</b>', 'La viande, le poisson et les œufs viennent des animaux.', [['viande', '🥩', 'la viande'], ['oeuf', '🥚', 'l\'œuf'], ['poulet', '🍗', 'le poulet'], ['poisson', '🐟', 'le poisson']], 'les viandes, les poissons et les œufs'],
  ['des <b>féculents</b>', 'Les féculents donnent de l\'énergie pour longtemps.', [['pain', '🥖', 'le pain'], ['riz', '🍚', 'le riz'], ['pates', '🍝', 'les pâtes'], ['patate', '🥔', 'la pomme de terre']], 'les féculents'],
];
function aliments(pioche = []) {
  const f = tire(pioche, FAMILLES), ailleurs = FAMILLES.filter((x) => x !== f);
  return toucher(`Touche ${f[0]}. Il y en a <b>3</b>.`, f[2], ailleurs.flatMap((x) => x[2]), f[1], (k) => { const x = ailleurs.find((y) => y[2].some(([z]) => z === k)), nom = x[2].find(([z]) => z === k)[2]; return `${maj(nom)}, ça va avec ${x[3]}.`; });
}

const SANTE = [
  ['Tu vas <b>manger</b>. Que fais-tu avant ?', '🍽️', 'mains', 'On enlève les microbes avec de l\'eau et du savon.'], ['Tu veux des <b>dents</b> bien propres. Que fais-tu ?', '😁', 'dents', 'On se brosse les dents matin et soir, pendant deux minutes.'], ['Tu as très <b>soif</b>. Que prends-tu ?', '🥵', 'eau', 'L\'eau est la meilleure boisson pour le corps.'],
  ['Tu es très <b>fatigué</b>. Que fais-tu ?', '🥱', 'dormir', 'On grandit et on apprend mieux quand on a bien dormi.'], ['Tu as beaucoup <b>transpiré</b>. Que fais-tu ?', '🏃', 'douche', 'On lave son corps pour rester propre.'], ['Tu es resté longtemps <b>assis</b>. Que fais-tu ?', '📺', 'bouger', 'Le corps a besoin de courir et de jouer dehors.'],
  ['Il y a beaucoup de <b>soleil</b>. Que mets-tu ?', '☀️', 'casquette', 'On se protège la tête et la peau.'], ['Tu as mis les mains dans la <b>terre</b>. Que fais-tu ?', '🪴', 'mains', 'Du savon, de l\'eau, et les microbes s\'en vont.'], ['Tu as un petit <b>creux</b>. Que prends-tu ?', '😋', 'fruit', 'Un fruit, c\'est bon et ça donne des vitamines.'],
];
const GESTES = [['mains', '🧼', 'me laver les mains'], ['dents', '🪥', 'me brosser les dents'], ['eau', '🚰', 'de l\'eau'], ['dormir', '🛏️', 'dormir'], ['douche', '🚿', 'prendre une douche'], ['bouger', '⚽', 'bouger'], ['casquette', '🧢', 'une casquette'], ['fruit', '🍎', 'un fruit']];
function sante(pioche = []) {
  const [goal, e, k, aide] = tire(pioche, SANTE), bon = GESTES.find((x) => x[0] === k), prendre = /prends-tu|mets-tu/.test(goal), choses = ['eau', 'casquette', 'fruit'];
  const autre = GESTES.filter(([x]) => !(k === 'eau' && x === 'fruit') && !(k === 'fruit' && x === 'eau') && !(k === 'mains' && x === 'douche') && !(k === 'douche' && x === 'mains') && !(k === 'dormir' && x === 'douche') && (prendre || !choses.includes(x)));
  return images(goal, carte(grand(e)), bon, autres(autre, bon, 3), `<b>${maj(bon[2])}</b> ! ${aide}`, aide);
}

// ---------- L'eau et le chaud ----------

const EAUX = [
  ['la pluie', '🌧️', 0], ['la mer', '🌊', 0], ['l\'eau du robinet', '🚰', 0], ['la larme', '😢', 0], ['l\'eau du bain', '🛁', 0], ['la goutte', '💧', 0],
  ['la neige', '❄️', 1], ['le glaçon', '🧊', 1], ['le bonhomme de neige', '⛄', 1], ['la glace de la patinoire', '⛸️', 1], ['le sommet enneigé', '🏔️', 1],
];
function glace(pioche = []) {
  const [nom, e, dur] = tire(pioche, EAUX);
  return ecouter(`${maj(nom)}, c'est de l'eau liquide ou solide ?`, carte(grand(e)), dur ? 'solide' : 'liquide', [['liquide', '💧', 'de l\'eau liquide'], ['solide', '🧊', 'de l\'eau solide']],
    dur ? `${maj(nom)}, c'est de l'eau <b>solide</b> : elle a gelé, car il fait très froid.` : `${maj(nom)}, c'est de l'eau <b>liquide</b> : elle coule.`, 'L\'eau liquide coule et mouille. L\'eau solide est dure et très froide.');
}

const DEGRES = [0, 5, 10, 15, 20, 25, 30, 35, 40];
const temps = (n) => (n <= 5 ? 'Brr, il fait très froid !' : n <= 15 ? 'Il fait frais.' : n <= 25 ? 'Il fait bon.' : 'Il fait très chaud !');
export const thermo = (n) => `<svg class="croquis thermo" viewBox="0 0 120 214" aria-hidden="true"><rect x="38" y="6" width="28" height="170" rx="14" fill="#fff" stroke="#7d8c99" stroke-width="4"/><circle cx="52" cy="186" r="22" fill="#e0453c" stroke="#7d8c99" stroke-width="4"/><path d="M52 184V${164 - n * 3.5}" stroke="#e0453c" stroke-width="12"/>
  ${DEGRES.map((v) => `<path d="M68 ${164 - v * 3.5}h${v % 10 ? 7 : 13}" stroke="#3a2b2b" stroke-width="3"/>${v % 10 ? '' : `<text x="86" y="${171 - v * 3.5}" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" fill="#3a2b2b">${v}</text>`}`).join('')}</svg>`;
function thermometre(pioche = []) {
  const n = tire(pioche, DEGRES), faux = shuffle(DEGRES.filter((x) => x !== n)).slice(0, 3);
  return { ...base('Quelle température montre le thermomètre ?', carte(thermo(n)), String(n), `Le rouge s'arrête à <b>${n}</b> degrés. ${temps(n)}`, 'Mets ton doigt en haut du rouge, puis va tout droit jusqu\'au nombre.'), layout: 'quatre',
    options: shuffle([n, ...faux]).map((x) => ({ key: String(x), html: `<span class="cp-num">${x}°</span>`, correct: x === n })) };
}

// Du plus léger au plus lourd
const POIDS = [['plume', '🪶', 'la plume'], ['pomme', '🍎', 'la pomme'], ['livre', '📚', 'la pile de livres'], ['pasteque', '🍉', 'la pastèque'], ['chaise', '🪑', 'la chaise'], ['velo', '🚲', 'le vélo'], ['voiture', '🚗', 'la voiture']];
// Le plateau le plus lourd descend. gauche, droite : les dessins ; p : 1 si la gauche est la plus lourde
const balance = (gauche, droite, p) => `<div class="balance ${p ? 'balance--gauche' : 'balance--droite'}"><i></i><span>${gauche}</span><span>${droite}</span></div>`;
function lourd() {
  const i = rand(0, POIDS.length - 2), j = rand(i + 1, POIDS.length - 1), leger = POIDS[i], gros = POIDS[j], g = Math.random() < 0.5, plus = Math.random() < 0.5, bon = plus ? gros : leger, l = g ? [gros, leger] : [leger, gros];
  return { ...base(`Quel est l'objet le plus <b>${plus ? 'lourd' : 'léger'}</b> ?`, balance(l[0][1], l[1][1], g), bon[0], `${plus ? 'Le plus lourd' : 'Le plus léger'}, c'est <b>${bon[2]}</b> : ${plus ? 'son plateau descend' : 'son plateau monte'}.`, 'Regarde la balance : le plateau du plus lourd descend.'),
    layout: 'pics', options: l.map(([key, e, nom]) => ({ key, html: image(e, nom), correct: key === bon[0] })) };
}

// ---------- À quoi ça sert ? ----------

const FABRIQUES = [['ciseaux', '✂️', 'les ciseaux'], ['chaise', '🪑', 'la chaise'], ['crayon', '✏️', 'le crayon'], ['parapluie', '☂️', 'le parapluie'], ['cle', '🔑', 'la clé'], ['velo', '🚲', 'le vélo'], ['marteau', '🔨', 'le marteau'], ['chaussure', '👟', 'la chaussure']];
const NATURELS = [['caillou', '🪨', 'le caillou'], ['feuille', '🍃', 'la feuille'], ['fleur', '🌼', 'la fleur'], ['coquillage', '🐚', 'le coquillage'], ['champignon', '🍄', 'le champignon'], ['arbre', '🌳', 'l\'arbre'], ['plume', '🪶', 'la plume']];
const fabrique = () => toucher('Touche les <b>3</b> objets fabriqués par des humains.', FABRIQUES, NATURELS, 'Des personnes ont fabriqué ces objets pour <b>répondre à un besoin</b> : couper, écrire, s\'asseoir…', (k) => `${maj(NATURELS.find((x) => x[0] === k)[2])}, ça se trouve dans la nature. Personne ne l'a fabriqué.`);

const BESOINS = [
  ['Il <b>pleut</b>. Que prends-tu ?', '🌧️', 'parapluie', 'Il empêche l\'eau de te mouiller.'], ['Tu veux <b>couper</b> du papier. Que prends-tu ?', '📄', 'ciseaux', 'Ils ont deux lames qui se croisent.'], ['Tu veux <b>écrire</b>. Que prends-tu ?', '✉️', 'crayon', 'Sa mine laisse une trace sur le papier.'],
  ['La porte est <b>fermée</b>. Que prends-tu ?', '🚪', 'cle', 'On la tourne dans la serrure.'], ['Il fait <b>nuit</b> dehors. Que prends-tu ?', '🌙', 'lampe', 'Elle éclaire ton chemin.'], ['Tu as <b>froid aux mains</b>. Que mets-tu ?', '🥶', 'gants', 'Ils gardent la chaleur de tes mains.'],
  ['Tu veux savoir l\'<b>heure</b>. Que regardes-tu ?', '🤔', 'montre', 'Ses aiguilles tournent toute la journée.'], ['Tu manges de la <b>soupe</b>. Que prends-tu ?', '🍲', 'cuillere', 'Elle est creuse, alors la soupe reste dedans.'], ['Tu veux <b>planter un clou</b>. Que prends-tu ?', '🖼️', 'marteau', 'Il est lourd et très dur.'], ['Il y a des <b>miettes</b> par terre. Que prends-tu ?', '🍪', 'balai', 'Ses poils poussent la poussière.'],
];
const OUTILS = [['parapluie', '☂️', 'le parapluie'], ['ciseaux', '✂️', 'les ciseaux'], ['crayon', '✏️', 'le crayon'], ['cle', '🔑', 'la clé'], ['lampe', '🔦', 'la lampe'], ['gants', '🧤', 'les gants'], ['montre', '⌚', 'la montre'], ['cuillere', '🥄', 'la cuillère'], ['marteau', '🔨', 'le marteau'], ['balai', '🧹', 'le balai']];
function besoin(pioche = []) {
  const [goal, e, k, aide] = tire(pioche, BESOINS), bon = OUTILS.find((x) => x[0] === k);
  return images(goal, carte(grand(e)), bon, autres(OUTILS, bon, 3), `<b>${maj(bon[2])}</b> ! ${aide}`, aide);
}

// ---------- Protéger la nature ----------

const poubelle = (c, e) => `<span class="poubelle" style="--c:${c}">${e}</span>`;
const BACS = [['jaune', poubelle('#f2c21f', '📦'), 'le bac jaune'], ['verre', poubelle('#4f9a4a', '🫙'), 'le bac à verre'], ['compost', poubelle('#9a6b45', '🍌'), 'le compost'], ['piles', poubelle('#d9534e', '🔋'), 'la boîte à piles']];
const DECHETS = [
  ['le carton', '📦', 'jaune'], ['le journal', '📰', 'jaune'], ['la boîte de conserve', '🥫', 'jaune'], ['le flacon en plastique', '🧴', 'jaune'], ['la bouteille en verre', '🍾', 'verre'], ['le pot de confiture vide', '🫙', 'verre'],
  ['la peau de banane', '🍌', 'compost'], ['la salade abîmée', '🥬', 'compost'], ['les feuilles mortes', '🍂', 'compost'], ['la pile usée', '🔋', 'piles'],
];
const RAISONS = { jaune: 'Dans le bac jaune, on met le papier, le carton, le métal et le plastique.', verre: 'Dans le bac à verre, on met les bouteilles et les pots en verre.', compost: 'Au compost, on met les épluchures et les feuilles : elles deviennent de la terre.', piles: 'Dans la boîte à piles, on met les piles usées. Elles sont dangereuses pour la nature.' };
function trier(pioche = []) {
  const [nom, e, k] = tire(pioche, DECHETS), bon = BACS.find((x) => x[0] === k);
  return images(`Où jette-t-on ${nom} ?`, carte(grand(e)), bon, BACS.filter((x) => x !== bon), `Dans <b>${bon[2]}</b>. ${RAISONS[k]}`, (x) => RAISONS[x]);
}

const ECO = [
  ['Tu te brosses les dents. Que fais-tu avec le <b>robinet</b> ?', '🚰', 'je le ferme', 'je le laisse couler', 'On garde l\'eau pour en avoir toujours assez.'], ['Tu sors de ta <b>chambre</b>. Que fais-tu ?', '💡', 'j\'éteins la lumière', 'je laisse la lumière allumée', 'Une lampe allumée pour rien gaspille de l\'énergie.'],
  ['Tu vois un <b>papier</b> par terre. Que fais-tu ?', '📄', 'je le mets à la poubelle', 'je le laisse là', 'Un papier met longtemps à disparaître dans la nature.'], ['Tu vois une jolie <b>coccinelle</b>. Que fais-tu ?', '🐞', 'je la regarde sans la toucher', 'je l\'enferme dans une boîte', 'Elle a besoin de sa plante pour vivre.'],
  ['Tu as dessiné sur ta <b>feuille</b>. Que fais-tu ensuite ?', '🖍️', 'je dessine aussi derrière', 'je la jette tout de suite', 'Le papier est fait avec du bois. On peut l\'utiliser des deux côtés.'], ['L\'école est tout <b>près</b>. Comment y vas-tu ?', '🏫', 'j\'y vais à pied', 'j\'y vais en voiture', 'Marcher ne pollue pas l\'air, et c\'est bon pour le corps.'],
  ['Tu trouves un <b>nid</b> avec des œufs. Que fais-tu ?', '🪺', 'je m\'éloigne sans bruit', 'je prends les œufs', 'Les parents doivent pouvoir revenir couver.'], ['Il reste de l\'<b>eau</b> dans ton verre. Que fais-tu ?', '🥛', 'j\'arrose une plante', 'je la jette dans l\'évier', 'Une plante a besoin d\'eau, et rien n\'est gaspillé.'], ['Ton <b>jouet</b> est cassé. Que fais-tu ?', '🧸', 'on le répare', 'on le jette tout de suite', 'Un jouet réparé, c\'est un déchet de moins.'],
];
function geste(pioche = []) {
  const [goal, e, bon, faux, aide] = tire(pioche, ECO);
  return ecouter(goal, carte(grand(e)), 'bon', shuffle([['bon', '', bon], ['faux', '', faux]]), `<b>Bon geste !</b> ${aide}`, aide);
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `cp-sc-${id}`, chapter, emoji, title, subtitle, make, intro, sayIntro: texte(intro), example: `<div class="croquis-lecon">${example}</div>` });
export const montre = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('');

export const LEVELS = [
  L('vivant', 'vivant', '🌱', 'Vivant ou pas ?', 'il mange, il grandit', vivant, 'Un <b>être vivant</b> se nourrit, il grandit, et il peut faire des petits. Une plante aussi est vivante !', montre(['🐈', 'vivant'], ['🌳', 'vivant'], ['🪨', 'pas vivant'])),
  L('etres', 'vivant', '🐌', 'Les êtres vivants', 'les trouver tous', etres, 'Un robot bouge, mais il ne grandit pas : il n\'est <b>pas vivant</b>. Un champignon ne bouge pas, mais il est <b>vivant</b> !', montre(['🍄', 'vivant'], ['🤖', 'pas vivant'])),
  L('produit', 'vivant', '🍯', 'D\'où ça vient ?', 'un œuf, du miel, un nid', produit, 'Le miel n\'est pas vivant. Mais c\'est l\'<b>abeille</b> qui l\'a fait, et elle, elle est vivante !', montre(['🐝', 'l\'abeille'], ['🍯', 'le miel'])),

  L('habitat', 'maison', '🦆', 'Où vit-il ?', 'à chacun son endroit', habitat, 'Chaque animal vit dans un endroit qui lui convient. Le canard vit <b>dans la mare</b>.', montre([MILIEUX[0][1], 'la mare'], [MILIEUX[1][1], 'la forêt'], [MILIEUX[2][1], 'la mer'])),
  L('ensemble', 'maison', '🐙', 'Ils vivent ensemble', 'dans le même endroit', ensemble, 'Dans la <b>mer</b>, on trouve des dauphins, des pieuvres et des requins. Ils vivent dans le même endroit.', montre(['🐬', 'le dauphin'], ['🐙', 'la pieuvre'], ['🦈', 'le requin'])),
  L('plan', 'maison', '🗺️', 'Le jardin de l\'école', 'se repérer sur un plan', plan, 'Un <b>plan</b> montre un endroit vu d\'en haut. Chaque petit dessin est un lieu du jardin.', montre(['🪷', 'la mare'], ['🌳', 'l\'arbre'], ['🏫', 'l\'école'])),

  L('articulation', 'corps', '🦵', 'Ça se plie !', 'le coude, le genou, la cheville', articulation, 'Ton corps se plie et tourne à certains endroits : ce sont les <b>articulations</b>. Plie ton coude !', pantin(false)),
  L('aliments', 'corps', '🥕', 'Les familles d\'aliments', 'fruits, féculents, laitages', aliments, 'Les aliments sont rangés par <b>familles</b>. Pour être en forme, on mange un peu de chaque famille.', montre(['🍎', 'fruits et légumes'], ['🥛', 'laitages'], ['🥖', 'féculents'])),
  L('sante', 'corps', '🪥', 'Je prends soin de moi', 'se laver, dormir, bouger', sante, 'Pour rester en forme, on se <b>lave</b>, on <b>dort</b> assez, on <b>bouge</b> et on boit de l\'<b>eau</b>.', montre(['🧼', 'se laver'], ['🛏️', 'dormir'], ['⚽', 'bouger'])),

  L('glace', 'eau', '🧊', 'Eau liquide, eau solide', 'la pluie, la neige', glace, 'L\'eau <b>liquide</b> coule. Quand il fait très froid, elle gèle et elle devient <b>solide</b>.', montre(['💧', 'liquide'], ['🧊', 'solide'])),
  L('thermometre', 'eau', '🌡️', 'Le thermomètre', 'lire les degrés', thermometre, 'Le thermomètre donne la <b>température</b>, en degrés. Plus le rouge monte, plus il fait <b>chaud</b>.', thermo(20)),
  L('lourd', 'eau', '⚖️', 'Lourd ou léger ?', 'regarder la balance', lourd, 'Sur une balance, le plateau le plus <b>lourd</b> descend. Le plus <b>léger</b> monte.', balance('🍉', '🪶', 1)),

  L('fabrique', 'objets', '🔨', 'Fabriqué ou naturel ?', 'par les humains', fabrique, 'Le caillou vient de la nature. Les ciseaux ont été <b>fabriqués</b> par des humains.', montre(['🪨', 'naturel'], ['✂️', 'fabriqué'])),
  L('besoin', 'objets', '🔦', 'J\'en ai besoin !', 'choisir le bon objet', besoin, 'Chaque objet a été inventé pour <b>servir à quelque chose</b>. Le parapluie protège de la pluie.', montre(['☂️', 'la pluie'], ['🔑', 'la porte'], ['⌚', 'l\'heure'])),

  L('trier', 'nature', '♻️', 'Je trie', 'chaque déchet dans son bac', trier, 'Quand on <b>trie</b>, on peut fabriquer de nouveaux objets avec les déchets. Chaque déchet a son bac.', montre(...BACS.map(([, x, nom]) => [x, nom.replace(/^l[ea] /, '')]))),
  L('geste', 'nature', '🚰', 'Les bons gestes', 'pour l\'eau, l\'air, les animaux', geste, 'Fermer le robinet, éteindre la lumière, respecter les animaux : de <b>petits gestes</b> aident la nature.', montre(['🚰', 'l\'eau'], ['💡', 'la lumière'], ['🐞', 'les animaux'])),
];
