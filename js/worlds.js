// Les « mondes » de la forêt : un par matière, chacun avec ses niveaux et ses écrans.
import { LEVELS as HEURE } from './heure/levels.js';
import * as heure from './heure/game.js';
import { LEVELS as ANGLAIS, CHAPTERS as CH_ANGLAIS } from './anglais/levels.js';
import * as anglais from './anglais/game.js';
import { LEVELS as ANGLAIS_CP, CHAPTERS as CH_ANGLAIS_CP } from './anglais/cp.js';
import { LEVELS as MATHS_CP, CHAPTERS as CH_MATHS_CP } from './cp/maths.js';
import { LEVELS as FRANCAIS_CP, CHAPTERS as CH_FRANCAIS_CP } from './cp/francais.js';
import * as cp from './cp/game.js';
import { LEVELS as VERBES, CHAPTERS as CH_VERBES } from './ce2/verbes.js';
import { LEVELS as PHRASES, CHAPTERS as CH_PHRASES } from './ce2/phrases.js';
import { LEVELS as NOMBRES, CHAPTERS as CH_NOMBRES } from './ce2/nombres.js';
import { LEVELS as TABLES, CHAPTERS as CH_TABLES } from './ce2/tables.js';
import { LEVELS as MONNAIE, CHAPTERS as CH_MONNAIE } from './ce2/monnaie.js';
import { LEVELS as MESURES, CHAPTERS as CH_MESURES } from './ce2/mesures.js';
import { LEVELS as GEOMETRIE, CHAPTERS as CH_GEOMETRIE } from './ce2/geometrie.js';
import { LEVELS as LECTURE, CHAPTERS as CH_LECTURE } from './ce2/lecture.js';
import { LEVELS as VOCABULAIRE, CHAPTERS as CH_VOCABULAIRE } from './ce2/vocabulaire.js';
import { LEVELS as OPERATIONS, CHAPTERS as CH_OPERATIONS } from './ce2/operations.js';
import { LEVELS as DONNEES, CHAPTERS as CH_DONNEES } from './ce2/donnees.js';
import { LEVELS as SCIENCES, CHAPTERS as CH_SCIENCES } from './ce2/sciences.js';
import { LEVELS as SERRE, CHAPTERS as CH_SERRE } from './cp/serre.js';
import { LEVELS as BALLON, CHAPTERS as CH_BALLON } from './cp/ballon.js';
import { LEVELS as COPAINS, CHAPTERS as CH_COPAINS } from './cp/copains.js';
import { LEVELS as HISTOIRE, CHAPTERS as CH_HISTOIRE } from './ce2/histoire.js';
import { LEVELS as GEOGRAPHIE, CHAPTERS as CH_GEOGRAPHIE } from './ce2/geographie.js';
import { LEVELS as CIVIQUE, CHAPTERS as CH_CIVIQUE } from './ce2/civique.js';
import { LEVELS as CROISIERE, CHAPTERS as CH_CROISIERE } from './anglais/croisiere.js';
import { LEVELS as BUS, CHAPTERS as CH_BUS } from './anglais/bus.js';
import { CE1 } from './ce1/mondes.js';
import { classeOf, coffrePret, isTest, save } from './store.js';
import { CATALOG } from './mahana.js';

// Au CP, chaque chapitre dit dans quel monde il est (monde : …)
function mondeCP(id, matiere, emoji, name, topic, color, L, CH) {
  const chapters = CH.filter((c) => c.monde === id);
  return { id, matiere, classe: 'CP', emoji, name, topic, color, open: true, fr: true,
    levels: L.filter((l) => chapters.some((c) => c.id === l.chapter)), chapters, lesson: cp.renderLesson, game: cp.renderGame };
}

// Les onglets de l'accueil : un par matière (couleurs dans style.css, [data-matiere])
export const MATIERES = [['maths', '🔢', 'Maths'], ['francais', '📚', 'Français'], ['anglais', '💂', 'Anglais'], ['decouvrir', '🌍', 'Découvrir']];

// color : la couleur du monde, assez foncée pour écrire avec ; style.css en tire les teintes pastel de sa carte
// classe : les mondes de chaque classe (l'accueil n'affiche que ceux de la classe du joueur)
export const WORLDS = [
  mondeCP('maths-cp', 'maths', '🐞', 'La Prairie des Nombres', 'Les nombres', '#a86200', MATHS_CP, CH_MATHS_CP),
  mondeCP('calcul-cp', 'maths', '🍎', 'Le Verger des Calculs', 'Calculer', '#b5382f', MATHS_CP, CH_MATHS_CP),
  mondeCP('mesures-cp', 'maths', '🥕', 'Le Potager de Mahana', 'Formes, mesures, temps', '#3b7d36', MATHS_CP, CH_MATHS_CP),
  mondeCP('francais-cp', 'francais', '🏡', 'La Cabane des Mots', 'Sons et mots', '#2b72ad', FRANCAIS_CP, CH_FRANCAIS_CP),
  mondeCP('histoires-cp', 'francais', '🪺', 'Le Nid des Histoires', 'Lire et écrire', '#1c7582', FRANCAIS_CP, CH_FRANCAIS_CP),
  mondeCP('malins-cp', 'francais', '🦊', 'Le Terrier des Mots Malins', 'Jouer avec les mots', '#8a4b32', FRANCAIS_CP, CH_FRANCAIS_CP),
  { id: 'anglais-cp', matiere: 'anglais', classe: 'CP', emoji: '🦜', name: "L'Île aux Perroquets", topic: 'Anglais', color: '#a83279', open: true, fr: true,
    levels: ANGLAIS_CP, chapters: CH_ANGLAIS_CP, lesson: cp.renderLesson, game: (root, level, ...a) => (level.game ? anglais : cp).renderGame(root, level, ...a) },
  { id: 'dauphins-cp', matiere: 'anglais', classe: 'CP', emoji: '🐬', name: 'La Croisière des Dauphins', topic: 'Parler anglais', color: '#2f5fa8', open: true, fr: true,
    levels: CROISIERE, chapters: CH_CROISIERE, lesson: cp.renderLesson, game: (root, level, ...a) => (level.game ? anglais : cp).renderGame(root, level, ...a) },
  { id: 'serre-cp', matiere: 'decouvrir', classe: 'CP', emoji: '🐛', name: 'La Serre des Curieux', topic: 'Sciences', color: '#1f6f5c', open: true, fr: true,
    levels: SERRE, chapters: CH_SERRE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'ballon-cp', matiere: 'decouvrir', classe: 'CP', emoji: '🎈', name: 'Le Grand Ballon', topic: 'Le temps et la Terre', color: '#a63d2f', open: true, fr: true,
    levels: BALLON, chapters: CH_BALLON, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'copains-cp', matiere: 'decouvrir', classe: 'CP', emoji: '🤝', name: 'La Cour des Copains', topic: 'Vivre ensemble', color: '#6b4397', open: true, fr: true,
    levels: COPAINS, chapters: CH_COPAINS, lesson: cp.renderLesson, game: cp.renderGame },
  ...CE1.map((w) => ({ classe: 'CE1', open: true, lesson: cp.renderLesson, game: cp.renderGame, ...w })),
  { id: 'heure', matiere: 'maths', classe: 'CE2', emoji: '🕐', name: 'La Clairière du Temps', topic: "Lire l'heure", color: '#3b7d36', open: true,
    levels: HEURE, lesson: heure.renderLesson, game: heure.renderGame },
  { id: 'anglais', matiere: 'anglais', classe: 'CE2', emoji: '🧭', name: 'Le Sentier de la Découverte', topic: 'Anglais', color: '#b4503b', open: true,
    levels: ANGLAIS, chapters: CH_ANGLAIS, lesson: anglais.renderLesson, game: anglais.renderGame },
  { id: 'bus', matiere: 'anglais', classe: 'CE2', emoji: '🎡', name: 'Le Bus Rouge', topic: 'Parler anglais', color: '#b0262f', open: true,
    levels: BUS, chapters: CH_BUS, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'nombres', matiere: 'maths', classe: 'CE2', emoji: '🏔️', name: 'La Montagne des Nombres', topic: 'Nombres et problèmes', short: 'Nombres', color: '#4a62a8', open: true,
    levels: NOMBRES, chapters: CH_NOMBRES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'tables', matiere: 'maths', classe: 'CE2', emoji: '🍄', name: 'Le Bois des Multiplications', topic: 'Tables de multiplication', short: 'Tables', color: '#a55a0b', open: true,
    levels: TABLES, chapters: CH_TABLES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'operations', matiere: 'maths', classe: 'CE2', emoji: '💦', name: 'La Cascade des Opérations', topic: 'Multiplier et diviser', short: 'Opérations', color: '#0d5f86', open: true,
    levels: OPERATIONS, chapters: CH_OPERATIONS, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'donnees', matiere: 'maths', classe: 'CE2', emoji: '🔭', name: 'L\'Observatoire des Chouettes', topic: 'Tableaux et diagrammes', short: 'Tableaux', color: '#5a4c9c', open: true,
    levels: DONNEES, chapters: CH_DONNEES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'monnaie', matiere: 'maths', classe: 'CE2', emoji: '🌰', name: 'Le Marché des Écureuils', topic: 'La monnaie', color: '#b5305f', open: true,
    levels: MONNAIE, chapters: CH_MONNAIE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'conjugaison', matiere: 'francais', classe: 'CE2', emoji: '🦋', name: 'Le Jardin des Verbes', topic: 'Conjugaison', color: '#8b429c', open: true,
    levels: VERBES, chapters: CH_VERBES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'phrases', matiere: 'francais', classe: 'CE2', emoji: '🐝', name: 'La Ruche des Phrases', topic: 'Grammaire et orthographe', short: 'Orthographe', color: '#806000', open: true,
    levels: PHRASES, chapters: CH_PHRASES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'mesures', matiere: 'maths', classe: 'CE2', emoji: '🌊', name: 'La Rivière des Mesures', topic: 'Longueurs, masses, contenances', short: 'Mesures', color: '#1c7582', open: true,
    levels: MESURES, chapters: CH_MESURES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'geometrie', matiere: 'maths', classe: 'CE2', emoji: '🦫', name: 'Le Chantier des Castors', topic: 'Géométrie', color: '#76503a', open: true,
    levels: GEOMETRIE, chapters: CH_GEOMETRIE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'lecture', matiere: 'francais', classe: 'CE2', emoji: '🏮', name: 'La Veillée des Lucioles', topic: 'Lire et comprendre', short: 'Lecture', color: '#2f4289', open: true,
    levels: LECTURE, chapters: CH_LECTURE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'vocabulaire', matiere: 'francais', classe: 'CE2', emoji: '🦎', name: "L'Atelier du Caméléon", topic: 'Le sens des mots', short: 'Vocabulaire', color: '#0b7a5c', open: true,
    levels: VOCABULAIRE, chapters: CH_VOCABULAIRE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'mare', matiere: 'decouvrir', classe: 'CE2', emoji: '🐸', name: 'La Mare aux Découvertes', topic: 'Sciences', color: '#4f7416', open: true,
    levels: SCIENCES, chapters: CH_SCIENCES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'histoire', matiere: 'decouvrir', classe: 'CE2', emoji: '🦣', name: 'La Caverne aux Souvenirs', topic: 'Histoire', color: '#7a4a1e', open: true,
    levels: HISTOIRE, chapters: CH_HISTOIRE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'geographie', matiere: 'decouvrir', classe: 'CE2', emoji: '🗺️', name: 'Le Voyage des Cigognes', topic: 'Géographie', color: '#1d6487', open: true,
    levels: GEOGRAPHIE, chapters: CH_GEOGRAPHIE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'civique', matiere: 'decouvrir', classe: 'CE2', emoji: '🏘️', name: 'La Place du Village', topic: 'Vivre ensemble', color: '#2f4f93', open: true,
    levels: CIVIQUE, chapters: CH_CIVIQUE, lesson: cp.renderLesson, game: cp.renderGame },
];

// Chaque niveau connaît son monde, le niveau suivant et le coffre de son chapitre
for (const w of WORLDS.filter((x) => x.open)) {
  w.levels.forEach((l, i) => {
    l.world = w.id;
    l.matiere = w.matiere;
    l.classe = w.classe;
    if (w.fr) l.fr = true; // consignes lues en français (CP)
    const n = w.levels[i + 1];
    l.next = n && !n.soon && n.chapter === l.chapter ? n : null;
  });
  // Un coffre par chapitre (un seul pour un monde sans chapitres), dans l'ordre des chapitres
  w.coffres = (w.chapters || [{}]).map((c) => ({ id: c.id ? `${w.id}/${c.id}` : w.id, levels: w.levels.filter((l) => l.chapter === c.id) }));
  w.coffres.forEach((c) => c.levels.forEach((l) => { l.coffre = c; }));
}

export const worldsFor = (p) => WORLDS.filter((w) => w.classe === classeOf(p));

export const world = (id) => WORLDS.find((w) => w.id === id && w.open);

export function findLevel(id) {
  for (const w of WORLDS.filter((x) => x.open)) {
    const level = w.levels.find((l) => l.id === id && !l.soon);
    if (level) return { w, level };
  }
  return null;
}

// Ouvre un coffre : des pièces (plus au CP, qui a moins de niveaux), et avec le dernier coffre du monde, son objet trésor
export function ouvrirCoffre(p, w, c) {
  if (!coffrePret(p, c)) return null;
  const coins = w.classe === 'CP' ? 100 : 50;
  p.coffres.push(c.id);
  p.coins += coins;
  const tresor = w.coffres.every((x) => p.coffres.includes(x.id)) && CATALOG.find((a) => a.monde === w.id && !p.owned.includes(a.id));
  if (tresor) p.owned.push(tresor.id);
  save();
  return { coins, tresor };
}

// Un niveau est ouvert si c'est le premier de son chapitre, ou si le précédent a au moins une étoile
export function isUnlocked(w, i, stars) {
  const l = w.levels[i], prev = w.levels[i - 1];
  if (l.soon) return false;
  if (isTest()) return true;
  if (!prev || prev.chapter !== l.chapter) return true;
  return stars(prev.id) > 0;
}

// Le niveau à jouer dans un monde : le dernier commencé ou celui qui le suit, sinon le premier pas encore réussi,
// sinon le premier sans ses 3 étoiles (rien si tout est gagné)
export function levelToPlay(w, stars, last) {
  const open = w.levels.filter((l, i) => isUnlocked(w, i, stars));
  const l = open.find((x) => x.id === last);
  return [l, l?.next, ...open].find((x) => x && !stars(x.id)) || open.find((x) => stars(x.id) < 3);
}
