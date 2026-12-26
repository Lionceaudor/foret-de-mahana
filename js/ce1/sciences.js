// Le Ruisseau Curieux (CE1) : les êtres vivants, les animaux, mon corps, l'eau et la température, les objets et l'électricité.
// D'après le programme « Questionner le monde » du cycle 2 (2020), en vigueur au CE1 jusqu'à la rentrée 2027. Reprend les dessins de la Mare aux Découvertes.
import { pick, rand, shuffle } from '../cp/pics.js';
import { thermo } from '../cp/serre.js';
import { tire } from '../anglais/bus.js';
import { b, kase, question } from '../ce2/cases.js';
import { EAU, circuit } from '../ce2/croquis.js';
import * as S from '../ce2/sciences.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'vivant', emoji: '🌱', title: 'Vivant !', subtitle: 'Les plantes et leurs besoins' },
  { id: 'animaux', emoji: '🦊', title: 'Les animaux', subtitle: 'Leur corps, leur maison, leur repas' },
  { id: 'corps', emoji: '😁', title: 'Mon corps', subtitle: 'Grandir et rester en forme' },
  { id: 'eau', emoji: '🌡️', title: 'L\'eau et le chaud', subtitle: 'Fondre, geler, mesurer' },
  { id: 'objets', emoji: '🔦', title: 'Les objets', subtitle: 'Matières, piles et prises' },
];

const { carte, grand, image, maj, cours, choix } = S;
// Une liste de questions de cours : [question, dessin, bonne réponse, autres réponses, indice, explication]
const quiz = (liste) => (pioche = []) => cours(tire(pioche, liste));
// Trois dessins à trouver parmi six ; oui, non : [dessin, nom], et pourquoi pas pour les faux
const trois = (goal, oui, non, good, pourquoi) => S.toucher(goal, 'Touche les 3 dessins.', S.animaux(shuffle([...shuffle(oui).slice(0, 3).map((x) => ['oui', ...x]), ...shuffle(non).slice(0, 3).map((x) => [x[1], ...x])])), 'oui', (k) => ({ html: pourquoi(k) }), good, true);

// ---------- Vivant ! ----------

const VIVANTS = [['🐌', 'l\'escargot'], ['🌳', 'l\'arbre'], ['🐟', 'le poisson'], ['🍄', 'le champignon'], ['🌼', 'la fleur'], ['🐝', 'l\'abeille'], ['👧', 'la fillette'], ['🌵', 'le cactus']];
const INERTES = [['🤖', 'le robot', 'il bouge, mais il ne grandit pas'], ['🪨', 'le caillou', 'il ne se nourrit pas et ne grandit pas'], ['☁️', 'le nuage', 'il bouge, mais il ne se nourrit pas'], ['🔥', 'le feu', 'il bouge, mais il ne naît pas d\'un être vivant'], ['🚗', 'la voiture', 'elle roule, mais elle ne grandit pas'], ['🧸', 'la peluche', 'elle ne mange pas et ne grandit pas'], ['🌊', 'la vague', 'elle bouge, mais elle ne se nourrit pas']];
const vivant = () => trois(`Touche les ${b(3)} êtres vivants.`, VIVANTS, INERTES, 'Un <b>être vivant</b> naît, se nourrit, grandit et meurt. Il peut avoir des petits.', (k) => { const [, nom, dit] = INERTES.find(([, x]) => x === k); return `${b(maj(nom))} n'est pas un être vivant : ${dit}.`; });

const PLANTES = [
  ['On oublie d\'arroser la plante. Que se passe-t-il ?', '🪴', 'elle se dessèche', ['elle grandit plus vite', 'rien ne change'], 'Une plante a soif, elle aussi.', 'Sans <b>eau</b>, la plante se dessèche et meurt.'],
  ['On enferme une plante verte dans un placard. Que devient-elle ?', '🚪', 'elle jaunit', ['elle fait des fleurs', 'elle devient bleue'], 'Que manque-t-il dans un placard fermé ?', 'Sans <b>lumière</b>, une plante verte jaunit et finit par mourir.'],
  ['Par où la plante boit-elle l\'eau de la terre ?', '🌱', 'par les racines', ['par les fleurs', 'par les fruits'], 'C\'est la partie cachée sous la terre.', 'Les <b>racines</b> prennent l\'eau dans la terre.'],
  ['À quoi servent les feuilles d\'une plante ?', '🍃', 'à capter la lumière', ['à boire dans la terre', 'à attraper des oiseaux'], 'Elles se tournent souvent vers la fenêtre.', 'Les <b>feuilles</b> captent la <b>lumière</b> : la plante en a besoin pour se nourrir.'],
  ['De quoi une graine a-t-elle besoin pour germer ?', '🌰', 'd\'eau et de chaleur', ['de neige', 'de bonbons'], 'Au printemps, il pleut et il fait plus doux.', 'Il lui faut de l\'<b>eau</b> et un peu de <b>chaleur</b>.'],
  ['Que trouve-t-on à l\'intérieur d\'une pomme ?', '🍎', 'des pépins', ['des racines', 'des feuilles'], 'Coupe une pomme en deux et regarde au milieu.', 'Les <b>pépins</b> sont les graines de la pomme.'],
  ['Que devient la fleur du cerisier ?', '🌸', 'une cerise', ['une feuille', 'une branche'], 'On la mange en été, et elle a un noyau.', 'La fleur devient un <b>fruit</b> : la cerise.'],
  ['Quel arbre garde des aiguilles vertes tout l\'hiver ?', '🌲', 'le sapin', ['le pommier', 'le chêne'], 'On le décore à Noël.', 'Le <b>sapin</b> garde ses aiguilles. Le pommier et le chêne perdent leurs feuilles.'],
  ['Où la plante stocke-t-elle ce qu\'on mange dans la carotte ?', '🥕', 'dans sa racine', ['dans sa fleur', 'dans sa graine'], 'Pour la récolter, on tire et elle sort de la terre.', 'La carotte est une <b>racine</b> : elle pousse sous la terre.'],
  ['Qui transporte le pollen de fleur en fleur ?', '🌼', 'l\'abeille', ['le serpent', 'la taupe'], 'Elle fait aussi du miel.', 'L\'<b>abeille</b> transporte le pollen : grâce à elle, les fleurs donnent des fruits.'],
];

// ---------- Les animaux ----------

const PEAUX = {
  'des <b>poils</b>': [[['🐇', 'le lapin'], ['🐻', 'l\'ours'], ['🐈', 'le chat'], ['🐎', 'le cheval'], ['🦊', 'le renard']], 'Un animal qui a des <b>poils</b> est un <b>mammifère</b> : la mère allaite ses petits.'],
  'des <b>plumes</b>': [[['🦉', 'la chouette'], ['🦆', 'le canard'], ['🐔', 'la poule'], ['🦅', 'l\'aigle'], ['🐧', 'le manchot']], 'Tous les <b>oiseaux</b> ont des plumes, même ceux qui ne volent pas.'],
  'des <b>écailles</b>': [[['🐟', 'le poisson'], ['🐍', 'le serpent'], ['🦎', 'le lézard'], ['🐊', 'le crocodile']], 'Les poissons ont des <b>écailles</b>. Les serpents, les lézards et les crocodiles aussi.'],
  '<b>six pattes</b>': [[['🐜', 'la fourmi'], ['🐝', 'l\'abeille'], ['🐞', 'la coccinelle'], ['🦗', 'le criquet']], 'Un animal à <b>six pattes</b> est un <b>insecte</b>.'],
};
function peau(pioche = []) {
  const k = tire(pioche, Object.keys(PEAUX)), non = Object.entries(PEAUX).filter(([x]) => x !== k).flatMap(([x, [l]]) => l.map((y) => [...y, x]));
  return trois(`Touche les ${b(3)} animaux qui ont ${k}.`, PEAUX[k][0], non, PEAUX[k][1], (x) => `${b(maj(x))} a ${non.find(([, y]) => y === x)[2]}.`);
}

const MILIEUX = { mare: ['🪷', 'dans la mare'], mer: ['🌊', 'dans la mer'], foret: ['🌳', 'dans la forêt'], desert: ['🏜️', 'dans le désert'], banquise: ['🧊', 'sur la banquise'], savane: ['🦒', 'dans la savane'] };
const HABITANTS = [
  ['l\'écureuil', '🐿️', 'foret', 'Il cache des noisettes et grimpe aux arbres.'], ['le cerf', '🦌', 'foret', 'Il se cache entre les arbres.'], ['la grenouille', '🐸', 'mare', 'Elle pond dans l\'eau douce, et elle se pose sur les nénuphars.'], ['le têtard', '💧', 'mare', 'Il va devenir une grenouille.'],
  ['la baleine', '🐋', 'mer', 'Elle est immense, et elle nage dans l\'eau salée.'], ['la pieuvre', '🐙', 'mer', 'Elle a huit bras et vit dans l\'eau salée.'], ['le dromadaire', '🐪', 'desert', 'Il peut rester longtemps sans boire.'], ['le scorpion', '🦂', 'desert', 'Il aime le sable chaud et sec.'],
  ['l\'ours polaire', '🐻‍❄️', 'banquise', 'Son pelage blanc le cache sur la glace.'], ['le zèbre', '🦓', 'savane', 'Il broute l\'herbe en Afrique, près des girafes.'], ['le lion', '🦁', 'savane', 'Il chasse les zèbres dans les grandes herbes.'],
];
function habitat(pioche = []) {
  const [nom, e, k, aide] = tire(pioche, HABITANTS), rep = (x) => [x, image(...MILIEUX[x])];
  // La girafe est l'image de la savane ; mare et mer ne se proposent pas ensemble
  const faux = shuffle(Object.keys(MILIEUX).filter((x) => x !== k && !(k === 'mare' && x === 'mer') && !(k === 'mer' && x === 'mare')));
  return { ...choix(`Où vit ${b(nom)} ?`, carte(grand(e)), rep(k), faux.slice(0, 3).map(rep), aide, `${maj(nom)} vit ${b(MILIEUX[k][1])}. ${aide}`), layout: undefined, images: true, variante: nom };
}

const CHAINES = ['herbe lapin renard', 'ble souris chouette', 'feuille chenille oiseau', 'herbe zebre lion', 'gland sanglier loup', 'herbe criquet grenouille', 'salade escargot herisson', 'fleur papillon araignee'].map((l) => l.split(' ').map((k) => S.N[k]));
function chaine(pioche = []) {
  const c = tire(pioche, CHAINES), nu = (t) => t.replace(/^(l'|la |le )/, '');
  return { ...question('Qui mange qui ? Construis la chaîne.', `${S.suite(c.map((_, i) => kase(i)))}<p class="legende"><i>➜</i> veut dire « est mangé par »</p>`, c.map(([k]) => k), shuffle(c).map(([k, e, nom]) => ({ key: k, html: image(e, nu(nom)) })),
    c.map((_, i) => (i ? `Qui mange ${b(c[i - 1][2])} ?` : 'Commence par la <b>plante</b>.')), `${c.slice(1).map(([, , nom], i) => `${maj(nom)} mange ${c[i][2]}.`).join(' ')}`), images: true, layout: 'three', variante: c.map(([k]) => k).join() };
}

// ---------- Mon corps ----------

const GRANDIR = [
  ['Comment s\'appellent tes premières dents ?', '🦷', 'les dents de lait', ['les dents de sagesse', 'les dents de lion'], 'Elles portent le nom d\'une boisson blanche.', 'Les <b>dents de lait</b> tombent vers six ans. Elles sont remplacées.'],
  ['Qu\'est-ce qui pousse quand une dent de lait tombe ?', '😁', 'une dent définitive', ['une autre dent de lait', 'rien du tout'], 'Celle-là, tu dois la garder toute ta vie.', 'Une dent <b>définitive</b> prend sa place. Elle ne repoussera pas : prends-en soin !'],
  ['Quelles dents servent à couper ?', '🍎', 'les incisives', ['les molaires', 'les canines'], 'Ce sont les dents plates, devant.', 'Les <b>incisives</b>, devant, coupent la nourriture.'],
  ['Quelles dents servent à écraser ?', '🥜', 'les molaires', ['les incisives', 'les canines'], 'Ce sont les grosses dents, au fond.', 'Les <b>molaires</b>, au fond, écrasent la nourriture.'],
  ['Comment sait-on que tu grandis ?', '📏', 'on mesure ta taille', ['on compte tes amis', 'on regarde l\'heure'], 'On fait un trait sur le mur au-dessus de ta tête.', 'On <b>mesure</b> ta taille : d\'une année à l\'autre, elle augmente.'],
  ['Quand ton corps grandit-il le mieux ?', '😴', 'quand tu dors', ['quand tu cries', 'quand tu as faim'], 'C\'est la nuit, dans ton lit.', 'Le <b>sommeil</b> aide ton corps à grandir.'],
  ['Quel aliment aide à avoir des os solides ?', '🦴', 'le fromage', ['le bonbon', 'la limonade'], 'Il est fait avec du lait.', 'Le lait et le <b>fromage</b> donnent du calcium, bon pour les os.'],
  ['Quel sens utilises-tu pour écouter ?', '👂', 'l\'ouïe', ['la vue', 'l\'odorat'], 'C\'est le sens des oreilles.', 'Les oreilles servent à entendre : c\'est l\'<b>ouïe</b>.'],
  ['Quel sens utilises-tu pour sentir une fleur ?', '👃', 'l\'odorat', ['le toucher', 'l\'ouïe'], 'C\'est le sens du nez.', 'Le nez sent les odeurs : c\'est l\'<b>odorat</b>.'],
  ['Avec quoi sens-tu qu\'un glaçon est froid ?', '🧊', 'avec la peau', ['avec les oreilles', 'avec les cheveux'], 'Pose ta main dessus.', 'La <b>peau</b> sent le froid, le chaud, le doux : c\'est le toucher.'],
];
const FAMILLES = [['fruits et légumes', 'Ils donnent des vitamines.', [['🍎', 'la pomme'], ['🥕', 'la carotte'], ['🥦', 'le brocoli'], ['🍌', 'la banane']]], ['produits laitiers', 'Ils sont faits avec du lait.', [['🥛', 'le lait'], ['🧀', 'le fromage']]], ['viande, poisson, œuf', 'Ils viennent des animaux et aident les muscles.', [['🐟', 'le poisson'], ['🥚', 'l\'œuf'], ['🍗', 'le poulet']]], ['féculents', 'Ils donnent de l\'énergie pour longtemps.', [['🍞', 'le pain'], ['🍚', 'le riz'], ['🍝', 'les pâtes'], ['🥔', 'la pomme de terre']]]];
function aliment(pioche = []) {
  const [nom, aide, [e, quoi]] = tire(pioche, FAMILLES.flatMap(([n, a, l]) => l.map((x) => [n, a, x]))), sont = /^les /.test(quoi);
  return { ...choix(`${maj(quoi)}, c'est dans quelle famille ?`, carte(grand(e)), [nom], FAMILLES.filter(([n]) => n !== nom).map(([n]) => [n]), (k) => `Dans cette famille, il y a par exemple ${FAMILLES.find(([n]) => n === k)[2][0][1]}. Cherche encore !`, `${maj(quoi)} ${sont ? 'vont' : 'va'} avec : ${b(nom)}. ${aide}`), layout: undefined };
}

// ---------- L'eau et le chaud ----------

const MATIERES = [['🥛', 'le lait', 1], ['🧃', 'le jus', 1], ['🍯', 'le miel', 1], ['🌧️', 'la pluie', 1], ['🫒', 'l\'huile d\'olive', 1], ['🪨', 'le caillou', 0], ['🔑', 'la clé', 0], ['🧊', 'le glaçon', 0], ['🪵', 'la bûche', 0], ['🥄', 'la cuillère', 0], ['🍎', 'la pomme', 0]];
function etat(pioche = []) {
  const [e, nom, coule] = tire(pioche, MATIERES), [bon, faux] = coule ? ['liquide', 'solide'] : ['solide', 'liquide'];
  return { ...choix(`${maj(nom)}, c'est solide ou liquide ?`, carte(grand(e)), [bon], [[faux]], 'Peux-tu l\'attraper avec les doigts, ou est-ce que ça coule ?', coule ? 'Ça coule et ça prend la forme du verre : c\'est <b>liquide</b>.' : 'Ça se tient et ça garde sa forme : c\'est <b>solide</b>.'), layout: 'two' };
}
const EAUX = [
  ['On oublie un glaçon sur la table. Que se passe-t-il ?', EAU.glace, 'il fond', ['il gèle', 'il grossit'], 'Dans la cuisine, il fait plus chaud que dans le congélateur.', 'Au chaud, la glace <b>fond</b> : elle devient liquide.'],
  ['On met de l\'eau au congélateur. Que devient-elle ?', EAU.liquide, 'de la glace', ['de la vapeur', 'du lait'], 'Dans le congélateur, il fait très froid.', 'Quand il fait très froid, l\'eau <b>gèle</b> : elle devient solide.'],
  ['À quelle température l\'eau gèle-t-elle ?', '🌡️', '0 degré', ['10 degrés', '37 degrés'], 'C\'est le nombre juste avant 1.', 'À <b>0 degré</b>, l\'eau devient de la glace.'],
  ['Le bonhomme de neige disparaît. Pourquoi ?', '⛄', 'il fait plus chaud', ['il fait plus froid', 'il est parti'], 'Que fait la neige au soleil ?', 'Quand il fait plus chaud, la neige <b>fond</b> et devient de l\'eau.'],
  ['La neige, c\'est quoi ?', '❄️', 'de l\'eau gelée', ['du sucre', 'du coton'], 'Quand elle fond dans ta main, que reste-t-il ?', 'La neige est de l\'<b>eau</b>, devenue solide à cause du froid.'],
  ['En hiver, la flaque est dure et brillante. Pourquoi ?', '🧊', 'l\'eau a gelé', ['l\'eau a fondu', 'l\'eau a séché'], 'Il a fait très froid cette nuit.', 'L\'eau de la flaque a <b>gelé</b> : attention, ça glisse !'],
  ['Pour garder une glace bien froide, où la ranges-tu ?', '🍨', 'au congélateur', ['dans le placard', 'près du four'], 'Il faut un endroit très froid.', 'Au <b>congélateur</b>, il fait moins de 0 degré : elle ne fond pas.'],
  ['Le chocolat a ramolli dans ta poche. Pourquoi ?', '🍫', 'à cause de la chaleur', ['à cause du froid', 'à cause du bruit'], 'Ton corps est chaud, et ta poche aussi.', 'La <b>chaleur</b> fait fondre le chocolat, comme la glace.'],
  ['On remet le chocolat fondu au frais. Que fait-il ?', '🍫', 'il redevient dur', ['il reste liquide', 'il disparaît'], 'Pense à l\'eau qu\'on met au congélateur.', 'Au froid, il <b>durcit</b> : il redevient solide.'],
];
function degres(pioche = []) {
  const n = tire(pioche, [0, 5, 10, 15, 20, 25, 30, 35]), c = [['🥶', 'on met un gros manteau', n <= 10], ['😎', 'on joue en tee-shirt', n >= 20]].filter(([, , x]) => x)[0], faux = shuffle([0, 5, 10, 15, 20, 25, 30, 35, 40].filter((x) => x !== n)).slice(0, 3);
  return { ...choix('Quelle température fait-il ?', carte(thermo(n)), [String(n), `<b class="cp-num">${n}°</b>`], faux.map((x) => [String(x), `<b class="cp-num">${x}°</b>`]), 'Mets ton doigt en haut du rouge, puis va tout droit jusqu\'au nombre. Le petit trait, au milieu, vaut 5.', `Le rouge monte jusqu'à <b>${n} degrés</b>.${c ? ` ${c[0]} Ce jour-là, ${c[1]} !` : ""}`), layout: 'quatre' };
}

// ---------- Les objets ----------

const MATIERE = [['la fenêtre', '🪟', 'en verre', 'On voit à travers, et ça peut se casser.'], ['la clé', '🔑', 'en métal', 'C\'est dur, froid et brillant.'], ['la bûche', '🪵', 'en bois', 'Ça vient d\'un arbre.'], ['le pull', '🧶', 'en laine', 'Ça vient du mouton, et ça tient chaud.'], ['le livre', '📖', 'en papier', 'On peut écrire dessus, et ça se déchire.'], ['la boîte de conserve', '🥫', 'en métal', 'C\'est solide, et un aimant peut s\'y coller.'],
  ['le journal', '📰', 'en papier', 'On peut le plier et le déchirer.'], ['le trombone', '📎', 'en métal', 'Un aimant l\'attire.'], ['la cuillère', '🥄', 'en métal', 'Elle brille, et elle tinte.'], ['le seau de plage', '🪣', 'en plastique', 'C\'est léger, et l\'eau ne l\'abîme pas.'], ['la porte de la cabane', '🚪', 'en bois', 'On l\'a taillée dans un arbre.'], ['l\'ampoule', '💡', 'en verre', 'La lumière passe à travers.']];
function matiere(pioche = []) {
  const [nom, e, bon, aide] = tire(pioche, MATIERE), toutes = [...new Set(MATIERE.map(([, , x]) => x))];
  return { ...choix(`En quoi est ${b(nom)} ?`, carte(grand(e)), [bon], shuffle(toutes.filter((x) => x !== bon && !(bon === 'en verre' && x === 'en plastique') && !(bon === 'en bois' && x === 'en métal'))).slice(0, 3).map((x) => [x]), aide, `${maj(nom)} : c'est ${b(bon)}. ${aide}`), layout: undefined };
}
const PRISES = [['🔦', 'la lampe de poche', 0], ['🧊', 'le congélateur', 1], ['⌚', 'la montre', 0], ['🖥️', 'l\'ordinateur de bureau', 1], ['📺', 'la télévision', 1], ['🎮', 'la manette de jeu', 0]];
const COURANT = [
  ...PRISES.map(([e, nom, prise]) => [`Avec quoi marche ${nom} ?`, e, prise ? 'avec une prise' : 'avec une pile', [prise ? 'avec une pile' : 'avec une prise', 'sans électricité'], prise ? 'Il y a un fil qui va jusqu\'au mur.' : 'On peut l\'emporter partout, sans fil au mur.', prise ? 'Cet objet se branche sur une <b>prise</b>. N\'y mets jamais les doigts !' : 'Une <b>pile</b> lui donne de l\'électricité, sans danger.']),
  ['Tu vois un fil électrique abîmé. Que fais-tu ?', '🔌', 'je préviens un adulte', ['je le touche', 'je le coupe'], 'On n\'y touche surtout pas.', 'On ne touche à rien, et on <b>prévient un adulte</b>.'],
  ['As-tu le droit de mettre un objet dans une prise ?', '🔌', 'non, jamais', ['oui, un crayon', 'oui, une clé'], 'L\'électricité de la maison est très forte.', '<b>Jamais !</b> On peut mourir à cause de l\'électricité d\'une prise.'],
  ['Les mains mouillées, touches-tu le sèche-cheveux ?', '💦', 'non, c\'est dangereux', ['oui, sans problème', 'oui, mais vite'], 'Avec l\'eau, l\'électricité passe plus facilement.', '<b>Non !</b> On se sèche les mains d\'abord : l\'eau et l\'électricité ne vont pas ensemble.'],
];
const OUTILS = [
  ['À quoi sert un <b>marteau</b> ?', '🔨', 'à planter un clou', ['à couper du papier', 'à mesurer'], 'Il a une tête lourde en métal.', 'On tape avec sa tête lourde pour <b>planter un clou</b>.'],
  ['À quoi sert une <b>règle</b> ?', '📏', 'à mesurer', ['à coller', 'à visser'], 'Regarde ses petits traits et ses nombres.', 'Elle sert à <b>mesurer</b> et à tracer des traits droits.'],
  ['À quoi sert un <b>aimant</b> ?', '🧲', 'à attirer le fer', ['à écrire', 'à chauffer'], 'Il fait tenir les dessins sur le réfrigérateur.', 'Il <b>attire</b> les objets en <b>fer</b>, mais pas le bois.'],
  ['À quoi sert une <b>loupe</b> ?', '🔍', 'à voir plus gros', ['à entendre mieux', 'à peser'], 'On s\'en sert pour observer une fourmi.', 'Avec une loupe, on voit les petites choses <b>en plus gros</b>.'],
  ['À quoi sert une <b>balance</b> ?', '⚖️', 'à peser', ['à couper', 'à éclairer'], 'On s\'en sert pour faire un gâteau.', 'Elle sert à <b>peser</b> : elle donne la masse.'],
  ['À quoi sert un <b>thermomètre</b> ?', '🌡️', 'à mesurer la température', ['à mesurer la taille', 'à donner l\'heure'], 'On le prend quand on a de la fièvre.', 'Il dit s\'il fait <b>chaud</b> ou <b>froid</b>, en degrés.'],
  ['À quoi sert une <b>boussole</b> ?', '🧭', 'à trouver le nord', ['à trouver l\'heure', 'à voir la nuit'], 'Les marins et les randonneurs l\'emportent.', 'Son aiguille montre le <b>nord</b>.'],
  ['À quoi sert un <b>tournevis</b> ?', '🪛', 'à visser', ['à scier', 'à peindre'], 'On le fait tourner.', 'Il sert à <b>visser</b> et à dévisser.'],
  ['À quoi sert une <b>scie</b> ?', '🪚', 'à couper du bois', ['à coudre', 'à dessiner'], 'Elle a beaucoup de petites dents.', 'Ses dents <b>coupent le bois</b>. On l\'utilise avec un adulte.'],
];

// ---------- Niveaux ----------

const N = niveaux('ce1-sc'), L = (id, chapter, emoji, title, subtitle, make, intro, ex) => N(id, chapter, emoji, title, subtitle, make, intro, ex && `<div class="croquis-lecon">${ex}</div>`);
const { montre, cote } = S;
export const LEVELS = [
  L('vivant', 'vivant', '🐌', 'Vivant ou pas ?', 'il naît, il grandit', vivant, 'Un <b>être vivant</b> naît, se nourrit, grandit et meurt. Un robot bouge, mais il n\'est pas vivant.', cote(['🐌', 'vivant'], ['🪨', 'pas vivant'])),
  L('besoins', 'vivant', '💧', 'Les besoins des plantes', 'eau, lumière, chaleur', quiz(PLANTES), 'Une plante est vivante. Elle a besoin d\'<b>eau</b> et de <b>lumière</b>.', cote(['💧', 'de l\'eau'], ['☀️', 'de la lumière'])),
  L('graine', 'vivant', '🌱', 'De la graine au fruit', 'la vie d\'une plante', S.graine, 'Une <b>graine</b> germe, la plante grandit, elle fleurit, puis la fleur devient un <b>fruit</b>.', montre([S.T.graine, 'la graine'], [S.T.fleur, 'la fleur'], [S.T.fruit, 'le fruit'])),

  L('peau', 'animaux', '🪶', 'Poils, plumes, écailles', 'ranger les animaux', peau, 'On range les animaux en regardant leur <b>corps</b> : leur peau, leurs pattes, leurs ailes.', cote(['🐇', 'des poils'], ['🦆', 'des plumes'], ['🐟', 'des écailles'])),
  L('petits', 'animaux', '🐣', 'Que deviendra-t-il ?', 'le petit et l\'adulte', S.deviendra, 'Le <b>poussin</b> deviendra une poule. La <b>chenille</b>, elle, change de forme pour devenir un papillon.', montre(['🐛', 'la chenille'], ['🦋', 'le papillon'])),
  L('habitat', 'animaux', '🌳', 'Où vit-il ?', 'mare, forêt, désert…', habitat, 'Chaque animal vit dans un <b>milieu</b> qui lui convient : il y trouve à manger et un abri.', cote(['🐿️', 'la forêt'], ['🐋', 'la mer'], ['🐪', 'le désert'])),
  L('menu', 'animaux', '🍽️', 'Chacun son menu', 'des plantes ou de la viande', S.menu, '<b>Herbivore</b> : il mange des plantes. <b>Carnivore</b> : il mange des animaux. <b>Omnivore</b> : il mange les deux.', cote(['🐇', 'herbivore'], ['🐺', 'carnivore'], ['🦊', 'omnivore'])),
  L('chaine', 'animaux', '🔗', 'Qui mange qui ?', 'une petite chaîne', chaine, 'La flèche veut dire « <b>est mangé par</b> ». La chaîne commence par une plante.', montre(['🌿', 'herbe'], ['🐇', 'lapin'], ['🦊', 'renard'])),

  L('grandir', 'corps', '🦷', 'Je grandis', 'les dents, les sens', quiz(GRANDIR), 'Ton corps change : tu <b>grandis</b>, et tes dents de lait tombent. Tes cinq <b>sens</b> t\'aident à découvrir le monde.', cote(['👀', 'la vue'], ['👂', 'l\'ouïe'], ['👃', 'l\'odorat'])),
  L('aliments', 'corps', '🥕', 'Les familles d\'aliments', 'un peu de tout chaque jour', aliment, 'Pour bien grandir, on mange <b>un peu de chaque famille</b>, et on boit de l\'eau.', cote(['🥕', 'légumes'], ['🍞', 'féculents'], ['🧀', 'laitages'])),
  L('sante', 'corps', '🚲', 'En pleine forme', 'les bonnes habitudes', S.habitude, 'Pour rester en forme, il faut <b>bien manger</b>, <b>bouger</b>, <b>dormir</b> et se <b>laver</b>.', cote(['🥦', 'manger'], ['🚲', 'bouger'], ['😴', 'dormir'])),

  L('etat', 'eau', '🥛', 'Solide ou liquide ?', 'ça coule ou ça se tient', etat, 'Un <b>solide</b> garde sa forme. Un <b>liquide</b> coule.', cote(['🪨', 'solide'], ['🥛', 'liquide'])),
  L('eau', 'eau', '🧊', 'La glace et l\'eau', 'fondre et geler', quiz(EAUX), 'Au chaud, la glace <b>fond</b>. Quand il fait très froid, l\'eau <b>gèle</b>.', montre([EAU.glace, 'solide'], [EAU.liquide, 'liquide'])),
  L('degres', 'eau', '🌡️', 'Le thermomètre', 'lire la température', degres, 'Le thermomètre mesure la <b>température</b>, en degrés. Un petit trait, c\'est 5 degrés de plus.', thermo(20)),

  L('matiere', 'objets', '🪵', 'En quoi est-ce fait ?', 'bois, verre, métal…', matiere, 'On choisit la <b>matière</b> d\'un objet selon ce qu\'il doit faire : une fenêtre laisse passer la lumière.', cote(['🪵', 'en bois'], ['🔑', 'en métal'], ['🪟', 'en verre'])),
  L('outils', 'objets', '🔨', 'À quoi ça sert ?', 'marteau, loupe, aimant', quiz(OUTILS), 'Chaque <b>outil</b> a été inventé pour faire un travail.', cote(['🔍', 'voir plus gros'], ['⚖️', 'peser'])),
  L('courant', 'objets', '🔌', 'Pile ou prise ?', 'l\'électricité sans danger', quiz(COURANT), 'Certains objets marchent avec une <b>pile</b>, d\'autres avec une <b>prise</b>. On ne joue <b>jamais</b> avec une prise !', cote(['🔋', 'une pile'], ['🔌', 'une prise'])),
  L('lampe', 'objets', '💡', 'La lampe s\'allume', 'le bon montage', S.allumee, 'La lampe s\'allume si les fils font <b>le tour</b>, d\'un bout de la pile à l\'autre, sans trou.', circuit()),
];
