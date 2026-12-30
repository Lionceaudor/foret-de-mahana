// La Caverne aux Souvenirs (histoire CE2) : la frise du temps, la Préhistoire, Gaulois et Romains, le temps des rois.
// D'après le programme « Questionner le monde » du cycle 2 (2020).
import { rand, shuffle } from '../cp/pics.js';
import { tire } from '../anglais/bus.js';
import { b, kase, question } from './cases.js';
import { animaux, carte, choix, cours, grand, image, maj, suite, toucher } from './sciences.js';

export const CHAPTERS = [
  { id: 'frise', emoji: '⏳', title: 'La frise du temps', subtitle: 'Avant, après, siècles' },
  { id: 'prehistoire', emoji: '🦣', title: 'La Préhistoire', subtitle: 'Chasseurs, villages et grottes' },
  { id: 'gaule', emoji: '🏛️', title: 'Gaulois et Romains', subtitle: 'La Gaule dans l\'Antiquité' },
  { id: 'rois', emoji: '👑', title: 'Le temps des rois', subtitle: 'Châteaux et rois du Moyen Âge' },
];

const dessin = (x, cls = 'paysage') => `<svg class="croquis ${cls}" viewBox="0 0 100 74" aria-hidden="true">${x}</svg>`;
const ciel = (c) => `<rect width="100" height="74" rx="10" fill="${c}"/>`;
const arches = (y, n, r, h, c) => Array.from({ length: n }, (_, i) => { const w = 100 / n, x = i * w + w / 2; return `<path d="M${x - r} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${2 * r} 0v${h - r}z" fill="${c}"/>`; }).join('');
const MONUMENTS = {
  thermes: [dessin(`${ciel('#f6ead2')}<path d="M8 14h84v7H8z" fill="#d9b98a"/>${[14, 36, 58, 80].map((x) => `<path d="M${x} 21h7v24h-7z" fill="#efdcb8"/>`).join('')}<path d="M4 46h92v18q0 6-6 6H10q-6 0-6-6z" fill="#5fb9e0"/><path d="M16 56q6-5 12 0t12 0M56 62q6-5 12 0t12 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M30 42q-5-6 0-11t0-11M70 42q-5-6 0-11t0-11" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`), 'les thermes', 'On s\'y lave dans des bains chauds et froids.'],
  aqueduc: [dessin(`${ciel('#c9ecfb')}<path d="M0 60h100v4q0 10-10 10H10Q0 74 0 64z" fill="#9dd07c"/><path d="M0 14h100v50H0z" fill="#d9b98a"/><path d="M0 14h100v6H0z" fill="#5fb9e0"/>${arches(24, 8, 4, 12, '#c9ecfb')}${arches(38, 4, 9, 26, '#c9ecfb')}`), 'l\'aqueduc', 'Il apporte l\'eau d\'une source jusqu\'à la ville.'],
  arenes: [dessin(`${ciel('#c9ecfb')}<path d="M0 58h100v6q0 10-10 10H10Q0 74 0 64z" fill="#e8d3a2"/><path d="M6 22q44-14 88 0v38q-44 12-88 0z" fill="#d9b98a"/><ellipse cx="50" cy="22" rx="44" ry="8" fill="#a97f4f"/><ellipse cx="50" cy="23" rx="34" ry="5" fill="#f0dfb4"/>${[14, 26, 38, 50, 62, 74, 86].map((x) => `<path d="M${x - 4} 44v-5a4 4 0 0 1 8 0v5zM${x - 4} 60v-7a4 4 0 0 1 8 0v7z" fill="#7d5a37"/>`).join('')}`), 'les arènes', 'Le public s\'assied tout autour pour voir des spectacles.'],
  temple: ['🏛️', 'le temple', 'C\'est la maison d\'un dieu.'],
  voie: [dessin(`${ciel('#c9ecfb')}<path d="M0 34h100v30q0 10-10 10H10Q0 74 0 64z" fill="#9dd07c"/><path d="M44 34h12l24 40H20z" fill="#b9b3a6"/><path d="M41 42h18M36 50h28M31 59h38M25 68h50M50 34v8M45 42v8M56 42v8M50 50v9M40 59v9M60 59v9" stroke="#7e786c" stroke-width="1.6"/>`), 'la voie romaine', 'C\'est une route solide, pavée de pierres.'],
};
const GROTTE = dessin(`<path d="M4 66Q0 20 30 6q34-10 58 14 12 24 8 46z" fill="#7a5840"/><path d="M12 66Q10 28 36 16q28-6 46 14 8 18 6 36z" fill="#d8b58a"/><path d="M28 46q-4-12 8-12h18q8-2 12-8 6 4 4 10-2 6-8 6l-2 14h-4l-1-9H40l-1 9h-4z" fill="#8f3f22"/><path d="M66 27q-2-6 3-8M69 29q3-5 7-4" stroke="#4b2417" stroke-width="2" fill="none"/>`);
const EIFFEL = dessin(`${ciel('#c9ecfb')}<path d="M50 4l4 30 6 16 14 22h-14q-10-14-20 0H26l14-22 6-16z" fill="#8a6a4a"/><path d="M42 36h16M36 50h28" stroke="#c9ecfb" stroke-width="3"/>`);
const montrer = (x) => carte(grand(x));

// ---------- La frise du temps ----------

// De la chose la plus ancienne à la plus récente : [dessin, nom]
const SERIES = [
  ['se déplacer', ['👣', 'à pied'], ['🐎', 'à cheval'], ['🚂', 'en train'], ['✈️', 'en avion']], ['s\'éclairer', ['🔥', 'le feu'], ['🕯️', 'la bougie'], ['💡', 'l\'ampoule']], ['écrire', ['🪶', 'la plume'], ['🖊️', 'le stylo'], ['💻', 'l\'ordinateur']],
  ['habiter', ['🛖', 'la hutte'], ['🏰', 'le château fort'], ['🏢', 'l\'immeuble']], ['écouter de la musique', ['📻', 'la radio'], ['📼', 'la cassette'], ['📱', 'le téléphone']], ['donner des nouvelles', ['✉️', 'la lettre'], ['☎️', 'le téléphone fixe'], ['📱', 'le portable']],
  ['garder une image', ['🖼️', 'le tableau'], ['📷', 'l\'appareil photo'], ['📱', 'le téléphone']], ['aller sur la mer', ['🛶', 'la pirogue'], ['⛵', 'le voilier'], ['🛳️', 'le paquebot']], ['lire l\'heure', ['☀️', 'le soleil'], ['⏳', 'le sablier'], ['⌚', 'la montre']],
];
export function ancien(pioche = []) {
  const [quoi, ...c] = tire(pioche, SERIES);
  return {
    ...question(`Pour ${b(quoi)}, range du plus ancien au plus récent.`, `${suite(c.map((_, i) => kase(i)))}<p class="legende">avant <i>➜</i> après</p>`, c.map(([, nom]) => nom), shuffle(c).map(([e, nom]) => ({ key: nom, html: image(e, nom) })),
      c.map((_, i) => (i ? `Qu'est-ce qui est venu juste après « ${b(c[i - 1][1])} » ?` : 'Cherche ce qui existait déjà <b>il y a très longtemps</b>.')),
      `D'abord ${c.map(([, nom]) => b(nom)).join(', puis ')}.`),
    images: true, layout: c.length === 3 ? 'three' : 'quatre',
  };
}

// Le 18e siècle va de 1701 à 1800
const siecle = (s) => `<span>${s}<sup>e</sup> siècle</span>`;
const DATES = [[1789, 'la Révolution française'], [1889, 'la tour Eiffel'], [1515, 'la bataille de Marignan'], [1715, 'la mort de Louis XIV'], [1429, 'Jeanne d\'Arc à Orléans'], [1969, 'les premiers pas sur la Lune'], [1270, 'la mort de Saint Louis'], [1682, 'Louis XIV à Versailles'], [1163, 'le début de Notre-Dame de Paris'], [2024, 'les Jeux olympiques de Paris']];
function siecles(pioche = []) {
  if (Math.random() < 0.3) {
    const l = shuffle(DATES).slice(0, 4), bon = l.reduce((x, y) => (y[0] < x[0] ? y : x));
    return { ...choix('Quelle date est la <b>plus ancienne</b> ?', '<p class="legende">avant <i>➜</i> après</p>', [String(bon[0])], l.filter((x) => x !== bon).map((x) => [String(x[0])]), 'La plus ancienne a le <b>plus petit</b> nombre. Compare d\'abord les milliers et les centaines.', `En ${b(bon[0])}, c'était ${bon[1]}.`), layout: undefined, variante: l.map(([n]) => n).join() };
  }
  const [an, quoi] = tire(pioche, DATES), s = Math.ceil(an / 100), autres = shuffle([s - 1, s + 1, ...(s > 19 ? [s - 2] : [s + 2])]);
  return { ...choix('Dans quel <b>siècle</b> est cette année ?', carte(`<strong>${an}</strong>`, 'carte--cote'), [String(s), siecle(s)], autres.map((x) => [String(x), siecle(x)]),
    (k) => `Un siècle, c'est 100 ans. Le ${siecle(k)} va de ${(k - 1) * 100 + 1} à ${k * 100}.`, `Le ${siecle(s)} va de ${(s - 1) * 100 + 1} à ${s * 100}. En ${an}, c'est ${b(quoi)}.`), layout: undefined };
}

const PERIODES = [['Préhistoire', GROTTE, 'avant l\'écriture'], ['Antiquité', '🏛️', 'le temps des Gaulois et des Romains'], ['Moyen Âge', '🏰', 'le temps des chevaliers'], ['Temps modernes', '⚜️', 'le temps de Louis XIV'], ['Époque contemporaine', '🚀', 'de la Révolution à aujourd\'hui']];
const frise = (cache) => `<ol class="frise">${PERIODES.map(([nom, x], i) => `<li>${i === cache ? '<strong>?</strong>' : `<span>${x}</span><small>${nom.replace('contemp', 'contem&shy;p')}</small>`}</li>`).join('')}</ol>`;
const TRACES = [
  ['Les grottes peintes', GROTTE, 0], ['La chasse au mammouth', '🦣', 0], ['Vercingétorix', '⚔️', 1], ['Les thermes romains', MONUMENTS.thermes[0], 1], ['Les châteaux forts', '🏰', 2], ['Les chevaliers', '🛡️', 2],
  ['Louis XIV et Versailles', '⚜️', 3], ['La Joconde de Léonard de Vinci', '🖼️', 3], ['La tour Eiffel', EIFFEL, 4], ['La fusée', '🚀', 4],
];
function periode(pioche = []) {
  if (!pioche.length) pioche.push(...shuffle([...TRACES, ...PERIODES.keys()]));
  const x = pioche.pop(), i = Array.isArray(x) ? x[2] : x, reste = shuffle([...PERIODES.keys()].filter((y) => y !== i)).slice(0, 3), nom = PERIODES[i][0];
  const [goal, stage, aide] = Array.isArray(x) ? [`${b(x[0])}, c'est à quelle période ?`, montrer(x[1]), (k) => { const p = PERIODES.find((y) => y[0] === k); return `${b(k)}, c'est ${p[2]}.`; }]
    : ['Quelle période manque sur la frise ?', frise(i), i ? `Elle vient juste après : ${b(PERIODES[i - 1][0])}.` : 'C\'est la <b>toute première</b> période.'];
  return { ...choix(goal, stage, [nom], reste.map((y) => [PERIODES[y][0]]), aide, `${b(nom)} : ${PERIODES[i][2]}.`), layout: undefined };
}

// ---------- La Préhistoire ----------

const CHASSEURS = [[['🔥', 'le feu'], ['🏹', 'l\'arc'], ['🫐', 'des baies'], ['🪨', 'la pierre taillée'], ['🦣', 'le mammouth'], ['🐟', 'le poisson pêché'], ['🦴', 'l\'aiguille en os']],
  [['📺', 'la télévision', 'Elle marche à l\'électricité. Ils ne savaient pas encore s\'en servir.'], ['🥖', 'le pain', 'Pour faire du pain, il faut cultiver du blé. Ils ne le faisaient pas encore.'], ['📕', 'le livre', 'L\'écriture n\'était pas encore inventée.'], ['🔑', 'la clé en métal', 'Ils ne savaient pas encore travailler le métal.'], ['🕯️', 'la bougie', 'Ils s\'éclairaient avec le feu et des lampes à graisse.'], ['👖', 'le pantalon en toile', 'Ils cousaient des peaux de bêtes.'], ['🏰', 'le château', 'Ils vivaient dans des tentes et des huttes.']]];
const NOMADES = [
  ['Que veut dire « nomade » ?', '👣', 'qui change souvent d\'endroit', ['qui vit au même endroit', 'qui vit tout seul'], 'Pense à quelqu\'un qui replie sa tente et repart.', 'Les premiers humains étaient <b>nomades</b> : ils suivaient les animaux qu\'ils chassaient.'],
  ['Que mangeaient les premiers humains ?', '🏹', 'ce qu\'ils chassaient et cueillaient', ['ce qu\'ils achetaient', 'ce qu\'ils cultivaient'], 'Il n\'y avait ni magasins, ni champs.', 'Ils vivaient de la <b>chasse</b>, de la <b>pêche</b> et de la <b>cueillette</b>.'],
  ['À quoi servait le feu ?', '🔥', 'à cuire, chauffer et éclairer', ['à faire rouler des chars', 'à fabriquer du verre'], 'Pense à un feu de camp.', 'Le feu servait à <b>cuire</b>, à se <b>chauffer</b>, à s\'<b>éclairer</b> et à éloigner les bêtes.'],
  ['En quoi étaient leurs outils ?', '🪨', 'en pierre, en os et en bois', ['en plastique', 'en fer'], 'Ils utilisaient ce qu\'ils trouvaient dans la nature.', 'Ils taillaient la <b>pierre</b> pour couper, et l\'<b>os</b> pour coudre ou pêcher.'],
];
function nomades(pioche = []) {
  if (!pioche.length) pioche.push(...shuffle(NOMADES));
  if (Math.random() < 0.4) return cours(pioche.pop());
  const [oui, non] = CHASSEURS.map((l) => shuffle(l).slice(0, 3));
  return toucher(`Touche ${b(3)} choses connues des premiers chasseurs.`, 'Touche les dessins.', animaux(shuffle([...oui.map((x) => ['oui', ...x]), ...non.map((x) => [x[1], ...x])])), 'oui',
    (k) => ({ html: CHASSEURS[1].find((x) => x[1] === k)[2] }), 'Ils <b>chassaient</b>, <b>pêchaient</b> et <b>cueillaient</b>, avec des outils en pierre, en os et en bois.', true);
}

// [phrase, dessin, 1 : dans les premiers villages, explication]
const VIES = [
  ['Ils sèment du blé.', '🌾', 1, 'Quand on sème, il faut attendre la récolte : on reste au même endroit.'], ['Ils élèvent des moutons.', '🐑', 1, 'Les animaux d\'élevage vivent près des maisons.'], ['Ils suivent les troupeaux de rennes.', '🦌', 0, 'Pour chasser, il faut suivre les animaux.'],
  ['Ils construisent des maisons en bois et en terre.', '🛖', 1, 'Une maison solide, c\'est pour y rester longtemps.'], ['Ils replient leur tente et repartent.', '⛺', 0, 'Une tente s\'emporte facilement.'], ['Ils fabriquent des pots en terre cuite.', '🏺', 1, 'Dans les pots, on garde les récoltes. C\'est trop lourd et fragile pour voyager.'],
  ['Ils cueillent des baies au bord du chemin.', '🫐', 0, 'Ils mangent ce que la nature leur donne, puis ils vont plus loin.'], ['Ils tissent des habits en laine.', '🧶', 1, 'Pour avoir de la laine, il faut élever des moutons.'], ['Ils gardent le grain pour l\'hiver.', '🌾', 1, 'Pour avoir des réserves, il faut des champs et une maison.'],
  ['Ils chassent le mammouth.', '🦣', 0, 'Les mammouths ont disparu avant les premiers villages de France.'],
];
function villages(pioche = []) {
  const [phrase, e, v, good] = tire(pioche, VIES), noms = ['les nomades', 'les premiers villageois'];
  return choix(`${phrase} Qui sont-ils ?`, montrer(e), [noms[v]], [[noms[1 - v]]], 'Les <b>nomades</b> bougent tout le temps. Les <b>villageois</b> restent près de leurs champs.', `Ce sont ${b(noms[v])}. ${good}`);
}

const LASCAUX = [
  ['Quels dessins trouve-t-on surtout à Lascaux ?', GROTTE, 'des animaux', ['des maisons', 'des fleurs'], 'Il y a des taureaux, des chevaux, des cerfs…', 'À <b>Lascaux</b>, on voit des centaines d\'<b>animaux</b>, peints il y a environ 20 000 ans.'],
  ['Avec quoi peignaient-ils ?', '🎨', 'des poudres de terre et du charbon', ['des feutres', 'de la peinture en tube'], 'Ils prenaient leurs couleurs dans la nature.', 'La terre donne du <b>rouge</b> et du <b>jaune</b>, le charbon donne du <b>noir</b>.'],
  ['Comment voyaient-ils au fond des grottes ?', '🔥', 'avec des lampes à graisse', ['avec des lampes à pile', 'avec des fenêtres'], 'Il fait tout noir, et l\'électricité n\'existe pas.', 'Ils brûlaient de la <b>graisse</b> dans une pierre creuse : une petite flamme les éclairait.'],
  ['Comment laissaient-ils la forme d\'une main ?', '✋', 'en soufflant la couleur autour', ['avec un tampon', 'avec une photo'], 'Ils posaient d\'abord la main bien à plat sur la roche.', 'La main cache la roche, et la couleur <b>soufflée</b> dessine son contour.'],
  ['Où se trouve la grotte de Lascaux ?', '🗺️', 'en France', ['en Égypte', 'au Brésil'], 'Elle est en Dordogne.', 'Lascaux est en <b>France</b>, en Dordogne.'],
  ['Qui a retrouvé Lascaux, en 1940 ?', '🔦', 'quatre jeunes', ['un roi', 'Jules César'], 'Ils se promenaient dans la forêt.', 'Quatre <b>jeunes</b> sont entrés par un trou dans le sol, et ils ont vu les peintures.'],
  ['Pourquoi ne visite-t-on plus la vraie grotte ?', '🚫', 'notre souffle abîme les peintures', ['elle est trop loin', 'elle a disparu'], 'Beaucoup de visiteurs, cela fait beaucoup d\'air chaud et humide.', 'On visite une <b>copie</b>, pour protéger les vraies peintures.'],
];
const PEINTS = [[['🐂', 'le taureau'], ['🐎', 'le cheval'], ['🦌', 'le cerf'], ['🐐', 'le bouquetin'], ['🦬', 'le bison']], [['🐪', 'le dromadaire'], ['🦘', 'le kangourou'], ['🐼', 'le panda'], ['🐧', 'le manchot'], ['🦒', 'la girafe'], ['🐨', 'le koala']]];
function grottes(pioche = []) {
  if (Math.random() < 0.7) return cours(tire(pioche, LASCAUX));
  const [oui, non] = PEINTS.map((l) => shuffle(l).slice(0, 3));
  return toucher(`Touche les ${b(3)} animaux peints dans les grottes de France.`, 'Touche les dessins.', animaux(shuffle([...oui.map((x) => ['oui', ...x]), ...non.map((x) => [x[1], ...x])])), 'oui',
    (k) => ({ html: `${b(maj(k))} vit très loin d'ici. Ils n'en ont jamais vu.` }), 'Ils peignaient les animaux qui vivaient <b>autour d\'eux</b>.', true);
}

// ---------- Gaulois et Romains ----------

const GAULOIS = [
  ['Qui a réuni les Gaulois contre les Romains ?', '⚔️', 'Vercingétorix', ['Charlemagne', 'Jules César'], 'C\'était un jeune chef gaulois.', '<b>Vercingétorix</b> a réuni beaucoup de peuples gaulois.'],
  ['Qui commandait l\'armée romaine ?', '🛡️', 'Jules César', ['Clovis', 'Vercingétorix'], 'Il voulait conquérir toute la Gaule.', '<b>Jules César</b> était un général romain.'],
  ['À Gergovie, qui a gagné ?', '⛰️', 'les Gaulois', ['les Romains', 'les Francs'], 'Vercingétorix avait bien choisi sa colline.', 'À <b>Gergovie</b>, les Gaulois ont repoussé l\'armée de Jules César.'],
  ['Où Vercingétorix a-t-il perdu contre Jules César ?', '🏳️', 'à Alésia', ['à Gergovie', 'à Lascaux'], 'Les Romains avaient entouré toute la ville.', 'À <b>Alésia</b>, en 52 avant Jésus-Christ, Vercingétorix a dû se rendre.'],
  ['Après Alésia, qu\'est devenue la Gaule ?', '🏛️', 'une partie de l\'Empire romain', ['un désert', 'une île'], 'Les Romains avaient gagné.', 'La Gaule est devenue <b>romaine</b>, pour environ 500 ans.'],
  ['Les Gaulois formaient…', '🛖', 'beaucoup de peuples différents', ['un seul pays avec un roi', 'une seule famille'], 'Chaque peuple avait son chef et sa région.', 'Il y avait plus de soixante <b>peuples</b> : les Arvernes, les Parisii, les Vénètes…'],
  ['Quel objet les Gaulois fabriquaient-ils très bien ?', '🪵', 'le tonneau', ['le verre à pied', 'la bouteille en plastique'], 'Il est en bois, et il roule.', 'Les Gaulois étaient de très bons artisans : le <b>tonneau</b>, les bijoux, les outils en fer.'],
  ['En quoi étaient leurs maisons ?', '🛖', 'en bois, en terre et en paille', ['en béton', 'en verre'], 'Ils utilisaient ce qu\'il y avait autour du village.', 'Des murs en <b>bois</b> et en <b>terre</b>, un toit en <b>paille</b>.'],
];
const gaulois = (pioche = []) => cours(tire(pioche, GAULOIS));

const VISITES = [
  ['Où allait-on pour se <b>laver</b> et se retrouver ?', 'thermes'], ['Qu\'est-ce qui apportait l\'<b>eau</b> en ville ?', 'aqueduc'], ['Où allait-on voir des <b>gladiateurs</b> ?', 'arenes'], ['Où allait-on prier les <b>dieux</b> ?', 'temple'], ['Par où passaient les <b>chars</b> et les soldats ?', 'voie'],
  ['Le <b>pont du Gard</b> amenait l\'eau à Nîmes. C\'est…', 'aqueduc'], ['Le <b>Colisée</b> de Rome a 50 000 places autour d\'une piste. C\'est comme…', 'arenes'], ['Il y a une piscine <b>chaude</b> et une piscine <b>froide</b>. Où est-on ?', 'thermes'], ['La <b>Maison carrée</b> de Nîmes a de hautes colonnes. C\'est…', 'temple'], ['Elle relie les villes, toute droite, en <b>pierre</b>. C\'est…', 'voie'],
];
function monuments(pioche = []) {
  const [goal, k] = tire(pioche, VISITES), rep = (x) => [x, image(MONUMENTS[x][0], MONUMENTS[x][1])];
  return { ...choix(goal, '', rep(k), shuffle(Object.keys(MONUMENTS).filter((x) => x !== k)).slice(0, 3).map(rep), (x) => `${maj(MONUMENTS[x][1])} ? ${MONUMENTS[x][2]}`, `${/^les/.test(MONUMENTS[k][1]) ? 'Ce sont' : 'C\'est'} ${b(MONUMENTS[k][1])}. ${MONUMENTS[k][2]}`), layout: undefined };
}

const GALLO = [
  ['Quelle langue parlaient les Romains ?', '📜', 'le latin', ['le français', 'l\'anglais'], 'Beaucoup de mots français viennent de cette langue.', 'Le <b>latin</b> : « aqua » a donné « aquarium ».'],
  ['Que veut dire « gallo-romain » ?', '🏛️', 'à la fois gaulois et romain', ['très vieux et cassé', 'roi des Gaulois'], 'Coupe le mot en deux.', 'Les Gaulois ont gardé des habitudes, et ils en ont pris aux Romains : ils sont devenus <b>gallo-romains</b>.'],
  ['Qui travaillait sans être libre ni payé ?', '⛓️', 'les esclaves', ['les soldats', 'les marchands'], 'Ils appartenaient à un maître.', 'Les <b>esclaves</b> étaient achetés et vendus. Aujourd\'hui, c\'est interdit partout dans le monde.'],
  ['Comment s\'appelait Paris au temps des Romains ?', '🏙️', 'Lutèce', ['Marseille', 'Rome'], 'Un peuple gaulois, les Parisii, vivait tout près.', '<b>Lutèce</b> avait des thermes et des arènes. On peut encore les voir à Paris.'],
  ['Comment décorait-on le sol des belles maisons ?', '🎨', 'avec des mosaïques', ['avec du papier peint', 'avec du carton'], 'Ce sont des images faites de tout petits carrés.', 'Une <b>mosaïque</b>, ce sont des milliers de petits cailloux de couleur.'],
  ['Sur quoi les enfants apprenaient-ils à écrire ?', '✏️', 'sur une tablette de cire', ['sur un cahier', 'sur un ordinateur'], 'On écrivait avec une pointe, et on pouvait effacer.', 'On gravait les lettres dans la <b>cire</b>, puis on lissait pour recommencer.'],
  ['Que portaient les riches Romains ?', '🏛️', 'une toge', ['un jean', 'une armure tous les jours'], 'C\'est une grande pièce de tissu enroulée autour du corps.', 'La <b>toge</b> était en laine. Les Gaulois, eux, portaient des braies, une sorte de pantalon.'],
  ['Que trouve-t-on à la campagne ?', '🌾', 'de grandes fermes, les villas', ['des immeubles', 'des usines'], 'Leur nom ressemble à « ville ».', 'Une <b>villa</b> était une grande ferme, avec des champs et des vignes.'],
];
const gallo = (pioche = []) => cours(tire(pioche, GALLO));

// ---------- Le temps des rois ----------

// [clé, nom, à quoi ça sert]
const PARTIES = [
  ['donjon', 'le donjon', 'La tour la <b>plus haute</b>, où vit le seigneur.', 'où vit le seigneur'], ['pont', 'le pont-levis', 'On le <b>relève</b> pour empêcher d\'entrer.', 'qu\'on relève pour fermer l\'entrée'], ['douves', 'les douves', 'Un grand fossé, souvent plein d\'<b>eau</b>.', 'qui empêche d\'approcher des murs, avec son eau'],
  ['remparts', 'les remparts', 'Les <b>murs</b> épais qui entourent le château.', 'qui entoure tout le château'], ['tour', 'la tour de guet', 'De là-haut, on <b>surveille</b> les environs.', 'd\'où l\'on surveille, tout à droite'],
];
const crenaux = (x, y, l, c) => `<path d="M${x} ${y}${Array.from({ length: Math.round(l / 16) }, () => 'v-9h8v9h8').join('')}z" fill="${c}" stroke="${c}" stroke-width="2"/>`;
const partie = (k, x) => { const [, nom] = PARTIES.find((y) => y[0] === k); return `<g data-part="${k}" role="button" tabindex="0" aria-label="${nom}">${x}</g>`; };
const chateau = `<svg class="chateau" viewBox="0 0 320 236"><rect width="320" height="236" rx="16" fill="#c9ecfb"/><path d="M0 168q160-24 320 0v52q0 16-16 16H16q-16 0-16-16z" fill="#9dd07c"/>
  ${partie('donjon', `<path d="M124 30h64v110h-64z" fill="#c2b29a"/>${crenaux(124, 30, 64, '#c2b29a')}<path d="M156 20V4" stroke="#6b4a30" stroke-width="3"/><path d="M156 4h24l-7 7 7 7h-24z" fill="#d9534e"/><path d="M150 52h12v20h-12z" fill="#4a3a2e"/>`)}
  ${partie('remparts', `<path d="M24 104h264v88H24z" fill="#a8987f"/>${crenaux(24, 104, 264, '#a8987f')}<path d="M44 128h24M92 146h24M56 164h24M218 132h24M250 156h24M204 170h20" stroke="#8a7a62" stroke-width="4" stroke-linecap="round"/>`)}
  ${partie('tour', `<path d="M262 74h46v118h-46z" fill="#c2b29a"/><path d="M256 76l29-38 29 38z" fill="#5a6f9c"/><path d="M280 96h10v18h-10z" fill="#4a3a2e"/>`)}
  ${partie('douves', '<path d="M0 192h320v28q0 16-16 16H16q-16 0-16-16z" fill="#5fb9e0"/><path d="M20 210q8-6 16 0t16 0M244 218q8-6 16 0t16 0" stroke="#fff" stroke-width="3" fill="none"/>')}
  ${partie('pont', '<path d="M134 192v-36a22 22 0 0 1 44 0v36z" fill="#4a3a2e"/><path d="M132 188h48l12 44h-72z" fill="#9a6b45"/><path d="M129 200h54M126 210h60M123 221h66" stroke="#6b4a30" stroke-width="2.5"/><path d="M134 150l-10 76M178 150l10 76" stroke="#5c5c5c" stroke-width="2.5"/>')}</svg>`;
function fort(pioche = []) {
  const [[k, nom, role, ou], parNom] = tire(pioche, PARTIES.flatMap((p) => [[p, true], [p, false]]));
  return toucher(parNom ? `Touche ${b(nom)}.` : `Touche la partie du château ${b(ou)}.`, 'Touche le château.', chateau, k,
    (x) => { const p = PARTIES.find((y) => y[0] === x); return { html: `Ici, c'est ${b(p[1])}. ${p[2]}` }; }, `${b(maj(nom))} : ${role[0].toLowerCase()}${role.slice(1)}`);
}

const SACRE = [
  ['Que se passe-t-il pendant un sacre ?', '👑', 'on devient roi', ['on se marie', 'on part à la guerre'], 'On pose quelque chose sur sa tête.', 'Pendant le <b>sacre</b>, un évêque met de l\'huile sainte et la <b>couronne</b> sur la tête du roi.'],
  ['Dans quelle ville sacrait-on presque tous les rois de France ?', '⛪', 'à Reims', ['à Marseille', 'à Alésia'], 'Clovis y a été baptisé.', 'À <b>Reims</b>, dans la cathédrale.'],
  ['Qui était roi après la mort du roi ?', '👦', 'son fils aîné', ['le plus fort', 'celui qui est élu'], 'Cela se passait dans la famille.', 'Le <b>fils aîné</b> du roi devenait roi à son tour. Les filles ne le pouvaient pas.'],
  ['Qui combat à cheval, avec une armure ?', '🛡️', 'le chevalier', ['le paysan', 'le moine'], 'Il s\'entraîne dans les tournois.', 'Le <b>chevalier</b> promet de servir son seigneur.'],
  ['Qui cultive la terre du seigneur ?', '🌾', 'les paysans', ['les chevaliers', 'les rois'], 'Au Moyen Âge, presque tout le monde faisait ce métier.', 'Les <b>paysans</b> donnaient au seigneur une partie de leur récolte.'],
  ['Qui recopie les livres à la main ?', '🪶', 'les moines', ['les chevaliers', 'les paysans'], 'Ils vivent dans un monastère.', 'Les <b>moines</b> recopiaient les livres à la plume : l\'imprimerie n\'existait pas encore.'],
  ['Quels grands monuments a-t-on construits au Moyen Âge ?', '⛪', 'les cathédrales', ['les pyramides', 'les gratte-ciel'], 'On en voit une à Paris : Notre-Dame.', 'Il fallait souvent plus de cent ans pour finir une <b>cathédrale</b>.'],
  ['Qui possède le château et les terres autour ?', '🏰', 'le seigneur', ['le marchand', 'le moine'], 'Il protège les habitants, et ils travaillent pour lui.', 'Le <b>seigneur</b> vit dans son château fort et commande la région.'],
];
const sacre = (pioche = []) => cours(tire(pioche, SACRE));

const PERSONNAGES = [
  ['Clovis', '⚔️', 'Roi des Francs, il s\'est fait baptiser à <b>Reims</b>, vers l\'an 500.', 'Son nom a donné « Louis » !'], ['Charlemagne', '👑', 'Ce roi des Francs est devenu <b>empereur</b> en l\'an 800.', 'Son nom veut dire « Charles le Grand ».'],
  ['Hugues Capet', '🏰', 'Roi en <b>987</b>, il a commencé la famille des Capétiens.', 'Le nom de la famille ressemble au sien.'], ['Aliénor d\'Aquitaine', '👸', 'Elle a été reine de <b>France</b>, puis reine d\'<b>Angleterre</b>.', 'Elle venait du sud-ouest de la France.'],
  ['Blanche de Castille', '📜', 'Mère de Saint Louis, elle a <b>gouverné</b> quand il était enfant.', 'Elle venait de Castille, en Espagne.'], ['Saint Louis', '🌳', 'On raconte qu\'il rendait la <b>justice</b> sous un chêne.', 'Ce roi s\'appelait aussi Louis IX.'],
  ['Philippe Auguste', '🧱', 'Il a entouré Paris d\'un grand <b>mur</b> et construit le premier Louvre.', 'Son prénom commence par un P.'], ['Jeanne d\'Arc', '🛡️', 'Cette jeune fille a libéré <b>Orléans</b> en 1429, puis mené le roi à son sacre.', 'Elle n\'était pas reine : elle gardait les moutons de son père.'],
];
function rois(pioche = []) {
  const p = tire(pioche, PERSONNAGES), [nom, e, fait, aide] = p, fille = (x) => /^(Al|Bl|J)/.test(x[0]);
  const faux = shuffle(PERSONNAGES.filter((x) => x !== p && fille(x) === fille(p))).slice(0, rand(2, 3));
  return choix(`${fait} Qui est-ce ?`, montrer(e), [nom], faux.map((x) => [x[0]]), aide, `C'est ${b(nom)}. ${aide}`);
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `ce2-hi-${id}`, chapter, emoji, title, subtitle, make, intro, example: `<div class="croquis-lecon">${example}</div>` });
const cote = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('');

export const LEVELS = [
  L('ancien', 'frise', '🚂', 'Avant, après', 'du plus ancien au plus récent', ancien, 'Les objets changent avec le temps. Le <b>train</b> est venu après le <b>cheval</b>, et bien avant la fusée.', cote(['🐎', 'avant'], ['🚂', 'après'], ['🚀', 'encore après'])),
  L('siecles', 'frise', '📅', 'Les siècles', '100 ans d\'un coup', siecles, 'Un <b>siècle</b>, c\'est <b>100 ans</b>. Le 1<sup>er</sup> siècle va de l\'an 1 à l\'an 100. Nous sommes au 21<sup>e</sup> siècle, commencé en 2001.', '<strong class="an">1789 <i>➜</i> 18<sup>e</sup> siècle</strong>'),
  L('periode', 'frise', '⏳', 'Les cinq périodes', 'la grande frise de l\'histoire', periode, 'Les historiens coupent le temps en <b>cinq grandes périodes</b>. La première est de loin la plus longue !', frise()),

  L('nomades', 'prehistoire', '🏹', 'Les premiers chasseurs', 'chasser, pêcher, cueillir', nomades, 'Pendant très longtemps, les humains ont été <b>nomades</b> : ils se déplaçaient pour <b>chasser</b> et <b>cueillir</b>.', cote(['🏹', 'la chasse'], ['🐟', 'la pêche'], ['🫐', 'la cueillette'])),
  L('villages', 'prehistoire', '🌾', 'Les premiers villages', 'semer, élever, construire', villages, 'Un jour, des humains se mettent à <b>cultiver</b> la terre et à <b>élever</b> des animaux. Ils s\'installent dans des <b>villages</b>.', cote(['🌾', 'les champs'], ['🐑', 'l\'élevage'], ['🛖', 'la maison'])),
  L('grottes', 'prehistoire', '🎨', 'Les peintures des grottes', 'les trésors de Lascaux', grottes, 'Bien avant l\'écriture, des artistes ont <b>peint</b> et <b>gravé</b> des animaux au fond des grottes, comme à <b>Lascaux</b>.', cote([GROTTE, 'une grotte peinte'])),

  L('gaulois', 'gaule', '⚔️', 'Vercingétorix', 'les Gaulois contre César', gaulois, 'Il y a plus de 2 000 ans, notre pays s\'appelait la <b>Gaule</b>. Jules César et ses <b>Romains</b> ont voulu la conquérir.', cote(['🛖', 'les Gaulois'], ['🏛️', 'les Romains'])),
  L('monuments', 'gaule', '🏛️', 'La ville romaine', 'thermes, aqueduc, arènes', monuments, 'Les Romains ont construit de grandes villes en Gaule. On peut encore voir leurs <b>monuments</b>.', cote(...['thermes', 'aqueduc', 'arenes'].map((k) => MONUMENTS[k]))),
  L('gallo', 'gaule', '🏺', 'Vivre en Gaule romaine', 'le latin, les maisons, les habits', gallo, 'Peu à peu, les Gaulois ont vécu <b>à la romaine</b> : ils ont parlé <b>latin</b> et habité de nouvelles villes.', cote(['📜', 'le latin'], ['🏺', 'l\'amphore'], ['🏛️', 'le temple'])),

  L('chateau', 'rois', '🏰', 'Le château fort', 'du donjon au pont-levis', fort, 'Au <b>Moyen Âge</b>, le seigneur habite un <b>château fort</b>. Tout y est fait pour se défendre.', chateau.replace(/ data-part="\w+" role="button" tabindex="0"/g, '')),
  L('sacre', 'rois', '👑', 'Le sacre et les chevaliers', 'qui fait quoi au Moyen Âge', sacre, 'Le <b>roi</b> est sacré à Reims. Les <b>chevaliers</b> combattent, les <b>moines</b> prient, les <b>paysans</b> travaillent la terre.', cote(['👑', 'le roi'], ['🛡️', 'le chevalier'], ['🌾', 'le paysan'])),
  L('rois', 'rois', '👸', 'Rois et reines', 'de Clovis à Jeanne d\'Arc', rois, 'Le Moyen Âge a duré <b>mille ans</b>. Voici ses rois, ses reines, et une bergère très célèbre !', cote(['⚔️', 'Clovis'], ['👑', 'Charlemagne'], ['👸', 'Aliénor'])),
];
