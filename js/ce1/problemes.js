// L'Agence des Enquêtes (CE1) : résoudre des problèmes, lire un tableau et un diagramme en barres.
// D'après le programme de mathématiques du cycle 2 (2024). Après une erreur, l'indice montre un schéma en barres.
// Un problème s'écrit comme ceux de la Montagne des Nombres : { e, texte, r, nom, calculs, pieges, indice }.
import { diagramme, pick, rand, shuffle } from '../cp/pics.js';
import { b, colle, kase, question, reponses } from '../ce2/cases.js';
import { barres, bravo, enonce, fois, part, probleme, sens } from '../ce2/problemes.js';
import { feuille, lireCase, maj, releve, reponse, tirer } from '../ce2/donnees.js';
import { fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'signe', emoji: '🔍', title: 'Ajouter ou enlever ?', subtitle: 'Les premières enquêtes' },
  { id: 'comparer', emoji: '🐾', title: 'De plus, de moins', subtitle: 'Comparer deux amis' },
  { id: 'fois', emoji: '🧺', title: 'Plusieurs fois', subtitle: 'Des paquets et des partages' },
  { id: 'grand', emoji: '🗝️', title: 'Les grandes enquêtes', subtitle: 'Trouver la question cachée' },
  { id: 'relever', emoji: '📊', title: 'Tableaux et graphiques', subtitle: 'Lire les indices' },
];

// ---------- Ajouter ou enlever ? ----------

// Un tout T et ses deux parties a et b ; on cherche l'un des trois
const PARTIES = [
  ['🚲', 'T', 'vélos', (T, x, y) => `Il y a ${x} vélos rouges et ${y} vélos bleus. Combien de vélos y a-t-il en tout ?`],
  ['📚', 'T', 'livres', (T, x, y) => `Sur l'étagère, il y a ${x} contes et ${y} bandes dessinées. Combien de livres cela fait-il ?`],
  ['🧒', 'a', 'filles', (T, x, y) => `Dans l'école, il y a ${T} élèves. ${y} sont des garçons. Combien y a-t-il de filles ?`],
  ['🌷', 'b', 'tulipes jaunes', (T, x) => `Le bouquet géant a ${T} tulipes. ${x} sont rouges, les autres sont jaunes. Combien y a-t-il de tulipes jaunes ?`],
  ['🐟', 'T', 'poissons', (T, x, y) => `Le grand bassin a ${x} poissons. Le petit bassin en a ${y}. Combien de poissons y a-t-il en tout ?`],
  ['🎟️', 'a', 'places', (T, x, y) => `La salle a ${T} places. ${y} places sont prises. Combien de places sont libres ?`],
];
const HISTOIRES = [
  ['🌰', 'T', 'noisettes', (T, x, y) => `Mahana a ${x} noisettes. Elle en trouve ${y}. Combien en a-t-elle maintenant ?`],
  ['🚌', 'a', 'passagers', (T, x, y) => `Il y a ${T} passagers dans le train. ${y} descendent. Combien reste-t-il de passagers ?`],
  ['🐚', 'b', 'coquillages', (T, x) => `Bao avait ${x} coquillages. Il en trouve d'autres. Maintenant, il en a ${T}. Combien en a-t-il trouvé ?`],
  ['🪙', 'b', 'pièces', (T, x) => `Hina avait ${T} pièces d'or. Elle en a perdu. Il lui en reste ${x}. Combien en a-t-elle perdu ?`],
  ['🖍️', 'a', 'crayons', (T, x, y) => `Lani reçoit ${y} crayons. Maintenant, elle en a ${T}. Combien en avait-elle avant ?`],
  ['🍪', 'T', 'biscuits', (T, x, y) => `Momo mange ${y} biscuits. Il en reste ${x} dans la boîte. Combien y en avait-il au début ?`],
];
const dit = (k, cherche, n) => (k === cherche ? '?' : n);
const tirage = (jeux) => { const p = pick(jeux), x = rand(21, 290), y = rand(12, 95); return [...p, x, y, x + y]; };
const ajouter = (jeux) => () => {
  const [e, cherche, nom, dire, a, c, T] = tirage(jeux), s = part(a, c);
  const [x, signe, y, r] = { T: [a, '+', c, T], a: [T, '−', c, a], b: [T, '−', a, c] }[cherche];
  return {
    e, nom, r, x, signe, y, texte: dire(T, a, c), calculs: [`${x} ${signe} ${y}`], pieges: [signe === '+' ? Math.abs(a - c) : x + y, r + 10, r - 10],
    indice: `${cherche === 'T' ? 'On cherche le <b>tout</b> : réunis les deux parties.' : `Le tout, c'est <b>${T}</b>. On cherche une <b>partie</b> : enlève l'autre.`}${barres(['', [dit('T', cherche, T), 1]], ['', [dit('a', cherche, a), s], [dit('b', cherche, c), 1 - s]])}`,
  };
};
const TOUS = [...PARTIES, ...HISTOIRES];

// Ranger les nombres de l'histoire dans le schéma ; « ? » est ce qu'on cherche
function schema() {
  const [e, cherche, , dire, x, y, T] = tirage(TOUS), order = [['T', T], ['a', x], ['b', y]].map(([k, n]) => String(dit(k, cherche, n)));
  const piege = cherche === 'T' ? Math.abs(x - y) : T + (cherche === 'a' ? y : x), r = { T, a: x, b: y }[cherche];
  if (x === y || order.includes(String(piege))) return schema();
  // En bas, la partie connue vient toujours avant celle qu'on cherche
  const cases = cherche === 'a' ? [order[0], order[2], order[1]] : order;
  return question('Range les nombres dans le schéma.', `${enonce(e, dire(T, x, y))}<div class="cp-cases ce1-schema" role="group" aria-label="Le schéma">${['En tout', cherche === 'T' ? 'Une partie' : 'Ce que tu connais', cherche === 'T' ? 'L\'autre partie' : 'Ce que tu cherches'].map((n, i) => `<p><small>${n}</small>${kase(i)}</p>`).join('')}</div>`,
    cases, shuffle([...cases, String(piege)]).map((k) => ({ key: k, html: `<span class="cp-word cp-word--opt">${k}</span>` })),
    [`En haut, c'est <b>tout</b> ensemble. ${cherche === 'T' ? 'C\'est ce qu\'on cherche : <b>?</b>' : 'Relis : quel est le plus grand nombre ?'}`, cherche === 'T' ? `Le premier nombre de l'histoire est ${b(x)}.` : 'Quel nombre de l\'histoire est <b>une partie</b> du tout ?', cherche === 'T' ? `L'autre partie, c'est ${b(y)}.` : 'Ce qu\'on cherche s\'écrit <b>?</b>'],
    cherche === 'T' ? `On réunit : ${x} + ${y} = ${b(r)}` : `On enlève : ${T} − ${T - r} = ${b(r)}`);
}

// ---------- De plus, de moins ----------

const AMIS = ['Bao', 'Lani', 'Hina', 'Nalu', 'Momo', 'Koa'];
const OBJETS = [['🐚', 'coquillages', 'de coquillages'], ['⭐', 'étoiles', 'd\'étoiles'], ['🌰', 'noisettes', 'de noisettes'], ['🖼️', 'images', 'd\'images'], ['🍓', 'fraises', 'de fraises']];
// G en a le plus, P le moins, d est l'écart ; cherche : 'g', 'p' ou 'd'
const comparer = (jeux) => () => {
  const [e, nom, deNom] = pick(OBJETS), [G, P] = shuffle(AMIS), p = rand(15, 140), d = rand(4, 45), g = p + d, s = part(p, d);
  if (p === d) return comparer(jeux)();
  const [cherche, piege, texte] = pick(jeux)({ G, P, g, p, d, nom, deNom }), r = { g, p, d }[cherche];
  return {
    e, nom, r, texte, pieges: [piege, r + 10, r - 10], calculs: [cherche === 'g' ? `${p} + ${d}` : `${g} − ${cherche === 'p' ? d : p}`],
    indice: `Qui en a le plus ? C'est <b>${G}</b> !${barres([G, [dit('g', cherche, g), 1]], [P, [dit('p', cherche, p), s], [dit('d', cherche, d), 1 - s, cherche === 'd' ? '' : 'is-ecart']])}`,
  };
};
const PLUS = [
  ({ G, P, g, p, d, nom, deNom }) => ['g', p - d > 0 ? p - d : g + d, `${P} a ${p} ${nom}. ${G} en a <b>${d} de plus</b>. Combien ${deNom} a ${G} ?`],
  ({ G, P, g, d, nom, deNom }) => ['p', g + d, `${G} a ${g} ${nom}. ${P} en a <b>${d} de moins</b>. Combien ${deNom} a ${P} ?`],
];
const ECART = [
  ({ G, P, g, p, nom, deNom }) => ['d', g + p, `${G} a ${g} ${nom}. ${P} en a ${p}. Combien ${deNom} ${G} a-t-il <b>de plus</b> ?`.replace(/((?:Lani|Hina|Nalu) a-t-)il/, '$1elle')],
  ({ G, P, g, p, nom, deNom }) => ['d', g + p, `${P} a ${p} ${nom}. ${G} en a ${g}. Combien ${deNom} <b>manque</b>-t-il à ${P} pour en avoir autant ?`],
];

// ---------- Plusieurs fois ----------

const PAQUETS = [
  ['🥚', 'œufs', (g, k) => `Il y a ${g} boîtes. Dans chaque boîte, il y a ${k} œufs. Combien d'œufs y a-t-il en tout ?`],
  ['🪑', 'chaises', (g, k) => `Dans la salle, il y a ${g} rangées de ${k} chaises. Combien de chaises cela fait-il ?`],
  ['🌸', 'fleurs', (g, k) => `Mahana prépare ${g} bouquets de ${k} fleurs. Combien de fleurs lui faut-il ?`],
  ['🚗', 'roues', (g) => `Le garage a ${g} voitures. Une voiture a 4 roues. Combien de roues y a-t-il ?`],
];
function paquets() {
  const [e, nom, dire] = pick(PAQUETS), g = rand(3, 9), k = e === '🚗' ? 4 : rand(3, 10), r = g * k;
  return { e, nom, r, texte: dire(g, k), calculs: [`${g} × ${k}`], pieges: [g + k, r + k, r - k], indice: `C'est <b>${g} fois ${k}</b>, pas ${g} + ${k} !${barres(['', ...fois(g, k)])}` };
}

const PARTAGES = [
  ['🍪', false, 'biscuits', (T, k) => `${k} amis se partagent ${T} biscuits. Ils en ont tous autant. Combien de biscuits a chaque ami ?`],
  ['🌰', false, 'noisettes', (T, k) => `On partage ${T} noisettes entre ${k} écureuils. Combien de noisettes a chaque écureuil ?`],
  ['🧒', true, 'équipes', (T, k) => `${T} enfants font des équipes de ${k}. Combien d'équipes y a-t-il ?`],
  ['🖼️', true, 'pages', (T, k) => `Bao colle ${T} images. Il en met ${k} par page. Combien de pages remplit-il ?`],
];
function partager() {
  const [e, groupes, nom, dire] = pick(PARTAGES), k = rand(2, 6), r = rand(3, 9), T = k * r;
  return { e, nom, r, texte: dire(T, k), pieges: [T - k, r + 2], calculs: [`${groupes ? `${r} × ${k}` : `${k} × ${r}`} = ${T}`], lien: ' : ',
    indice: `${groupes ? `Combien de fois <b>${k}</b> dans ${T} ?` : `${k} parts pareilles font ${T}.`} Cherche dans la table de <b>${k}</b>. ${barres(['', [T, 1]], ['', ...(groupes ? [[k, 1], [k, 1], ['… ?', 2]] : fois(k, '?'))])}` };
}

// « 4 de plus » ou « 4 fois 7 » ? On choisit seulement le calcul
const CALCULS = [
  (n, k) => ['+', `Koa a ${n} billes. Il en gagne ${k}. Combien en a-t-il maintenant ?`],
  (n, k) => ['−', `Koa a ${n} billes. Il en perd ${k}. Combien lui en reste-t-il ?`],
  (n, k) => ['×', `Il y a ${n} sacs. Dans chaque sac, il y a ${k} billes. Combien de billes y a-t-il en tout ?`],
  (n, k) => ['×', `Un livre coûte ${n} euros. Hina achète ${k} livres pareils. Combien paie-t-elle ?`],
  (n, k) => ['+', `Lani a ${n} ans. Son frère a ${k} ans de plus. Quel âge a son frère ?`],
  (n, k) => ['−', `Il y a ${n} canards sur l'eau. ${k} s'envolent. Combien de canards reste-t-il ?`],
];
const POURQUOI = { '+': 'Le nombre <b>grandit</b> d\'un seul coup : on ajoute.', '−': 'Il y en a <b>moins</b> à la fin : on enlève.', '×': 'On compte <b>plusieurs fois</b> la même chose : on multiplie.' };
function calcul() {
  const n = rand(6, 12), k = rand(2, 5), [signe, texte] = pick(CALCULS)(n, k), dire = (s) => `${n} ${s} ${k}`, r = { '+': n + k, '−': n - k, '×': n * k }[signe];
  return quatre('Quel calcul faut-il faire ?', enonce('🧮', texte), dire(signe), ['+', '−', '×'].map(dire), POURQUOI[signe], `${dire(signe)} = ${b(r)}`, { layout: 'three' });
}

// ---------- Les grandes enquêtes ----------

// Une histoire sans question : une seule question a sa réponse dans l'histoire
const SANS_QUESTION = [
  (x, y) => ['🐇', `Dans le pré, il y a ${x} lapins blancs et ${y} lapins gris.`, 'Combien y a-t-il de lapins en tout ?', ['Combien y a-t-il de carottes ?', 'Quel âge ont les lapins ?', 'Combien de lapins dorment ?'], 'lapins blancs, lapins gris'],
  (x, y) => ['🎈', `Le marchand a ${x + y} ballons. Il en vend ${y}.`, 'Combien de ballons lui reste-t-il ?', ['Combien coûte un ballon ?', 'De quelle couleur sont les ballons ?', 'Combien d\'enfants jouent ?'], 'les ballons au début, les ballons vendus'],
  (x, y) => ['🎂', `Pour la fête, on a fait ${x} tartes et ${y} gâteaux.`, 'Combien de desserts a-t-on faits ?', ['Combien d\'invités sont venus ?', 'À quelle heure est la fête ?', 'Combien de bougies y a-t-il ?'], 'les tartes, les gâteaux'],
  (x, y) => ['📖', `Le livre de Hina a ${x + y} pages. Elle a déjà lu ${x} pages.`, 'Combien de pages lui reste-t-il à lire ?', ['Combien de livres a Hina ?', 'Combien coûte le livre ?', 'Combien d\'images a le livre ?'], 'toutes les pages, les pages lues'],
  (x, y) => ['🏃', `Bao court ${x + y} mètres. Lani court ${x} mètres.`, 'Combien de mètres Bao a-t-il courus de plus ?', ['Combien de minutes Bao a-t-il couru ?', 'Quel âge a Lani ?', 'Combien de tours Lani a-t-elle faits ?'], 'les mètres de Bao, les mètres de Lani'],
];
function poser() {
  const [e, texte, juste, faux, sait] = pick(SANS_QUESTION)(rand(21, 60), rand(11, 20));
  return quatre('Quelle question peut-on résoudre ?', enonce(e, texte), juste, shuffle(faux).slice(0, 2), `L'histoire dit seulement : <b>${sait}</b>.`, `On sait tout ce qu'il faut pour répondre : ${b(juste)}`, { layout: 'one' });
}

// Deux calculs à la suite : [émoji, nom, histoire, question cachée, a, signe, c, signe, d]
const DEUX = [
  () => { const x = rand(20, 60), y = rand(11, 39), z = rand(5, 18); return ['🚌', `Il y a ${x} passagers dans le bus. ${y} montent, puis ${z} descendent. Combien sont-ils maintenant ?`, `combien de passagers quand ${y} sont montés ?`, x, '+', y, '−', z]; },
  () => { const y = rand(11, 25), z = rand(11, 25), x = y + z + rand(12, 60); return ['🖼️', `Mahana a ${x} images. Elle en donne ${y} à Bao, puis ${z} à Lani. Combien lui en reste-t-il ?`, `combien d'images après en avoir donné ${y} ?`, x, '−', y, '−', z]; },
  () => { const x = rand(3, 8), z = rand(3, 9); return ['🥚', `Hina a ${x} boîtes de 6 œufs et encore ${z} œufs. Combien d'œufs a-t-elle en tout ?`, `combien d'œufs dans les ${x} boîtes ?`, x, '×', 6, '+', z]; },
  () => { const x = rand(3, 6), y = rand(5, 10), z = rand(3, 9); return ['🪑', `Il y a ${x} rangées de ${y} chaises. ${z} chaises sont vides. Combien de chaises sont prises ?`, 'combien de chaises en tout ?', x, '×', y, '−', z]; },
  () => { const x = rand(20, 45), y = rand(11, 29), z = rand(11, 29); return ['🌳', `Dans la forêt, on plante ${x} sapins, ${y} chênes et ${z} hêtres. Combien d'arbres plante-t-on ?`, 'combien de sapins et de chênes ?', x, '+', y, '+', z]; },
];
const faire = (x, s, y) => ({ '+': x + y, '−': x - y, '×': x * y }[s]);
function deux() {
  const [e, texte, cachee, x, s1, y, s2, z] = pick(DEUX)(), m = faire(x, s1, y), r = faire(m, s2, z), order = [m, r];
  return question('Fais les deux calculs.', `${enonce(e, texte)}<div class="reponse cp-cases ce1-suite" role="group" aria-label="Les deux calculs"><span>${x} ${s1} ${y} = ${kase(0)}</span><span><u>${m}</u> ${s2} ${z} = ${kase(1)}</span></div>`,
    order, reponses(order, shuffle([faire(x, s2, z), m + 10, r + 10, m - 1])), [`Cherche d'abord : <b>${cachee}</b>`, `Pars de ${b(m)}, puis fais ${b(`${s2} ${z}`)}.`],
    `${x} ${s1} ${y} = ${m}, puis ${m} ${s2} ${z} = ${b(r)}`);
}

// ---------- Tableaux et graphiques ----------

const TABLEAUX = [
  ['Fruits vendus au marché', ['Pommes', 'Poires', 'Cerises', 'Bananes'], ['Samedi', 'Dimanche'], (l, c) => `Combien de ${b(l.toLowerCase())} a-t-on vendues ${c ? b(c.toLowerCase()) : 'en tout'} ?`],
  ['Les sports des classes', ['Le foot', 'La danse', 'Le judo', 'Le vélo'], ['CP', 'CE1'], (l, c) => `Combien d'enfants ${c ? `de ${b(c)} ` : ''}ont choisi ${b(l.toLowerCase())}${c ? '' : ' en tout'} ?`],
  ['Animaux du refuge', ['Chats', 'Chiens', 'Lapins', 'Tortues'], ['Petits', 'Grands'], (l, c) => `Combien y a-t-il de ${c ? b(c.toLowerCase()).replace('ands', l === 'Tortues' ? 'andes' : 'ands').replace('its', l === 'Tortues' ? 'ites' : 'its') : ''} ${b(l.toLowerCase())}${c ? '' : ' en tout'} ?`],
];

const JOURS = ['lundi', 'mardi', 'jeudi', 'vendredi'];
const RELEVES = [
  { titre: 'Les dents tombées en CE1', noms: ['mars', 'avril', 'mai', 'juin'], nom: 'dents', combien: (m) => `Combien de dents en ${b(m)} ?`, extreme: (m) => `Quel mois a eu ${b(m)} de dents tombées ?`, plus: (x, y) => `Combien de dents de plus en ${b(x)} qu'en ${b(y)} ?` },
  { titre: 'Les livres prêtés', noms: JOURS, nom: 'livres', combien: (j) => `Combien de livres ${b(j)} ?`, extreme: (m) => `Quel jour a-t-on prêté ${b(m)} de livres ?`, plus: (x, y) => `Combien de livres de plus ${b(x)} que ${b(y)} ?` },
  { titre: 'Les fruits préférés', noms: ['pomme', 'fraise', 'banane', 'poire'], nom: 'enfants', combien: (f) => `Combien d'enfants préfèrent la ${b(f)} ?`, extreme: (m) => `Quel fruit a ${b(m)} de voix ?`, plus: (x, y) => `Combien de voix de plus pour la ${b(x)} que pour la ${b(y)} ?` },
];
const graphique = (R, V, k) => feuille(R.titre, diagramme(1, 10, R.noms.map((nom, i) => [nom, i === k ? [0] : V[i]])));
const releves = () => [pick(RELEVES), tirer(4, () => rand(1, 10)), rand(0, 3)];

function lireBarre() {
  const [R, V, k] = releves(), v = V[k];
  if (Math.random() < 0.3) {
    const plus = Math.random() < 0.5, nom = R.noms[V.indexOf(Math[plus ? 'max' : 'min'](...V))];
    return quatre(R.extreme(plus ? 'le plus' : 'le moins'), graphique(R, V), nom, R.noms.filter((x) => x !== nom), `Cherche la barre la plus ${b(plus ? 'haute' : 'basse')}. Lis son nom en dessous.`, `La barre la plus ${plus ? 'haute' : 'basse'} : ${b(nom)}.`);
  }
  return quatre(R.combien(R.noms[k]), graphique(R, V), v, shuffle([v + 1, v - 1, v + 2, ...V]).filter((x) => x > 0), 'Pars du <b>haut</b> de la barre. Va tout droit jusqu\'au nombre.', `Le haut de la barre est au trait ${b(v)}.`);
}

function monterBarre() {
  const [R, V, k] = releves(), v = V[k];
  return { ...question(`${maj(R.noms[k])} : ${b(`${v} ${R.nom}`)}. Fais monter la barre.`.replace(/\b1 (\S+)s\b/, '1 $1'), graphique(R, V, k), [v], undefined, [`La barre doit s'arrêter au trait ${b(v)}.`], `Le haut de la barre est au trait ${b(v)}.`), monter: { max: 10, pas: 1 } };
}

function comparerBarres() {
  const [R, V] = releves(), [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2).sort((x, y) => V[y] - V[x]), order = [V[i], V[j], V[i] - V[j]];
  if (new Set(order).size < 3) return comparerBarres();
  return question(R.plus(R.noms[i], R.noms[j]), graphique(R, V) + reponse(`${kase(0)} − ${kase(1)} = ${kase(2)}`), order, reponses(order, shuffle([V[i] + 1, V[j] + 1, V[i] - 1, V[i] + 2])),
    [`Lis la barre ${b(R.noms[i])}.`, `Lis la barre ${b(R.noms[j])}.`, `Cherche l'écart : ${b(`${V[i]} − ${V[j]}`)}.`], `${V[i]} − ${V[j]} = ${b(V[i] - V[j])}`);
}

// ---------- Niveaux ----------

const L = niveaux('ce1-pb');
export const LEVELS = [
  L('parties', 'signe', '🧩', 'Le tout, les parties', 'réunir ou séparer', probleme(ajouter(PARTIES)), 'On cherche <b>tout</b> ensemble ? On ajoute. On cherche seulement <b>une partie</b> ? On enlève l\'autre partie.', barres(['', ['en tout', 1]], ['', ['une partie', 1], ['l\'autre', 1]])),
  L('histoires', 'signe', '🎬', 'Avant, après', 'l\'histoire bouge', probleme(ajouter(HISTOIRES)), 'Il se passe quelque chose ! Demande-toi ce qu\'on cherche : <b>avant</b>, <b>pendant</b>, ou <b>après</b> ?'),
  L('signe', 'signe', '➕', 'Plus ou moins ?', 'le signe, puis le résultat', () => sens(ajouter(TOUS)()), 'Choisis d\'abord le signe : <b>+</b> ou <b>−</b> ? Ensuite, trouve le résultat.'),
  L('schema', 'signe', '📐', 'Le schéma', 'dessiner l\'histoire', schema, 'Un schéma aide à voir l\'histoire. En haut, il y a le <b>tout</b>. En bas, les <b>deux parties</b>. Ce qu\'on cherche s\'écrit <b>?</b>', barres(['', [50, 1]], ['', [30, 0.6], ['?', 0.4]])),

  L('plus', 'comparer', '⬆️', 'De plus, de moins', '12 de plus que Bao', probleme(comparer(PLUS)), 'Bao a 20 images. Lani en a <b>5 de plus</b>. Lani en a plus que Bao : 20 + 5 = <b>25</b>.', barres(['Lani', ['?', 1]], ['Bao', [20, 0.7], [5, 0.3, 'is-ecart']])),
  L('ecart', 'comparer', '↔️', 'Quel écart ?', 'combien de plus ?', probleme(comparer(ECART)), 'Lani a 25 images, Bao en a 20. L\'<b>écart</b>, c\'est ce que Lani a en plus : 25 − 20 = <b>5</b>.', barres(['Lani', [25, 1]], ['Bao', [20, 0.7], ['?', 0.3]])),

  L('paquets', 'fois', '📦', 'Des paquets pareils', '5 boîtes de 6', probleme(paquets), '5 boîtes de 6 œufs, c\'est <b>5 fois 6</b> : 5 × 6 = <b>30</b> œufs.', barres(['', ...fois(5, 6)])),
  L('partager', 'fois', '🍪', 'Partager', 'tous la même part', probleme(partager), '3 amis se partagent 12 biscuits. Combien chacun ? 3 × <b>4</b> = 12. Chacun en a <b>4</b>.', barres(['', [12, 1]], ['', ...fois(3, 4)])),
  L('calcul', 'fois', '🧮', 'Quel calcul ?', '+, − ou ×', calcul, 'Ici, pas besoin de calculer. Trouve seulement le <b>bon calcul</b>. Ajouter, enlever ou multiplier ?', fiche('ajouter : <b>+</b>', 'enlever : <b>−</b>', 'plusieurs fois : <b>×</b>')),

  L('question', 'grand', '❓', 'La bonne question', 'que peut-on chercher ?', poser, 'Cette fois, l\'histoire n\'a pas de question. Trouve la question à laquelle on <b>peut</b> répondre.'),
  L('deux', 'grand', '🗝️', 'Deux calculs', 'une étape, puis l\'autre', deux, 'Une grande enquête cache une petite question. Fais le premier calcul. Son résultat sert pour le <b>deuxième</b> !', fiche('30 + 12 = <b>42</b>', '<b>42</b> − 5 = <b>37</b>')),

  L('tableau', 'relever', '📋', 'Lire un tableau', 'une ligne, une colonne', () => lireCase(TABLEAUX, 40), 'Suis la <b>ligne</b> avec un doigt et la <b>colonne</b> avec un autre. La réponse est là où ils se croisent.', releve(['Samedi', 'Dimanche'], [['Pommes', 12, 20], ['Poires', 15, 11]])),
  L('barres', 'relever', '📊', 'Lire un graphique', 'le haut de la barre', lireBarre, 'Plus la barre est haute, plus il y en a ! Pars du <b>haut</b> de la barre et va tout droit jusqu\'au nombre.', diagramme(1, 5, [['pomme', 3], ['fraise', 5], ['poire', 2]])),
  L('monter', 'relever', '🏗️', 'Dessiner une barre', 'avec ton doigt', monterBarre, '<b>Tire la barre</b> avec ton doigt, ou touche ▲ et ▼. Puis touche « C\'est bon ».', diagramme(1, 5, [['lundi', 4], ['mardi', 1], ['jeudi', 3]])),
  L('comparer', 'relever', '🔎', 'Comparer deux barres', 'combien de plus ?', comparerBarres, 'Lis une barre, puis l\'autre. Ensuite, cherche l\'<b>écart</b> : 5 − 3 = <b>2</b> de plus.', diagramme(1, 5, [['pomme', 3], ['fraise', 5]])),
];
