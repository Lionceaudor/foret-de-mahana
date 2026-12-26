// La Cour des Copains (enseignement moral et civique CP) : mes émotions, les règles et mes droits, mon pays.
// D'après le programme d'enseignement moral et civique de 2024. L'intimité se parle avec un adulte : elle n'est pas dans le jeu.
import { shuffle } from './pics.js';
import { autres, tire } from '../anglais/bus.js';
import { base, carte, ecouter, grand, image, images, maj, montre, texte, toucher } from './serre.js';

export const CHAPTERS = [
  { id: 'emotions', emoji: '😊', title: 'Mes émotions', subtitle: 'Les reconnaître, les apaiser' },
  { id: 'regles', emoji: '🤝', title: 'Les règles et mes droits', subtitle: 'À l\'école et à la maison' },
  { id: 'pays', emoji: '🇫🇷', title: 'Mon pays', subtitle: 'Le drapeau et La Marseillaise' },
];

// Des réponses écrites, la bonne d'abord : [question, dessin, bonne réponse, autres réponses, explication, indice]
const cours = ([goal, dessin, bon, faux, good, aide]) => ecouter(goal, carte(grand(dessin)), bon, shuffle([bon, ...faux]).map((t) => [t, '', t]), good, aide);

// ---------- Mes émotions ----------

// [clé, visage, nom, à quoi on la reconnaît : lu aussi par un lecteur d'écran, sous un visage sans nom]
const EMOTIONS = [
  ['joie', '😊', 'la joie', 'on sourit'], ['tristesse', '😢', 'la tristesse', 'les larmes coulent'], ['colere', '😡', 'la colère', 'le visage devient tout rouge'],
  ['peur', '😱', 'la peur', 'on ouvre grand la bouche et les yeux'], ['degout', '🤢', 'le dégoût', 'on fait la grimace'], ['surprise', '😮', 'la surprise', 'la bouche fait un petit rond'],
];
const emo = (k) => EMOTIONS.find((x) => x[0] === k);
function visage(pioche = []) {
  const [e, parNom] = tire(pioche, EMOTIONS.flatMap((x) => [[x, true], [x, false]])), reste = autres(EMOTIONS, e, parNom ? 3 : 2), good = `C'est <b>${e[2]}</b> : ${e[3]}.`, aide = (k) => `${maj(emo(k)[2])}, c'est quand ${emo(k)[3]}.`;
  return parNom ? images(`Touche le visage qui montre <b>${e[2]}</b>.`, '<i class="visages"></i>', [e[0], e[1], e[3]], reste.map((x) => [x[0], x[1], x[3]]), good, aide)
    : ecouter('Quelle <b>émotion</b> montre ce visage ?', carte(grand(e[1])), e[0], shuffle([e, ...reste]).map(([k, , nom]) => [k, '', nom]), good, aide);
}

// [ce qui arrive, dessin, l'émotion, celles qui ne vont pas, l'explication]
const HISTOIRES = [
  ['Tom a perdu son doudou.', '🧸', 'tristesse', 'joie degout', 'Perdre ce qu\'on aime, ça rend triste.'], ['Mamie arrive pour les vacances !', '🧳', 'joie', 'tristesse colere degout', 'Retrouver ceux qu\'on aime, ça rend joyeux.'], ['Un gros chien aboie très fort, tout près de Lina.', '🐕', 'peur', 'joie degout tristesse', 'La peur nous prévient d\'un danger.'],
  ['On a cassé exprès le château de Sami.', '🏰', 'colere', 'joie peur degout', 'Quand c\'est injuste, on peut être en colère.'], ['Il y a un drôle d\'insecte dans la soupe de Zoé.', '🍲', 'degout', 'joie tristesse', 'Le dégoût nous empêche de manger ce qui est mauvais.'], ['Un lapin sort du chapeau !', '🎩', 'surprise', 'tristesse colere degout', 'La surprise vient quand on ne s\'y attend pas.'],
  ['Son meilleur ami déménage très loin.', '📦', 'tristesse', 'joie degout', 'Dire au revoir à un ami, ça rend triste.'], ['Il fait tout noir, et on entend un bruit bizarre.', '🌙', 'peur', 'joie degout tristesse', 'On a souvent peur de ce qu\'on ne voit pas.'], ['Léo souffle ses six bougies.', '🎂', 'joie', 'tristesse colere degout', 'C\'est la fête : Léo est joyeux.'],
  ['Quelqu\'un a pris la place de Maé dans le rang, en poussant.', '😤', 'colere', 'joie degout surprise', 'Se faire pousser, c\'est injuste : ça met en colère.'],
];
function pourquoi(pioche = []) {
  const [phrase, dessin, k, faux, good] = tire(pioche, HISTOIRES), e = emo(k), rep = (x) => [x[0], x[1], x[2]];
  return { ...images(`${phrase} Quelle émotion ressent-on ?`, carte(grand(dessin)), rep(e), shuffle(faux.split(' ')).slice(0, 2).map((x) => rep(emo(x))), `C'est <b>${e[2]}</b>. ${good}`, 'Imagine que ça t\'arrive, à toi. Que ressens-tu ?'), layout: 'three' };
}

const APAISER = [
  ['Tu es très en <b>colère</b>. Que fais-tu ?', '😡', 'je respire doucement', ['je tape', 'je casse un jouet'], 'On a le droit d\'être en colère, mais pas de faire mal. <b>Respirer</b>, ça calme.', 'La colère est permise, mais les coups font mal.'],
  ['Tu as <b>peur</b> du noir. Que fais-tu ?', '🌙', 'j\'en parle à un adulte', ['je me moque de moi', 'je ne dis rien du tout'], 'Tout le monde a peur, parfois. En <b>parler</b>, ça aide.', 'À deux, on a moins peur.'],
  ['Ton amie <b>pleure</b>. Que fais-tu ?', '😢', 'je lui demande si ça va', ['je ris', 'je m\'en vais'], 'Un petit mot gentil, et on se sent déjà un peu <b>mieux</b>.', 'Que voudrais-tu qu\'on fasse pour toi ?'],
  ['Tu n\'arrives pas à faire un <b>exercice</b>. Que fais-tu ?', '✏️', 'je réessaie, ou je demande de l\'aide', ['je déchire ma feuille', 'je dis que je n\'y arriverai jamais'], 'On apprend en se <b>trompant</b>. Se tromper, c\'est normal !', 'Même les grands se trompent.'],
  ['Tu voudrais <b>jouer</b> avec les autres. Que fais-tu ?', '⚽', 'je demande si je peux jouer', ['je prends le ballon', 'je boude dans un coin'], 'Il suffit souvent de <b>demander</b> gentiment.', 'Les autres ne peuvent pas deviner.'],
  ['Tu as <b>bousculé</b> un copain sans faire exprès. Que fais-tu ?', '🤕', 'je m\'excuse et je l\'aide', ['je fais semblant de rien', 'je dis que c\'est sa faute'], 'S\'<b>excuser</b>, ça répare un peu.', 'Il a mal, même si tu n\'as pas fait exprès.'],
  ['On se <b>moque</b> de toi tous les jours. Que fais-tu ?', '😔', 'je le dis à un adulte', ['je garde le secret', 'je me moque aussi'], 'Ce n\'est <b>jamais</b> ta faute. Un adulte est là pour t\'aider.', 'Il ne faut pas garder ça pour toi.'],
  ['Tu es <b>triste</b>, mais tu ne sais pas pourquoi. Que fais-tu ?', '😢', 'je demande un câlin', ['je me cache toute la journée', 'je crie sur les autres'], 'On a le <b>droit</b> d\'être triste. Un câlin, ça réchauffe.', 'Quelqu\'un qui t\'aime peut te consoler.'],
  ['Tu as <b>réussi</b> tout seul à faire tes lacets ! Que te dis-tu ?', '👟', 'bravo à moi !', ['c\'est de la chance', 'ça ne sert à rien'], 'Tu as essayé, encore et encore, et tu as <b>réussi</b> !', 'Il t\'a fallu beaucoup d\'essais.'],
];
const apaiser = (pioche = []) => cours(tire(pioche, APAISER));

// ---------- Les règles et mes droits ----------

// [ce qu'on fait, dessin, c'est bien ?, pourquoi]
const GESTES = [
  ['Je lève la main avant de parler.', '✋', 1, 'Chacun son tour : on s\'écoute mieux.'], ['Je cours dans l\'escalier.', '🏃', 0, 'On peut tomber et se faire très mal.'], ['Je range les feutres après le dessin.', '🖍️', 1, 'Les feutres sont à toute la classe.'], ['Je pousse pour être le premier.', '🥇', 0, 'Pousser, c\'est dangereux. On attend son tour.'],
  ['Je dis bonjour en arrivant.', '👋', 1, 'Un bonjour, ça fait plaisir à tout le monde.'], ['Je me moque des lunettes d\'un copain.', '👓', 0, 'Se moquer, ça fait mal, même si ça ne se voit pas.'], ['Je partage mon ballon à la récréation.', '⚽', 1, 'À plusieurs, on s\'amuse plus.'], ['Je jette mon goûter par terre.', '🍪', 0, 'La cour est à tout le monde : on la garde propre.'],
  ['J\'écris sur la table.', '✏️', 0, 'La table servira à d\'autres enfants.'], ['J\'aide un copain qui est tombé.', '🩹', 1, 'S\'entraider, c\'est être un bon camarade.'],
];
function regle(pioche = []) {
  const [phrase, e, bien, good] = tire(pioche, GESTES);
  return ecouter(`${phrase} À l'école, c'est bien ou pas ?`, carte(grand(e)), bien ? 'oui' : 'non', [['oui', '👍', 'oui, c\'est bien'], ['non', '👎', 'non, ce n\'est pas bien']], `<b>${bien ? 'Oui' : 'Non'}</b>. ${good}`, 'Et si tout le monde faisait pareil ?');
}

// Les adultes de l'école : [clé, dessin, nom, ce que fait cette personne]
const ADULTES = [
  ['maitresse', '👩‍🏫', 'la maîtresse', 'Elle nous apprend à lire et à compter.'], ['directrice', '👩‍💼', 'la directrice', 'Elle s\'occupe de toute l\'école.'], ['cuisinier', '👨‍🍳', 'le cuisinier', 'Il prépare les repas de la cantine.'], ['infirmiere', '👩‍⚕️', 'l\'infirmière', 'Elle soigne et elle écoute les enfants.'],
  ['menage', '🧹', 'l\'agent d\'entretien', 'Cette personne nettoie les classes.'], ['bus', '🚌', 'le chauffeur du car', 'Il conduit la classe en sortie.'], ['animatrice', '🤾', 'l\'animatrice', 'Elle organise les jeux après la classe.'],
];
const BESOINS = [
  ['Qui nous apprend à <b>lire</b> ?', 'maitresse'], ['Qui prépare les <b>repas</b> de la cantine ?', 'cuisinier'], ['Qui <b>soigne</b> les enfants malades ?', 'infirmiere'], ['Qui <b>nettoie</b> les classes, le soir ?', 'menage'], ['Qui s\'occupe de <b>toute</b> l\'école ?', 'directrice'], ['Qui nous conduit à la <b>piscine</b> ?', 'bus'],
  ['Qui organise les <b>jeux</b>, après la classe ?', 'animatrice'], ['À qui demandes-tu quand tu ne comprends pas un <b>exercice</b> ?', 'maitresse'], ['Tu as mal au <b>ventre</b> tous les matins. Qui peut t\'écouter et te soigner ?', 'infirmiere'],
];
function adulte(pioche = []) {
  const [goal, k] = tire(pioche, BESOINS), a = ADULTES.find((x) => x[0] === k);
  return images(goal, '', a, autres(ADULTES, a, 3), `C'est <b>${a[2]}</b>. ${a[3]}`, (x) => ADULTES.find((y) => y[0] === x)[3]);
}

// Dans la maison : [clé, dessin, nom, pourquoi c'est dangereux]
const DANGERS = [
  ['feu', '🔥', 'le feu', 'ça brûle'], ['couteau', '🔪', 'le grand couteau', 'ça coupe'], ['medicament', '💊', 'les médicaments', 'ça rend très malade, si un adulte ne te les donne pas'], ['prise', '🔌', 'la prise', 'l\'électricité peut tuer'], ['produit', '🧴', 'le produit ménager', 'c\'est du poison, si on le boit'], ['allumette', '🕯️', 'la bougie allumée', 'elle peut mettre le feu'],
];
const SURS = [['doudou', '🧸', 'le doudou'], ['livre', '📕', 'le livre'], ['pomme', '🍎', 'la pomme'], ['ballon', '⚽', 'le ballon'], ['chaussette', '🧦', 'la chaussette'], ['cartable', '🎒', 'le cartable'], ['chapeau', '👒', 'le chapeau']];
const RISQUES = [
  ['Tu trouves une <b>plaquette de médicaments</b>. Que fais-tu ?', '💊', 'je la donne à un adulte', ['j\'en goûte un', 'je la cache'], 'Un médicament n\'est <b>pas un bonbon</b>.', 'Ça ressemble à des bonbons, mais ça n\'en est pas.'],
  ['Une <b>casserole</b> chauffe dans la cuisine. Que fais-tu ?', '🍲', 'je reste loin', ['je touche pour voir', 'je tire sur le manche'], 'L\'eau <b>bouillante</b> brûle très fort.', 'C\'est très, très chaud.'],
  ['Une personne que tu <b>ne connais pas</b> veut t\'emmener. Que fais-tu ?', '🚗', 'je dis non et je cours vers un adulte que je connais', ['je monte dans sa voiture', 'je la suis si elle a un chien'], 'On ne suit <b>jamais</b> quelqu\'un qu\'on ne connaît pas, même gentil.', 'Même avec des bonbons ou un petit chat, c\'est non.'],
];
function danger(pioche = []) {
  if (Math.random() < 0.25) return cours(tire(pioche, RISQUES));
  return toucher('Touche les <b>3</b> choses dangereuses.', DANGERS, SURS, 'On n\'y touche <b>jamais</b> sans un adulte.', (k) => `${maj(SURS.find((x) => x[0] === k)[2])} ? Aucun danger. Cherche ce qui peut brûler, couper ou empoisonner.`);
}

// Convention internationale des droits de l'enfant (1989) : [dessin, un droit, ce qui n'en est pas un, explication]
const DROITS = [
  ['🏫', 'aller à l\'école', 'conduire une voiture', 'Partout dans le monde, chaque enfant a droit à l\'<b>école</b>.'], ['🩺', 'être soigné', 'prendre les jouets des autres', 'Un enfant malade doit être <b>soigné</b>.'], ['🍲', 'manger à sa faim', 'manger des bonbons à tous les repas', 'Chaque enfant doit avoir à <b>manger</b> et à boire.'], ['🧸', 'jouer et se reposer', 'taper quand on est fâché', 'Le <b>jeu</b> et le repos aussi sont des droits !'],
  ['👪', 'avoir une famille ou quelqu\'un qui l\'aime', 'commander ses parents', 'Un enfant ne doit jamais rester <b>seul</b>.'], ['🏷️', 'avoir un nom et un pays', 'changer de nom chaque jour', 'Dès sa naissance, un bébé a un <b>nom</b>.'], ['🛡️', 'être protégé', 'faire tout ce qu\'il veut', 'Personne n\'a le droit de faire du <b>mal</b> à un enfant.'], ['💬', 'dire ce qu\'il pense', 'dire des gros mots', 'On doit <b>écouter</b> l\'avis des enfants.'],
];
const POURTOUS = [
  ['Qui a les droits de l\'<b>enfant</b> ?', '🌍', 'tous les enfants du monde', ['seulement les garçons', 'seulement les enfants riches'], '<b>Tous</b> les enfants ont les mêmes droits : c\'est l\'égalité.', 'Filles ou garçons, d\'ici ou d\'ailleurs…'],
  ['Un enfant doit-il <b>travailler</b> à l\'usine ?', '🏭', 'non, il va à l\'école', ['oui, tous les jours', 'oui, la nuit'], 'Faire travailler un enfant comme un adulte, c\'est <b>interdit</b>.', 'Un enfant a besoin d\'apprendre, de jouer et de dormir.'],
];
function droit(pioche = []) {
  const x = tire(pioche, [...DROITS, ...POURTOUS]);
  if (x.length > 4) return cours(x);
  const [e, oui, non, good] = x;
  return ecouter('Chaque enfant a le <b>droit</b> de…', carte(grand(e)), oui, shuffle([oui, non]).map((t) => [t, '', t]), good, 'Un droit, c\'est ce qu\'il faut à tous les enfants pour bien grandir.');
}

// ---------- Mon pays ----------

export const DRAPEAUX = [['france', '🇫🇷', 'la France'], ['italie', '🇮🇹', 'l\'Italie'], ['belgique', '🇧🇪', 'la Belgique'], ['allemagne', '🇩🇪', 'l\'Allemagne'], ['espagne', '🇪🇸', 'l\'Espagne'], ['suisse', '🇨🇭', 'la Suisse'], ['uk', '🇬🇧', 'le Royaume-Uni'], ['irlande', '🇮🇪', 'l\'Irlande'], ['paysbas', '🇳🇱', 'les Pays-Bas']];
const COULEURS = [['bleu', '#2a56c6'], ['blanc', '#ffffff'], ['rouge', '#e23c43']];
const pan = (c) => `<span class="pan" style="background:${c}"></span>`;
const DRAPEAU = [
  ['Combien de <b>couleurs</b> a le drapeau français ?', '🇫🇷', '3', ['2', '4'], '<b>Trois</b> couleurs : bleu, blanc, rouge. On dit qu\'il est tricolore.', 'Compte les bandes.'], ['Où voit-on le drapeau <b>français</b> ?', '🏛️', 'sur la mairie et sur l\'école', ['dans la mare', 'sur la lune seulement'], 'Il flotte sur les <b>mairies</b> et sur les <b>écoles</b>.', 'Lève la tête en entrant à l\'école.'],
  ['Quand sort-on beaucoup de <b>drapeaux</b> ?', '🎆', 'le 14 juillet', ['le jour de Noël', 'tous les lundis'], 'Le <b>14 juillet</b>, c\'est la fête de la France.', 'C\'est l\'été, et il y a des feux d\'artifice.'],
];
function drapeau(pioche = []) {
  const x = tire(pioche, [...DRAPEAU, 0, 1, 2, 'touche', 'touche', 'touche']);
  if (Array.isArray(x)) return cours(x);
  if (x === 'touche') { const f = DRAPEAUX[0]; return { ...base('Touche le drapeau de la <b>France</b>.', `<div class="mare drapeaux">${shuffle([f, ...autres(DRAPEAUX, f, 5)]).map(([k, e], i) => `<button data-part="${k}" aria-label="drapeau ${i + 1}">${grand(e)}</button>`).join('')}</div>`, 'france', '<b>Bleu, blanc, rouge</b> : c\'est le drapeau de la France.', (k) => `Ça, c'est le drapeau ${`de ${DRAPEAUX.find((y) => y[0] === k)[2]}`.replace('de le ', 'du ').replace('de les ', 'des ')}.`), touch: true, consigne: 'Touche un drapeau.' }; }
  const bon = COULEURS[x];
  return { ...base('Quelle <b>couleur</b> manque sur le drapeau de la France ?', `<div class="tricolore">${COULEURS.map(([, c], i) => (i === x ? '<b>?</b>' : `<span style="background:${c}"></span>`)).join('')}</div>`, bon[0], '<b>Bleu</b> près du mât, <b>blanc</b> au milieu, et <b>rouge</b> au bout.', 'Les trois couleurs sont bleu, blanc et rouge.'),
    layout: 'three', options: shuffle([bon, ['vert', '#3f9a45'], ['jaune', '#ffd23f']]).map(([k, c]) => ({ key: k, html: image(pan(c), k), correct: k === bon[0] })) };
}

// Le début de chaque air : [demi-tons au-dessus du do, temps]
const AIRS = {
  marseillaise: [[2, 0.25], [2, 0.75], [2, 0.25], [7, 1], [7, 1], [9, 1], [9, 1], [14, 1.5], [11, 0.5], [7, 0.75], [7, 0.25], [11, 0.75], [7, 0.25], [4, 1], [12, 2], [9, 0.75], [6, 0.25], [7, 2]],
  jacques: [[0, 1], [2, 1], [4, 1], [0, 1], [0, 1], [2, 1], [4, 1], [0, 1], [4, 1], [5, 1], [7, 2], [4, 1], [5, 1], [7, 2]],
  lune: [[0, 1], [0, 1], [0, 1], [2, 1], [4, 2], [2, 2], [0, 1], [4, 1], [2, 1], [2, 1], [0, 3]],
  maman: [[0, 1], [0, 1], [7, 1], [7, 1], [9, 1], [9, 1], [7, 2], [5, 1], [5, 1], [4, 1], [4, 1], [2, 1], [2, 1], [0, 2]],
};
const TITRES = { marseillaise: ['🇫🇷', 'La Marseillaise'], jacques: ['🔔', 'Frère Jacques'], lune: ['🌙', 'Au clair de la lune'], maman: ['🌟', 'Ah ! vous dirai-je, maman'] };
const HYMNE = [
  ['La Marseillaise, c\'est le chant de quel <b>pays</b> ?', '🎵', 'la France', ['l\'Italie', 'l\'Espagne'], 'La Marseillaise est l\'<b>hymne</b> de la <b>France</b>.', 'C\'est le pays au drapeau bleu, blanc, rouge.'],
  ['Quand chante-t-on souvent La <b>Marseillaise</b> ?', '⚽', 'avant un match de l\'équipe de France', ['avant de dormir', 'pour un anniversaire'], 'Les joueurs la chantent <b>ensemble</b>, avant le match.', 'Pense aux joueurs, en ligne sur le terrain.'],
  ['Que fait-on quand on entend La <b>Marseillaise</b> ?', '🧍', 'on se tient droit et on écoute', ['on crie', 'on court partout'], 'On montre du <b>respect</b>.', 'C\'est un moment sérieux.'],
  ['Comment appelle-t-on le <b>chant</b> d\'un pays ?', '🎵', 'un hymne', ['une berceuse', 'une comptine'], 'Un <b>hymne</b>, c\'est le chant d\'un pays. Chaque pays a le sien.', 'Une berceuse, c\'est pour endormir les bébés.'],
];
function hymne(pioche = []) {
  const x = tire(pioche, [...HYMNE, 'marseillaise', 'marseillaise ', 'jacques', 'lune', 'maman']);
  if (Array.isArray(x)) return cours(x);
  const k = x.trim(), oui = k === 'marseillaise', autre = oui ? shuffle(['jacques', 'lune', 'maman']).slice(0, x === k ? 1 : 2) : ['marseillaise'];
  return { ...ecouter('Touche la note et écoute. Quel air entends-tu ?', '<button class="listen-big" data-air>🎵<small>Écouter l\'air</small></button>', k, shuffle([k, ...autre]).map((y) => [y, ...TITRES[y]]), `C'est <b>${TITRES[k][1]}</b>.${oui ? ' On l\'écoute debout, avec respect.' : ''}`, 'Écoute encore une fois. La Marseillaise ressemble à une marche.'), air: AIRS[k], variante: x + autre };
}

// ---------- Les niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `cp-em-${id}`, chapter, emoji, title, subtitle, make, intro, sayIntro: texte(intro), example: `<div class="croquis-lecon">${example}</div>` });

export const LEVELS = [
  L('visage', 'emotions', '😊', 'Lire un visage', 'joie, peur, colère…', visage, 'Notre visage montre ce qu\'on ressent. C\'est une <b>émotion</b>. Toutes les émotions sont permises !', montre(...EMOTIONS.slice(0, 3).map(([, e, nom]) => [e, nom]))),
  L('pourquoi', 'emotions', '🧸', 'Pourquoi cette émotion ?', 'ce qui nous arrive', pourquoi, 'Une émotion arrive toujours pour une <b>raison</b>. La peur, par exemple, nous prévient d\'un danger.', montre(['🎂', 'une fête'], ['😊', 'la joie'])),
  L('apaiser', 'emotions', '🌬️', 'Et maintenant, que faire ?', 'se calmer, demander, oser', apaiser, 'Quand une émotion est trop forte, on peut <b>respirer</b>, en <b>parler</b>, ou demander un <b>câlin</b>.', montre(['🌬️', 'respirer'], ['💬', 'parler'], ['🤗', 'un câlin'])),

  L('regle', 'regles', '✋', 'Les règles de l\'école', 'c\'est bien ou pas ?', regle, 'À l\'école, il y a des <b>règles</b>. Elles nous protègent, et elles sont les mêmes pour tous.', montre(['✋', 'je lève la main'], ['🤝', 'je partage'])),
  L('adulte', 'regles', '👩‍🏫', 'Les adultes de l\'école', 'à chacun son travail', adulte, 'À l\'école, beaucoup d\'<b>adultes</b> s\'occupent de toi. Sais-tu ce que fait chacun ?', montre(['👩‍🏫', 'la maîtresse'], ['👨‍🍳', 'le cuisinier'])),
  L('danger', 'regles', '⚠️', 'Attention, danger !', 'à la maison et dehors', danger, 'Certaines choses <b>brûlent</b>, <b>coupent</b> ou empoisonnent. On n\'y touche pas sans un adulte.', montre(['🔥', 'ça brûle'], ['🔪', 'ça coupe'], ['💊', 'du poison'])),
  L('droit', 'regles', '🧒', 'Les droits de l\'enfant', 'pour tous les enfants', droit, 'Tous les enfants du monde ont des <b>droits</b> : apprendre, jouer, être soignés, être protégés.', montre(['🏫', 'apprendre'], ['🩺', 'être soigné'], ['🧸', 'jouer'])),

  L('drapeau', 'pays', '🇫🇷', 'Bleu, blanc, rouge', 'le drapeau de la France', drapeau, 'Chaque pays a son <b>drapeau</b>. Celui de la France est <b>bleu, blanc, rouge</b>.', montre(['🇫🇷', 'la France'])),
  L('hymne', 'pays', '🎵', 'La Marseillaise', 'le chant de la France', hymne, 'Chaque pays a son chant. Celui de la France s\'appelle <b>La Marseillaise</b>.', montre(['🎵', 'le chant'], ['🇫🇷', 'la France'])),
];
