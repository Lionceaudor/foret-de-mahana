// La Palette des Mots (CE1) : ranger les mots, en fabriquer, trouver leur famille, leur sens et la bonne façon de parler.
// D'après le programme de français du cycle 2 (2024). Les questions viennent de l'Atelier du Caméléon (js/ce2/vocabulaire.js).
import { pick, shuffle } from '../cp/pics.js';
import { DICO, SUFFIXES } from '../ce2/mots.js';
import * as V from '../ce2/vocabulaire.js';
import { fiche, niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'ranger', emoji: '🗂️', title: 'Ranger les mots', subtitle: 'Étiquettes et dictionnaire' },
  { id: 'fabriquer', emoji: '🎨', title: 'Fabriquer des mots', subtitle: 'Un morceau devant, un morceau derrière' },
  { id: 'familles', emoji: '🌳', title: 'La famille du mot', subtitle: 'Neige, neiger, enneigé' },
  { id: 'pareil', emoji: '⚖️', title: 'Pareil ou contraire', subtitle: 'Et du plus faible au plus fort' },
  { id: 'image', emoji: '🎭', title: 'Vrai ou en image', subtitle: 'Des mots qui font rêver' },
  { id: 'parler', emoji: '🗣️', title: 'À qui je parle ?', subtitle: 'Les bons mots pour chacun' },
];

// ---------- Ranger les mots ----------

// [le mot général, trois faux, des mots précis] ; deux listes n'ont aucun mot en commun
const ETIQUETTES = [
  ['les fruits', ['les légumes', 'les arbres', 'les gâteaux'], ['pomme', 'poire', 'fraise', 'cerise']],
  ['les légumes', ['les fruits', 'les fleurs', 'les insectes'], ['carotte', 'poireau', 'navet', 'radis']],
  ['les fleurs', ['les fruits', 'les couleurs', 'les parfums'], ['rose', 'tulipe', 'marguerite', 'coquelicot']],
  ['les outils', ['les jouets', 'les meubles', 'les armes'], ['marteau', 'scie', 'tournevis', 'pince']],
  ['les vêtements', ['les tissus', 'les bijoux', 'les jouets'], ['pull', 'robe', 'pantalon', 'chemise']],
  ['les métiers', ['les sports', 'les outils', 'les magasins'], ['boulanger', 'pompier', 'maçon', 'facteur']],
  ['les oiseaux', ['les insectes', 'les poissons', 'les plumes'], ['merle', 'pigeon', 'hibou', 'canard']],
  ['les poissons', ['les oiseaux', 'les bateaux', 'les coquillages'], ['truite', 'sardine', 'requin', 'thon']],
  ['les insectes', ['les oiseaux', 'les fleurs', 'les poissons'], ['mouche', 'abeille', 'fourmi', 'moustique']],
  ['les meubles', ['les vêtements', 'les maisons', 'les outils'], ['table', 'chaise', 'armoire', 'lit']],
  ['les instruments', ['les jouets', 'les chansons', 'les outils'], ['piano', 'guitare', 'tambour', 'flûte']],
  ['les jeux', ['les sports', 'les métiers', 'les livres'], ['dominos', 'billes', 'cartes', 'marelle']],
];
// Une seule couleur : deux fois les mêmes mots, c'est la même question, et la manche n'en garde qu'une
const unie = (q) => ({ ...q, stage: q.stage.replace(/--gagne:#\w+/, '--gagne:#ffcf4a') });
function intrus([general, , mots]) {
  const [autre, , ailleurs] = pick(ETIQUETTES.filter(([x]) => x !== general)), des = (x) => x.replace('les ', 'des '), trois = shuffle(mots).slice(0, 3), ok = pick(ailleurs);
  return unie(V.question('Trouve l\'intrus.', '<p class="enonce">Trois mots vont ensemble. Lequel est de trop ?</p>', { ...V.choix(ok, trois), variante: [ok, ...trois].join(),
    hint: (x) => ({ html: `<b>${V.majuscule(x)}</b> va avec deux autres mots : ce sont ${des(general)}.` }), good: { html: `<b>${V.majuscule(ok)}</b> est l'intrus : il va avec ${autre}. Les autres sont ${des(general)}.` } }));
}

const ALPHABET = 'abeille ami arbre avion balle bleu bol brebis cadeau cerise chat citron clown cube dent domino drap fée fil fleur four frite gare glace gomme grue huile jardin jupe kiwi lapin lion loup lune maman miel moto mur nid nuage olive ours panda phare pirate plume poule prune puits radis rose rue sable singe soleil sucre table tigre tortue train vache violon wagon zèbre zoo'.split(' ');
const sansAccent = (x) => x.normalize('NFD').replace(/[^a-z]/g, '');
const ranger = V.enEchelle('Range ces mots dans l\'ordre de l\'alphabet.', ['le premier', 'le deuxième', 'le troisième'],
  'Regarde la première lettre. Laquelle vient d\'abord dans l\'alphabet ?', (x) => `« ${V.majuscule(x)} » est rangé. Regarde les <b>premières lettres</b> des deux mots qui restent. Si ce sont les mêmes, regarde les <b>deuxièmes</b>.`,
  (m) => `<b>${V.majuscule(m.join(', '))}</b> : c'est l'ordre du dictionnaire.`);
function alphabet() { // trois premières lettres différentes, ou une seule première lettre et trois deuxièmes lettres différentes
  const memes = Math.random() < 0.4, un = pick(ALPHABET), cle = (x) => sansAccent(x)[memes ? 1 : 0], mots = [un];
  for (const x of shuffle(ALPHABET)) if (mots.length < 3 && (!memes || x[0] === un[0]) && !mots.some((m) => cle(m) === cle(x))) mots.push(x);
  return mots.length < 3 ? alphabet() : unie(ranger(mots.sort((a, b) => a.localeCompare(b, 'fr'))));
}

const SENS = ['glace', 'pièce', 'bouton', 'note', 'queue', 'feuille', 'clé'];

// ---------- Fabriquer des mots ----------

const CONTRAIRES = Object.entries({ in: 'visible connu juste utile complet habité attendu', mal: 'heureux chance propre honnête adroit', im: 'possible patient mobile prudent parfait' }).flatMap(([bout, mots]) => mots.split(' ').map((x) => [bout, x]));
const VERBES = [
  ['re', 'lire', 'lire encore une fois'], ['re', 'faire', 'faire encore une fois'], ['re', 'dire', 'dire encore une fois'], ['re', 'partir', 'partir encore une fois'], ['re', 'compter', 'compter encore une fois'], ['re', 'dessiner', 'dessiner encore une fois'],
  ['dé', 'plier', 'ouvrir une feuille pliée'], ['dé', 'coller', 'enlever ce qui est collé'], ['dé', 'brancher', 'retirer la prise'], ['dé', 'charger', 'vider un camion'], ['dé', 'ranger', 'mettre en désordre'], ['dé', 'coiffer', 'mettre les cheveux en désordre'], ['dé', 'boucher', 'enlever le bouchon'],
];
const FINS = SUFFIXES.flatMap((s) => s.mots.filter(([mot]) => 'dent fleur violon jardin chocolat abricot chant ski maison camion chanson ours chat danger peur vent lente douce rapide'.split(' ').includes(mot)).map((x) => [...x, s]));
// [le début, la suite, le bon sens, trois faux]
const MORCEAUX = [
  ['para', 'pluie', 'ce qui protège de la pluie', 'une petite pluie', 'une pluie très forte', 'un nuage gris'],
  ['para', 'sol', 'ce qui protège du soleil', 'un tapis pour le sol', 'un petit soleil', 'une plante du jardin'],
  ['para', 'tonnerre', 'ce qui protège de la foudre', 'un gros bruit', 'un instrument de musique', 'un ciel bleu'],
  ['multi', 'colore', 'qui a plusieurs couleurs', 'tout blanc', 'qui n\'a pas de couleur', 'qui a perdu sa couleur'],
  ['anti', 'vol', 'ce qui arrête les voleurs', 'un avion très rapide', 'un oiseau qui vole', 'un long voyage'],
  ['anti', 'moustique', 'qui éloigne les moustiques', 'qui attire les moustiques', 'un très gros moustique', 'deux moustiques'],
  ['in', 'cassable', 'qu\'on ne peut pas casser', 'très fragile', 'déjà cassé', 'qu\'on casse encore'],
  ['in', 'visible', 'qu\'on ne voit pas', 'qu\'on voit de loin', 'qu\'on voit deux fois', 'très brillant'],
  ['in', 'connu', 'qu\'on ne connaît pas', 'qu\'on connaît bien', 'que tout le monde aime', 'qu\'on a reconnu'],
  ['im', 'mobile', 'qui ne bouge pas', 'qui bouge vite', 'qui bouge encore', 'qui tombe'],
  ['im', 'mangeable', 'qu\'on ne peut pas manger', 'très bon', 'qu\'on mange souvent', 'déjà mangé'],
  ['re', 'partir', 'partir encore une fois', 'ne jamais partir', 'arriver', 'partir très vite'],
  ['dé', 'congeler', 'ne plus être gelé', 'geler encore', 'devenir très froid', 'manger une glace'],
  ['mal', 'poli', 'qui n\'est pas poli', 'très poli', 'qui dit merci', 'toujours poli'],
];

// ---------- La famille du mot ----------

const FAMILLES = [
  { tete: 'neige', rac: 'neig', mots: ['neiger', 'enneigé', 'déneiger', 'neigeux'], intrus: { nager: 'c\'est avancer dans l\'eau', 'ménage': 'c\'est le nettoyage de la maison' } },
  { tete: 'jardin', rac: 'jardin', mots: ['jardinier', 'jardiner', 'jardinage', 'jardinerie'], intrus: { jambon: 'vient du cochon', jaune: 'c\'est une couleur' } },
  { tete: 'poisson', rac: 'poisson', mots: ['poissonnier', 'poissonnerie', 'poissonneux', 'poissonnière'], intrus: { poison: 'c\'est une chose dangereuse à avaler', boisson: 'vient de « boire »' } },
  { tete: 'feuille', rac: 'feuill', mots: ['feuillage', 'feuilleter', 'feuillu', 'effeuiller'], intrus: { fauteuil: 'sert à s\'asseoir', fouiller: 'c\'est chercher partout' } },
  { tete: 'coiffer', rac: 'coiff', mots: ['coiffeur', 'coiffeuse', 'coiffure', 'décoiffer'], intrus: { coffre: 'sert à ranger des objets', 'café': 'c\'est une boisson' } },
  { tete: 'saut', rac: 'saut', mots: ['sauter', 'sauteur', 'sautiller', 'sursauter'], intrus: { saumon: 'c\'est un poisson', sauce: 'se met sur les pâtes' } },
  { tete: 'danse', rac: 'dans', mots: ['danser', 'danseur', 'danseuse', 'dansant'], intrus: { danger: 'c\'est un risque', dentiste: 'vient de « dent »' } },
  { tete: 'plume', rac: 'plum', mots: ['plumage', 'plumeau', 'plumer', 'déplumé'], intrus: { pluie: 'tombe des nuages', prune: 'c\'est un fruit' } },
  { tete: 'sucre', rac: 'sucr', mots: ['sucré', 'sucrer', 'sucrier', 'sucrerie'], intrus: { secret: 'c\'est une chose qu\'on cache', sucette: 'vient de « sucer »' } },
  { tete: 'camp', rac: 'camp', mots: ['camper', 'campeur', 'camping', 'campement'], intrus: { champion: 'c\'est celui qui gagne', crampe: 'c\'est une douleur dans un muscle' } },
  { tete: 'cuisine', rac: 'cuisin', mots: ['cuisiner', 'cuisinier', 'cuisinière', 'cuisiné'], intrus: { cuisse: 'c\'est le haut de la jambe', cousine: 'c\'est la fille de ma tante' } },
];
// [le mot, son explication, le mot caché, trois mots qui lui ressemblent]
const CACHES = [
  ['chaton', 'le petit du chat', 'chat', 'chute', 'bâton', 'tonton'],
  ['plumage', 'toutes les plumes d\'un oiseau', 'plume', 'image', 'pluie', 'nuage'],
  ['laitier', 'celui qui vend du lait', 'lait', 'laine', 'balai', 'litière'],
  ['poissonnier', 'celui qui vend du poisson', 'poisson', 'poison', 'boisson', 'pois'],
  ['enneigé', 'couvert de neige', 'neige', 'nage', 'singe', 'image'],
  ['portière', 'la porte d\'une voiture', 'porte', 'prière', 'tortue', 'poire'],
  ['nuageux', 'plein de nuages', 'nuage', 'nage', 'sage', 'jeu'],
  ['tigresse', 'la femelle du tigre', 'tigre', 'tresse', 'titre', 'graisse'],
  ['sableux', 'plein de sable', 'sable', 'sabre', 'table', 'bleu'],
  ['campement', 'un camp avec des tentes', 'camp', 'champ', 'jambe', 'menton'],
  ['citronnade', 'une boisson au citron', 'citron', 'citrouille', 'salade', 'train'],
  ['montagnard', 'celui qui vit à la montagne', 'montagne', 'montre', 'canard', 'campagne'],
];

// ---------- Pareil ou contraire : [la phrase, la bonne réponse, trois fausses] ----------

const SYNONYMES = [
  ['Rosa est {joyeuse}.', 'contente', 'fâchée', 'malade', 'timide'], ['Le chien {galope} dans le pré.', 'court', 'dort', 'mange', 'aboie'],
  ['Quelle {jolie} maison !', 'belle', 'grande', 'vieille', 'petite'], ['Malo {regarde} les nuages.', 'observe', 'dessine', 'compte', 'oublie'],
  ['Ce sac est très {pesant}.', 'lourd', 'léger', 'petit', 'cher'], ['Nous {commençons} le jeu.', 'débutons', 'finissons', 'gagnons', 'rangeons'],
  ['Lou a {terminé} son livre.', 'fini', 'commencé', 'perdu', 'acheté'], ['Le {docteur} écoute mon cœur.', 'médecin', 'voisin', 'facteur', 'boulanger'],
  ['Papi fait un {énorme} gâteau.', 'très gros', 'tout petit', 'délicieux', 'brûlé'], ['Tu marches trop {vite}.', 'rapidement', 'longtemps', 'lentement', 'doucement'],
  ['Zoé a {attrapé} la balle.', 'saisi', 'lancé', 'perdu', 'caché'], ['Bao {adore} le miel.', 'aime beaucoup', 'déteste', 'mange', 'vend'], ['Cette histoire est {amusante}.', 'drôle', 'triste', 'longue', 'vraie'],
];
const CONTRAIRE = [
  ['La soupe est {chaude}.', 'froide', 'brûlante', 'bonne', 'salée'], ['Nino est {grand}.', 'petit', 'haut', 'fort', 'vieux'],
  ['Ce sac est {lourd}.', 'léger', 'gros', 'plein', 'pesant'], ['La porte est {ouverte}.', 'fermée', 'cassée', 'neuve', 'haute'],
  ['Lani {monte} l\'escalier.', 'descend', 'grimpe', 'regarde', 'nettoie'], ['Ta chambre est {propre}.', 'sale', 'belle', 'nette', 'petite'],
  ['Koa est {courageux}.', 'peureux', 'fort', 'brave', 'rapide'], ['Il fait {jour}.', 'nuit', 'clair', 'beau', 'chaud'],
  ['J\'ai {perdu} ma bille.', 'trouvé', 'égaré', 'lancé', 'cassé'], ['Cet exercice est {facile}.', 'difficile', 'simple', 'court', 'amusant'],
  ['Le verre est {vide}.', 'plein', 'cassé', 'propre', 'petit'], ['Eva {rit}.', 'pleure', 'sourit', 'parle', 'chante'], ['Poe marche {lentement}.', 'vite', 'doucement', 'souvent', 'loin'],
];
const FORCE = [['tiède', 'chaud', 'brûlant'], ['frais', 'froid', 'glacé'], ['murmurer', 'parler', 'crier'], ['marcher', 'trotter', 'galoper'], ['brise', 'vent', 'tempête'], ['bon', 'très bon', 'délicieux']];
const TAILLE = [['fourmi', 'chat', 'éléphant'], ['ruisseau', 'rivière', 'fleuve'], ['caillou', 'rocher', 'montagne'], ['hameau', 'village', 'ville'], ['barque', 'bateau', 'paquebot'], ['minuscule', 'grand', 'géant']];

// ---------- Pour de vrai ou en image ----------

// [en image, ce que ça veut dire, pour de vrai, ce que ça veut dire]
const IMAGES = [
  ['Emma {dévore} ses livres.', 'elle lit beaucoup', 'Le lion {dévore} sa viande.', 'il la mange très vite'],
  ['Il {pleut} des cadeaux !', 'il y en a beaucoup', 'Il {pleut} sur le toit.', 'de l\'eau tombe du ciel'],
  ['Mon frère est une vraie {tortue}.', 'il est très lent', 'La {tortue} mange une salade.', 'c\'est l\'animal'],
  ['Tom a un {cœur} d\'or.', 'il est très gentil', 'Le docteur écoute mon {cœur}.', 'il bat dans la poitrine'],
  ['Lila est dans la {lune}.', 'elle rêve', 'La fusée se pose sur la {lune}.', 'c\'est là-haut, dans le ciel'],
  ['J\'ai une faim de {loup}.', 'j\'ai très faim', 'Le {loup} hurle dans la forêt.', 'c\'est l\'animal'],
  ['La nuit {tombe}.', 'il commence à faire noir', 'La pomme {tombe} de l\'arbre.', 'elle arrive par terre'],
  ['Le vent {chante} dans les arbres.', 'on entend son bruit', 'Ma sœur {chante} une chanson.', 'elle chante avec sa voix'],
  ['Ce sac pèse une {tonne} !', 'il est très lourd', 'Le camion porte une {tonne} de sable.', 'c\'est son vrai poids'],
];
const vraiOuImage = (x) => ({ ...V.image(x), hint: () => ({ html: 'Imagine la scène dans ta tête. Est-ce que ça se passe <b>vraiment</b> ?' }) });
const EXPRESSIONS = [
  ['Nino {a un chat dans la gorge}.', 'Il a la voix enrouée.', 'Il a avalé un poil.', 'Il miaule.', 'Il a soif.'],
  ['Bao {dort comme un loir}.', 'Il dort très bien.', 'Il dort dans un arbre.', 'Il ronfle.', 'Il ne dort pas.'],
  ['Il {pleut des cordes}.', 'Il pleut très fort.', 'Des cordes tombent.', 'Il pleut un peu.', 'Il fait beau.'],
  ['Eva {a la tête dans les nuages}.', 'Elle rêve.', 'Elle est très grande.', 'Elle est en avion.', 'Elle a mal à la tête.'],
  ['Momo {donne sa langue au chat}.', 'Il ne trouve pas la réponse.', 'Il caresse un chat.', 'Il tire la langue.', 'Il n\'a plus faim.'],
  ['Tom {a un petit creux}.', 'Il a un peu faim.', 'Il creuse un trou.', 'Il a mal au dos.', 'Il est fatigué.'],
  ['Lani {saute du coq à l\'âne}.', 'Elle change sans arrêt de sujet.', 'Elle joue à la ferme.', 'Elle saute très haut.', 'Elle a peur des animaux.'],
  ['Papa {a un poil dans la main}.', 'Il est paresseux.', 'Il a la main sale.', 'Il est poilu.', 'Il s\'est fait mal.'],
  ['Rosa {est tombée dans les pommes}.', 'Elle s\'est évanouie.', 'Elle cueille des pommes.', 'Elle a glissé.', 'Elle aime les pommes.'],
  ['Malo {met la main à la pâte}.', 'Il aide.', 'Il se salit les mains.', 'Il mange des pâtes.', 'Il cherche ses gants.'],
  ['Ces frères {se ressemblent comme deux gouttes d\'eau}.', 'Ils sont presque pareils.', 'Ils sont tout mouillés.', 'Ils aiment la pluie.', 'Ils sont petits.'],
];

// ---------- À qui je parle ? : [à qui, pour quoi, quelqu'un de proche ?, la bonne réponse, trois fausses] ----------

const SITUATIONS = [
  ['À la maîtresse', 'pour sortir de la classe', false, 'Puis-je sortir, s\'il vous plaît ?', 'Je sors, salut !', 'Hé, laisse-moi sortir !', 'Bon, j\'y vais !'],
  ['À la voisine', 'le matin', false, 'Bonjour, Madame.', 'Salut, toi !', 'Hé !', 'Coucou, ma vieille !'],
  ['Au boulanger', 'pour acheter un croissant', false, 'Je voudrais un croissant, s\'il vous plaît.', 'File-moi un croissant !', 'Un croissant, et vite !', 'Hé, t\'as un croissant ?'],
  ['À une dame dans la rue', 'tu l\'as bousculée', false, 'Excusez-moi, Madame.', 'Oups, tant pis !', 'Pousse-toi !', 'T\'as qu\'à regarder !'],
  ['Au chauffeur du bus', 'en descendant', false, 'Merci, au revoir !', 'Allez, tchao !', 'Bisous, à plus !', 'C\'est pas trop tôt !'],
  ['À un monsieur', 'il te tient la porte', false, 'Merci, Monsieur.', 'Ouais.', 'Ferme derrière toi !', 'Pas trop tôt !'],
  ['À la bibliothécaire', 'pour trouver un livre', false, 'Pouvez-vous m\'aider, s\'il vous plaît ?', 'Trouve-moi ce livre !', 'Il est où, ce truc ?', 'Hé, viens là !'],
  ['À ton petit frère', 'pour jouer avec lui', true, 'Tu viens jouer ?', 'Voulez-vous jouer, Monsieur ?', 'Je vous prie de jouer.', 'Auriez-vous envie de jouer ?'],
  ['À ta meilleure amie', 'en arrivant à l\'école', true, 'Salut, ça va ?', 'Bonjour, chère Madame.', 'Je vous salue.', 'Comment allez-vous, Mademoiselle ?'],
  ['À ta mamie', 'à la fin d\'une lettre', true, 'Gros bisous !', 'Merci, Madame.', 'Cordialement.', 'Je vous salue, Madame.'],
];
const FAMILIERS = [
  ['Prends un {bouquin}.', 'livre', 'bouquet', 'bonbon', 'cahier'], ['J\'ai mal au {bide}.', 'ventre', 'bras', 'pied', 'dos'], ['Quel {boucan} !', 'bruit', 'temps', 'gâteau', 'jeu'],
  ['Nino a de belles {godasses}.', 'chaussures', 'lunettes', 'chaussettes', 'moufles'], ['Ce {toubib} est gentil.', 'médecin', 'voisin', 'maître', 'chien'], ['On {bouffe} à midi.', 'mange', 'joue', 'dort', 'part'],
  ['Ce jeu est {rigolo}.', 'drôle', 'long', 'triste', 'difficile'], ['Range ta {piaule} !', 'chambre', 'valise', 'poche', 'trousse'], ['Bao est {crevé} ce soir.', 'fatigué', 'blessé', 'content', 'malade'],
  ['Quelle jolie {baraque} !', 'maison', 'voiture', 'robe', 'barque'], ['Mon {pote} arrive.', 'copain', 'papa', 'chien', 'bus'], ['Mets tes {fringues} ici.', 'vêtements', 'jouets', 'livres', 'crayons'],
];

// ---------- Niveaux ----------

const N = niveaux('ce1-mo'), L = (id, chapter, emoji, title, subtitle, liste, poser, intro, ...lignes) => N(id, chapter, emoji, title, subtitle, typeof liste === 'function' ? () => liste() : V.tirer(liste, poser), intro, fiche(...lignes));
export const LEVELS = [
  L('etiquette', 'ranger', '🏷️', 'La bonne étiquette', 'pomme, poire : les fruits', ETIQUETTES, V.etiquette, 'Un mot <b>général</b> en réunit beaucoup d\'autres, plus précis.', 'un merle, un hibou, un canard', 'ce sont des <b>oiseaux</b>'),
  L('intrus', 'ranger', '🕵️', 'L\'intrus', 'le mot qui ne va pas', ETIQUETTES, intrus, 'Trois mots vont ensemble, un seul est de trop. À toi de le trouver !', 'rose, tulipe, <b>marteau</b>, coquelicot', 'Le marteau n\'est pas une fleur !'),
  L('alphabet', 'ranger', '🔤', 'L\'ordre de l\'alphabet', 'comme dans le dictionnaire', alphabet, null, 'Dans le dictionnaire, les mots sont rangés dans l\'ordre de l\'<b>alphabet</b>. Même première lettre ? Regarde la deuxième !', '<b>a</b>mi, <b>b</b>ol, <b>c</b>hat', 'p<b>a</b>nda, p<b>i</b>rate, p<b>o</b>ule'),
  L('dico', 'ranger', '📖', 'Un mot, plusieurs sens', 'lire le dictionnaire', DICO.filter(([mot]) => SENS.includes(mot)).flatMap((d) => d[3].map((phrase, i) => [d, phrase, i])), V.dico, 'Un mot peut avoir <b>plusieurs sens</b>. Le dictionnaire les donne tous. La phrase t\'aide à choisir !', '<b>1.</b> une <b>souris</b> grise', '<b>2.</b> la <b>souris</b> de l\'ordinateur'),

  L('contraire', 'fabriquer', '🙃', 'Le contraire', 'in-, im-, mal-', CONTRAIRES, V.contraire, 'Ajoute un petit morceau <b>devant</b> le mot : il dit le <b>contraire</b> !', 'visible ➜ <b>in</b>visible', 'heureux ➜ <b>mal</b>heureux', 'possible ➜ <b>im</b>possible'),
  L('refaire', 'fabriquer', '🔁', 'Refaire, défaire', 're- et dé-', VERBES, V.verbe, '<b>Re-</b> veut dire « encore une fois ». <b>Dé-</b> dit le contraire.', '<b>re</b>lire : lire encore une fois', '<b>dé</b>plier : le contraire de plier'),
  L('morceaux', 'fabriquer', '🧩', 'Que veut-il dire ?', 'parapluie, antivol, multicolore', MORCEAUX, V.sens, 'Tu ne connais pas un mot ? <b>Coupe-le en morceaux</b>.', '<b>para</b> : qui protège de', '<b>anti</b> : contre', '<b>multi</b> : plusieurs'),
  L('fin', 'fabriquer', '🧑‍🌾', 'Au bout du mot', '-ier, -iste, -eur, -nette', FINS, V.fin, 'Cette fois, le petit morceau s\'ajoute <b>à la fin</b>.', 'jardin ➜ jardin<b>ier</b>', 'fleur ➜ fleur<b>iste</b>', 'maison ➜ maison<b>nette</b>'),

  L('famille', 'familles', '👨‍👩‍👧', 'Les mots cousins', 'trouver la famille', FAMILLES, V.famille, 'Les mots d\'une même <b>famille</b> ont un morceau en commun, et ils parlent de la même chose.', '<b>dent</b>, <b>dent</b>iste, <b>dent</b>ifrice', 'Mais pas « danser » !'),
  L('cache', 'familles', '🔎', 'Le mot caché', 'de quel mot vient-il ?', CACHES, V.cache, 'Dans un long mot se cache souvent un mot <b>plus court</b>.', '<b>fleur</b>iste', 'la personne qui vend des <b>fleurs</b>'),

  L('synonymes', 'pareil', '👯', 'Presque pareil', 'les synonymes', SYNONYMES, V.enPhrase('Trouve un synonyme du mot en couleur.', (x) => `Mets chaque réponse à la place de « ${x} ». Laquelle garde le même sens ?`, (x, ok) => `<b>${V.majuscule(x)}</b> et <b>${ok}</b> veulent dire presque la même chose.`), 'Deux mots qui veulent dire presque la même chose sont des <b>synonymes</b>.', 'joli = <b>beau</b>', 'bondir = <b>sauter</b>'),
  L('contraires', 'pareil', '↔️', 'Tout le contraire', 'les contraires', CONTRAIRE, V.enPhrase('Quel mot dit le contraire du mot en couleur ?', () => 'On cherche le <b>contraire</b>, pas un mot qui veut dire pareil.', (x, ok) => `Le contraire de « ${x} », c'est <b>${ok}</b>.`), 'Certains <b>contraires</b> ne se ressemblent pas du tout. Attention aux pièges !', 'entrer ➜ <b>sortir</b>', 'fort ➜ <b>faible</b>'),
  L('echelle', 'pareil', '🌡️', 'De plus en plus fort', 'tiède, chaud, brûlant', [...FORCE, ...TAILLE], (mots) => (TAILLE.includes(mots) ? V.taille : V.force)(mots), 'Certains mots parlent de la même chose, mais l\'un est <b>plus fort</b> que l\'autre.', 'content ➜ <b>heureux</b> ➜ <b>fou de joie</b>'),

  L('image', 'image', '🎈', 'Vrai ou en image ?', 'dévorer un gâteau, un livre', IMAGES.flatMap(([f, dit, v, dit2]) => [[f, dit, true], [v, dit2, false]]), vraiOuImage, 'Parfois, un mot ne dit pas les choses pour de vrai : il fait une <b>image</b> dans ta tête.', 'dévorer un gâteau : <b>pour de vrai</b>', 'dévorer un livre : <b>en image</b>'),
  L('expressions', 'image', '🐱', 'Drôles d\'expressions', 'donner sa langue au chat', EXPRESSIONS, V.enPhrase('Que veut dire cette phrase ?', () => 'Ce n\'est pas pour de vrai : c\'est une <b>image</b> !', (x, ok) => `« ${V.majuscule(x)} » : c'est une image. <b>${ok}</b>`), 'Une <b>expression</b> ne se comprend pas mot à mot. Elle a un sens bien à elle !', '« Il fait un froid de canard »', 'veut dire : <b>il fait très froid</b>'),

  L('qui', 'parler', '🙋', 'Que dirais-tu ?', 'à un ami, à la maîtresse', SITUATIONS, V.situation, 'On ne parle pas à la maîtresse comme à son meilleur ami ! Choisis selon la <b>personne</b>.', 'À un ami : <b>Salut !</b>', 'À la maîtresse : <b>Bonjour, Madame.</b>'),
  L('courant', 'parler', '🏫', 'En classe', 'un bouquin, un livre', FAMILIERS, V.enPhrase('Ce mot en couleur est familier. Quel mot dire en classe ?', (x) => `Mets chaque réponse à la place de « ${x} ». Laquelle garde le même sens ?`, (x, ok) => `« ${V.majuscule(x)} » se dit entre copains. En classe, on dit <b>${ok}</b>.`), 'Un mot <b>familier</b> se dit entre copains. En classe, on choisit un mot <b>courant</b>.', 'rigoler ➜ <b>rire</b>', 'un gosse ➜ <b>un enfant</b>'),
];
