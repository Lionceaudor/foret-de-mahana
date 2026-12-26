// La Rue des Voisins (CE1) : vivre ensemble, mes droits, la République, être prudent, prendre soin de la planète.
// D'après le programme d'enseignement moral et civique de 2024. Reprend les panneaux et la devise de la Place du Village.
import { rand, shuffle } from '../cp/pics.js';
import { DRAPEAUX } from '../cp/copains.js';
import { autres, tire } from '../anglais/bus.js';
import { b } from '../ce2/cases.js';
import * as C from '../ce2/civique.js';
import * as S from '../ce2/sciences.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'ensemble', emoji: '🤝', title: 'Vivre ensemble', subtitle: 'Les autres et mes émotions' },
  { id: 'droits', emoji: '⚖️', title: 'Droits et devoirs', subtitle: 'Pour toutes et tous' },
  { id: 'republique', emoji: '🇫🇷', title: 'La République', subtitle: 'Ses symboles, le vote, la mairie' },
  { id: 'prudence', emoji: '🚸', title: 'Je fais attention', subtitle: 'Écrans, maison, rue, secours' },
  { id: 'planete', emoji: '♻️', title: 'Ma planète', subtitle: 'Trier et ne pas gaspiller' },
];

const { carte, choix, cours, grand, image, maj, toucher } = S;
const { trois } = C;
const quiz = (liste) => (pioche = []) => cours(tire(pioche, liste));
// Une phrase, deux réponses : [phrase, dessin, vrai pour la première ?, explication]
const deux = (goal, rep, liste, aide) => (pioche = []) => {
  const [phrase, e, oui, good] = tire(pioche, liste), i = oui ? 0 : 1;
  return { ...choix(`${phrase} ${goal}`, carte(grand(e)), [rep[i]], [[rep[1 - i]]], aide, good), layout: 'two' };
};

// ---------- Vivre ensemble ----------

const POLI = [
  ['La voisine te tient la porte. Que dis-tu ?', '🚪', 'merci', ['dépêche-toi', 'rien du tout'], 'Elle t\'a rendu un service.', 'On dit <b>merci</b> quand quelqu\'un nous aide.'],
  ['Tu veux passer, et quelqu\'un est devant toi. Que dis-tu ?', '🧍', 'pardon, je voudrais passer', ['pousse-toi de là', 'rien, je bouscule'], 'On ne touche pas les gens pour passer.', 'Avec un <b>pardon</b>, les gens se poussent volontiers.'],
  ['Tu entres dans la boulangerie. Que dis-tu d\'abord ?', '🥖', 'bonjour', ['je veux un croissant', 'c\'est quand mon tour ?'], 'C\'est le premier mot quand on arrive.', 'On commence par <b>bonjour</b>, puis on demande.'],
  ['Tu as cassé le crayon d\'une amie. Que fais-tu ?', '✏️', 'je m\'excuse et je répare', ['je le cache', 'je dis que c\'est un autre'], 'Tout le monde fait des bêtises. L\'important, c\'est la suite.', 'On <b>s\'excuse</b>, et on essaie de réparer.'],
  ['Quelqu\'un parle. Tu as une idée. Que fais-tu ?', '💬', 'j\'attends mon tour', ['je parle plus fort', 'je lui coupe la parole'], 'Tu aimes qu\'on t\'écoute jusqu\'au bout.', 'Chacun son <b>tour</b> : on écoute, puis on parle.'],
  ['À qui dis-tu « vous », le plus souvent ?', '👩‍💼', 'à un adulte que je connais peu', ['à ma petite sœur', 'à mon chat'], 'C\'est un mot de respect.', 'Dire <b>vous</b> à un adulte qu\'on connaît peu, c\'est poli.'],
  ['Il y a la queue au manège. Où te places-tu ?', '🎠', 'à la fin de la file', ['tout devant', 'au milieu'], 'Les autres attendent depuis plus longtemps.', 'On se met <b>à la fin</b>, et on attend son tour.'],
  ['Ton voisin dort la journée, car il travaille la nuit. Que fais-tu ?', '😴', 'je joue sans crier', ['je tape sur le mur', 'je mets la musique à fond'], 'Imagine qu\'on te réveille en pleine nuit.', 'Entre voisins, on fait attention au <b>bruit</b>.'],
  ['Tu n\'aimes pas le plat chez un ami. Que dis-tu ?', '🍲', 'non merci, je n\'ai plus faim', ['c\'est dégoûtant', 'jette-moi ça'], 'Quelqu\'un a pris du temps pour cuisiner.', 'On peut refuser <b>gentiment</b>, sans vexer personne.'],
];
// [situation, dessin, l'émotion, celles qui ne vont pas, l'indice]
const EMOTIONS = [
  ['Inès a appris à nager toute seule.', '🏊', 'la fierté', ['la peur', 'la jalousie', 'la tristesse'], 'Elle a réussi quelque chose de difficile.', 'Quand on réussit après beaucoup d\'efforts, on ressent de la <b>fierté</b>.'],
  ['Hugo voudrait le même vélo que son cousin, et cela le fâche.', '🚲', 'la jalousie', ['la fierté', 'la joie', 'la peur'], 'Il voudrait avoir ce que l\'autre a.', 'Vouloir ce que les autres ont, c\'est de la <b>jalousie</b>. Cela arrive à tout le monde.'],
  ['Le pique-nique est annulé à cause de la pluie.', '🌧️', 'la déception', ['la fierté', 'la jalousie', 'la joie'], 'On attendait ce moment, et il n\'arrive pas.', 'Quand ce qu\'on espérait n\'arrive pas, on ressent de la <b>déception</b>.'],
  ['Demain, Zoé change d\'école. Elle ne sait pas comment ce sera.', '🏫', 'l\'inquiétude', ['la colère', 'la jalousie', 'la fierté'], 'Elle se pose beaucoup de questions sur demain.', 'Quand on ne sait pas ce qui va arriver, on peut ressentir de l\'<b>inquiétude</b>.'],
  ['Un orage éclate juste au-dessus de la tente.', '⛈️', 'la peur', ['la fierté', 'la jalousie', 'la déception'], 'Le cœur bat vite, et on veut se mettre à l\'abri.', 'La <b>peur</b> nous prévient d\'un danger.'],
  ['Quelqu\'un a déchiré exprès le dessin de Tom.', '🖍️', 'la colère', ['la joie', 'la fierté', 'la jalousie'], 'C\'est injuste, et il a envie de crier.', 'L\'injustice met en <b>colère</b>. On peut le dire avec des mots, sans frapper.'],
  ['Le chat de Lina est mort. Elle pleure.', '🐈', 'la tristesse', ['la jalousie', 'la fierté', 'la joie'], 'Ses larmes coulent.', 'Perdre quelqu\'un qu\'on aime rend <b>triste</b>. En parler fait du bien.'],
  ['C\'est le premier jour des vacances !', '🏖️', 'la joie', ['la tristesse', 'la colère', 'la jalousie'], 'On a envie de sauter partout.', 'Quand quelque chose de bien arrive, on ressent de la <b>joie</b>.'],
  ['Noé a oublié sa poésie devant toute la classe. Ses joues sont rouges.', '😳', 'la gêne', ['la fierté', 'la joie', 'la jalousie'], 'Il voudrait se cacher.', 'Se tromper devant les autres peut donner de la <b>gêne</b>. Cela passe vite.'],
];
const emotion = (pioche = []) => { const [phrase, ...x] = tire(pioche, EMOTIONS); return { ...cours([`${phrase} Quelle <b>émotion</b> est-ce ?`, ...x]), layout: undefined }; };
const CALMER = [
  ['Tu sens la colère monter. Que fais-tu en premier ?', '😡', 'je respire lentement', ['je tape du pied sur quelqu\'un', 'je lance un objet'], 'Il faut laisser ton corps se calmer.', 'Trois grandes <b>respirations</b>, et la colère descend.'],
  ['Deux amis veulent le même ballon. Que proposes-tu ?', '⚽', 'jouer chacun son tour', ['crever le ballon', 'se battre'], 'Il faut une solution qui aille aux deux.', '<b>Chacun son tour</b>, ou jouer ensemble : personne n\'est perdant.'],
  ['Tu t\'es disputé avec une amie. Comment faire la paix ?', '🤝', 'on s\'écoute et on se parle', ['on ne se parle plus jamais', 'on se venge'], 'Chacun doit pouvoir dire ce qu\'il a ressenti.', 'On <b>s\'écoute</b>, chacun son tour, et on cherche une solution.'],
  ['Comment dire que tu n\'es pas content ?', '💬', '« Je suis fâché, car tu m\'as poussé. »', ['« Tu es nul ! »', '« Va-t\'en ! »'], 'Une des phrases explique ce que tu ressens.', 'Dire « <b>je</b> » et expliquer aide l\'autre à comprendre.'],
  ['Ton amie est toute seule sur le banc. Que fais-tu ?', '😢', 'je vais lui parler', ['je ris avec les autres', 'je fais semblant de ne pas la voir'], 'Mets-toi à sa place.', 'Se mettre à la place des autres, c\'est de l\'<b>empathie</b>.'],
  ['Tu perds au jeu de cartes. Que dis-tu ?', '🃏', '« Bravo, on rejoue ? »', ['« Tu as triché ! »', '« Je ne jouerai plus jamais ! »'], 'Un jeu, c\'est d\'abord pour s\'amuser.', 'Savoir <b>perdre</b>, cela s\'apprend. On gagnera une autre fois !'],
  ['Tu as un gros souci. À qui en parler ?', '👂', 'à un adulte de confiance', ['à personne', 'à un inconnu'], 'Ce peut être un parent, un maître, une grand-mère…', 'Un adulte de <b>confiance</b> t\'écoute et t\'aide.'],
  ['Un jeu ne te plaît pas, et on insiste. Que dis-tu ?', '✋', '« Non, je n\'ai pas envie. »', ['« D\'accord », même si j\'ai peur', 'rien, je pleure en cachette'], 'Tu as le droit de choisir.', 'Tu as le droit de dire <b>non</b>, et les autres doivent t\'écouter.'],
];
const REGLES = [
  ['Marcher dans les couloirs de l\'école', '🚶', 1, 'Oui : en <b>marchant</b>, on ne bouscule personne.'], ['Utiliser son téléphone en classe', '📱', 0, 'Non : à l\'école, les téléphones des élèves sont <b>interdits</b>.'], ['Lever la main pour parler', '✋', 1, 'Oui : ainsi, tout le monde peut <b>s\'exprimer</b>.'], ['Jeter des cailloux dans la cour', '🪨', 0, 'Non : un caillou peut <b>blesser</b> quelqu\'un.'],
  ['Jouer à la récréation', '⛹️', 1, 'Oui : la récréation est faite pour <b>jouer</b>.'], ['Copier sur sa voisine pendant une évaluation', '👀', 0, 'Non : la maîtresse doit savoir ce que <b>toi</b>, tu as compris.'], ['Demander de l\'aide au maître', '🙋', 1, 'Oui : on a le droit de <b>ne pas savoir</b>, et de demander.'], ['Donner un surnom méchant', '😠', 0, 'Non : les mots peuvent faire <b>très mal</b>.'],
  ['Emprunter un livre de la classe', '📚', 1, 'Oui : on en prend soin, et on le <b>rapporte</b>.'], ['Sortir de l\'école tout seul pendant la classe', '🏫', 0, 'Non : les adultes doivent toujours savoir <b>où tu es</b>.'],
];
const MOQUERIE = [
  ['Un élève se fait insulter tous les jours. Comment cela s\'appelle-t-il ?', '😔', 'du harcèlement', ['un jeu', 'une blague'], 'Cela recommence encore et encore, et cela fait souffrir.', 'Des méchancetés <b>répétées</b>, c\'est du <b>harcèlement</b>. C\'est interdit par la loi.'],
  ['On se moque de toi tous les jours. Que fais-tu ?', '😢', 'j\'en parle à un adulte', ['je garde le secret', 'je me dis que c\'est ma faute'], 'Tu n\'as pas à rester seul avec cela.', 'Ce n\'est <b>jamais</b> de ta faute. Un adulte peut faire arrêter cela.'],
  ['Tu vois un groupe se moquer d\'un élève. Que fais-tu ?', '👥', 'je préviens un adulte', ['je ris avec eux', 'je filme'], 'Si personne ne dit rien, cela continue.', 'Celui qui voit peut aider : il <b>prévient</b> un adulte.'],
  ['Quel numéro peut-on appeler contre le harcèlement ?', '📞', 'le 3018', ['le 1000', 'le 14'], 'Il a quatre chiffres et finit par 18.', 'Le <b>3018</b> est gratuit. On peut y parler à quelqu\'un qui aide.'],
  ['Prévenir un adulte quand quelqu\'un souffre, c\'est…', '🗣️', 'aider', ['tricher', 'se moquer'], 'Pense à celui qui a mal.', 'Ce n\'est pas « rapporter » : c\'est <b>aider</b>.'],
  ['Une blague, c\'est drôle quand…', '😄', 'tout le monde rit', ['une seule personne pleure', 'personne ne comprend'], 'Regarde le visage des autres.', 'Si quelqu\'un est blessé, <b>ce n\'est plus une blague</b>.'],
  ['On te demande de ne plus parler à un élève. Que fais-tu ?', '🙅', 'je refuse', ['j\'obéis', 'je le dis à tout le monde'], 'Laisser quelqu\'un tout seul, exprès, c\'est lui faire du mal.', 'Mettre quelqu\'un à l\'écart, c\'est aussi une <b>violence</b>. On peut dire non.'],
  ['Un ami te dit : « On m\'embête, mais garde le secret. » Que fais-tu ?', '🤫', 'je l\'aide à en parler à un adulte', ['je garde le secret', 'j\'oublie'], 'Certains secrets sont trop lourds.', 'Un secret qui fait <b>mal</b> ne se garde pas.'],
];
const DIFFERENCES = [
  ['Une élève se déplace en fauteuil roulant. Que faut-il à l\'école ?', '🦽', 'une rampe', ['un escalier plus haut', 'rien du tout'], 'Les roues ne montent pas les marches.', 'Avec une <b>rampe</b> ou un ascenseur, elle va partout, comme les autres.'],
  ['À quoi sert la canne blanche ?', '🦯', 'à se guider sans voir', ['à jouer au golf', 'à ramasser des pommes'], 'Une personne aveugle s\'en sert dans la rue.', 'Une personne <b>aveugle</b> sent les obstacles avec sa canne blanche.'],
  ['Un élève sourd arrive dans la classe. Comment lui parler ?', '🤟', 'en face de lui, ou avec des signes', ['dans son dos', 'en ne disant rien'], 'Il lit peut-être sur les lèvres.', 'La <b>langue des signes</b> se parle avec les mains.'],
  ['Ali ne mange pas la même chose que toi à midi. Que penses-tu ?', '🍽️', 'chacun ses goûts et ses habitudes', ['il a tort', 'il faut se moquer'], 'Dans chaque famille, on a des habitudes.', 'On <b>respecte</b> ce que chacun mange, et ce que chacun croit.'],
  ['Maya parle deux langues. C\'est…', '🗣️', 'une richesse', ['un défaut', 'une bêtise'], 'Elle peut parler avec plus de gens.', 'Parler plusieurs langues, c\'est une <b>chance</b>.'],
  ['Un nouvel élève arrive en classe et ne connaît personne. Que fais-tu ?', '👋', 'je lui propose de jouer', ['je le laisse seul', 'je ris de son accent'], 'Rappelle-toi ta première rentrée.', 'On <b>accueille</b> les nouveaux : c\'est ainsi que naissent les amis.'],
  ['Les lunettes de Sami, cela sert à…', '👓', 'mieux voir', ['faire rire', 'courir plus vite'], 'Ses yeux ont besoin d\'aide.', 'Des <b>lunettes</b> aident les yeux, comme un appareil aide les oreilles.'],
  ['Dans la classe, sommes-nous tous pareils ?', '👨‍👩‍👧‍👦', 'non, et c\'est très bien', ['oui, tout à fait', 'non, et c\'est grave'], 'Regarde les cheveux, les tailles, les goûts…', 'Nous sommes tous <b>différents</b>, et nous avons les mêmes droits.'],
];

// ---------- Droits et devoirs ----------

const DROITS = [
  ['Tous les enfants du monde ont le droit…', '🏫', 'd\'aller à l\'école', ['de conduire une voiture', 'de ne jamais dormir'], 'Tu y vas presque tous les jours.', 'L\'<b>école</b> est un droit pour tous les enfants.'],
  ['Un enfant malade a le droit…', '🩺', 'd\'être soigné', ['de soigner les autres', 'de manger des médicaments tout seul'], 'Il va chez le médecin.', 'Chaque enfant a le droit d\'être <b>soigné</b>.'],
  ['Après l\'école, un enfant a le droit…', '🧸', 'de jouer et de se reposer', ['de travailler à l\'usine', 'de rentrer à minuit'], 'Un enfant n\'est pas un adulte.', 'Le <b>jeu</b> et le <b>repos</b> sont des droits.'],
  ['Dès sa naissance, un bébé a droit à…', '👶', 'un nom', ['un téléphone', 'une moto'], 'On l\'écrit à la mairie.', 'Chaque enfant a droit à un <b>nom</b> et à un pays.'],
  ['Quand un adulte frappe un enfant, il faut…', '🛡️', 'en parler pour être protégé', ['se taire', 'trouver cela normal'], 'Personne n\'a le droit de faire du mal à un enfant.', 'Le numéro <b>119</b> protège les enfants, le jour et la nuit.'],
  ['Qui a des droits ?', '🌍', 'tous les enfants', ['seulement les grands', 'seulement les riches'], 'Filles, garçons, d\'ici ou d\'ailleurs…', 'Les droits de l\'enfant sont pour <b>tous</b> les enfants.'],
  ['Un enfant peut-il donner son avis ?', '💬', 'oui, on doit l\'écouter', ['non, jamais', 'oui, s\'il crie'], 'À l\'école, il y a des conseils d\'élèves.', 'Tu as le droit de <b>dire ce que tu penses</b>, avec respect.'],
  ['Ton corps est à qui ?', '🧒', 'à moi', ['à mes amis', 'à tout le monde'], 'Personne ne peut le toucher si tu ne veux pas.', 'Ton <b>corps est à toi</b>. Si quelqu\'un ne respecte pas cela, parles-en à un adulte.'],
];
const DEVOIR = deux('C\'est un droit ou un devoir ?', ['un droit', 'un devoir'], [
  ['Être soigné quand on est malade.', '🩹', 1, 'C\'est un <b>droit</b> : on doit te soigner.'], ['Respecter les autres.', '🤝', 0, 'C\'est un <b>devoir</b> : on doit le faire, chacun de nous.'], ['Aller en récréation pour jouer.', '⚽', 1, 'Jouer est un <b>droit</b> de l\'enfant.'], ['Écouter la personne qui parle.', '👂', 0, 'C\'est un <b>devoir</b> envers celui qui parle.'],
  ['Être protégé des violences.', '🛡️', 1, 'C\'est un <b>droit</b> : personne ne peut te faire du mal.'], ['Prendre soin du matériel de la classe.', '✂️', 0, 'C\'est un <b>devoir</b> : le matériel est à tous.'], ['Donner son avis.', '💬', 1, 'C\'est un <b>droit</b> : ta parole compte.'], ['Arriver à l\'heure à l\'école.', '⏰', 0, 'C\'est un <b>devoir</b> : la classe commence pour tout le monde.'],
  ['Avoir un nom.', '🏷️', 1, 'C\'est un <b>droit</b>, dès la naissance.'], ['Ramasser ses déchets.', '🗑️', 0, 'C\'est un <b>devoir</b> : le parc est à tout le monde.'],
], 'Un droit, c\'est ce qu\'on peut avoir ou faire. Un devoir, c\'est ce qu\'on doit faire pour les autres.');
const EGALITE = [
  ['Qui peut jouer au football ?', '⚽', 'les filles et les garçons', ['seulement les garçons', 'seulement les filles'], 'Un ballon ne choisit pas.', 'Filles et garçons ont le droit de faire <b>les mêmes sports</b>.'],
  ['Qui peut devenir pompier ?', '🧑‍🚒', 'une femme ou un homme', ['seulement un homme', 'seulement une femme'], 'Il faut du courage et de l\'entraînement.', 'Il y a des <b>pompières</b> et des pompiers.'],
  ['Qui peut pleurer ?', '😢', 'tout le monde', ['seulement les filles', 'seulement les bébés'], 'Tout le monde a des émotions.', 'Pleurer, c\'est permis à <b>tous</b>, même aux grands.'],
  ['À la maison, qui peut faire la vaisselle ?', '🍽️', 'toute la famille', ['seulement maman', 'personne'], 'Tout le monde a mangé !', 'On <b>partage</b> le travail de la maison.'],
  ['La poupée, c\'est un jouet pour…', '🪆', 'tous ceux qui veulent y jouer', ['les filles seulement', 'les garçons seulement'], 'Un jouet, c\'est fait pour s\'amuser.', 'Il n\'y a pas de jouets de filles ou de garçons : chacun <b>choisit</b>.'],
  ['Une fille et un garçon font le même travail. Leur salaire doit être…', '💶', 'le même', ['plus grand pour le garçon', 'plus grand pour la fille'], 'Pense au mot « égal ».', 'Même travail, <b>même salaire</b> : c\'est l\'égalité.'],
  ['Qui peut porter du rose ?', '👕', 'tous ceux qui l\'aiment', ['les filles seulement', 'personne'], 'Une couleur, c\'est pour tout le monde.', 'Les <b>couleurs</b> sont à tout le monde.'],
  ['Pour choisir le chef d\'équipe, on regarde…', '🏅', 'si la personne en a envie', ['si c\'est un garçon', 'si elle est riche'], 'Chacun peut essayer.', 'Filles et garçons peuvent être <b>chef d\'équipe</b>.'],
];

// ---------- La République ----------

const symboles = () => trois(`Touche les ${b(3)} symboles de la France.`, [['🇫🇷', 'le drapeau tricolore'], ['🎵', 'La Marseillaise'], ['🐓', 'le coq'], ['🎆', 'le 14 juillet']],
  [['🍁', 'la feuille d\'érable', 'La feuille d\'érable est sur le drapeau du <b>Canada</b>.'], ['🐼', 'le panda', 'Le panda vient de <b>Chine</b>.'], ['🗽', 'la statue de la Liberté', 'Cette statue est à <b>New York</b>, aux États-Unis.'], ['🍕', 'la pizza', 'La pizza vient d\'<b>Italie</b>.'], ['🦘', 'le kangourou', 'Le kangourou vit en <b>Australie</b>.'], ['👑', 'la couronne', 'En France, il n\'y a plus de <b>roi</b>.']],
  'Le <b>drapeau</b>, l\'<b>hymne</b> et la fête nationale représentent la République. Le <b>coq</b> est aussi un emblème de la France.');
const DRAPEAU = [
  ['Quel est le chant de la France ?', '🎵', 'La Marseillaise', ['Frère Jacques', 'Au clair de la lune'], 'On l\'entend avant les matchs de l\'équipe de France.', '<b>La Marseillaise</b> est l\'hymne national.'],
  ['Comment s\'appelle la femme qui représente la République ?', '🏛️', 'Marianne', ['Cendrillon', 'Cléopâtre'], 'Son buste est dans les mairies.', '<b>Marianne</b> porte un bonnet rouge. On la voit aussi sur les timbres.'],
  ['Quand est la fête nationale ?', '🎆', 'le 14 juillet', ['le 25 décembre', 'le 1er janvier'], 'C\'est en été, avec des feux d\'artifice.', 'Le <b>14 juillet</b>, on fête la République.'],
  ['Dans quel ordre sont les couleurs du drapeau ?', '🇫🇷', 'bleu, blanc, rouge', ['rouge, blanc, bleu', 'blanc, bleu, rouge'], 'Commence du côté du mât, à gauche.', '<b>Bleu, blanc, rouge</b> : on dit qu\'il est tricolore.'],
];
function drapeau(pioche = []) {
  const x = tire(pioche, [...DRAPEAU, ...DRAPEAUX]);
  if (x.length > 3) return cours(x);
  const nom = (k) => DRAPEAUX.find((d) => d[0] === k)[2], de = (k) => `de ${nom(k)}`.replace('de le ', 'du ').replace('de les ', 'des ');
  return { ...choix('De quel pays est ce drapeau ?', carte(grand(x[1])), [x[0], nom(x[0])], autres(DRAPEAUX, x, 3).map((d) => [d[0], d[2]]), (k) => `Le drapeau ${de(k)} : <span class="grand">${DRAPEAUX.find((d) => d[0] === k)[1]}</span>`, `C'est le drapeau ${b(de(x[0]))}.`), layout: undefined };
}
// La classe vote : on compte les voix
const IDEES = [['🏊', 'la piscine'], ['🐘', 'le zoo'], ['🏰', 'le château'], ['🎭', 'le théâtre'], ['🌳', 'la forêt'], ['🚂', 'le petit train']];
function vote() {
  const n = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3), l = shuffle(IDEES).slice(0, 3), m = Math.max(...n), g = l[n.indexOf(m)][1], total = n[0] + n[1] + n[2];
  const stage = `<ul class="voix">${l.map(([e, nom], i) => `<li>${image(e, nom)}<b>${n[i]} voix</b></li>`).join('')}</ul>`;
  if (Math.random() < 0.6) return choix('La classe vote pour choisir sa sortie. Où ira-t-elle ?', stage, [g], l.filter(([, nom]) => nom !== g).map(([, nom]) => [nom]), 'Cherche la sortie qui a le <b>plus de voix</b>.', `${b(maj(g))} a <b>${m} voix</b>, plus que les autres. Tout le monde respecte ce choix.`);
  return choix('Chaque élève a voté <b>une seule fois</b>. Combien d\'élèves ont voté ?', stage, [String(total)], shuffle([total + 1, total - 2, total + 10]).slice(0, 2).map((x) => [String(x)]), 'Une voix, c\'est un élève. Ajoute les trois nombres.', `${n.join(' + ')} = <b>${total}</b> élèves. Chaque voix compte autant.`);
}
const MAIRIE = [
  ['Qui dirige la commune ?', '🏛️', 'le maire ou la maire', ['le roi', 'la directrice de l\'école'], 'Son bureau est à la mairie.', 'Le <b>maire</b> est élu, avec le conseil municipal.'],
  ['Où se marie-t-on, en France ?', '💍', 'à la mairie', ['à la gare', 'à la poste'], 'Le maire porte une écharpe tricolore ce jour-là.', 'Les mariages se font à la <b>mairie</b>.'],
  ['Qui s\'occupe des bâtiments de ton école ?', '🏫', 'la mairie', ['la boulangerie', 'les pompiers'], 'C\'est aussi elle qui s\'occupe des rues.', 'La <b>mairie</b> s\'occupe des murs de l\'école, des rues et des parcs.'],
  ['Qui dirige la France ?', '🇫🇷', 'le président ou la présidente', ['le roi ou la reine', 'le maire de Lyon'], 'Les citoyens votent pour choisir cette personne.', 'La France a un <b>président de la République</b>.'],
  ['À partir de quel âge vote-t-on pour le président ?', '🗳️', '18 ans', ['8 ans', '50 ans'], 'C\'est l\'âge où l\'on devient adulte pour la loi.', 'On vote à partir de <b>18 ans</b>.'],
  ['Où glisse-t-on son vote ?', '🗳️', 'dans une urne', ['dans un tiroir', 'dans un sac'], 'C\'est une boîte transparente.', 'On glisse son enveloppe dans l\'<b>urne</b>.'],
  ['Qui doit respecter la loi ?', '⚖️', 'tout le monde', ['seulement les enfants', 'seulement les voleurs'], 'Même le président.', 'La <b>loi</b> est la même pour tous.'],
  ['Que lit-on sur le mur des écoles ?', '🏫', 'Liberté, Égalité, Fraternité', ['Bleu, Blanc, Rouge', 'Lire, Écrire, Compter'], 'C\'est la devise de la République.', '<b>Liberté, Égalité, Fraternité</b> : c\'est la devise de la France.'],
];

// ---------- Je fais attention ----------

const ECRANS = [
  ['Avant de dormir, que vaut-il mieux faire ?', '🌙', 'lire une histoire', ['regarder un écran', 'jouer à la console'], 'La lumière des écrans empêche de s\'endormir.', 'Sans <b>écran</b> le soir, on s\'endort mieux.'],
  ['Un jeu vidéo est marqué « 12 ». Que veut dire ce nombre ?', '🎮', 'il est pour les 12 ans et plus', ['il coûte 12 euros', 'il dure 12 minutes'], 'C\'est écrit sur la boîte pour protéger les plus jeunes.', 'Ce nombre donne l\'<b>âge</b> : avant, ce jeu n\'est pas pour toi.'],
  ['Tu vois une image qui te fait peur sur un écran. Que fais-tu ?', '📱', 'je la montre à un adulte', ['je continue à regarder', 'je l\'envoie à un ami'], 'Tu n\'as rien fait de mal.', 'On éteint, et on <b>en parle</b> à un adulte.'],
  ['Pendant le repas, où va le téléphone ?', '🍽️', 'loin de la table', ['dans l\'assiette', 'dans la main'], 'C\'est un moment pour se parler.', 'À table, on se <b>parle</b> : les écrans attendent.'],
  ['Qui décide du temps d\'écran ?', '⏳', 'les parents, avec moi', ['le jeu vidéo', 'personne'], 'On fixe une règle, et on s\'y tient.', 'On se met d\'<b>accord</b> en famille, et on respecte la règle.'],
  ['Après un long moment d\'écran, que fais-tu ?', '👀', 'je bouge et je regarde au loin', ['je prends un autre écran', 'je colle mon nez à l\'écran'], 'Tes yeux et ton corps ont besoin d\'une pause.', 'Une <b>pause</b> repose les yeux et fait du bien au corps.'],
  ['Tout ce qu\'on voit sur internet est-il vrai ?', '💻', 'non, il faut vérifier', ['oui, toujours', 'oui, si c\'est joli'], 'N\'importe qui peut écrire n\'importe quoi.', 'On <b>vérifie</b> dans un livre ou avec un adulte.'],
  ['Une image peut-elle être fausse ?', '🖼️', 'oui, on peut la fabriquer', ['non, jamais', 'seulement la nuit'], 'Un ordinateur sait changer une photo.', 'Une image peut être <b>truquée</b> ou créée par un ordinateur.'],
];
const INTERNET = [
  ['Un jeu te demande ton adresse. Que fais-tu ?', '🎮', 'je ne la donne pas', ['je l\'écris vite', 'je donne celle de mon ami'], 'On ne sait pas qui la lira.', 'Ton nom, ton <b>adresse</b> et ta photo sont privés. Demande à un adulte.'],
  ['À qui peux-tu dire ton mot de passe ?', '🔑', 'à mes parents', ['à toute la classe', 'à un joueur en ligne'], 'C\'est comme la clé de ta maison.', 'Un <b>mot de passe</b> reste secret, sauf pour tes parents.'],
  ['Un inconnu t\'écrit : « On se voit au parc ? » Que fais-tu ?', '💬', 'je préviens un adulte', ['j\'y vais tout seul', 'je lui dis où j\'habite'], 'Tu ne sais pas qui se cache derrière l\'écran.', 'On ne rencontre <b>jamais</b> un inconnu d\'internet. On prévient un adulte.'],
  ['Tu veux mettre en ligne la photo d\'un ami. Que faut-il ?', '📷', 'son accord et celui de ses parents', ['rien du tout', 'une plus belle photo'], 'C\'est son visage, pas le tien.', 'On demande toujours l\'<b>accord</b> avant de montrer une photo.'],
  ['Une fenêtre s\'ouvre : « Bravo, tu as gagné un téléphone ! » Que fais-tu ?', '🎁', 'je ferme et j\'appelle un adulte', ['je clique vite', 'je donne mon nom'], 'Tu n\'as participé à aucun concours…', 'C\'est un <b>piège</b>. On ne clique pas.'],
  ['On écrit une méchanceté sur un élève dans un groupe. Que fais-tu ?', '📱', 'je préviens un adulte', ['je la partage', 'j\'en ajoute une'], 'Derrière l\'écran, quelqu\'un est triste.', 'Les moqueries en ligne font mal <b>pour de vrai</b>. On ne partage pas, on prévient.'],
  ['Ce qu\'on met sur internet s\'efface-t-il facilement ?', '🌐', 'non, cela peut rester longtemps', ['oui, en une seconde', 'oui, quand on éteint'], 'D\'autres ont pu le copier.', 'Une photo en ligne peut <b>rester</b> des années : on réfléchit avant.'],
  ['Pour créer un compte sur un réseau social, il faut…', '📲', 'être assez grand et demander à ses parents', ['avoir un beau dessin', 'savoir compter jusqu\'à 100'], 'Ce n\'est pas un jeu pour les enfants de 7 ans.', 'Les réseaux sociaux ne sont <b>pas faits pour les enfants</b> de ton âge.'],
];
const DANGERS = [['🔥', 'le feu'], ['🔪', 'le grand couteau'], ['💊', 'les médicaments'], ['🔌', 'la prise'], ['🧴', 'la lessive'], ['🪚', 'la scie']];
const SURS = [['🧸', 'le doudou'], ['📕', 'le livre'], ['🍎', 'la pomme'], ['🧦', 'les chaussettes'], ['🥁', 'le tambour'], ['🧩', 'le puzzle']].map((x) => [...x, `${b(maj(x[1]))} : aucun danger. Cherche ce qui brûle, coupe ou empoisonne.`]);
const RISQUES = [
  ['Ça sent le brûlé dans la maison. Que fais-tu ?', '🔥', 'je sors et j\'appelle les secours', ['je me cache sous le lit', 'je cherche mes jouets'], 'La fumée est très dangereuse.', 'On <b>sort</b> tout de suite, on ferme la porte, et on appelle le <b>18</b> ou le <b>112</b>.'],
  ['Tu trouves une boîte de médicaments. Que fais-tu ?', '💊', 'je la donne à un adulte', ['j\'en goûte un', 'j\'en donne à mon frère'], 'Cela ressemble à des bonbons, mais ce n\'en est pas.', 'Un <b>médicament</b> se prend seulement avec un adulte.'],
  ['On sonne à la porte, et tu es seul. Que fais-tu ?', '🔔', 'je n\'ouvre pas', ['j\'ouvre en grand', 'je dis que je suis seul'], 'Tu ne sais pas qui est derrière.', 'Seul à la maison, on <b>n\'ouvre pas</b>, et on appelle un parent.'],
  ['Au bord de la piscine, que fais-tu ?', '🏊', 'je reste près d\'un adulte', ['je cours', 'je saute sans regarder'], 'Même quand on sait nager, on peut se noyer.', 'Près de l\'eau, toujours <b>avec un adulte</b>, et sans courir.'],
];
function maison(pioche = []) {
  if (Math.random() < 0.35) return cours(tire(pioche, RISQUES));
  return trois(`Touche les ${b(3)} choses dangereuses.`, DANGERS, SURS, 'On n\'y touche <b>jamais</b> sans un adulte.');
}
const SECOURS = [
  ['Quel numéro appelle-t-on dans toute l\'Europe, en cas d\'urgence ?', '📞', 'le 112', ['le 100', 'le 212'], 'Il commence par 11.', 'Le <b>112</b> est gratuit et marche partout en Europe.'],
  ['Il y a un feu. Quel numéro appelles-tu ?', '🔥', 'le 18', ['le 15', 'le 17'], 'C\'est le numéro des pompiers.', 'Les <b>pompiers</b> répondent au <b>18</b>.'],
  ['Quelqu\'un est très malade. Quel numéro appelles-tu ?', '🚑', 'le 15', ['le 18', 'le 17'], 'C\'est le numéro du SAMU, avec des médecins.', 'Le <b>SAMU</b> répond au <b>15</b>.'],
  ['On a cambriolé la maison. Quel numéro appelles-tu ?', '👮', 'le 17', ['le 15', 'le 18'], 'C\'est le numéro de la police.', 'La <b>police</b> répond au <b>17</b>.'],
  ['Que dis-tu d\'abord aux secours ?', '📞', 'où je suis et ce qui se passe', ['ce que j\'ai mangé', 'le nom de mon chat'], 'Ils doivent te trouver vite.', 'On dit <b>où</b> l\'on est, <b>ce qui se passe</b> et son nom.'],
  ['Qui raccroche en premier ?', '☎️', 'la personne des secours', ['moi, tout de suite', 'personne, jamais'], 'Elle a peut-être encore une question.', 'On <b>attend</b> qu\'elle dise de raccrocher.'],
  ['Un ami saigne du genou. Que fais-tu ?', '🩹', 'je préviens un adulte', ['je m\'en vais', 'je mets de la terre'], 'Il faut laver la plaie et la protéger.', 'Un <b>adulte</b> nettoie la plaie et met un pansement.'],
  ['Peut-on appeler les secours pour faire une blague ?', '🚒', 'non, jamais', ['oui, le mercredi', 'oui, une seule fois'], 'Pendant ce temps, quelqu\'un a peut-être besoin d\'eux.', 'Une <b>fausse alerte</b> peut empêcher de sauver quelqu\'un.'],
];

// ---------- Ma planète ----------

// [clé, dessin, nom, ce qu'on y met]
const BACS = [['jaune', '🟡', 'le bac jaune', 'les emballages et les papiers'], ['verre', '🟢', 'le bac à verre', 'les bouteilles et les pots en verre'], ['compost', '🟤', 'le compost', 'les épluchures et les restes de fruits'], ['ordures', '⚫', 'les ordures', 'ce qui ne se trie pas']];
const DECHETS = [['la bouteille en plastique', '🧴', 'jaune'], ['la boîte de conserve', '🥫', 'jaune'], ['le journal', '📰', 'jaune'], ['le carton', '📦', 'jaune'], ['le pot de confiture en verre', '🍯', 'verre'], ['la bouteille en verre', '🍾', 'verre'], ['la peau de banane', '🍌', 'compost'], ['le trognon de pomme', '🍎', 'compost'], ['les épluchures de carotte', '🥕', 'compost'], ['la vieille éponge', '🧽', 'ordures'], ['la brosse à dents usée', '🪥', 'ordures']];
function tri(pioche = []) {
  const [nom, e, k] = tire(pioche, DECHETS), bac = (x) => BACS.find((y) => y[0] === x), rep = (x) => [x[0], image(x[1], x[2])];
  return { ...choix(`Où jette-t-on ${b(nom)} ?`, carte(grand(e)), rep(bac(k)), BACS.filter((x) => x[0] !== k).map(rep), (x) => `Dans ${bac(x)[2]}, on met ${bac(x)[3]}.`.replace('Dans les ordures', 'Aux ordures'), `Ici, c'est ${b(bac(k)[2])} : on y met ${bac(k)[3]}. Les couleurs peuvent changer d'une ville à l'autre.`.replace('c\'est <b>les', 'ce sont <b>les')), layout: undefined, images: true };
}
const BIEN = [['🚲', 'aller à vélo'], ['💡', 'éteindre la lumière'], ['🚿', 'douche rapide'], ['♻️', 'trier ses déchets'], ['🎒', 'réparer son cartable'], ['🌳', 'planter un arbre']];
const MAL = [['🚰', 'laisser couler l\'eau', 'L\'eau potable est <b>précieuse</b> : on ferme le robinet.'], ['🚗', 'rouler pour 100 mètres', 'Pour un petit trajet, on peut aller <b>à pied</b>.'], ['🥖', 'jeter du bon pain', 'On peut en faire du <b>pain perdu</b> !'], ['📺', 'oublier la télé', 'Elle utilise de l\'<b>électricité</b> pour rien.'], ['🍬', 'jeter par terre', 'Un papier par terre peut finir dans la <b>mer</b>.']];
const planete = () => trois(`Touche les ${b(3)} gestes bons pour la planète.`, BIEN, MAL, 'De petits <b>gestes</b>, faits par tout le monde, changent beaucoup de choses.');

// ---------- Niveaux ----------

const N = niveaux('ce1-em'), L = (id, chapter, emoji, title, subtitle, make, intro, ex) => N(id, chapter, emoji, title, subtitle, make, intro, `<div class="croquis-lecon">${ex}</div>`);
const { cote } = S;
export const LEVELS = [
  L('politesse', 'ensemble', '👋', 'Les mots gentils', 'bonjour, merci, pardon', quiz(POLI), 'Quelques mots suffisent pour bien vivre avec ses voisins : <b>bonjour</b>, <b>merci</b>, <b>pardon</b>.', cote(['👋', 'bonjour'], ['💐', 'merci'])),
  L('emotions', 'ensemble', '😊', 'Mes émotions', 'fierté, jalousie, déception', emotion, 'Une <b>émotion</b> nous dit quelque chose. Lui donner un nom aide à se sentir mieux.', cote(['😊', 'la joie'], ['😢', 'la tristesse'], ['😡', 'la colère'])),
  L('calmer', 'ensemble', '🤝', 'Se parler, se calmer', 'régler une dispute', quiz(CALMER), 'On a le droit d\'être en colère, mais pas de faire mal. On peut <b>parler</b> et <b>s\'écouter</b>.', cote(['🌬️', 'respirer'], ['💬', 'parler'], ['👂', 'écouter'])),
  L('regles', 'ensemble', '✋', 'Permis ou interdit ?', 'les règles de l\'école', deux(': c\'est permis ou interdit ?', ['permis', 'interdit'], REGLES, 'Demande-toi : est-ce que cela gêne ou blesse quelqu\'un ?'), 'Les <b>règles</b> protègent chacun, et elles sont les mêmes pour tous.', cote(['👍', 'permis'], ['🚫', 'interdit'])),
  L('moquerie', 'ensemble', '🛡️', 'Stop aux moqueries', 'le harcèlement', quiz(MOQUERIE), 'Des moqueries ou des coups qui <b>recommencent</b>, c\'est du harcèlement. On en parle à un adulte.', cote(['✋', 'stop'], ['🗣️', 'j\'en parle'])),
  L('differences', 'ensemble', '🌈', 'Tous différents', 'respecter chacun', quiz(DIFFERENCES), 'Nous sommes tous <b>différents</b>, et nous avons tous les mêmes droits.', cote(['👓', 'mieux voir'], ['🦽', 'se déplacer'], ['🤟', 'se parler'])),

  L('droits', 'droits', '🧒', 'Les droits de l\'enfant', 'école, soins, jeu', quiz(DROITS), 'Tous les enfants du monde ont des <b>droits</b> : apprendre, être soignés, jouer, être protégés.', cote(['🏫', 'apprendre'], ['🩺', 'être soigné'], ['🧸', 'jouer'])),
  L('devoirs', 'droits', '⚖️', 'Un droit ou un devoir ?', 'ce que je peux, ce que je dois', DEVOIR, 'Un <b>droit</b>, c\'est pour moi. Un <b>devoir</b>, c\'est ce que je dois faire pour les autres.', cote(['💬', 'un droit'], ['👂', 'un devoir'])),
  L('egalite', 'droits', '👫', 'Filles et garçons', 'les mêmes droits', quiz(EGALITE), 'Filles et garçons ont les <b>mêmes droits</b> : jouer, choisir, apprendre un métier.', cote(['👧', 'les filles'], ['👦', 'les garçons'])),

  L('symboles', 'republique', '🐓', 'Les symboles de la France', 'drapeau, hymne, coq', symboles, 'Un <b>symbole</b> est une image ou un chant qui représente un pays.', cote(['🇫🇷', 'le drapeau'], ['🐓', 'le coq'])),
  L('drapeau', 'republique', '🇫🇷', 'Le drapeau et l\'hymne', 'bleu, blanc, rouge', drapeau, 'Chaque pays a son <b>drapeau</b> et son <b>hymne</b>. L\'hymne de la France, c\'est La Marseillaise.', cote(['🇫🇷', 'la France'], ['🇮🇹', 'l\'Italie'])),
  L('devise', 'republique', '🏛️', 'La devise', 'Liberté, Égalité, Fraternité', C.devise, 'La <b>devise</b> de la France a trois mots. Elle est écrite sur les écoles et les mairies.', '<p class="fronton"><span>Liberté</span><span>Égalité</span><span>Fraternité</span></p>'),
  L('vote', 'republique', '🗳️', 'On vote !', 'choisir ensemble', vote, 'Pour choisir ensemble, on <b>vote</b>. Chaque personne a une voix, et on compte.', cote(['✋', 'je vote'], ['🗳️', 'l\'urne'])),
  L('mairie', 'republique', '💍', 'Le maire et le président', 'qui fait quoi ?', quiz(MAIRIE), 'Le <b>maire</b> s\'occupe de la commune. Le <b>président</b> dirige le pays.', cote(['🏛️', 'la mairie'], ['🇫🇷', 'le pays'])),

  L('ecrans', 'prudence', '📱', 'Moi et les écrans', 'ni trop, ni trop tard', quiz(ECRANS), 'Les écrans sont utiles et amusants, mais il en faut <b>un peu</b>, et pas le soir.', cote(['📱', 'un peu'], ['📖', 'un livre'], ['⚽', 'bouger'])),
  L('internet', 'prudence', '🔑', 'Prudent sur internet', 'ce qui reste privé', quiz(INTERNET), 'Ton nom, ton adresse et ta photo sont <b>privés</b>. Au moindre doute, on demande à un adulte.', cote(['🔑', 'le mot de passe'], ['🏠', 'l\'adresse'])),
  L('maison', 'prudence', '🔥', 'Les dangers de la maison', 'brûler, couper, empoisonner', maison, 'Certaines choses <b>brûlent</b>, <b>coupent</b> ou empoisonnent. On n\'y touche pas sans un adulte.', cote(['🔥', 'ça brûle'], ['🔪', 'ça coupe'])),
  L('rue', 'prudence', '🚸', 'Dans la rue', 'à pied, à vélo, en voiture', C.traverser, 'Avant de traverser, on <b>s\'arrête</b>, on <b>regarde</b> et on <b>écoute</b>.', cote(['🛑', 'je m\'arrête'], ['👀', 'je regarde'])),
  L('secours', 'prudence', '🚒', 'Appeler les secours', '15, 17, 18 et 112', quiz(SECOURS), 'En cas d\'urgence, on appelle le <b>112</b>. On dit où l\'on est et ce qui se passe.', cote(['🚑', '15'], ['👮', '17'], ['🚒', '18'])),

  L('tri', 'planete', '♻️', 'Trier les déchets', 'jaune, verre, compost', tri, 'Bien trier, c\'est donner une <b>deuxième vie</b> aux objets.', cote(...BACS.slice(0, 3).map(([, e, nom]) => [e, nom]))),
  L('gestes', 'planete', '🌍', 'Les bons gestes', 'l\'eau, la lumière, le pain', planete, 'La Terre est à <b>tout le monde</b>. Chacun peut en prendre soin, chaque jour.', cote(['💧', 'l\'eau'], ['💡', 'la lumière'])),
];
