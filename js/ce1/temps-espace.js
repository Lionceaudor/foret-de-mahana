// Le Carnet des Cigognes (CE1) : le calendrier, la famille et autrefois, le quartier et ses plans, les paysages, la Terre.
// D'après le programme « Questionner le monde » du cycle 2 (2020), en vigueur au CE1 jusqu'à la rentrée 2027. Reprend les cartes du Voyage des Cigognes.
import { pick, rand, shuffle } from '../cp/pics.js';
import { FAMILLE, VUES, arbre } from '../cp/ballon.js';
import { autres, tire } from '../anglais/bus.js';
import { b, kase, question } from '../ce2/cases.js';
import * as G from '../ce2/geographie.js';
import { ancien } from '../ce2/histoire.js';
import * as S from '../ce2/sciences.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'calendrier', emoji: '📅', title: 'Le calendrier', subtitle: 'Jours, mois et saisons' },
  { id: 'autrefois', emoji: '👵', title: 'Il était une fois', subtitle: 'Ma famille, ma vie, autrefois' },
  { id: 'quartier', emoji: '🏘️', title: 'Mon quartier', subtitle: 'Vu d\'en haut, sur le plan' },
  { id: 'paysages', emoji: '🏔️', title: 'Les paysages', subtitle: 'Ville, campagne, mer, montagne' },
  { id: 'monde', emoji: '🌍', title: 'Le tour du monde', subtitle: 'La Terre, la France et ailleurs' },
];

const { carte, choix, cours, grand, image, maj, suite, toucher } = S;
const quiz = (liste) => (pioche = []) => cours(tire(pioche, liste));
const quatre = (q) => ({ ...q, layout: undefined });

// ---------- Le calendrier ----------

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const de = (m) => (/^[aeiouéèêœ]/.test(m) ? `d'${m}` : `de ${m}`);
const PAS = [['hier', -1, 'Quel jour étions-nous hier ?'], ['demain', 1, 'Quel jour serons-nous demain ?'], ['avant-hier', -2, 'Quel jour étions-nous avant-hier ?'], ['après-demain', 2, 'Quel jour serons-nous après-demain ?']];
function semaine() {
  const i = rand(0, 6), [mot, d, quand] = pick(PAS), jour = (n) => JOURS[(i + n + 7) % 7];
  return quatre(choix(`${quand}`, carte(`<p>Aujourd'hui, c'est ${b(jour(0))}.</p>`), [jour(d)], shuffle([-2, -1, 1, 2, 3].filter((x) => x !== d)).slice(0, 3).map((x) => [jour(x)]),
    `Récite les jours : ${JOURS.join(', ')}. ${Math.abs(d) === 2 ? `${maj(mot)}, c'est à deux jours d'ici.` : `${maj(mot)}, c'est ${d > 0 ? 'le jour juste après' : 'le jour juste avant'}.`}`, `Aujourd'hui, c'est ${jour(0)} : ${mot}, ${d > 0 ? 'ce sera' : 'c\'était'} ${b(jour(d))}.`));
}
function mois(pioche = []) {
  const [i, d] = tire(pioche, MOIS.flatMap((_, x) => [[x, 1], [x, -1]])), nom = (n) => MOIS[(i + n + 12) % 12];
  return quatre(choix(`Quel mois vient juste ${b(d > 0 ? 'après' : 'avant')} ${nom(0)} ?`, carte(d > 0 ? `<strong>${nom(0)}</strong><i>➜</i><strong>?</strong>` : `<strong>?</strong><i>➜</i><strong>${nom(0)}</strong>`, 'carte--cote'), [nom(d)], shuffle([-2, -1, 1, 2].filter((x) => x !== d)).map((x) => [nom(x)]),
    `Récite les mois dans l'ordre : ${(d > 0 ? [-2, -1, 0] : [-4, -3, -2]).map((n) => nom(n)).join(', ')}, puis…`, `${d > 0 ? `${maj(nom(0))}, puis ${b(nom(1))}` : `${b(maj(nom(-1)))}, puis ${nom(0)}`}. Il y a <b>12 mois</b> dans une année.`));
}
// Un vrai mois de 2027, avec ses semaines du lundi au dimanche
const debut = (m) => (new Date(2027, m, 1).getDay() + 6) % 7, duree = (m) => new Date(2027, m + 1, 0).getDate();
const page = (m) => `<table class="calendrier"><caption>${maj(MOIS[m])} 2027</caption><thead><tr>${JOURS.map((j) => `<th scope='col' aria-label='${j}'>${j[0].toUpperCase()}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: Math.ceil((debut(m) + duree(m)) / 7) }, (_, l) => `<tr>${JOURS.map((_, c) => { const n = 7 * l + c - debut(m) + 1; return `<td>${n > 0 && n <= duree(m) ? n : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
const le = (n) => `le ${n === 1 ? '1er' : n}`; // le 1er mars, mais le 2 mars
function calendrier() {
  const m = rand(0, 11), jour = (n) => (debut(m) + n - 1) % 7, x = rand(1, 3);
  if (x === 1) {
    const n = rand(2, duree(m)), j = jour(n);
    return quatre(choix(`Quel jour tombe le ${b(`${n} ${MOIS[m]}`)} ?`, page(m), [JOURS[j]], autres(JOURS, JOURS[j], 3).map((y) => [y]), `Trouve le nombre ${n}, puis remonte tout droit jusqu'à la lettre du jour.`, `Le ${n} ${MOIS[m]} 2027 est un ${b(JOURS[j])}.`));
  }
  if (x === 2) {
    const n = rand(1, duree(m) - 7), bon = n + 7;
    return quatre(choix(`Nous sommes ${b(le(n))}. Quelle sera la date dans <b>une semaine</b> ?`, page(m), [le(bon)], shuffle([n + 1, n + 6, n + 8].filter((y) => y !== bon)).map((y) => [le(y)]), 'Une semaine, c\'est 7 jours. Descends d\'une ligne, dans la même colonne.', `${n} + 7 = ${b(bon)}. C'est le même jour, une ligne plus bas.`));
  }
  const j = rand(0, 6), premier = (j - debut(m) + 7) % 7 + 1;
  return quatre(choix(`Quelle est la date du <b>premier ${JOURS[j]}</b> du mois ?`, page(m), [le(premier)], shuffle([premier + 7, premier + 1, premier + 2, premier + 3]).slice(0, 3).map((y) => [le(y)]), `Trouve la colonne du ${JOURS[j]}, puis lis le premier nombre en haut.`, `Le premier ${JOURS[j]} ${de(MOIS[m])} 2027 est ${b(le(premier))}.`));
}

const SAISONS = [['printemps', '🌸', 'le printemps', 'Les fleurs et les feuilles poussent.'], ['ete', '☀️', 'l\'été', 'Il fait chaud, et les jours sont longs.'], ['automne', '🍂', 'l\'automne', 'Les feuilles tombent, et il pleut souvent.'], ['hiver', '⛄', 'l\'hiver', 'Il fait froid, et les nuits sont longues.']];
const SIGNES = [
  ['Les feuilles des arbres deviennent rousses et tombent.', 2], ['On ramasse les châtaignes dans la forêt.', 2], ['On cueille le raisin pour les vendanges.', 2], ['Les arbres sont en fleurs, et les oiseaux font leur nid.', 0], ['Les hirondelles et les cigognes reviennent d\'Afrique.', 0], ['Au marché, on trouve les premières fraises.', 0],
  ['C\'est le temps des grandes vacances et de la plage.', 1], ['Il fait encore jour quand on se couche.', 1], ['On moissonne le blé, en plein soleil.', 1], ['La marmotte dort dans son terrier, sous la neige.', 3], ['C\'est la saison où les jours sont les plus courts.', 3], ['On fête la nouvelle année, bien au chaud.', 3],
];
function saisons(pioche = []) {
  const x = tire(pioche, [...SIGNES, 0, 1, 2, 3]);
  if (Array.isArray(x)) return { ...choix(`${x[0]} Quelle saison est-ce, en France ?`, '', [SAISONS[x[1]][0], image(...SAISONS[x[1]].slice(1, 3))], SAISONS.filter((_, i) => i !== x[1]).map(([k, e, nom]) => [k, image(e, nom)]), (k) => `${maj(SAISONS.find((s) => s[0] === k)[2])} ? ${SAISONS.find((s) => s[0] === k)[3]}`, `C'est ${b(SAISONS[x[1]][2])}. ${SAISONS[x[1]][3]}`), layout: undefined, images: true };
  const l = [0, 1, 2].map((d) => SAISONS[(x + d) % 4]), court = (nom) => nom.replace(/^(le |l')/, '');
  return { ...question(`Range les saisons dans l'ordre. Commence par ${b(l[0][2])}.`, suite(l.map((_, i) => kase(i))), l.map(([k]) => k), shuffle(l).map(([k, e, nom]) => ({ key: k, html: image(e, court(nom)) })), l.map((_, i) => (i ? `Quelle saison vient après ${b(l[i - 1][2])} ?` : `Commence par ${b(l[0][2])}.`)), `${maj(l.map(([, , nom]) => nom).join(', puis '))}. Chaque saison dure <b>3 mois</b>.`), images: true, layout: 'three', variante: l[0][0] };
}
const NUIT = [
  ['Pourquoi y a-t-il le jour, puis la nuit ?', '🌍', 'la Terre tourne', ['le Soleil s\'éteint', 'la Lune le cache'], 'Le Soleil brille tout le temps, même la nuit.', 'La <b>Terre tourne</b> sur elle-même : notre pays passe au soleil, puis dans l\'ombre.'],
  ['En combien de temps la Terre fait-elle un tour sur elle-même ?', '🌍', 'en 24 heures', ['en une heure', 'en un an'], 'C\'est la durée d\'un jour et d\'une nuit.', 'Un tour dure <b>24 heures</b> : un jour et une nuit.'],
  ['Ici, il est midi. De l\'autre côté de la Terre…', '🌍', 'c\'est la nuit', ['c\'est midi aussi', 'il n\'y a personne'], 'Le Soleil n\'éclaire qu\'un côté de la Terre à la fois.', 'Quand il fait jour ici, il fait <b>nuit</b> de l\'autre côté.'],
  ['En combien de temps la Terre fait-elle le tour du Soleil ?', '☀️', 'en un an', ['en un jour', 'en une semaine'], 'À chaque anniversaire, elle a fait un tour de plus.', 'Un tour complet dure <b>un an</b> : 365 jours.'],
  ['Que voit-on dans le ciel, la nuit ?', '🌙', 'la Lune et les étoiles', ['le Soleil', 'un arc-en-ciel'], 'Il fait noir, et de petits points brillent.', 'La nuit, on voit souvent la <b>Lune</b> et les <b>étoiles</b>.'],
  ['Le matin, le soleil apparaît. On dit qu\'il…', '🌅', 'se lève', ['se couche', 'tombe'], 'Toi aussi, tu le fais le matin.', 'Le matin, le soleil <b>se lève</b>. Le soir, il <b>se couche</b>.'],
  ['À quel moment de la journée le soleil est-il le plus haut ?', '☀️', 'vers midi', ['au lever du jour', 'le soir'], 'C\'est à peu près à l\'heure du repas à l\'école.', 'Vers <b>midi</b>, le soleil est au plus haut, et les ombres sont courtes.'],
  ['Le soir, comment est ton ombre au soleil ?', '👤', 'très longue', ['toute petite', 'elle est verte'], 'Le soleil est très bas dans le ciel.', 'Le soir, le soleil est bas : les ombres sont <b>longues</b>.'],
];

// ---------- Il était une fois ----------

const LIENS = [
  ['rose', 'la grand-mère de Léa, du côté de maman'], ['jeanne', 'la grand-mère de Léa, du côté de papa'], ['paul', 'le grand-père de Tom, du côté de maman'], ['louis', 'le grand-père de Tom, du côté de papa'], ['maman', 'la fille de Rose et de Paul'], ['papa', 'le fils de Jeanne et de Louis'],
  ['tom', 'le petit-fils de Rose'], ['lea', 'la petite-fille de Louis'], ['lea', 'la sœur de Tom'], ['tom', 'le frère de Léa'], ['maman', 'la maman de Tom'], ['papa', 'le papa de Léa'],
];
function famille(pioche = []) {
  const [k, lien] = tire(pioche, LIENS), qui = (x) => FAMILLE.find((y) => y[0] === x);
  return toucher(`Touche ${b(lien)}.`, 'Touche une personne de l\'arbre.', arbre(true), k, (x) => ({ html: `Ici, c'est ${b(qui(x)[2])}, ${qui(x)[3]}. Suis les traits de l'arbre.` }), `${maj(lien)}, c'est ${b(qui(k)[2])}.`);
}
const GENERATIONS = [
  ['Comment s\'appelle la maman de ta grand-mère ?', '👵', 'ton arrière-grand-mère', ['ta tante', 'ta cousine'], 'Elle est née encore avant ta grand-mère.', 'C\'est ton <b>arrière-grand-mère</b>.'],
  ['Comment s\'appelle le frère de ta maman ?', '👨', 'ton oncle', ['ton cousin', 'ton grand-père'], 'Il a le même âge que tes parents, à peu près.', 'Le frère de ta maman ou de ton papa est ton <b>oncle</b>.'],
  ['Comment s\'appelle la sœur de ton papa ?', '👩', 'ta tante', ['ta cousine', 'ta grand-mère'], 'Son frère est ton papa.', 'La sœur de ton papa ou de ta maman est ta <b>tante</b>.'],
  ['Comment s\'appelle le fils de ta tante ?', '👦', 'ton cousin', ['ton frère', 'ton oncle'], 'Il a les mêmes grands-parents que toi.', 'Les enfants de ton oncle ou de ta tante sont tes <b>cousins</b>.'],
  ['Qui est né le premier ?', '👪', 'la grand-mère', ['la maman', 'la petite fille'], 'Cherche la personne la plus âgée.', 'La <b>grand-mère</b> est née avant la maman, et la maman avant la petite fille.'],
  ['Les enfants, les parents, les grands-parents : combien de générations ?', '👪', '3', ['2', '10'], 'Compte les groupes : les enfants, puis…', 'Il y a <b>3 générations</b> : les enfants, les parents et les grands-parents.'],
  ['Comment s\'appelle le dessin qui montre toute une famille ?', '🌳', 'un arbre généalogique', ['un sapin de Noël', 'un calendrier'], 'Il a des branches, comme une plante.', 'L\'<b>arbre généalogique</b> montre les liens entre les personnes d\'une famille.'],
  ['Où peut-on voir à quoi ressemblait la rue il y a longtemps ?', '📷', 'sur une vieille photo', ['dans un miroir', 'par la fenêtre'], 'On les range dans un album.', 'Les vieilles <b>photos</b> gardent des traces du passé.'],
  ['Qui peut te raconter comment était l\'école il y a 50 ans ?', '👴', 'tes grands-parents', ['ton petit frère', 'un bébé'], 'Il faut quelqu\'un qui était enfant à cette époque.', 'Tes <b>grands-parents</b> peuvent te le raconter : ce sont des témoins.'],
];
// La frise d'un enfant : cinq années à la suite, et les questions se calculent dessus
const VIES = [['Zoé', 'elle', 'née'], ['Inès', 'elle', 'née'], ['Tom', 'il', 'né'], ['Hugo', 'il', 'né']];
const FAITS = [[['🦷', 'sa première dent'], ['👣', 'ses premiers pas']], [['🧸', 'l\'entrée à la crèche'], ['🐶', 'l\'arrivée du chien']], [['🎒', 'l\'entrée à la maternelle']], [['🏠', 'le déménagement'], ['👶', 'la naissance de sa sœur'], ['🚲', 'son premier vélo']]];
function frise() {
  const [nom, il, ne] = pick(VIES), an = rand(2015, 2019), l = [['👼', 'sa naissance'], ...FAITS.map(pick)].map(([e, fait], i) => [an + i, e, fait]), i = rand(1, 4), x = rand(1, 3);
  const stage = `<ol class="frise">${l.map(([a, e, fait]) => `<li><b>${a}</b><span>${e}</span><small>${fait.replace(/^(sa |ses |son |l'|le |la )/, '')}</small></li>`).join('')}</ol>`;
  if (x === 1) return quatre(choix(`Cherche ${b(l[i][2])} sur la frise ${/^[AEIOUÉH]/.test(nom) ? "d'" : 'de '}${nom}. C'était en quelle année ?`, stage, [String(l[i][0])], shuffle(l.filter((_, j) => j !== i)).slice(0, 3).map(([a]) => [String(a)]), 'Cherche le dessin sur la frise, puis lis le nombre au-dessus.', `${maj(l[i][2])} : c'est en ${b(l[i][0])}.`));
  if (x === 2) return quatre(choix(`${nom} est ${ne} en ${b(an)}. Quel âge a-t-${il} eu en ${b(an + i)} ?`, stage, [`${i} an${i > 1 ? 's' : ''}`], shuffle([1, 2, 3, 4, 5, 6].filter((y) => y !== i)).slice(0, 3).map((y) => [`${y} an${y > 1 ? 's' : ''}`]), `Compte les années depuis ${an}, sans compter ${an}.`, `De ${an} à ${an + i}, il y a <b>${i} an${i > 1 ? 's' : ''}</b>.`));
  return quatre(choix(`Que s'est-il passé juste avant ${b(l[i][2])} ?`, stage, [l[i - 1][2]], [...l.filter((_, j) => j !== i && j !== i - 1).map(([, , f]) => [f])], 'La frise se lit de gauche à droite : le plus ancien est à gauche.', `Juste avant, en ${l[i - 1][0]}, il y a eu ${b(l[i - 1][2])}.`));
}
const AUTREFOIS = [
  ['Autrefois, on lavait le linge à la main, au lavoir. Et aujourd\'hui ?', '🧺', 'à la machine à laver', ['au four', 'avec un aspirateur'], 'Elle tourne, et elle essore le linge.', 'La <b>machine à laver</b> a remplacé le lavoir.'],
  ['Autrefois, on s\'éclairait à la bougie. Et aujourd\'hui ?', '🕯️', 'avec une ampoule', ['avec un miroir', 'avec un feu'], 'On appuie sur un bouton.', 'L\'<b>ampoule</b> électrique a remplacé la bougie.'],
  ['Autrefois, on écrivait avec une plume et de l\'encre. Et aujourd\'hui ?', '🪶', 'avec un stylo', ['avec un pinceau', 'avec une craie'], 'Tu en as un dans ta trousse.', 'Le <b>stylo</b> a de l\'encre à l\'intérieur : plus besoin d\'encrier.'],
  ['Autrefois, on voyageait en diligence, tirée par des chevaux. Et aujourd\'hui ?', '🐎', 'en voiture ou en train', ['à dos de dromadaire', 'en traîneau'], 'Il y a un moteur à la place des chevaux.', 'La <b>voiture</b> et le <b>train</b> vont bien plus vite.'],
  ['Autrefois, on gardait les aliments au frais dans une cave. Et aujourd\'hui ?', '🧊', 'au réfrigérateur', ['sous le lit', 'sur le radiateur'], 'Il est dans la cuisine, et il est branché.', 'Le <b>réfrigérateur</b> garde les aliments au froid.'],
  ['Autrefois, on allait chercher l\'eau au puits. Et aujourd\'hui ?', '🪣', 'on ouvre le robinet', ['on attend la pluie', 'on fait fondre la neige'], 'Il y en a un dans la cuisine.', 'L\'eau arrive par des tuyaux jusqu\'au <b>robinet</b>.'],
  ['Autrefois, on se chauffait au feu de la cheminée. Et aujourd\'hui, le plus souvent ?', '🔥', 'avec un radiateur', ['avec un ventilateur', 'avec une lampe de poche'], 'Il est fixé au mur, et il est chaud l\'hiver.', 'Le <b>radiateur</b> chauffe toute la pièce.'],
  ['Autrefois, on envoyait une lettre et on attendait la réponse. Et aujourd\'hui ?', '✉️', 'on envoie un message', ['on envoie un pigeon', 'on crie très fort'], 'Il arrive tout de suite, sur un écran.', 'Un <b>message</b> arrive en quelques secondes. On peut encore écrire de belles lettres !'],
  ['Quel objet n\'existait pas quand tes grands-parents étaient enfants ?', '👵', 'la tablette', ['le vélo', 'la poupée'], 'Il a un écran qu\'on touche avec le doigt.', 'La <b>tablette</b> est une invention récente.'],
];
const ECOLE = [
  ['Autrefois, avec quoi écrivait-on à l\'école ?', '🪶', 'une plume et de l\'encre', ['un clavier', 'un feutre'], 'On la trempait dans un encrier.', 'On écrivait à la <b>plume</b>. Gare aux taches !'],
  ['Que portaient les élèves par-dessus leurs habits ?', '🏫', 'une blouse', ['un maillot de bain', 'une cape'], 'Elle protégeait les habits des taches d\'encre.', 'La <b>blouse</b> protégeait les habits de l\'encre.'],
  ['Autrefois, les filles et les garçons étaient souvent…', '👫', 'dans des écoles séparées', ['dans le même bus', 'sans maîtresse'], 'On lit encore « école de filles » sur certains murs.', 'Les écoles étaient souvent <b>séparées</b>. Aujourd\'hui, filles et garçons apprennent ensemble.'],
  ['Comment chauffait-on la classe en hiver ?', '🪵', 'avec un poêle à bois', ['avec un radiateur électrique', 'avec des bougies'], 'Il fallait y mettre des bûches.', 'Un <b>poêle à bois</b> chauffait la classe.'],
  ['Comment allait-on à l\'école, au village ?', '👣', 'à pied', ['en voiture', 'en métro'], 'Certains enfants marchaient pendant une heure.', 'On y allait <b>à pied</b>, même de loin.'],
  ['Sur quoi les petits s\'entraînaient-ils à écrire ?', '✏️', 'sur une ardoise', ['sur une tablette', 'sur le mur'], 'On l\'efface, et on recommence. On s\'en sert encore !', 'L\'<b>ardoise</b> s\'efface : on n\'use pas de papier.'],
  ['Depuis quand l\'école est-elle gratuite pour tous, en France ?', '🏫', 'depuis plus de 100 ans', ['depuis l\'an dernier', 'depuis toujours'], 'Tes arrière-grands-parents y allaient déjà.', 'L\'école est gratuite depuis <b>1881</b> : plus de 100 ans !'],
  ['Qu\'est-ce qui n\'a pas changé à l\'école ?', '📚', 'on apprend à lire', ['on écrit à la plume', 'on porte une blouse'], 'Autrefois comme aujourd\'hui, c\'est très important.', 'Autrefois comme aujourd\'hui, on va à l\'école pour <b>apprendre</b>.'],
];

// ---------- Mon quartier ----------

function vue(pioche = []) {
  const [v, enHaut] = tire(pioche, VUES.flatMap((x) => [[x, true], [x, false]])), [k, e, nom, dessus, voit] = v, reste = autres(VUES, v, 3), qui = (x) => VUES.find((y) => y[0] === x), rep = ([c, cote, n, haut, lu]) => [c, enHaut ? image(haut, lu) : image(cote, n)];
  return { ...choix(enHaut ? `Voici ${b(nom)}. Que voit-on si on regarde <b>d'en haut</b> ?` : 'Voici un dessin <b>vu d\'en haut</b>. Qu\'est-ce que c\'est ?', carte(grand(enHaut ? e : dessus)), rep(v), reste.map(rep), (x) => `Cela, c'est ${qui(x)[2]} : d'en haut, ${qui(x)[4]}.`, `C'est ${b(nom)} : d'en haut, ${voit}.`), layout: 'pics', images: true, variante: k + enHaut };
}
const QUARTIER = [
  ['Où vas-tu pour acheter un timbre ?', '✉️', 'à la poste', ['à la piscine', 'à la mairie'], 'On y apporte aussi les colis.', 'À la <b>poste</b>, on envoie les lettres et les colis.'],
  ['Où vas-tu pour acheter un médicament ?', '💊', 'à la pharmacie', ['à la boulangerie', 'au cinéma'], 'On la reconnaît à sa croix verte.', 'La <b>pharmacie</b> a une croix verte qui clignote.'],
  ['Où vas-tu pour emprunter un livre ?', '📚', 'à la bibliothèque', ['à la banque', 'au garage'], 'On y parle tout bas, et on rapporte le livre après.', 'À la <b>bibliothèque</b>, on emprunte, puis on rend.'],
  ['Où fait-on réparer une voiture ?', '🚗', 'au garage', ['au stade', 'au musée'], 'Un mécanicien y travaille.', 'Au <b>garage</b>, le mécanicien répare les voitures.'],
  ['Où prend-on le train ?', '🚆', 'à la gare', ['à l\'aéroport', 'au port'], 'Il y a des quais et des rails.', 'À la <b>gare</b>, on attend le train sur le quai.'],
  ['Que montre un plan ?', '🗺️', 'un endroit vu d\'en haut', ['un endroit vu de face', 'l\'heure'], 'Pense à ce que voit un oiseau.', 'Un <b>plan</b> montre les rues et les maisons <b>vues d\'en haut</b>.'],
  ['Sur un plan, à quoi sert la légende ?', '🗺️', 'à comprendre les signes', ['à raconter une histoire', 'à faire joli'], 'Elle dit ce que veut dire chaque couleur et chaque dessin.', 'La <b>légende</b> explique les signes et les couleurs.'],
  ['Sur beaucoup de plans, de quelle couleur est la rivière ?', '🏞️', 'en bleu', ['en rouge', 'en noir'], 'C\'est la couleur de l\'eau sur les cartes.', 'Sur les cartes, l\'eau est en <b>bleu</b>.'],
  ['Tu cherches le nom de ta rue. Que regardes-tu ?', '🏠', 'la plaque au coin de la rue', ['le toit des maisons', 'le numéro du bus'], 'Elle est fixée sur un mur, au début de la rue.', 'Une <b>plaque</b> donne le nom de la rue.'],
  ['Que faut-il écrire dans une adresse ?', '✉️', 'le numéro, la rue et la ville', ['ton âge et ta taille', 'la couleur de la porte'], 'Le facteur doit trouver ta maison.', 'Une <b>adresse</b> donne le numéro, la rue, le code postal et la ville.'],
];

// ---------- Les paysages ----------

const VIVRE = [
  ['Où trouve-t-on beaucoup d\'immeubles, de magasins et de voitures ?', '🏙️', 'en ville', ['à la campagne', 'en haute montagne'], 'Beaucoup de gens y habitent, serrés les uns près des autres.', 'En <b>ville</b>, il y a beaucoup d\'habitants et de magasins.'],
  ['Où voit-on des champs et des tracteurs ?', '🚜', 'à la campagne', ['en ville', 'sur la plage'], 'On y cultive le blé et le maïs.', 'À la <b>campagne</b>, les agriculteurs cultivent la terre.'],
  ['Où peut-on faire du ski ?', '⛷️', 'à la montagne', ['à la mer', 'en ville'], 'Il faut une grande pente et de la neige.', 'À la <b>montagne</b>, l\'hiver, la neige couvre les pentes.'],
  ['Où ramasse-t-on des coquillages ?', '🐚', 'au bord de la mer', ['à la montagne', 'à la campagne'], 'On les trouve dans le sable.', 'Au bord de la <b>mer</b>, la marée apporte des coquillages.'],
  ['Comment s\'appelle l\'endroit où les bateaux s\'arrêtent ?', '⚓', 'le port', ['la gare', 'le garage'], 'Ils y sont à l\'abri des vagues.', 'Au <b>port</b>, les bateaux sont à l\'abri.'],
  ['Comment s\'appelle le haut d\'une montagne ?', '🏔️', 'le sommet', ['la vallée', 'la plage'], 'Les alpinistes veulent y planter un drapeau.', 'Le <b>sommet</b> est le point le plus haut.'],
  ['Comment s\'appelle le creux entre deux montagnes ?', '🏞️', 'la vallée', ['le sommet', 'le port'], 'Une rivière y coule souvent.', 'La <b>vallée</b> est en bas, entre les montagnes.'],
  ['Une ville est plus grande qu\'un…', '🏘️', 'village', ['pays', 'continent'], 'Il y a une église, une école et quelques maisons.', 'Un <b>village</b> a moins d\'habitants qu\'une ville.'],
  ['Qu\'est-ce que l\'homme a construit ?', '🌉', 'le pont', ['la rivière', 'la montagne'], 'Le reste était là avant nous.', 'Le <b>pont</b> est construit par des hommes et des femmes. La rivière est naturelle.'],
];

// ---------- Le tour du monde ----------

const GLOBE = [
  ['Quelle est la forme de la Terre ?', '🌍', 'une boule', ['un cube', 'un disque plat'], 'Les astronautes la voient depuis l\'espace.', 'La Terre a la forme d\'une <b>boule</b>.'],
  ['Comment s\'appelle la boule qui représente la Terre ?', '🌍', 'un globe', ['un planisphère', 'un plan'], 'On peut la faire tourner sur son pied.', 'Un <b>globe</b> est rond, comme la Terre.'],
  ['Comment s\'appelle une carte du monde, toute plate ?', '🗺️', 'un planisphère', ['un globe', 'une boussole'], 'Dans ce mot, on entend « plan ».', 'Le <b>planisphère</b> montre toute la Terre à plat.'],
  ['Pourquoi appelle-t-on la Terre « la planète bleue » ?', '🌊', 'à cause des océans', ['à cause du ciel la nuit', 'à cause des fleurs'], 'Quelle couleur vois-tu le plus sur un globe ?', 'L\'<b>eau</b> couvre presque toute la Terre.'],
  ['Comment s\'appelle une très grande étendue de terre ?', '🌍', 'un continent', ['un océan', 'un village'], 'L\'Afrique et l\'Europe en sont.', 'Un <b>continent</b> est une très grande terre.'],
  ['Comment s\'appelle une très grande étendue d\'eau salée ?', '🌊', 'un océan', ['un lac', 'un fleuve'], 'L\'Atlantique en est un.', 'Un <b>océan</b> est immense, et son eau est salée.'],
  ['Où fait-il le plus froid sur la Terre ?', '🐧', 'aux pôles', ['dans les déserts de sable', 'à Paris'], 'C\'est tout en haut et tout en bas du globe.', 'Aux <b>pôles</b>, il y a de la glace toute l\'année.'],
  ['Comment s\'appelle une terre entourée d\'eau ?', '🏝️', 'une île', ['un désert', 'une vallée'], 'Pour y aller, il faut un bateau, un avion ou un pont.', 'Une <b>île</b> a de l\'eau tout autour.'],
];
const FRANCE = [
  ['Dans quel continent est la France ?', '🇫🇷', 'en Europe', ['en Asie', 'en Amérique'], 'L\'Italie et l\'Espagne y sont aussi.', 'La <b>France</b> est en <b>Europe</b>.'],
  ['Quelle est la capitale de la France ?', '🇫🇷', 'Paris', ['Marseille', 'Lyon'], 'La tour Eiffel y est.', '<b>Paris</b> est la capitale de la France.'],
  ['À quelle figure la France ressemble-t-elle sur la carte ?', '🗺️', 'un hexagone', ['un cercle', 'un triangle'], 'Cette figure a 6 côtés.', 'On l\'appelle l\'<b>Hexagone</b>, parce qu\'elle a presque 6 côtés.'],
  ['Quel océan touche la France, à l\'ouest ?', '🌊', 'l\'océan Atlantique', ['l\'océan Indien', 'l\'océan Arctique'], 'Il sépare l\'Europe de l\'Amérique.', 'L\'océan <b>Atlantique</b> est à l\'ouest de la France.'],
  ['Quelle mer est au sud de la France ?', '🏖️', 'la mer Méditerranée', ['la mer du Nord', 'la mer Rouge'], 'On s\'y baigne à Nice et à Marseille.', 'La mer <b>Méditerranée</b> est au sud.'],
  ['Quel fleuve traverse Paris ?', '🌉', 'la Seine', ['la Loire', 'le Nil'], 'Il passe tout près de la tour Eiffel.', 'La <b>Seine</b> traverse Paris.'],
  ['Quelle est la plus haute montagne de France ?', '🏔️', 'le mont Blanc', ['la tour Eiffel', 'la dune du Pilat'], 'Elle est toujours couverte de neige.', 'Le <b>mont Blanc</b> est dans les Alpes.'],
  ['Quel pays touche la France ?', '🗺️', 'l\'Espagne', ['le Japon', 'le Canada'], 'On y va en passant les Pyrénées.', 'L\'<b>Espagne</b> est au sud-ouest de la France.'],
  ['Quelle île française est dans l\'océan Indien ?', '🏝️', 'La Réunion', ['la Corse', 'la Guadeloupe'], 'Un grand volcan y est souvent en éruption.', '<b>La Réunion</b> est une île française, très loin de Paris.'],
];
const AILLEURS = [
  ['En Mongolie, des familles vivent dans une grande tente ronde. C\'est…', '⛺', 'une yourte', ['un igloo', 'un chalet'], 'Elle se démonte pour suivre les troupeaux.', 'La <b>yourte</b> est une tente de feutre, facile à déplacer.'],
  ['Dans certains pays, des maisons sont construites sur des pilotis. Pourquoi ?', '🛖', 'pour rester au-dessus de l\'eau', ['pour toucher les nuages', 'pour rouler'], 'Elles sont souvent près d\'une rivière ou de la mer.', 'Les <b>pilotis</b> gardent la maison au sec.'],
  ['Avec quoi mange-t-on souvent au Japon ?', '🥢', 'avec des baguettes', ['avec une pelle', 'avec une louche'], 'Ce sont deux petits bâtons.', 'Au <b>Japon</b> et en Chine, on mange souvent avec des <b>baguettes</b>.'],
  ['Quelle céréale mange-t-on tous les jours dans beaucoup de pays d\'Asie ?', '🍚', 'le riz', ['la frite', 'le fromage'], 'Ce sont de petits grains blancs qui poussent dans l\'eau.', 'Le <b>riz</b> nourrit la moitié des habitants de la Terre.'],
  ['De quel pays viennent les pizzas ?', '🍕', 'de l\'Italie', ['du Canada', 'de l\'Égypte'], 'C\'est un pays en forme de botte.', 'La pizza vient de l\'<b>Italie</b>. On en mange partout !'],
  ['En Inde, certaines femmes portent un long tissu coloré. C\'est…', '👗', 'un sari', ['un kimono', 'un kilt'], 'Son nom commence comme « sable ».', 'Le <b>sari</b> est un long tissu enroulé autour du corps.'],
  ['Dans le désert, pourquoi porte-t-on de longs vêtements ?', '🏜️', 'pour se protéger du soleil', ['pour nager', 'pour se déguiser'], 'Le soleil brûle la peau.', 'Le tissu <b>protège</b> la peau du soleil et du sable.'],
  ['Dans quel pays voit-on les pyramides et le Nil ?', '🐪', 'en Égypte', ['en Suisse', 'au Brésil'], 'Ce pays est en Afrique.', 'Les pyramides sont en <b>Égypte</b>, en Afrique.'],
  ['Que font tous les enfants du monde ?', '🌍', 'ils jouent', ['ils parlent français', 'ils ont un chat'], 'Toi aussi, tu adores ça.', 'Partout dans le monde, les enfants <b>jouent</b>, rient et apprennent.'],
];

// ---------- Niveaux ----------

const N = niveaux('ce1-te'), L = (id, chapter, emoji, title, subtitle, make, intro, ex) => N(id, chapter, emoji, title, subtitle, make, intro, `<div class="croquis-lecon">${ex}</div>`);
const { montre, cote } = S;
export const LEVELS = [
  L('semaine', 'calendrier', '🗓️', 'Les jours de la semaine', 'hier, aujourd\'hui, demain', semaine, 'Une semaine a <b>7 jours</b>. Elle commence le <b>lundi</b> et finit le <b>dimanche</b>.', montre(['⏪', 'hier'], ['📍', 'aujourd\'hui'], ['⏩', 'demain'])),
  L('mois', 'calendrier', '🎄', 'Les 12 mois', 'de janvier à décembre', mois, 'Une année a <b>12 mois</b>. Le premier est <b>janvier</b>, le dernier est <b>décembre</b>.', montre(['🎆', 'janvier'], ['🏖️', 'juillet'], ['🎄', 'décembre'])),
  L('calendrier', 'calendrier', '📅', 'Lire un calendrier', 'une date, un jour', calendrier, 'Chaque <b>colonne</b> est un jour, et chaque <b>ligne</b> est une semaine.', page(5)),
  L('saisons', 'calendrier', '🍂', 'Les quatre saisons', 'printemps, été, automne, hiver', saisons, 'En France, l\'année a <b>4 saisons</b>. Elles reviennent toujours dans le même ordre.', cote(...SAISONS.map(([, e, nom]) => [e, nom]))),
  L('nuit', 'calendrier', '🌙', 'Le jour et la nuit', 'la Terre qui tourne', quiz(NUIT), 'La <b>Terre tourne</b> sur elle-même : c\'est pour cela qu\'il y a le jour et la nuit.', cote(['☀️', 'le jour'], ['🌙', 'la nuit'])),

  L('famille', 'autrefois', '👪', 'L\'arbre de la famille', 'parents et grands-parents', famille, 'Voici la famille de Léa et de Tom. En haut, les <b>grands-parents</b>. En bas, les <b>enfants</b>.', arbre(false)),
  L('generations', 'autrefois', '👵', 'Les générations', 'oncle, tante, cousins', quiz(GENERATIONS), 'Les enfants, les parents, les grands-parents : ce sont trois <b>générations</b>.', montre(['👵', 'la grand-mère'], ['👩', 'la maman'], ['👧', 'la fillette'])),
  L('frise', 'autrefois', '📏', 'Lire une frise', 'les années d\'un enfant', frise, 'Une <b>frise</b> range les années dans l\'ordre. On la lit de gauche à droite.', montre(['👼', 'la naissance'], ['👣', 'les premiers pas'], ['🎒', 'l\'école'])),
  L('autrefois', 'autrefois', '🕯️', 'Autrefois, aujourd\'hui', 'les objets qui changent', quiz(AUTREFOIS), 'Les objets changent : ils aident à faire <b>la même chose</b>, plus vite ou plus facilement.', montre(['🕯️', 'autrefois'], ['💡', 'aujourd\'hui'])),
  L('ancien', 'autrefois', '🚂', 'Du plus ancien au plus récent', 'ranger les inventions', ancien, 'Certaines inventions sont très vieilles, d\'autres sont toutes <b>récentes</b>.', montre(['🐎', 'avant'], ['🚂', 'après'], ['✈️', 'plus tard'])),
  L('ecole', 'autrefois', '🪶', 'L\'école d\'autrefois', 'la plume et la blouse', quiz(ECOLE), 'Tes arrière-grands-parents allaient à l\'école, eux aussi. Mais elle était bien différente !', cote(['🪶', 'la plume'], ['🪵', 'le bois du poêle'])),

  L('vue', 'quartier', '🏠', 'Vu d\'en haut', 'comme les cigognes', vue, 'Du haut du ciel, tout change ! De la <b>maison</b>, on ne voit plus que le toit.', cote(['🏠', 'vue de côté'], [VUES[0][3], 'vue d\'en haut'])),
  L('legende', 'quartier', '🗺️', 'La légende du plan', 'que veut dire ce signe ?', G.legende, 'Un <b>plan</b> montre un endroit vu d\'en haut. La <b>légende</b> explique chaque signe.', cote(['🗺️', 'le plan'])),
  L('quartier', 'quartier', '🏪', 'Où aller ?', 'poste, gare, pharmacie…', quiz(QUARTIER), 'Dans le quartier, chaque lieu a son <b>rôle</b>.', cote(['📚', 'la bibliothèque'], ['🚆', 'la gare'], ['💊', 'la pharmacie'])),

  L('paysage', 'paysages', '🏖️', 'Où est-on ?', 'cinq paysages', G.paysage, 'Un <b>paysage</b>, c\'est ce qu\'on voit autour de soi. Le <b>littoral</b>, c\'est le bord de la mer.', cote(['🏙️', 'la ville'], ['🏖️', 'le littoral'], ['🏔️', 'la montagne'])),
  L('trouver', 'paysages', '🚜', 'Chaque chose à sa place', 'le tracteur, le port, le métro', G.trouver, 'On ne voit pas les mêmes choses partout. Le <b>port</b> est au bord de la mer, le <b>métro</b> est en ville.', cote(['⚓', 'le port'], ['🚇', 'le métro'])),
  L('vivre', 'paysages', '🏘️', 'Ville, village, montagne', 'les mots des paysages', quiz(VIVRE), 'On vit autrement en ville, à la campagne, à la mer ou à la montagne.', cote(['🏢', 'en ville'], ['🚜', 'à la campagne'])),

  L('globe', 'monde', '🌍', 'La planète bleue', 'globe et planisphère', quiz(GLOBE), 'La Terre est une <b>boule</b>. On la représente avec un globe, ou à plat avec un planisphère.', cote(['🌍', 'le globe'], ['🗺️', 'la carte'])),
  L('continent', 'monde', '🦘', 'Les six continents', 'les grandes terres', G.continent, 'Il y a <b>six continents</b> : l\'Europe, l\'Afrique, l\'Asie, l\'Amérique, l\'Océanie et l\'Antarctique.', cote(['🌍', 'les terres'])),
  L('ocean', 'monde', '🐋', 'Les cinq océans', 'Pacifique, Atlantique, Indien…', G.ocean, 'Entre les continents, il y a les <b>océans</b>. Les trois plus grands sont le Pacifique, l\'Atlantique et l\'Indien.', cote(['🌊', 'l\'océan'])),
  L('france', 'monde', '🇫🇷', 'Mon pays, la France', 'Paris, la mer, les montagnes', quiz(FRANCE), 'La <b>France</b> est un pays d\'Europe. Sa capitale est <b>Paris</b>.', cote(['🇫🇷', 'la France'], ['🌍', 'le monde'])),
  L('ailleurs', 'monde', '🥢', 'Vivre ailleurs', 'maisons, repas, habits', quiz(AILLEURS), 'Partout sur la Terre, on mange, on s\'habille et on s\'abrite, mais pas toujours de la même façon.', cote(['🍚', 'le riz'], ['🛖', 'la case'], ['🧣', 'l\'écharpe'])),
];
