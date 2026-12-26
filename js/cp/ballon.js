// Le Grand Ballon (histoire-géographie CP) : le temps de ma vie, autour de l'école, la Terre vue d'en haut.
// D'après le programme d'histoire-géographie du cycle 2 (2026).
import { rand, shuffle } from './pics.js';
import { autres, tire } from '../anglais/bus.js';
import { kase } from '../ce2/cases.js';
import { suite } from '../ce2/sciences.js';
import { CONTINENTS, PAYS } from '../ce2/cartes.js';
import { atlas, continent, ETATS, MERS, partie, surLaCarte, trace } from '../ce2/geographie.js';
import { base, carte, dire, ecouter, grand, image, images, maj, montre, texte } from './serre.js';

export const CHAPTERS = [
  { id: 'temps', emoji: '⏰', title: 'Le temps de ma vie', subtitle: 'Le jour, la nuit, ma famille' },
  { id: 'ecole', emoji: '🏫', title: 'Autour de l\'école', subtitle: 'Les plans et les trajets' },
  { id: 'terre', emoji: '🌍', title: 'Vu du ballon', subtitle: 'La Terre, les océans, la France' },
];

// ---------- Le temps de ma vie ----------

// [phrase, dessin, bonne réponse, explication]
const JOURNUIT = [
  ['Le soleil éclaire la cour.', '☀️', 'jour', 'Quand on voit le soleil, il fait jour.'], ['Le ciel est noir et plein d\'étoiles.', '🌟', 'nuit', 'On voit les étoiles quand le ciel est noir.'], ['Les enfants jouent à la récréation.', '⚽', 'jour', 'L\'école est ouverte pendant la journée.'], ['La chouette part chasser.', '🦉', 'nuit', 'La chouette dort le jour, et elle chasse la nuit.'],
  ['On mange à la cantine.', '🍽️', 'jour', 'À midi, il fait jour.'], ['Presque tout le monde dort.', '😴', 'nuit', 'La nuit, notre corps se repose.'], ['Les abeilles volent de fleur en fleur.', '🐝', 'jour', 'Les abeilles dorment la nuit, dans la ruche.'], ['Les lampes de la rue sont allumées.', '💡', 'nuit', 'Il fait trop noir : les lampes nous éclairent.'],
];
// Des questions de cours : [question, dessin, bonne réponse, autres réponses, explication, indice]
const cours = ([goal, dessin, bon, faux, good, aide]) => ecouter(goal, carte(dessin.startsWith('<') ? dessin : grand(dessin)), bon, shuffle([bon, ...faux]).map((t) => [t, '', t]), good, aide);
const TERRE = [
  ['Pourquoi fait-il jour, puis nuit ?', '🌍', 'la Terre tourne', ['le soleil s\'éteint', 'les nuages le cachent'], 'La <b>Terre tourne</b> comme une toupie. Notre pays passe au soleil, puis à l\'ombre.', 'Le soleil brille toujours, même quand on ne le voit pas.'],
  ['En combien de temps la Terre fait-elle un tour ?', '🌍', 'un jour et une nuit', ['une heure', 'une année'], 'Un tour dure <b>24 heures</b> : un jour et une nuit.', 'Pense à demain matin, quand le soleil revient.'],
  ['Ici, il fait jour. Que fait-il de l\'autre côté de la Terre ?', '🌍', 'il fait nuit', ['il fait jour aussi', 'il pleut toujours'], 'Le soleil éclaire <b>un seul côté</b> de la Terre à la fois.', 'Le soleil ne peut pas éclairer les deux côtés d\'un ballon.'],
];
function jour(pioche = []) {
  const x = tire(pioche, [...JOURNUIT, ...TERRE]);
  if (x.length > 4) return cours(x);
  const [phrase, e, bon, good] = x;
  return ecouter(`${phrase} C'est le jour ou la nuit ?`, carte(grand(e)), bon, [['jour', '☀️', 'le jour'], ['nuit', '🌙', 'la nuit']], `C'est <b>${bon === 'jour' ? 'le jour' : 'la nuit'}</b>. ${good}`, 'Le jour, le soleil nous éclaire. La nuit, il fait noir.');
}

// Une frise à remplir, dans l'ordre
const ranger = (goal, l, aides, good) => ({
  ...base(goal, suite(l.map((_, i) => kase(i))), l.map(([, nom]) => nom).join(' '), good, ''), order: l.map(([, nom]) => nom), hint: (_, i) => dire(aides[i ? (i < l.length - 1 ? 1 : 2) : 0]),
  options: shuffle(l).map(([e, nom]) => ({ key: nom, html: image(e, nom) })), images: true, layout: l.length === 3 ? 'three' : 'quatre', variante: l.map(([, nom]) => nom).join(),
});
const MOMENTS = [['🌅', 'se lever'], ['🥣', 'petit déjeuner'], ['🎒', 'aller à l\'école'], ['🍽️', 'déjeuner'], ['🍪', 'goûter'], ['🍲', 'dîner'], ['😴', 'dormir']];
const VIES = [[['👶', 'le bébé'], ['👧', 'la fillette'], ['👩', 'la femme'], ['👵', 'la mamie']], [['👶', 'le bébé'], ['👦', 'le garçon'], ['👨', 'l\'homme'], ['👴', 'le papi']]];
function journee() {
  if (Math.random() < 0.25) {
    const l = VIES[rand(0, 1)], x = rand(0, 3);
    return ranger('Range, du plus jeune au plus vieux.', x < 3 ? l.filter((_, i) => i !== x) : l, ['Qui est né le dernier ? C\'est le plus jeune.', 'Qui est un peu plus vieux ?', 'Il ne reste plus que le plus vieux.'], 'On naît <b>bébé</b>, on grandit, puis on vieillit. On ne revient jamais en arrière.');
  }
  const n = rand(3, 4), garde = shuffle([...MOMENTS.keys()]).slice(0, n);
  return ranger('Range les moments de la journée, du matin au soir.', MOMENTS.filter((_, i) => garde.includes(i)), ['Que fais-tu en premier ? Pense au matin.', 'Et juste après, que fais-tu ?', 'Il ne reste plus que le soir.'], 'Ta <b>frise</b> de la journée est dans l\'ordre, du matin au soir.');
}

const QUAND = { avant: ['⏪', 'c\'est déjà passé'], pendant: ['📍', 'c\'est aujourd\'hui'], apres: ['⏩', 'ce n\'est pas encore arrivé'] };
const PHRASES = [
  ['Hier, j\'ai planté une graine.', '🌱', 'avant', 'Hier'], ['Demain, nous irons à la piscine.', '🏊', 'apres', 'Demain'], ['Aujourd\'hui, je peins un dragon.', '🎨', 'pendant', 'Aujourd\'hui'], ['L\'année dernière, j\'étais à la maternelle.', '🧸', 'avant', 'L\'année dernière'],
  ['Bientôt, ce sera mon anniversaire.', '🎂', 'apres', 'Bientôt'], ['Avant-hier, il a neigé.', '⛄', 'avant', 'Avant-hier'], ['Après-demain, papi viendra.', '👴', 'apres', 'Après-demain'], ['En ce moment, tu joues avec Mahana.', '🐼', 'pendant', 'En ce moment'],
  ['Quand je serai grande, je serai pilote.', '✈️', 'apres', 'Quand je serai grande'], ['Il y a longtemps, mamie était une petite fille.', '👵', 'avant', 'Il y a longtemps'],
];
function hier(pioche = []) {
  const [phrase, e, bon, mot] = tire(pioche, PHRASES);
  return ecouter(phrase, carte(grand(e)), bon, Object.entries(QUAND).map(([k, [d, t]]) => [k, d, t]), `« ${mot} » : <b>${QUAND[bon][1]}</b>.`, 'Écoute bien le début de la phrase : il dit quand ça se passe.');
}

// L'arbre de la famille de Léa : [clé, dessin, prénom, qui c'est]
export const FAMILLE = [
  ['rose', '👵', 'Rose', 'la maman de maman'], ['paul', '👴', 'Paul', 'le papa de maman'], ['jeanne', '👵', 'Jeanne', 'la maman de papa'], ['louis', '👴', 'Louis', 'le papa de papa'],
  ['maman', '👩', 'maman', 'la maman de Léa'], ['papa', '👨', 'papa', 'le papa de Léa'], ['lea', '👧', 'Léa', 'la sœur de Tom'], ['tom', '👦', 'Tom', 'le frère de Léa'],
];
const LIENS = '<svg viewBox="0 0 200 150" preserveAspectRatio="none" aria-hidden="true"><path d="M25 25H75M125 25H175M50 25V75M150 25V75M50 75H150M100 75V100M75 125V100H125V125" fill="none" stroke="#8a5a33" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>';
export const arbre = (touche) => `<div class="arbre">${LIENS}${FAMILLE.map(([k, e, nom]) => (touche ? `<button data-part="${k}">` : '<span>') + `${grand(e)}<small>${nom}</small>${touche ? '</button>' : '</span>'}`).join('')}</div>`;
const LIENS_DITS = [...FAMILLE.map(([k, , , lien]) => [k, lien]), ['lea', 'la fille de papa'], ['tom', 'le fils de maman']];
function famille(pioche = []) {
  const [k, lien] = tire(pioche, LIENS_DITS), qui = (x) => FAMILLE.find((y) => y[0] === x);
  return { ...base(`Touche <b>${lien}</b>.`, arbre(true), k, `${maj(lien)}, c'est <b>${qui(k)[2]}</b>.${'rose jeanne'.includes(k) ? ' C\'est une grand-mère de Léa.' : 'paul louis'.includes(k) ? ' C\'est un grand-père de Léa.' : ''}`, (x) => `Ça, c'est ${qui(x)[2]}, ${qui(x)[3]}. Suis les traits.`), touch: true, consigne: 'Touche une personne de l\'arbre.' };
}

// ---------- Autour de l'école ----------

// Ce qu'on voit sur le plan de la classe : [clé, dessin, nom, « de » + nom]
const CLASSE = [['porte', '🚪', 'la porte', 'de la porte'], ['fenetre', '🪟', 'la fenêtre', 'de la fenêtre'], ['chaise', '🪑', 'la chaise', 'de la chaise'], ['plante', '🪴', 'la plante', 'de la plante'], ['poubelle', '🗑️', 'la poubelle', 'de la poubelle'], ['livres', '📚', 'les livres', 'des livres'], ['globe', '🌍', 'le globe', 'du globe'], ['ordi', '💻', 'l\'ordinateur', 'de l\'ordinateur'], ['cartable', '🎒', 'le cartable', 'du cartable'], ['horloge', '🕰️', 'l\'horloge', 'de l\'horloge']];
const COTES = [['à gauche', -1, 0, 'La gauche, c\'est le côté où on commence à lire une ligne.'], ['à droite', 1, 0, 'La droite, c\'est le côté où finit une ligne quand on lit.'], ['au-dessus', 0, -1, 'Au-dessus, c\'est plus haut.'], ['en dessous', 0, 1, 'En dessous, c\'est plus bas.']];
function classe() {
  const l = shuffle(CLASSE).slice(0, 9), [mot, dx, dy, aide] = COTES[rand(0, 3)], x = dx ? 1 : rand(0, 2), y = dy ? 1 : rand(0, 2); // on part du milieu : il y a toujours un voisin
  const ici = l[3 * y + x], bon = l[3 * (y + dy) + x + dx];
  return { ...base(`Sur le plan de la classe, touche ce qui est juste <b>${mot}</b> ${ici[3]}.`, `<div class="ville classe">${l.map(([k, e, nom]) => (k === ici[0] ? `<span aria-label="${nom}">${grand(e)}</span>` : `<button data-part="${k}" aria-label="${nom}">${grand(e)}</button>`)).join('')}</div>`, bon[0], `C'est <b>${bon[2]}</b>.`, aide), touch: true, consigne: 'Touche un dessin du plan.' };
}

// Les lieux de l'école : [clé, dessin, nom]
const LIEUX = [['classe', '✏️', 'la classe'], ['cour', '⚽', 'la cour'], ['cantine', '🍽️', 'la cantine'], ['toilettes', '🚽', 'les toilettes'], ['gymnase', '🤸', 'le gymnase'], ['bcd', '📚', 'la bibliothèque'], ['portail', '👋', 'le portail'], ['bureau', '☎️', 'le bureau de la directrice']];
const USAGES = [
  ['Où <b>mange</b>-t-on, à midi ?', 'cantine', 'On y va avec son plateau.'], ['Où joue-t-on à la <b>récréation</b> ?', 'cour', 'On y court, dehors.'], ['Où apprend-on à <b>lire et compter</b> ?', 'classe', 'On y a sa table et sa chaise.'], ['Où vas-tu pour faire <b>pipi</b> ?', 'toilettes', 'N\'oublie pas de te laver les mains en sortant.'],
  ['Où choisit-on un <b>livre</b> ?', 'bcd', 'On y parle tout doucement.'], ['Où fait-on des <b>galipettes</b> sur les tapis ?', 'gymnase', 'On y va en baskets.'], ['Où tes parents t\'attendent-ils <b>à la sortie</b> ?', 'portail', 'C\'est l\'entrée de l\'école.'], ['Qui téléphone aux parents, et <b>d\'où</b> ?', 'bureau', 'La directrice y travaille.'],
  ['Où te <b>laves</b>-tu les mains ?', 'toilettes', 'Il y a un lavabo et du savon.'], ['Où est le <b>tableau</b> ?', 'classe', 'Le maître ou la maîtresse y écrit.'],
];
function lieux(pioche = []) {
  const [goal, k, aide] = tire(pioche, USAGES), bon = LIEUX.find((x) => x[0] === k);
  return images(goal, '', bon, autres(LIEUX, bon, 3), `${k === 'toilettes' ? 'Ce sont' : 'C\'est'} <b>${bon[2]}</b>. ${aide}`, aide);
}

const dessus = (x) => `<svg class="croquis dessus" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="14" fill="#cfe6b4"/>${x}</svg>`;
// [clé, vu de côté, nom, vu d'en haut, ce qu'on voit : lu aussi par un lecteur d'écran]
export const VUES = [
  ['maison', '🏠', 'la maison', dessus('<path d="M16 22h68v28H16z" fill="#d9705c"/><path d="M16 50h68v28H16z" fill="#b9503f"/><path d="M16 50h68" stroke="#7d2f22" stroke-width="3"/><rect x="62" y="28" width="12" height="12" fill="#8a5a4a"/>'), 'on ne voit que son toit'],
  ['arbre', '🌳', 'l\'arbre', dessus('<circle cx="50" cy="50" r="36" fill="#4f9a45"/><g fill="#6fb95a"><circle cx="38" cy="36" r="11"/><circle cx="62" cy="40" r="12"/><circle cx="42" cy="62" r="12"/><circle cx="64" cy="64" r="9"/></g>'), 'on voit ses feuilles, mais pas son tronc'],
  ['voiture', '🚗', 'la voiture', dessus('<g fill="#2b2f36"><path d="M26 18h8v16h-8zM66 18h8v16h-8zM26 66h8v16h-8zM66 66h8v16h-8z"/></g><rect x="30" y="8" width="40" height="84" rx="12" fill="#e2453f"/><path d="M35 32h30l-3 9H38zM37 72h26l3 8H34z" fill="#bfe6fa"/><rect x="38" y="43" width="24" height="27" rx="4" fill="#c5332e"/>'), 'on voit son toit et son capot'],
  ['parapluie', '☂️', 'le parapluie', dessus('<path d="M50 12 77 23 88 50 77 77 50 88 23 77 12 50 23 23z" fill="#8c5fc7"/><path d="M50 12v76M12 50h76M23 23l54 54M77 23 23 77" stroke="#5f3a96" stroke-width="3"/><circle cx="50" cy="50" r="4" fill="#3b2360"/>'), 'il est tout rond, et on ne voit pas son manche'],
  ['lit', '🛏️', 'le lit', dessus('<rect x="24" y="8" width="52" height="84" rx="6" fill="#a9774b"/><rect x="28" y="13" width="44" height="75" rx="4" fill="#fff"/><rect x="34" y="17" width="32" height="16" rx="6" fill="#dbe9f5" stroke="#a9c3d8" stroke-width="2"/><path d="M28 42h44v46H28z" fill="#4fa3d6"/>'), 'on voit l\'oreiller et la couverture'],
  ['tasse', '☕', 'la tasse', dessus('<circle cx="46" cy="50" r="38" fill="#fff" stroke="#c9d3da" stroke-width="3"/><path d="M68 42h20a8 8 0 0 1 0 16H68z" fill="#fff" stroke="#9fb0bb" stroke-width="3"/><circle cx="46" cy="50" r="25" fill="#fff" stroke="#9fb0bb" stroke-width="4"/><circle cx="46" cy="50" r="20" fill="#7a4a2a"/>'), 'on voit le chocolat dedans'],
];
function vue(pioche = []) {
  const [v, enHaut] = tire(pioche, VUES.flatMap((x) => [[x, true], [x, false]])), reste = autres(VUES, v, 3), voit = (x) => `Vue d'en haut, ${x[2]} : ${x[4]}.`.replace('Vue d\'en haut, le', 'Vu d\'en haut, le').replace('Vue d\'en haut, l\'', 'Vu d\'en haut, l\'');
  return enHaut ? { ...images(`Le ballon passe au-dessus ${v[2].replace(/^le /, 'du ').replace(/^l(a |')/, 'de l$1')}. Que voit-on d'en haut ?`, carte(grand(v[1])), [v[0], v[3], v[4]], reste.map((x) => [x[0], x[3], x[4]]), voit(v), (k) => `Ça, c'est ${VUES.find((x) => x[0] === k)[2]}, vu d'en haut.`.replace(/(la [a-z]+), vu/, '$1, vue')) }
    : images('Voici un dessin <b>vu d\'en haut</b>. Qu\'est-ce que c\'est ?', carte(grand(v[3])), v.slice(0, 3), reste.map((x) => x.slice(0, 3)), voit(v), (k) => voit(VUES.find((x) => x[0] === k)));
}

// Un trajet sur le plan du quartier : la maison, puis des cases à compter
const QUARTIER = [['ecole', '🏫', 'l\'école'], ['boulangerie', '🥖', 'la boulangerie'], ['mairie', '🏛️', 'la mairie'], ['parc', '🌳', 'le parc'], ['hopital', '🏥', 'l\'hôpital'], ['stade', '⚽', 'le stade'], ['arret', '🚏', 'l\'arrêt de bus'], ['fontaine', '⛲', 'la fontaine']];
const cases = (n) => `<b>${n}</b> case${n > 1 ? 's' : ''}`;
function trajet() {
  const n = 4, hx = rand(0, 3), hy = rand(0, 3); let x, y;
  do { x = rand(0, 3); y = rand(0, 3); } while (Math.abs(x - hx) + Math.abs(y - hy) < 2 || Math.abs(x - hx) + Math.abs(y - hy) > 4);
  const l = Array(n * n).fill(null), but = QUARTIER[rand(0, 7)]; l[hy * n + hx] = 'maison'; l[y * n + x] = but;
  const libres = shuffle([...l.keys()].filter((i) => !l[i])); shuffle(QUARTIER.filter((q) => q !== but)).slice(0, 6).forEach((q, i) => { l[libres[i]] = q; });
  const pas = [[x - hx, 'la droite', 'la gauche'], [y - hy, 'le bas', 'le haut']].filter(([d]) => d).map(([d, plus, moins]) => `de ${cases(Math.abs(d))} vers <b>${d > 0 ? plus : moins}</b>`);
  return { ...base(`Pars de la maison. Avance ${pas.join(', puis ')}. Où arrives-tu ?`, `<div class="quadrillage quartier">${l.map((q) => (q === 'maison' ? `<span aria-label="la maison">${grand('🏠')}</span>` : q ? `<button data-part="${q[0]}" aria-label="${q[2]}">${grand(q[1])}</button>` : '<i></i>')).join('')}</div>`, but[0], `Tu arrives ici : <b>${but[2]}</b>. Tu sais suivre un <b>trajet</b> !`, 'Mets ton doigt sur la maison. Compte les cases une par une, sans compter la maison.'), touch: true, consigne: 'Touche l\'endroit où tu arrives.' };
}

// ---------- Vu du ballon ----------

// Les questions des cartes du CE2, avec la voix
const lu = (q) => ({ ...q, say: texte(q.goal), good: dire(q.good.html), hint: (k) => dire(q.hint(k).html) });
const monde = trace(Object.values(CONTINENTS).join(''));
// Le ballon au-dessus de la carte : [x, y, où, terre ou mer]
const SURVOLS = [
  [178, 92, 'de l\'Afrique', 'terre'], [250, 44, 'de l\'Asie', 'terre'], [290, 118, 'de l\'Océanie', 'terre'], [92, 104, 'de l\'Amérique du Sud', 'terre'], [68, 46, 'de l\'Amérique du Nord', 'terre'],
  [126, 60, 'de l\'océan Atlantique', 'mer'], [232, 110, 'de l\'océan Indien', 'mer'], [26, 92, 'de l\'océan Pacifique', 'mer'], [322, 70, 'de l\'océan Pacifique', 'mer'], [138, 122, 'de l\'océan Atlantique', 'mer'],
];
const vol = ([x, y]) => atlas('0 -2 340 172', `${monde}<g transform="translate(${x} ${y})"><circle class="cible" r="5"/><path d="M-5-15 0-6 5-15z" fill="#8a5a33"/><path d="M0-46c13 0 18 9 17 17-1 7-7 11-11 15H-6c-4-4-10-8-11-15-1-8 4-17 17-17z" fill="#ef5a4a" stroke="#8f2a1f" stroke-width="1.500"/><path d="M0-46c6 2 7 26 3 32h-6c-4-6-3-30 3-32z" fill="#ffe08a"/></g>`);
function survol(pioche = []) {
  const s = tire(pioche, SURVOLS), [, , ou, bon] = s;
  return ecouter('Sous le ballon, c\'est la <b>terre</b> ou la <b>mer</b> ?', vol(s), bon, [['terre', '🏝️', 'la terre'], ['mer', '🌊', 'la mer']], `Il vole au-dessus <b>${ou}</b>. ${bon === 'terre' ? 'C\'est un <b>continent</b>.' : 'C\'est une immense <b>mer</b>.'}`, 'La mer est en bleu.');
}

const MONDE = [
  ['Comment s\'appelle une très, très grande terre ?', '🌍', 'un continent', ['un océan', 'un village'], 'Un <b>continent</b>, comme l\'Afrique ou l\'Asie.', 'Un océan, c\'est de l\'eau.'],
  ['Vu de très haut, que voit-on le plus sur la Terre ?', '🌍', 'de l\'eau', ['de la terre', 'de la neige'], 'Les <b>océans</b> couvrent plus de la moitié de la Terre. C\'est pour ça qu\'on l\'appelle la planète bleue.', 'Regarde un globe : quelle couleur vois-tu le plus ?'],
  ['Comment va-t-on d\'un continent à l\'autre, sur l\'océan ?', '🛳️', 'en bateau', ['à vélo', 'en train'], 'Les <b>bateaux</b> traversent les océans pendant plusieurs jours.', 'Il faut quelque chose qui flotte.'],
];
const troisOceans = MERS.slice(0, 3);
const surOcean = surLaCarte(troisOceans, 'cet océan', atlas('0 -2 340 172', monde + troisOceans.map(([k, , , ...pts]) => partie(MERS)(k, pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" opacity="0"/><circle class="bouee" cx="${x}" cy="${y}" r="11"/>`).join(''))).join('')));
const ocean = (pioche = []) => { if (Math.random() < 0.35) return cours(MONDE[rand(0, 2)]); return lu(surOcean(pioche)); };

const europe = atlas('0 18 340 350', trace(PAYS.autres, 'loin') + ETATS.map(([k]) => partie(ETATS)(k, trace(PAYS[k]))).join(''), 'atlas--haut');
const PAYS_DITS = [
  ['Dans quel <b>continent</b> est la France ?', '🇫🇷', 'l\'Europe', ['l\'Afrique', 'l\'Asie'], 'La <b>France</b> est en <b>Europe</b>.', 'L\'Afrique est plus au sud, et l\'Asie est plus loin, à l\'est.'],
  ['Quelle est la <b>capitale</b> de la France ?', '🏙️', 'Paris', ['Lyon', 'Marseille'], 'La capitale, c\'est la ville la plus importante du pays : <b>Paris</b>.', 'On y voit la tour Eiffel.'],
  ['Quel <b>océan</b> touche la France ?', '🌊', 'l\'océan Atlantique', ['l\'océan Indien', 'l\'océan Pacifique'], 'L\'océan <b>Atlantique</b> est à l\'ouest de la France.', 'Il est entre l\'Europe et l\'Amérique.'],
  ['Comment s\'appelle cette <b>boule</b> qui montre la Terre ?', '🌍', 'un globe', ['un ballon', 'un planisphère'], 'Un <b>globe</b> est rond, comme la Terre.', 'Elle est ronde, et elle tourne sur son pied.'],
  ['Comment s\'appelle cette <b>carte</b> du monde, toute plate ?', atlas('0 -2 340 172', monde), 'un planisphère', ['un globe', 'un arbre'], 'Un <b>planisphère</b> montre toute la Terre d\'un seul coup d\'œil.', 'Le globe, lui, est rond.'],
  ['Où habitent <b>le plus</b> de gens ?', '👥', 'en Asie', ['en Antarctique', 'en Océanie'], 'Plus de la moitié des humains vivent en <b>Asie</b> : en Chine, en Inde…', 'L\'Antarctique est couvert de glace : presque personne n\'y vit.'],
  ['Pourquoi presque personne n\'habite en <b>Antarctique</b> ?', '🧊', 'il fait trop froid', ['il y a trop de bruit', 'il fait trop chaud'], 'Il y a de la <b>glace</b> partout. Des savants y vont seulement pour l\'étudier.', 'Pense aux manchots.'],
];
function france(pioche = []) {
  const x = tire(pioche, [...PAYS_DITS, 'carte']);
  if (x !== 'carte') return cours(x);
  return { ...base('Touche la <b>France</b> sur la carte.', europe, 'france', 'Voici la <b>France</b>. Elle a presque la forme d\'un hexagone.', (k) => `Ça, c'est ${ETATS.find((y) => y[0] === k)[1]}. La France est au milieu, au bord de l'océan.`), touch: true, consigne: 'Touche la carte.' };
}

// ---------- Les niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `cp-hg-${id}`, chapter, emoji, title, subtitle, make, intro, sayIntro: texte(intro), example: `<div class="croquis-lecon">${example}</div>` });

export const LEVELS = [
  L('jour', 'temps', '🌙', 'Le jour et la nuit', 'la Terre qui tourne', jour, 'Le <b>jour</b>, le soleil nous éclaire. La <b>nuit</b>, il éclaire l\'autre côté de la Terre.', montre(['☀️', 'le jour'], ['🌙', 'la nuit'])),
  L('journee', 'temps', '⏰', 'Dans l\'ordre', 'la frise de la journée', journee, 'Une <b>frise</b> montre ce qui se passe avant, et ce qui se passe après. On la lit de gauche à droite.', montre(['🌅', 'le matin'], ['🍽️', 'midi'], ['😴', 'le soir'])),
  L('hier', 'temps', '📅', 'Hier et demain', 'passé, présent, futur', hier, '<b>Hier</b>, c\'est déjà passé. <b>Aujourd\'hui</b>, c\'est maintenant. <b>Demain</b>, ce n\'est pas encore arrivé.', montre(['⏪', 'hier'], ['📍', 'aujourd\'hui'], ['⏩', 'demain'])),
  L('famille', 'temps', '👪', 'L\'arbre de la famille', 'parents et grands-parents', famille, 'Voici la famille de Léa. En haut, les plus vieux. En bas, les <b>enfants</b>. Chaque famille est différente !', arbre(false)),

  L('classe', 'ecole', '🪑', 'Le plan de la classe', 'à gauche, à droite, au-dessus', classe, 'Un <b>plan</b> montre la classe vue d\'en haut, comme si on avait enlevé le plafond.', montre(['🚪', 'la porte'], ['🪑', 'la chaise'], ['🪟', 'la fenêtre'])),
  L('lieux', 'ecole', '🏫', 'Dans mon école', 'la cour, la cantine, la classe', lieux, 'Dans l\'école, chaque endroit sert à quelque chose. On joue dans la <b>cour</b>, on mange à la <b>cantine</b>.', montre(['⚽', 'la cour'], ['🍽️', 'la cantine'], ['✏️', 'la classe'])),
  L('vue', 'ecole', '🏠', 'Vu d\'en haut', 'reconnaître de là-haut', vue, 'Du haut du ballon, tout change ! De la <b>maison</b>, on ne voit plus que le toit.', montre(['🏠', 'vue de côté'], [VUES[0][3], 'vue d\'en haut'])),
  L('trajet', 'ecole', '🚏', 'Le chemin de l\'école', 'suivre un trajet', trajet, 'Pour aller de la maison à l\'école, on suit un <b>trajet</b>. Sur le plan, on compte les cases.', montre(['🏠', 'le départ'], ['🏫', 'l\'arrivée'])),

  L('survol', 'terre', '🎈', 'La terre ou la mer ?', 'lire la carte du monde', survol, 'Le ballon s\'envole très, très haut ! Sur la carte du monde, la <b>mer</b> est bleue.', montre(['🏝️', 'la terre'], ['🌊', 'la mer'])),
  L('continent', 'terre', '🌍', 'Les continents', 'Europe, Afrique, Asie…', (pioche) => lu(continent(pioche)), 'Les <b>continents</b> sont de très grandes terres. Il y en a six. Nous habitons en <b>Europe</b>.', `<span>${atlas('0 -2 340 172', Object.entries(CONTINENTS).map(([k, d]) => trace(d, `terre terre--${k}`)).join(''))}</span>`),
  L('ocean', 'terre', '🌊', 'Les grands océans', 'Pacifique, Atlantique, Indien', ocean, 'Entre les continents, il y a les <b>océans</b>. Les trois plus grands sont le Pacifique, l\'Atlantique et l\'océan Indien.', montre(['🌊', 'l\'océan'], ['🛳️', 'le bateau'])),
  L('france', 'terre', '🇫🇷', 'Mon pays, ma planète', 'la France, l\'Europe, le globe', france, 'Nous habitons en <b>France</b>. C\'est un pays d\'Europe, et sa capitale est Paris.', montre(['🇫🇷', 'la France'], ['🌍', 'le globe'])),
];
