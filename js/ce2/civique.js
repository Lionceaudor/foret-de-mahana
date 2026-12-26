// La Place du Village (enseignement moral et civique CE2) : le bien commun, la République, la rue.
// D'après le programme d'enseignement moral et civique de 2024 ; la rue prépare l'attestation de première éducation à la route.
import { rand, shuffle } from '../cp/pics.js';
import { tire } from '../anglais/bus.js';
import { b, kase, question } from './cases.js';
import { animaux, carte, choix, cours, grand, image, maj, suite, toucher } from './sciences.js';

export const CHAPTERS = [
  { id: 'commun', emoji: '🤲', title: 'À tout le monde', subtitle: 'Partager, s\'entraider' },
  { id: 'republique', emoji: '🏛️', title: 'La République', subtitle: 'Devise, maire, président, vote' },
  { id: 'rue', emoji: '🚸', title: 'Dans la rue', subtitle: 'Panneaux et traversée' },
];

// Trois dessins à toucher parmi six : oui [dessin, nom], non [dessin, nom, pourquoi pas]
export const trois = (goal, oui, non, good) => {
  const o = shuffle(oui).slice(0, 3), n = shuffle(non).slice(0, 3);
  return toucher(goal, 'Touche les dessins.', animaux(shuffle([...o.map((x) => ['oui', ...x]), ...n.map((x) => [x[1], ...x])])), 'oui', (k) => ({ html: non.find((x) => x[1] === k)[2] }), good, true);
};

// ---------- À tout le monde ----------

const PARTAGE = [['⛲', 'la fontaine'], ['🛝', 'le toboggan du parc'], ['🚏', 'l\'arrêt de bus'], ['🏖️', 'la plage'], ['🚦', 'le feu de la rue'], ['🏛️', 'la mairie'], ['🏫', 'l\'école publique'], ['📚', 'la bibliothèque']];
const A_MOI = [['🪥', 'ma brosse à dents'], ['🎒', 'mon cartable'], ['👟', 'mes chaussures'], ['👓', 'mes lunettes'], ['🧸', 'mon doudou'], ['🛏️', 'mon lit'], ['🧢', 'ma casquette']].map((x) => [...x, `${b(maj(x[1]))} : une seule personne s'en sert. Ce n'est pas à tout le monde.`]);
const GESTES = [
  ['Au parc, la poubelle est pleine. Que fais-tu de ton papier ?', '🗑️', 'je le garde jusqu\'à la prochaine', ['je le pose à côté', 'je le cache dans l\'herbe'], 'Le vent va l\'emporter dans tout le parc.', 'Un parc propre, c\'est agréable pour <b>tout le monde</b>.'],
  ['Tu empruntes un livre à la bibliothèque. Que fais-tu ?', '📚', 'j\'en prends soin et je le rends', ['j\'écris mon nom dedans', 'je le garde pour toujours'], 'D\'autres enfants voudront le lire après toi.', 'Ce livre est à <b>tout le monde</b> : chacun son tour.'],
  ['Il n\'y a plus personne dans la classe. Que fais-tu de la lumière ?', '💡', 'je l\'éteins', ['je la laisse allumée', 'j\'allume aussi le couloir'], 'L\'électricité sert à tous, et il ne faut pas la gaspiller.', 'Éteindre, c\'est protéger la <b>planète</b>, que nous partageons tous.'],
  ['Tu vois un robinet qui coule dans la cour. Que fais-tu ?', '🚰', 'je le ferme', ['je joue avec l\'eau', 'je m\'en vais'], 'L\'eau est précieuse.', 'L\'<b>eau</b> est un bien commun : personne ne doit la gaspiller.'],
  ['La balançoire du parc est cassée. Que fais-tu ?', '🛝', 'je préviens un adulte', ['je finis de la casser', 'je ne dis rien'], 'Un autre enfant pourrait se blesser.', 'L\'adulte préviendra la <b>mairie</b>, qui la fera réparer.'],
  ['Un ami veut dessiner sur le banc. Que lui dis-tu ?', '🖍️', '« Le banc est à tout le monde. »', ['« Dessine plus gros ! »', '« Prête-moi un feutre ! »'], 'Pense à ceux qui s\'assiéront après.', 'On dessine sur une <b>feuille</b> : le banc doit rester propre pour les autres.'],
  ['Dans le bus, tu as une place et une dame âgée monte. Que fais-tu ?', '🚌', 'je lui laisse ma place', ['je regarde ailleurs', 'je prends deux places'], 'Rester debout est difficile pour elle.', 'Dans un lieu <b>partagé</b>, on pense aussi aux autres.'],
];
function commun(pioche = []) {
  if (Math.random() < 0.7) return cours(tire(pioche, GESTES));
  return trois(`Touche ${b(3)} choses qui sont à <b>tout le monde</b>.`, PARTAGE, A_MOI, 'Ce sont des <b>biens communs</b> : tout le monde peut s\'en servir, et tout le monde en prend soin.');
}

const AIDES = { pompiers: ['🧑‍🚒', 'les pompiers', 'Les pompiers éteignent les feux et secourent les gens.'], police: ['👮', 'la police', 'La police protège les gens et fait respecter la loi.'], samu: ['🚑', 'le SAMU', 'Le SAMU, ce sont les médecins des urgences.'], mairie: ['🏛️', 'la mairie', 'La mairie s\'occupe de la vie de la commune.'], biblio: ['📚', 'la bibliothèque', 'La bibliothèque prête des livres.'], poste: ['📮', 'la poste', 'La poste apporte les lettres et les colis.'] };
const BESOINS = [
  ['De la fumée sort d\'une maison. Qui vient ?', 'pompiers', 'On les appelle au <b>18</b>.'], ['Un chat est coincé en haut d\'un grand arbre. Qui a la grande échelle ?', 'pompiers', 'Leur camion porte une <b>grande échelle</b>.'], ['On a volé un vélo. À qui le dire ?', 'police', 'On l\'appelle au <b>17</b>.'],
  ['Une personne ne se réveille plus. Qui envoie un <b>médecin</b> tout de suite ?', 'samu', 'On l\'appelle au <b>15</b>.'], ['Un bébé vient de naître. Où ses parents le déclarent-ils ?', 'mairie', 'La mairie écrit l\'<b>acte de naissance</b>.'], ['Tu cherches un roman à emprunter. Où vas-tu ?', 'biblio', 'Elle est ouverte à <b>tous</b>.'], ['Tu envoies une carte à ta grand-mère. Qui l\'apporte ?', 'poste', 'C\'est le travail des <b>facteurs</b> et des <b>factrices</b>.'],
];
const SECOURS = [
  ['Quel numéro appelle-t-on pour un <b>feu</b> ?', '🔥', '18', ['15', '17'], 'C\'est le numéro des pompiers.', 'Le <b>18</b>, ce sont les <b>pompiers</b>.'],
  ['Quel numéro appelle-t-on quand quelqu\'un est <b>très malade</b> ?', '🚑', '15', ['18', '17'], 'C\'est le numéro du SAMU.', 'Le <b>15</b>, c\'est le <b>SAMU</b>.'],
  ['Quel numéro marche dans <b>toute l\'Europe</b>, pour toutes les urgences ?', '📞', '112', ['100', '17'], 'Il a trois chiffres, et il finit par 2.', 'Le <b>112</b> marche partout en Europe, même en vacances.'],
  ['Quand on appelle les secours, que dit-on d\'abord ?', '📞', 'où l\'on est et ce qui se passe', ['ce qu\'on a mangé', 'rien, on raccroche'], 'Les secours doivent savoir où aller.', 'On dit <b>où</b> l\'on est, <b>ce qui se passe</b>, et on ne raccroche pas le premier.'],
  ['Des voisins préparent des repas pour ceux qui ont faim, sans être payés. C\'est…', '🍲', 'une association', ['un magasin', 'un restaurant'], 'Ils se sont réunis pour aider.', 'Dans une <b>association</b>, des gens se réunissent pour un but commun. Les <b>bénévoles</b> ne sont pas payés.'],
];
function aide(pioche = []) {
  const x = tire(pioche, [...BESOINS, ...SECOURS]);
  if (x.length > 3) return cours(x);
  const [goal, qui, plus] = x, rep = (k) => [k, image(AIDES[k][0], AIDES[k][1])];
  return { ...choix(goal, '', rep(qui), shuffle(Object.keys(AIDES).filter((k) => k !== qui && (qui !== 'samu' || k !== 'pompiers'))).slice(0, 3).map(rep), (k) => AIDES[k][2], `${AIDES[qui][2]} ${plus}`), layout: undefined };
}

// ---------- La République ----------

const DEVISE = ['Liberté', 'Égalité', 'Fraternité'];
const SENS = { Liberté: 'La <b>liberté</b>, c\'est pouvoir choisir, sans faire de tort aux autres.', Égalité: 'L\'<b>égalité</b>, c\'est avoir les mêmes droits que les autres.', Fraternité: 'La <b>fraternité</b>, c\'est s\'aider et prendre soin des autres.' };
const VALEURS = [
  ['Chacun peut dire ce qu\'il pense.', '💬', 0], ['Inès choisit son métier.', '👩‍🍳', 0], ['On peut croire en un dieu, ou ne pas y croire.', '🤔', 0],
  ['La loi est la même pour tous.', '⚖️', 1], ['Les filles et les garçons ont les mêmes droits.', '👫', 1], ['Riche ou pauvre, chaque enfant peut aller à l\'école.', '🏫', 1],
  ['On donne des jouets pour ceux qui n\'en ont pas.', '🎁', 2], ['La classe aide un élève qui s\'est cassé la jambe.', '🩼', 2], ['Des voisins aident une famille après une inondation.', '🤝', 2],
];
export function devise(pioche = []) {
  const x = tire(pioche, [...VALEURS, 0, 1, 2]);
  if (Array.isArray(x)) {
    const [phrase, e, i] = x;
    return choix(`${phrase} Quel mot de la devise ?`, carte(grand(e)), [DEVISE[i]], DEVISE.filter((_, j) => j !== i).map((d) => [d]), (k) => SENS[k], `C'est la ${b(DEVISE[i].toLowerCase())}. ${SENS[DEVISE[i]]}`.replace('la <b>é', 'l\'<b>é'));
  }
  return { ...choix('Quel mot manque dans la <b>devise</b> de la France ?', `<p class="fronton">${DEVISE.map((d, i) => (i === x ? '<b>…</b>' : `<span>${d}</span>`)).join('')}</p>`, [DEVISE[x]], shuffle(['Beauté', 'Vitesse', 'Propreté', 'Majesté']).slice(0, 2).map((d) => [d]), 'La devise est écrite sur les mairies et sur les écoles.', '<b>Liberté, Égalité, Fraternité</b> : c\'est la devise de la <b>République française</b>.') };
}

const ROLES = [['🏫', 'les murs de l\'école'], ['💍', 'les mariages'], ['🌳', 'les parcs'], ['🗑️', 'le ramassage des poubelles'], ['👶', 'les actes de naissance'], ['🚸', 'les rues du village']];
const PAS_ROLES = [['🪖', 'l\'armée', 'Le chef des armées, c\'est le <b>président</b> de la République.'], ['🌦️', 'la météo', 'Personne ne commande la pluie !'], ['🛒', 'les prix du magasin', 'C\'est le <b>magasin</b> qui choisit ses prix.'], ['📺', 'les dessins animés', 'C\'est la <b>télévision</b> qui les choisit.'], ['✏️', 'les notes des élèves', 'C\'est le travail de la <b>maîtresse</b> ou du <b>maître</b>.'], ['⚽', 'les équipes de foot', 'C\'est l\'<b>entraîneur</b> qui les choisit.']];
const MAIRE = [
  ['Où travaille le maire ?', '🏛️', 'à la mairie', ['à la gare', 'au château'], 'Le nom du bâtiment ressemble à son titre.', 'La <b>mairie</b> s\'appelle aussi l\'<b>hôtel de ville</b>.'],
  ['De quoi le maire s\'occupe-t-il ?', '🏘️', 'de sa commune', ['de toute la France', 'd\'une seule maison'], 'Une commune, c\'est une ville ou un village.', 'Chaque <b>commune</b> a son maire : il y en a près de 35 000 en France.'],
  ['Que porte le maire pendant un mariage ?', '💍', 'une écharpe bleu, blanc, rouge', ['une couronne', 'une robe noire'], 'Ce sont les couleurs du drapeau.', 'Son <b>écharpe tricolore</b> montre qu\'il représente aussi l\'<b>État</b>.'],
  ['Avec qui le maire décide-t-il ?', '👥', 'avec le conseil municipal', ['tout seul', 'avec le roi'], 'Ils se réunissent à la mairie.', 'Les habitants élisent le <b>conseil municipal</b>, et ce conseil élit le <b>maire</b>.'],
  ['Comment devient-on maire ?', '🗳️', 'on est élu', ['on est le plus fort', 'on l\'est de père en fils'], 'Les habitants votent.', 'Le maire est <b>élu</b>. Les élections ont lieu tous les <b>6 ans</b>.'],
  ['Un nid-de-poule abîme la rue du village. Qui prévenir ?', '🕳️', 'la mairie', ['le président', 'la boulangerie'], 'C\'est une rue de la commune.', 'La <b>mairie</b> entretient les rues de la commune.'],
];
function maire(pioche = []) {
  if (Math.random() < 0.6) return cours(tire(pioche, MAIRE));
  return trois(`Touche ${b(3)} choses dont la <b>mairie</b> s'occupe.`, ROLES, PAS_ROLES, 'La mairie s\'occupe de la vie de la <b>commune</b> : l\'école, les rues, les parcs, les mariages…');
}

const PRESIDENT = [
  ['Qui est le chef de l\'État en France ?', '🇫🇷', 'le président de la République', ['le roi', 'le maire de Paris'], 'La France n\'a plus de roi depuis longtemps.', 'Le chef de l\'<b>État</b>, c\'est le <b>président de la République</b>.'],
  ['Comment devient-on président ?', '🗳️', 'on est élu par les citoyens', ['on est le fils du président', 'on gagne un concours'], 'Les citoyens vont voter.', 'Tous les citoyens de <b>18 ans</b> et plus peuvent <b>voter</b> pour l\'élire.'],
  ['Pour combien de temps est-il élu ?', '📅', '5 ans', ['1 an', 'toute la vie'], 'Compte les doigts d\'une main.', 'Le président est élu pour <b>5 ans</b>. On appelle cela un <b>quinquennat</b>.'],
  ['Où travaille le président ?', '🏰', 'au palais de l\'Élysée', ['à la tour Eiffel', 'au château de Versailles'], 'Versailles, c\'était le château de Louis XIV.', 'Le palais de l\'<b>Élysée</b> est à <b>Paris</b>.'],
  ['Une femme peut-elle devenir présidente ?', '👩', 'oui, comme un homme', ['non, jamais', 'oui, si elle est reine'], 'Pense au deuxième mot de la devise.', 'Les femmes et les hommes ont les <b>mêmes droits</b>.'],
  ['Qui commande les armées de la France ?', '🪖', 'le président', ['le maire', 'la maîtresse'], 'C\'est le chef de l\'État.', 'Le <b>président</b> est le chef des armées.'],
  ['Avec qui le président gouverne-t-il ?', '👥', 'avec le gouvernement', ['avec le conseil municipal', 'avec ses voisins'], 'Le conseil municipal, c\'est à la mairie.', 'Le <b>Premier ministre</b> et les <b>ministres</b> forment le gouvernement.'],
  ['Le président doit-il respecter la loi ?', '⚖️', 'oui, comme tout le monde', ['non, c\'est le chef', 'seulement le dimanche'], 'La loi est la même pour tous.', 'Dans une <b>République</b>, la loi est la même pour <b>tous</b>.'],
  ['Quel jour est la fête nationale ?', '🎆', 'le 14 juillet', ['le 25 décembre', 'le 1er avril'], 'C\'est en été, avec un défilé et des feux d\'artifice.', 'Le <b>14 juillet</b>, le président assiste au grand <b>défilé</b>, à Paris.'],
];
const president = (pioche = []) => cours(tire(pioche, PRESIDENT));

const ETAPES = [['✉️', 'prendre les papiers'], ['🤫', 'choisir en secret'], ['🗳️', 'mettre dans l\'urne'], ['✍️', 'signer la liste']];
const VOTE = [
  ['À partir de quel âge peut-on voter ?', '🎂', '18 ans', ['8 ans', '30 ans'], 'C\'est l\'âge où l\'on devient majeur.', 'À <b>18 ans</b>, on est <b>majeur</b> : on peut voter.'],
  ['À quoi sert l\'isoloir ?', '🤫', 'à choisir sans être vu', ['à se reposer', 'à se changer'], 'Il a un rideau.', 'Derrière le rideau, personne ne voit ton choix : le vote est <b>secret</b>.'],
  ['Où met-on son enveloppe ?', '🗳️', 'dans l\'urne', ['dans la boîte aux lettres', 'dans la poubelle'], 'C\'est une boîte transparente, fermée à clé.', 'L\'<b>urne</b> est transparente, pour que tout le monde voie qu\'on ne triche pas.'],
  ['Combien de fois chaque personne vote-t-elle ?', '☝️', 'une seule fois', ['autant qu\'elle veut', 'deux fois si elle est riche'], 'Chaque voix compte pareil.', 'Une personne, une <b>voix</b> : c\'est l\'<b>égalité</b>.'],
  ['Depuis quand les femmes ont-elles le droit de voter en France ?', '👩', 'depuis 1944', ['depuis toujours', 'depuis 2020'], 'C\'est arrivé pendant la Seconde Guerre mondiale.', 'Les Françaises ont ce droit depuis <b>1944</b>. Elles ont voté pour la première fois en <b>1945</b>.'],
  ['Qui compte les votes, le soir ?', '🔢', 'des citoyens, devant tout le monde', ['le candidat, tout seul', 'un robot secret'], 'Tout le monde doit pouvoir vérifier.', 'On ouvre l\'urne et on compte <b>en public</b> : c\'est le <b>dépouillement</b>.'],
  ['Tu n\'aimes pas le choix de ton voisin. Que fais-tu ?', '🙂', 'je respecte son choix', ['je déchire son bulletin', 'je vote à sa place'], 'Pense au premier mot de la devise.', 'Chacun est <b>libre</b> de son vote.'],
];
// La classe vote pour le nom de sa mascotte : qui est élu ?
const URNES = [['🐢', 'la tortue'], ['🦊', 'le renard'], ['🐸', 'la grenouille'], ['🐰', 'le lapin']];
function voter(pioche = []) {
  const x = Math.random();
  if (x < 0.2) {
    const n = shuffle([3, 4, 5, 6, 7, 8, 9]).slice(0, 3), l = shuffle(URNES).slice(0, 3), g = l[n.indexOf(Math.max(...n))][1];
    return choix('La classe vote pour sa mascotte. Qui est <b>élu</b> ?', `<ul class="voix">${l.map(([e, nom], i) => `<li>${image(e, nom)}<b>${n[i]} voix</b></li>`).join('')}</ul>`, [g], l.filter(([, nom]) => nom !== g).map(([, nom]) => [nom]), 'Cherche qui a le <b>plus de voix</b>.', `${b(maj(g))} a <b>${Math.max(...n)} voix</b> : c'est le plus grand nombre.`);
  }
  if (x < 0.35) return {
    ...question('Range les étapes du <b>vote</b> dans l\'ordre.', suite(ETAPES.map((_, i) => kase(i))), ETAPES.map(([, nom]) => nom), shuffle(ETAPES).map(([e, nom]) => ({ key: nom, html: image(e, nom) })),
      ['On prend d\'abord les papiers sur la table.', 'Va dans l\'<b>isoloir</b>, derrière le rideau.', 'Ton enveloppe est prête : glisse-la dans la boîte.', 'Une fois qu\'on a voté, on le prouve.'], 'On prend l\'<b>enveloppe</b>, on choisit dans l\'<b>isoloir</b>, on vote dans l\'<b>urne</b>, et on <b>signe</b>. « A voté ! »'),
    images: true, layout: 'quatre',
  };
  return cours(tire(pioche, VOTE));
}

// ---------- Dans la rue ----------

const FORMES = {
  danger: '<path d="M50 8 94 86H6z" fill="#fff" stroke="#d3312f" stroke-width="9" stroke-linejoin="round"/>',
  interdit: '<circle cx="50" cy="50" r="42" fill="#fff" stroke="#d3312f" stroke-width="9"/>',
  oblige: '<circle cx="50" cy="50" r="45" fill="#1f5fae"/>',
  info: '<rect x="5" y="5" width="90" height="90" rx="8" fill="#1f5fae"/>',
};
const panneau = (forme, x) => `<svg class="panneau" viewBox="0 0 100 100" aria-hidden="true">${FORMES[forme]}${x}</svg>`;
const bouge = (x, y, k, d) => `<g transform="translate(${x} ${y}) scale(${k})">${d}</g>`;
const pieton = (c) => `<g fill="${c}" stroke="${c}"><circle cx="0" cy="-20" r="5" stroke="none"/><path d="M0-12 2 4M0-10l-9 9M0-10l10 7M2 4l-9 17M2 4l5 8 1 10" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const velo = (c) => `<g fill="none" stroke="${c}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><circle cx="-15" cy="8" r="10"/><circle cx="15" cy="8" r="10"/><path d="M-15 8-7-8H9l6 16M-7-8 1 8H-15M1 8 9-8M9-8l-2-7h6M-10-13h7"/></g>`;
// clé : [forme, dessin, ce qu'il veut dire]
const PANNEAUX = {
  enfants: ['danger', bouge(41, 60, 0.8, pieton('#1c1c1c')) + bouge(60, 64, 0.62, pieton('#1c1c1c')), 'attention, des enfants traversent'],
  virage: ['danger', '<path d="M44 76V60q0-8 8-10t4-14" fill="none" stroke="#1c1c1c" stroke-width="7"/><path d="M48 40 54 26l12 11z"/>', 'attention, un virage'],
  feux: ['danger', '<rect x="41" y="32" width="18" height="46" rx="6"/><circle cx="50" cy="41" r="5" fill="#e53935"/><circle cx="50" cy="55" r="5" fill="#ffb300"/><circle cx="50" cy="69" r="5" fill="#43a047"/>', 'attention, un feu tricolore'],
  velos: ['interdit', bouge(50, 50, 1.05, velo('#1c1c1c')), 'interdit aux vélos'],
  pietons: ['interdit', bouge(50, 50, 1.15, pieton('#1c1c1c')), 'interdit aux piétons'],
  sens: ['interdit', '<circle cx="50" cy="50" r="46" fill="#d3312f"/><path d="M20 41h60v18H20z" fill="#fff"/>', 'sens interdit'],
  piste: ['oblige', bouge(50, 48, 1.15, velo('#fff')), 'piste pour les vélos'],
  chemin: ['oblige', bouge(50, 50, 1.25, pieton('#fff')), 'chemin pour les piétons'],
  passage: ['info', `<path d="M50 14 88 84H12z" fill="#fff"/>${bouge(50, 60, 0.85, pieton('#1c1c1c'))}`, 'passage pour les piétons'],
  parking: ['info', '<path d="M37 80V20h17a17 17 0 0 1 0 34H37" fill="none" stroke="#fff" stroke-width="12"/>', 'parking'],
  hopital: ['info', '<path d="M31 20v60M69 20v60M31 50h38" fill="none" stroke="#fff" stroke-width="12"/>', 'hôpital'],
};
const FAMILLES = { danger: ['un danger', 'Un <b>triangle</b> au bord rouge, c\'est un <b>danger</b>.'], interdit: ['une interdiction', 'Un <b>rond rouge</b>, c\'est une <b>interdiction</b>.'], oblige: ['une obligation', 'Un <b>rond bleu</b>, c\'est une <b>obligation</b>.'], info: ['une information', 'Un <b>carré bleu</b>, c\'est une <b>information</b>.'] };
const signe = (k) => panneau(...PANNEAUX[k]);
function panneaux(pioche = []) {
  const k = tire(pioche, Object.keys(PANNEAUX)), [forme, , dit] = PANNEAUX[k], good = `${b(maj(dit))}. ${FAMILLES[forme][1]}`, x = rand(1, 3);
  if (x === 1) return { ...choix('Que montre la <b>forme</b> de ce panneau ?', carte(grand(signe(k))), [forme, FAMILLES[forme][0]], Object.keys(FAMILLES).filter((f) => f !== forme).map((f) => [f, FAMILLES[f][0]]), (f) => FAMILLES[f][1], good), layout: undefined };
  const autres = shuffle(Object.keys(PANNEAUX).filter((y) => y !== k));
  if (x === 2) return choix('Que veut dire ce panneau ?', carte(grand(signe(k))), [k, dit], autres.slice(0, 2).map((y) => [y, PANNEAUX[y][2]]), FAMILLES[forme][1], good);
  return toucher(`Touche le panneau : « ${b(dit)} ».`, 'Touche un panneau.', `<div class="mare panneaux">${shuffle([k, ...autres.slice(0, 5)]).map((y) => `<button data-part="${y}" aria-label="panneau ${Object.keys(PANNEAUX).indexOf(y) + 1}">${grand(signe(y))}</button>`).join('')}</div>`, k,
    (y) => ({ html: `Ce panneau veut dire : ${b(PANNEAUX[y][2])}.` }), good);
}

const bonhomme = (rouge) => `<svg class="panneau" viewBox="0 0 100 100" aria-hidden="true"><rect x="24" y="3" width="52" height="94" rx="12" fill="#2b2f36"/><circle cx="50" cy="27" r="19" fill="${rouge ? '#e53935' : '#4a4f57'}"/><circle cx="50" cy="72" r="19" fill="${rouge ? '#4a4f57' : '#2fa84f'}"/>${bouge(50, rouge ? 27 : 72, 0.6, pieton('#fff'))}</svg>`;
const GESTES_RUE = [['🛑', 's\'arrêter au bord'], ['👀', 'regarder des deux côtés'], ['✋', 'attendre que tout s\'arrête'], ['🚶', 'traverser en marchant']];
const RUE = [
  ['Le bonhomme est <b>rouge</b>, mais aucune voiture n\'arrive. Que fais-tu ?', grand(bonhomme(true)), 'j\'attends', ['je cours', 'je marche vite'], 'Une voiture peut arriver très vite.', 'Bonhomme <b>rouge</b> : on attend sur le <b>trottoir</b>, toujours.'],
  ['Le bonhomme est <b>vert</b>. Que fais-tu ?', grand(bonhomme(false)), 'je regarde, puis je traverse', ['je traverse les yeux fermés', 'j\'attends le rouge'], 'Une voiture pourrait ne pas s\'arrêter.', 'Même au <b>vert</b>, on <b>regarde</b> avant de traverser.'],
  ['Ton ballon roule sur la route. Que fais-tu ?', '⚽', 'je m\'arrête et j\'appelle un adulte', ['je cours le chercher', 'je saute sur la route'], 'Un conducteur ne peut pas s\'arrêter d\'un coup.', 'On ne court <b>jamais</b> derrière un ballon : ta vie vaut plus qu\'un ballon.'],
  ['Où traverses-tu ?', grand(signe('passage')), 'sur le passage piéton', ['entre deux voitures garées', 'dans un virage'], 'Les conducteurs doivent bien te voir.', 'Le <b>passage piéton</b> est l\'endroit le plus sûr.'],
  ['Où marches-tu, le long d\'une rue ?', '🚶', 'sur le trottoir, côté maisons', ['au bord de la route', 'sur la piste des vélos'], 'Reste loin des voitures.', 'On marche sur le <b>trottoir</b>, du côté des <b>maisons</b>.'],
  ['Il n\'y a pas de trottoir. Où marches-tu, avec un adulte ?', '🛣️', 'à gauche, face aux voitures', ['au milieu', 'à droite, dos aux voitures'], 'Il vaut mieux voir les voitures arriver.', 'On marche à <b>gauche</b>, l\'un derrière l\'autre, pour <b>voir</b> les voitures.'],
  ['Que mets-tu toujours pour faire du vélo ?', '🚲', 'un casque', ['une casquette', 'des écouteurs'], 'Il protège ta tête.', 'Le <b>casque</b> est obligatoire jusqu\'à 12 ans.'],
  ['En voiture, où s\'assoit un enfant de 8 ans ?', '🚗', 'à l\'arrière, attaché', ['à l\'avant', 'sur les genoux d\'un adulte'], 'Même pour un petit trajet, on s\'attache.', 'À l\'<b>arrière</b>, sur un rehausseur si on est petit, avec la <b>ceinture</b>.'],
  ['Il fait nuit. Comment te faire voir ?', '🌙', 'avec un gilet qui brille', ['avec un manteau noir', 'en criant'], 'Les phares doivent pouvoir t\'éclairer.', 'Des habits <b>clairs</b> et des bandes qui <b>brillent</b> : on te voit de loin.'],
];
export function traverser(pioche = []) {
  if (Math.random() > 0.15) return cours(tire(pioche, RUE));
  return {
    ...question('Range les gestes pour bien <b>traverser</b>.', suite(GESTES_RUE.map((_, i) => kase(i))), GESTES_RUE.map(([, nom]) => nom), shuffle(GESTES_RUE).map(([e, nom]) => ({ key: nom, html: image(e, nom) })),
      ['On ne traverse <b>jamais</b> en arrivant.', 'Une voiture arrive-t-elle ? Ouvre grand les yeux.', 'Tu as vu une voiture : laisse-la s\'arrêter.', 'Il ne reste plus qu\'à y aller, sans courir.'], 'On <b>s\'arrête</b>, on <b>regarde</b>, on <b>attend</b>, puis on traverse en <b>marchant</b>.'),
    images: true, layout: 'quatre',
  };
}

// ---------- Les niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `ce2-em-${id}`, chapter, emoji, title, subtitle, make, intro, example: `<div class="croquis-lecon">${example}</div>` });
const cote = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('');

export const LEVELS = [
  L('commun', 'commun', '⛲', 'Le bien commun', 'ce que l\'on partage', commun, 'Le parc, l\'eau, les livres de la bibliothèque sont à <b>tout le monde</b>. Ce sont des <b>biens communs</b> : chacun en prend soin.', cote(['🛝', 'le parc'], ['🚰', 'l\'eau'], ['📚', 'les livres'])),
  L('aide', 'commun', '🧑‍🚒', 'Qui nous aide ?', 'pompiers, mairie, associations', aide, 'Des <b>services publics</b> sont là pour tous. En cas d\'urgence, on appelle le <b>112</b>.', cote(['🧑‍🚒', '18'], ['👮', '17'], ['🚑', '15'])),

  L('devise', 'republique', '🇫🇷', 'Trois mots pour la France', 'Liberté, Égalité, Fraternité', devise, 'La France est une <b>République</b>. Sa devise a trois mots. Sais-tu ce qu\'ils veulent dire ?', `<p class="fronton">${DEVISE.map((d) => `<span>${d}</span>`).join('')}</p>`),
  L('maire', 'republique', '🏛️', 'Le maire', 'la commune et son chef', maire, 'Chaque ville, chaque village est une <b>commune</b>. Le <b>maire</b> ou la maire est à sa tête.', cote(['🏛️', 'la mairie'], ['🏫', 'l\'école'], ['🌳', 'le parc'])),
  L('president', 'republique', '🎖️', 'Le président', 'le chef de l\'État', president, 'Le <b>président de la République</b> est le <b>chef de l\'État</b>. Les citoyens l\'ont choisi en votant.', cote(['🇫🇷', 'la France'], ['🗳️', 'le vote'])),
  L('voter', 'republique', '🗳️', 'A voté !', 'choisir ensemble', voter, 'Dans une République, on choisit ses chefs en <b>votant</b>. Le vote est <b>secret</b>, et chaque voix compte autant.', cote(...ETAPES.slice(1, 3))),

  L('panneaux', 'rue', '🛑', 'Les panneaux', 'rouge, bleu, rond, triangle', panneaux, 'La <b>forme</b> et la <b>couleur</b> d\'un panneau parlent déjà : danger, interdiction, obligation, information.', cote([signe('enfants'), 'un danger'], [signe('velos'), 'interdit'], [signe('passage'), 'une information'])),
  L('traverser', 'rue', '🚸', 'Traverser sans danger', 'à pied, à vélo, en voiture', traverser, 'Dans la rue, on s\'<b>arrête</b>, on <b>regarde</b>, et on <b>écoute</b> avant d\'avancer.', cote([bonhomme(true), 'j\'attends'], [bonhomme(false), 'je regarde, je traverse'])),
];
