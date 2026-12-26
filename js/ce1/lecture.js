// Les Lanternes du Soir (CE1) : lire et comprendre des textes courts. D'après le programme de français du cycle 2 (2024).
// Les textes sont dans textes.js ; la page, les questions et les lucioles viennent de la Veillée des Lucioles.
import { lecture } from '../ce2/lecture.js';
import * as T from './textes.js';
import { fiche, niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'reperes', emoji: '🏮', title: 'Qui, où, quand ?', subtitle: 'Personnages, lieu, moment' },
  { id: 'fil', emoji: '👣', title: 'Le fil de l\'histoire', subtitle: 'Dans l\'ordre, puis le titre' },
  { id: 'reprises', emoji: '🔎', title: 'Qui est « elle » ?', subtitle: 'De qui parle-t-on ?' },
  { id: 'devine', emoji: '💡', title: 'Entre les lignes', subtitle: 'Deviner et comprendre' },
  { id: 'documents', emoji: '📰', title: 'Lire pour apprendre', subtitle: 'Fiches, recettes, affiches' },
  { id: 'histoires', emoji: '📚', title: 'Longues histoires', subtitle: 'Du début à la fin' },
];

const N = niveaux('ce1-le'), L = (id, chapter, emoji, title, subtitle, textes, intro, ...lignes) => N(id, chapter, emoji, title, subtitle, lecture(textes), intro, fiche(...lignes));
export const LEVELS = [
  L('qui', 'reperes', '🦊', 'Qui est-ce ?', 'les personnages', T.QUI, 'On allume les lanternes et chacun lit son histoire. Prends ton temps : le texte reste là pendant les questions.', 'Les <b>personnages</b> vivent l\'histoire.', '<b>Qui</b> parle ? <b>Qui</b> agit ?'),
  L('ou', 'reperes', '🗺️', 'Où et quand ?', 'le lieu, le jour, l\'heure', T.OU, 'De petits mots disent <b>où</b> et <b>quand</b> se passe l\'histoire. Ouvre l\'œil !', '<b>Où ?</b> dans la forêt, sur la place', '<b>Quand ?</b> ce soir, à midi, lundi'),

  L('ordre', 'fil', '🧩', 'Dans l\'ordre', 'd\'abord, ensuite, enfin', T.ORDRE, 'Dans une histoire, les choses arrivent l\'une <b>après</b> l\'autre. Quand on te le demande, touche les étapes dans l\'ordre.', '<b>D\'abord</b> ➜ <b>ensuite</b> ➜ <b>enfin</b>'),
  L('titre', 'fil', '🏷️', 'Le bon titre', 'de quoi parle le texte ?', T.TITRES, 'Ces textes ont perdu leur titre ! Un bon titre dit de quoi parle <b>tout</b> le texte.', 'Un petit détail ne fait pas un bon titre.'),

  L('il', 'reprises', '👆', 'Il ou elle ?', 'il, elle, ils, elles', T.IL, 'Pour ne pas répéter un nom, on écrit <b>il</b>, <b>elle</b>, <b>ils</b> ou <b>elles</b>. Retrouve qui c\'est !', 'Lani saute. <b>Elle</b> est contente.', '<b>Elle</b>, c\'est Lani.'),
  L('noms', 'reprises', '🎭', 'Un autre nom', 'la fillette, le petit animal', T.NOMS, 'Un personnage peut être appelé <b>autrement</b>. C\'est toujours le même !', 'Koa rugit. <b>Le tigre</b> a faim.', '<b>Le tigre</b>, c\'est Koa.'),

  L('deviner', 'devine', '🔦', 'Devine !', 'ce que le texte ne dit pas', T.DEVINER, 'Un texte ne dit pas tout. Avec des <b>indices</b>, tu peux deviner le reste.', 'Ali ouvre son parapluie.', 'Tu devines : <b>il pleut</b> !'),
  L('ressentir', 'devine', '💛', 'Ce qu\'il ressent', 'joie, peur, tristesse, colère', T.RESSENTIR, 'Regarde ce que <b>fait</b> le personnage : tu sauras ce qu\'il ressent.', 'Il tremble ➜ <b>il a peur</b>', 'Elle rit ➜ <b>elle est contente</b>'),
  L('mots', 'devine', '🧐', 'Le mot mystère', 'comprendre un mot nouveau', T.INCONNUS, 'Tu ne connais pas un mot ? Lis ce qu\'il y a <b>autour</b> : le texte t\'aide souvent.', 'Il <b>dévore</b> son pain : il avait très faim !', '<b>dévorer</b>, c\'est manger vite.'),

  L('fiches', 'documents', '🦔', 'La fiche', 'trouver où chercher', T.FICHES, 'Dans une fiche, chaque partie a un <b>titre</b>. Il te dit où chercher.', 'Tu cherches ce que mange le lapin ?', 'Va voir <b>« Que mange-t-il ? »</b>.'),
  L('recettes', 'documents', '🥣', 'Recettes et règles', 'suivre les étapes', T.RECETTES, 'Une recette ou une règle du jeu se lit <b>dans l\'ordre</b>.', 'D\'abord : <b>que faut-il ?</b>', 'Ensuite : <b>que faut-il faire ?</b>'),
  L('affiches', 'documents', '📌', 'Affiches et messages', 'trouver une information', T.AFFICHES, 'Pas besoin de tout relire : cherche l\'<b>information</b> utile.', '<b>Où ? Quand ? Qui ? Combien ?</b>'),
  L('genre', 'documents', '🗂️', 'À quoi sert ce texte ?', 'raconter, apprendre, faire', T.GENRE, 'Tous les textes ne servent pas à la même chose.', 'Une histoire <b>raconte</b>.', 'Une fiche <b>apprend</b> des choses vraies.', 'Une recette dit <b>comment faire</b>.', 'Une affiche <b>annonce</b>.'),

  L('histoires', 'histoires', '🌙', 'La grande veillée', 'un mystère, la lune, un bateau', T.HISTOIRES, 'Voici de plus longues histoires. Les questions suivent le texte, <b>du début à la fin</b>.', 'Tu as oublié un détail ? <b>Relis</b>, c\'est permis !'),
];
