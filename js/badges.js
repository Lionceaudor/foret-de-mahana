// Badges : on récompense autant la persévérance que la réussite.
import { LEVELS } from './heure/levels.js';
import { LEVELS as ANGLAIS, CHAPTERS } from './anglais/levels.js';
import { LEVELS as MATHS_CP, CHAPTERS as CH_MATHS } from './cp/maths.js';
import { LEVELS as FRANCAIS_CP, CHAPTERS as CH_FRANCAIS } from './cp/francais.js';
import { LEVELS as ANGLAIS_CP, CHAPTERS as CH_ANGLAIS_CP } from './anglais/cp.js';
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
import { findItem } from './mahana.js';
import { classeOf } from './store.js';

const allDone = (p, L) => L.every((l) => p.levels[l.id]?.stars);
const chapterDone = (p, L, CH) => CH.some((c) => allDone(p, L.filter((l) => l.chapter === c.id)));
// Un monde où tous les niveaux ont leurs 3 étoiles (l.world est posé par worlds.js)
// Une fonction : operations.js, donnees.js, bus.js, croisiere.js, serre.js, sciences.js, histoire.js, geographie.js, civique.js, ballon.js et copains.js utilisent les amis, et amis.js importe ce fichier-ci
const tous = () => [...LEVELS, ...ANGLAIS, ...MATHS_CP, ...FRANCAIS_CP, ...ANGLAIS_CP, ...VERBES, ...PHRASES, ...NOMBRES, ...TABLES, ...MONNAIE, ...MESURES, ...GEOMETRIE, ...LECTURE, ...VOCABULAIRE, ...OPERATIONS, ...DONNEES, ...BUS, ...CROISIERE, ...SCIENCES, ...SERRE, ...HISTOIRE, ...GEOGRAPHIE, ...CIVIQUE, ...BALLON, ...COPAINS, ...CE1.flatMap((w) => w.levels)];
const mondeEnOr = (p) => [...new Set(tous().map((l) => l.world))].some((w) => tous().filter((l) => l.world === w).every((l) => p.levels[l.id]?.stars >= 3));
// CE1 : un badge par monde, pour un premier chapitre fini
const badgeCE1 = (monde, id, emoji, name, nom) => ({ id, classe: 'CE1', emoji, name, desc: `Finir un chapitre ${nom}`, test: (p) => { const w = CE1.find((x) => x.id === monde); return chapterDone(p, w.levels, w.chapters); } });
const bought = (p) => p.owned.filter((id) => (findItem(id)?.price || 0) > 0);

export const BADGES = [
  { id: 'premier-pas', emoji: '🌱', name: 'Première pousse', desc: 'Terminer un premier niveau', test: (p) => Object.keys(p.levels).length >= 1 },
  { id: 'eleve-lucas', classe: 'CE2', emoji: '📺', name: 'Élève de Maître Lucas', desc: 'Regarder une vidéo de Maître Lucas', test: (p) => p.stats.videos >= 1 },
  { id: 'courage', emoji: '💪', name: 'Courage de panda', desc: 'Retrouver la bonne réponse après une erreur, 10 fois', test: (p) => p.stats.recovered >= 10 },
  { id: 'sans-faute', emoji: '🌟', name: 'Sans faute !', desc: 'Finir un niveau sans aucune erreur', test: (p) => p.stats.perfect >= 1 },
  { id: 'triple', emoji: '⭐', name: 'Triple étoile', desc: 'Gagner 3 étoiles à un niveau', test: (p) => Object.values(p.levels).some((l) => l.stars >= 3) },
  { id: 'bambou-50', emoji: '🎋', name: 'Forêt de bonnes réponses', desc: '50 bonnes réponses', test: (p) => p.stats.correct >= 50 },
  { id: 'bambou-200', emoji: '🌳', name: 'Grande forêt', desc: '200 bonnes réponses', test: (p) => p.stats.correct >= 200 },
  { id: 'bambou-1000', emoji: '🌴', name: 'Jungle géante', desc: '1 000 bonnes réponses', test: (p) => p.stats.correct >= 1000 },
  { id: 'detective', emoji: '🔍', name: 'Détective', desc: 'Corriger 10 erreurs dans « Revoir mes erreurs »', test: (p) => p.stats.fixed >= 10 },
  { id: 'reparateur', emoji: '🔧', name: 'Grand réparateur', desc: 'Corriger 50 erreurs dans « Revoir mes erreurs »', test: (p) => p.stats.fixed >= 50 },
  { id: 'campeur', emoji: '🏕️', name: 'Ami de la forêt', desc: 'Jouer 30 jours différents', test: (p) => p.days.length >= 30 },
  { id: 'monde-en-or', emoji: '👑', name: 'Monde en or', desc: "Avoir 3 étoiles à tous les niveaux d'un monde", test: mondeEnOr },
  { id: 'styliste', emoji: '🎀', name: 'Styliste', desc: 'Offrir un accessoire à Mahana', test: (p) => bought(p).length >= 1 },
  // classe : badge propre à une classe (les autres sont pour tout le monde)
  { id: 'maitre-temps', classe: 'CE2', emoji: '🕐', name: 'Maître du temps', desc: "Finir tous les niveaux de l'heure", test: (p) => LEVELS.filter((l) => !l.soon).every((l) => p.levels[l.id]?.stars) },
  { id: 'explorateur', classe: 'CE2', emoji: '🧭', name: 'Petit explorateur', desc: "Finir un chapitre d'anglais", test: (p) => CHAPTERS.some((c) => ANGLAIS.filter((l) => l.chapter === c.id).every((l) => p.levels[l.id]?.stars)) },
  { id: 'globe-trotteur', classe: 'CE2', emoji: '🇬🇧', name: 'Globe-trotteur', desc: "Finir tous les chapitres d'anglais", test: (p) => ANGLAIS.every((l) => p.levels[l.id]?.stars) },
  { id: 'main-verte', classe: 'CE2', emoji: '🌼', name: 'Main verte', desc: 'Finir un chapitre du Jardin des Verbes', test: (p) => chapterDone(p, VERBES, CH_VERBES) },
  { id: 'pot-de-miel', classe: 'CE2', emoji: '🍯', name: 'Pot de miel', desc: 'Finir un chapitre de la Ruche des Phrases', test: (p) => chapterDone(p, PHRASES, CH_PHRASES) },
  { id: 'alpiniste', classe: 'CE2', emoji: '🏔️', name: 'Alpiniste', desc: 'Finir un chapitre de la Montagne des Nombres', test: (p) => chapterDone(p, NOMBRES, CH_NOMBRES) },
  { id: 'panier-champignons', classe: 'CE2', emoji: '🍄', name: 'Panier de champignons', desc: 'Finir un chapitre du Bois des Multiplications', test: (p) => chapterDone(p, TABLES, CH_TABLES) },
  { id: 'petit-marchand', classe: 'CE2', emoji: '🧺', name: 'Petit marchand', desc: 'Finir un chapitre du Marché des Écureuils', test: (p) => chapterDone(p, MONNAIE, CH_MONNAIE) },
  { id: 'gardien-riviere', classe: 'CE2', emoji: '💧', name: 'Gardien de la rivière', desc: 'Finir un chapitre de la Rivière des Mesures', test: (p) => chapterDone(p, MESURES, CH_MESURES) },
  { id: 'petit-castor', classe: 'CE2', emoji: '🦫', name: 'Petit castor', desc: 'Finir un chapitre du Chantier des Castors', test: (p) => chapterDone(p, GEOMETRIE, CH_GEOMETRIE) },
  { id: 'porte-lanterne', classe: 'CE2', emoji: '🏮', name: 'Porte-lanterne', desc: 'Finir un chapitre de la Veillée des Lucioles', test: (p) => chapterDone(p, LECTURE, CH_LECTURE) },
  { id: 'cameleon', classe: 'CE2', emoji: '🦎', name: 'Drôle de caméléon', desc: 'Finir un chapitre de l\'Atelier du Caméléon', test: (p) => chapterDone(p, VOCABULAIRE, CH_VOCABULAIRE) },
  { id: 'beau-plongeon', classe: 'CE2', emoji: '💦', name: 'Beau plongeon', desc: 'Finir un chapitre de la Cascade des Opérations', test: (p) => chapterDone(p, OPERATIONS, CH_OPERATIONS) },
  { id: 'oeil-de-chouette', classe: 'CE2', emoji: '🔭', name: 'Œil de chouette', desc: 'Finir un chapitre de l\'Observatoire des Chouettes', test: (p) => chapterDone(p, DONNEES, CH_DONNEES) },
  { id: 'en-voiture', classe: 'CE2', emoji: '🎡', name: 'En voiture !', desc: 'Finir un chapitre du Bus Rouge', test: (p) => chapterDone(p, BUS, CH_BUS) },
  { id: 'petit-savant', classe: 'CE2', emoji: '🐸', name: 'Petit savant', desc: 'Finir un chapitre de la Mare aux Découvertes', test: (p) => chapterDone(p, SCIENCES, CH_SCIENCES) },
  { id: 'voyageur-du-temps', classe: 'CE2', emoji: '🦣', name: 'Voyageur du temps', desc: 'Finir un chapitre de la Caverne aux Souvenirs', test: (p) => chapterDone(p, HISTOIRE, CH_HISTOIRE) },
  { id: 'grand-voyageur', classe: 'CE2', emoji: '🗺️', name: 'Grand voyageur', desc: 'Finir un chapitre du Voyage des Cigognes', test: (p) => chapterDone(p, GEOGRAPHIE, CH_GEOGRAPHIE) },
  { id: 'bon-voisin', classe: 'CE2', emoji: '🗳️', name: 'Voix du village', desc: 'Finir un chapitre de La Place du Village', test: (p) => chapterDone(p, CIVIQUE, CH_CIVIQUE) },
  badgeCE1('nombres-ce1', 'bon-matelot', '⚓', 'Bon matelot', 'du Port des Centaines'),
  badgeCE1('calcul-ce1', 'bon-meunier', '🌾', 'Bonne meunière', 'du Moulin des Calculs'),
  badgeCE1('tables-ce1', 'bonne-fermiere', '🐔', 'Bonne fermière', 'de la Ferme des Fois'),
  badgeCE1('problemes-ce1', 'fin-limier', '🕵️', 'Fine détective', 'de l\'Agence des Enquêtes'),
  badgeCE1('fractions-ce1', 'pizzaiola', '🍕', 'Pizzaïola', 'de la Pizzeria de Momo'),
  badgeCE1('mesures-ce1', 'bon-metre', '📏', 'L\'œil du mètre', 'du Gué des Mesures'),
  badgeCE1('temps-ce1', 'lever-tot', '⏰', 'Bien à l\'heure', 'de la Clairière des Heures'),
  badgeCE1('monnaie-ce1', 'petit-marchand', '🪙', 'As du marché', 'du Petit Marché'),
  badgeCE1('geometrie-ce1', 'bon-batisseur', '📐', 'Bon bâtisseur', 'de l\'Atelier des Castors'),
  badgeCE1('sons-ce1', 'ouvriere-sons', '🐝', 'As des mots', 'de la Ruche des Sons'),
  badgeCE1('grammaire-ce1', 'maitre-phrases', '💬', 'As des phrases', 'de la Cascade des Phrases'),
  badgeCE1('verbes-ce1', 'jardinier-verbes', '🌱', 'As des verbes', 'du Verger des Verbes'),
  badgeCE1('lecture-ce1', 'lanternes', '🏮', 'Gardien des lanternes', 'des Lanternes du Soir'),
  badgeCE1('mots-ce1', 'palette', '🎨', 'Peintre des mots', 'de la Palette des Mots'),
  badgeCE1('anglais-ce1', 'taxi-noir', '🚕', 'Chauffeur de taxi', 'du Taxi Noir'),
  badgeCE1('sciences-ce1', 'ruisseau', '🐸', 'Petit savant', 'du Ruisseau Curieux'),
  badgeCE1('temps-espace-ce1', 'carnet', '🗺️', 'Grand voyageur', 'du Carnet des Cigognes'),
  badgeCE1('civique-ce1', 'voisins', '🏡', 'Cœur du quartier', 'de la Rue des Voisins'),
  { id: 'as-des-nombres', classe: 'CP', emoji: '🐞', name: 'As des nombres', desc: 'Finir un chapitre de maths', test: (p) => chapterDone(p, MATHS_CP, CH_MATHS) },
  { id: 'petit-lecteur', classe: 'CP', emoji: '📖', name: 'Petit lecteur', desc: 'Finir un chapitre de français', test: (p) => chapterDone(p, FRANCAIS_CP, CH_FRANCAIS) },
  { id: 'petit-perroquet', classe: 'CP', emoji: '🦜', name: 'Petit perroquet', desc: "Finir un chapitre d'anglais", test: (p) => chapterDone(p, ANGLAIS_CP, CH_ANGLAIS_CP) },
  { id: 'beau-voyage', classe: 'CP', emoji: '🐬', name: 'Beau voyage', desc: 'Finir un chapitre de la Croisière des Dauphins', test: (p) => chapterDone(p, CROISIERE, CH_CROISIERE) },
  { id: 'petit-curieux', classe: 'CP', emoji: '🐛', name: 'Petit curieux', desc: 'Finir un chapitre de la Serre des Curieux', test: (p) => chapterDone(p, SERRE, CH_SERRE) },
  { id: 'tete-en-l-air', classe: 'CP', emoji: '🎈', name: 'Tête en l\'air', desc: 'Finir un chapitre du Grand Ballon', test: (p) => chapterDone(p, BALLON, CH_BALLON) },
  { id: 'coeur-d-or', classe: 'CP', emoji: '💛', name: 'Cœur d\'or', desc: 'Finir un chapitre de La Cour des Copains', test: (p) => chapterDone(p, COPAINS, CH_COPAINS) },
  { id: 'grand-du-cp', classe: 'CP', emoji: '🎒', name: 'Grand du CP', desc: 'Finir tous les mondes du CP', test: (p) => allDone(p, [...MATHS_CP, ...FRANCAIS_CP, ...ANGLAIS_CP, ...CROISIERE, ...SERRE, ...BALLON, ...COPAINS]) },
];

// Les badges proposés au joueur : ceux de tout le monde et ceux de sa classe
export const badgesFor = (p) => BADGES.filter((b) => !b.classe || b.classe === classeOf(p));

// Renvoie les badges nouvellement gagnés (et les enregistre)
export function checkBadges(p) {
  const fresh = badgesFor(p).filter((b) => !p.badges.includes(b.id) && b.test(p));
  fresh.forEach((b) => p.badges.push(b.id));
  return fresh;
}
