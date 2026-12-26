// Les mondes du CE1, dans l'ordre de l'accueil. worlds.js y ajoute ce qu'ils ont en commun, badges.js et amis.js les relisent.
// Comme au CE2, l'enfant lit seul : pas de voix, sauf en anglais.
import * as nombres from './nombres.js';
import * as calcul from './calcul.js';
import * as tables from './tables.js';
import * as problemes from './problemes.js';
import * as fractions from './fractions.js';
import * as mesures from './mesures.js';
import * as temps from './temps.js';
import * as monnaie from './monnaie.js';
import * as geometrie from './geometrie.js';
import * as sons from './sons.js';
import * as grammaire from './grammaire.js';
import * as verbes from './verbes.js';
import * as lecture from './lecture.js';
import * as mots from './mots.js';
import * as anglais from './anglais.js';
import * as sciences from './sciences.js';
import * as temps_espace from './temps-espace.js';
import * as civique from './civique.js';

const monde = (id, matiere, emoji, name, topic, short, color, { LEVELS, CHAPTERS }) => ({ id, matiere, emoji, name, topic, short, color, levels: LEVELS, chapters: CHAPTERS });

export const CE1 = [
  monde('nombres-ce1', 'maths', '⚓', 'Le Port des Centaines', 'Les nombres jusqu\'à 1\u00a0000', 'Nombres', '#1f5f8f', nombres),
  monde('calcul-ce1', 'maths', '🌾', 'Le Moulin des Calculs', 'Calculer vite et bien', 'Calcul', '#96590a', calcul),
  monde('tables-ce1', 'maths', '🐔', 'La Ferme des Fois', 'Multiplier, les tables', 'Multiplier', '#a8401f', tables),
  monde('problemes-ce1', 'maths', '🕵️', 'L\'Agence des Enquêtes', 'Problèmes et graphiques', 'Problèmes', '#5a3f8f', problemes),
  monde('fractions-ce1', 'maths', '🍕', 'La Pizzeria de Momo', 'Les fractions', 'Fractions', '#a8321f', fractions),
  monde('mesures-ce1', 'maths', '📏', 'Le Gué des Mesures', 'Longueurs et masses', 'Mesures', '#1c6572', mesures),
  monde('temps-ce1', 'maths', '⏰', 'La Clairière des Heures', 'L\'heure et les durées', 'L\'heure', '#3b6d2f', temps),
  monde('monnaie-ce1', 'maths', '🪙', 'Le Petit Marché', 'Les euros et les centimes', 'Monnaie', '#8a4b12', monnaie),
  monde('geometrie-ce1', 'maths', '📐', 'L\'Atelier des Castors', 'Figures, solides et déplacements', 'Géométrie', '#7a4a1c', geometrie),
  monde('sons-ce1', 'francais', '🐝', 'La Ruche des Sons', 'Les sons, les lettres et les mots', 'Orthographe', '#8a5200', sons),
  monde('grammaire-ce1', 'francais', '💬', 'La Cascade des Phrases', 'Phrases, noms, verbes et accords', 'Grammaire', '#1f5f86', grammaire),
  monde('verbes-ce1', 'francais', '🌱', 'Le Verger des Verbes', 'Présent, futur, imparfait, passé composé', 'Conjugaison', '#2f6b3a', verbes),
  monde('lecture-ce1', 'francais', '🏮', 'Les Lanternes du Soir', 'Lire et comprendre', 'Lecture', '#6b4a12', lecture),
  monde('mots-ce1', 'francais', '🎨', 'La Palette des Mots', 'Le sens des mots', 'Vocabulaire', '#1f6b57', mots),
  monde('anglais-ce1', 'anglais', '🚕', 'Le Taxi Noir', 'Écouter et parler anglais', 'Anglais', '#26365f', anglais),
  monde('sciences-ce1', 'decouvrir', '🐸', 'Le Ruisseau Curieux', 'Les animaux, le corps, l\'eau, les objets', 'Sciences', '#1f6b5e', sciences),
  monde('temps-espace-ce1', 'decouvrir', '🗺️', 'Le Carnet des Cigognes', 'Le temps, le quartier et la Terre', 'Temps et espace', '#1d6487', temps_espace),
  monde('civique-ce1', 'decouvrir', '🏡', 'La Rue des Voisins', 'Vivre ensemble, la République', 'Vivre ensemble', '#2f4f93', civique),
];
