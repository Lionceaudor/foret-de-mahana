// Les « mondes » de la forêt : un par matière, chacun avec ses niveaux et ses écrans.
import { LEVELS as HEURE } from './heure/levels.js';
import * as heure from './heure/game.js';
import { LEVELS as ANGLAIS, CHAPTERS as CH_ANGLAIS } from './anglais/levels.js';
import * as anglais from './anglais/game.js';
import { LEVELS as MATHS_CP, CHAPTERS as CH_MATHS_CP } from './cp/maths.js';
import { LEVELS as FRANCAIS_CP, CHAPTERS as CH_FRANCAIS_CP } from './cp/francais.js';
import * as cp from './cp/game.js';
import { LEVELS as VERBES, CHAPTERS as CH_VERBES } from './ce2/verbes.js';
import { LEVELS as PHRASES, CHAPTERS as CH_PHRASES } from './ce2/phrases.js';
import { LEVELS as NOMBRES, CHAPTERS as CH_NOMBRES } from './ce2/nombres.js';
import { LEVELS as TABLES, CHAPTERS as CH_TABLES } from './ce2/tables.js';
import { LEVELS as MONNAIE, CHAPTERS as CH_MONNAIE } from './ce2/monnaie.js';
import { LEVELS as MESURES, CHAPTERS as CH_MESURES } from './ce2/mesures.js';
import { classeOf, isTest } from './store.js';

// color : la couleur du monde, assez foncée pour y écrire en blanc
// classe : les mondes de chaque classe (l'accueil n'affiche que ceux de la classe du joueur)
export const WORLDS = [
  { id: 'maths-cp', classe: 'CP', emoji: '🐞', name: 'La Prairie des Nombres', topic: 'Mathématiques', short: 'Maths', color: '#a86200', open: true, fr: true,
    levels: MATHS_CP, chapters: CH_MATHS_CP, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'francais-cp', classe: 'CP', emoji: '🏡', name: 'La Cabane des Mots', topic: 'Lire et écrire', short: 'Français', color: '#2b72ad', open: true, fr: true,
    levels: FRANCAIS_CP, chapters: CH_FRANCAIS_CP, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'heure', classe: 'CE2', emoji: '🕐', name: 'La Clairière du Temps', topic: "Lire l'heure", color: '#3b7d36', open: true,
    levels: HEURE, lesson: heure.renderLesson, game: heure.renderGame },
  { id: 'anglais', classe: 'CE2', emoji: '🧭', name: 'Le Sentier de la Découverte', topic: 'Anglais', color: '#b4503b', open: true,
    levels: ANGLAIS, chapters: CH_ANGLAIS, lesson: anglais.renderLesson, game: anglais.renderGame },
  { id: 'nombres', classe: 'CE2', emoji: '🏔️', name: 'La Montagne des Nombres', topic: 'Nombres et problèmes', short: 'Nombres', color: '#4a62a8', open: true,
    levels: NOMBRES, chapters: CH_NOMBRES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'tables', classe: 'CE2', emoji: '🍄', name: 'Le Bois des Multiplications', topic: 'Tables de multiplication', short: 'Tables', color: '#a55a0b', open: true,
    levels: TABLES, chapters: CH_TABLES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'monnaie', classe: 'CE2', emoji: '🌰', name: 'Le Marché des Écureuils', topic: 'La monnaie', color: '#b5305f', open: true,
    levels: MONNAIE, chapters: CH_MONNAIE, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'conjugaison', classe: 'CE2', emoji: '🦋', name: 'Le Jardin des Verbes', topic: 'Conjugaison', color: '#8b429c', open: true,
    levels: VERBES, chapters: CH_VERBES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'phrases', classe: 'CE2', emoji: '🐝', name: 'La Ruche des Phrases', topic: 'Grammaire et orthographe', short: 'Orthographe', color: '#806000', open: true,
    levels: PHRASES, chapters: CH_PHRASES, lesson: cp.renderLesson, game: cp.renderGame },
  { id: 'mesures', classe: 'CE2', emoji: '🌊', name: 'La Rivière des Mesures', topic: 'Longueurs, masses, contenances', short: 'Mesures', color: '#1c7582', open: true,
    levels: MESURES, chapters: CH_MESURES, lesson: cp.renderLesson, game: cp.renderGame },
];

// Chaque niveau connaît son monde et le niveau suivant de son chapitre
for (const w of WORLDS.filter((x) => x.open)) {
  w.levels.forEach((l, i) => {
    l.world = w.id;
    if (w.fr) l.fr = true; // consignes lues en français (CP)
    const n = w.levels[i + 1];
    l.next = n && !n.soon && n.chapter === l.chapter ? n : null;
  });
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
