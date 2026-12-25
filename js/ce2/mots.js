// Les mots de l'Atelier du Caméléon, niveau par niveau. Les questions qu'on en fait sont dans vocabulaire.js.

// ---------- Devant le mot ----------

// Le contraire : [le début à ajouter, le mot]
export const CONTRAIRES_PREFIXE = [
  ...['heureux', 'honnête', 'adroit', 'propre', 'chance'].map((x) => ['mal', x]),
  ...['visible', 'connu', 'juste', 'utile', 'complet', 'capable', 'exact', 'actif', 'correct', 'certain', 'attendu', 'direct', 'habité'].map((x) => ['in', x]),
  ...['possible', 'patient', 'mobile', 'prudent', 'parfait', 'pair'].map((x) => ['im', x]),
  ...['réel', 'régulier', 'responsable'].map((x) => ['ir', x]),
];
// [le début à ajouter, le mot, ce que veut dire le mot fabriqué]
export const VERBES_PREFIXE = [
  ['re', 'lire', 'lire encore une fois'], ['re', 'commencer', 'commencer encore une fois'], ['re', 'copier', 'copier encore une fois'],
  ['re', 'colorier', 'colorier encore une fois'], ['re', 'calculer', 'calculer encore une fois'], ['re', 'construire', 'construire encore une fois'],
  ['re', 'planter', 'planter encore une fois'], ['re', 'demander', 'demander encore une fois'],
  ['dé', 'coller', 'enlever ce qui est collé'], ['dé', 'brancher', 'retirer la prise'], ['dé', 'visser', 'retirer une vis'], ['dé', 'boucher', 'ouvrir une bouteille bouchée'],
  ['dé', 'plier', 'ouvrir une carte pliée'], ['dé', 'gonfler', 'vider un ballon de son air'], ['dé', 'monter', 'séparer toutes les pièces d\'un jouet'], ['dé', 'coiffer', 'mettre les cheveux en désordre'],
  ['pré', 'voir', 'savoir avant que ça arrive'], ['pré', 'chauffer', 'chauffer le four avant la cuisson'], ['pré', 'histoire', 'l\'époque avant l\'invention de l\'écriture'], ['pré', 'nom', 'ce qui va devant le nom de famille'],
  ['mal', 'traiter', 'faire du mal à un animal'], ['mal', 'voyant', 'une personne qui voit mal'], ['mal', 'nourri', 'qui ne mange pas assez bien'], ['mal', 'entendu', 'quand on s\'est mal compris'],
];
// [le début, la suite, le bon sens, trois faux]
export const SENS_PREFIXE = [
  ['re', 'copier', 'copier encore une fois', 'copier trop vite', 'ne pas copier', 'copier en cachette'],
  ['re', 'demander', 'demander encore une fois', 'ne rien demander', 'demander poliment', 'répondre'],
  ['il', 'lisible', 'qu\'on ne peut pas lire', 'facile à lire', 'qu\'on relit souvent', 'écrit en gros'],
  ['in', 'cassable', 'qu\'on ne peut pas casser', 'très fragile', 'déjà cassé', 'qu\'on a réparé'],
  ['im', 'battable', 'qu\'on ne peut pas battre', 'qui perd toujours', 'qui se bat souvent', 'qui a peur'],
  ['in', 'oubliable', 'qu\'on n\'oubliera pas', 'qu\'on a oublié', 'qui oublie tout', 'pas très important'],
  ['im', 'mobile', 'qui ne bouge pas', 'qui bouge vite', 'qui bouge encore', 'qui tombe'],
  ['in', 'visible', 'qu\'on ne voit pas', 'qu\'on voit de loin', 'qui voit tout', 'tout petit'],
  ['in', 'habité', 'où personne n\'habite', 'où tout le monde habite', 'où l\'on revient', 'où il fait froid'],
  ['dés', 'obéir', 'ne pas obéir', 'obéir encore', 'obéir très vite', 'donner un ordre'],
  ['dé', 'boucher', 'enlever le bouchon', 'mettre un bouchon', 'perdre le bouchon', 'boucher encore'],
  ['mal', 'poli', 'qui n\'est pas poli', 'toujours poli', 'très poli', 'qui dit merci'],
  ['mal', 'chance', 'le manque de chance', 'beaucoup de chance', 'encore de la chance', 'une petite chance'],
  ['pré', 'dire', 'dire ce qui va arriver', 'dire encore une fois', 'ne rien dire', 'dire un secret'],
  ['para', 'pluie', 'ce qui protège de la pluie', 'une petite pluie', 'une forte pluie', 'ce qui fait pleuvoir'],
  ['para', 'sol', 'ce qui protège du soleil', 'ce qui couvre le sol', 'une plante du jardin', 'un petit soleil'],
  ['anti', 'vol', 'ce qui arrête les voleurs', 'un avion très rapide', 'un voleur habile', 'un long voyage'],
  ['sur', 'charger', 'charger beaucoup trop', 'charger encore une fois', 'vider', 'charger tout doucement'],
  ['sur', 'voler', 'voler au-dessus', 'voler trop vite', 'se poser', 'tomber'],
];

// ---------- La famille du mot ----------

// tete : le mot de départ ; rac : la partie commune ; mots : la famille ; intrus : ce qu'ils veulent dire vraiment
export const FAMILLES = [
  { tete: 'terre', rac: 'terr', mots: ['terrain', 'enterrer', 'atterrir', 'terrasse', 'terrier', 'déterrer'], intrus: { terrible: 'veut dire « qui fait peur »', terreur: 'c\'est une très grande peur', tonnerre: 'c\'est le bruit de l\'orage' } },
  { tete: 'dent', rac: 'dent', mots: ['dentiste', 'dentifrice', 'dentier', 'édenté', 'dentaire'], intrus: { accident: 'c\'est un choc, comme une chute', prudent: 'veut dire « qui fait attention »' } },
  { tete: 'lait', rac: 'lait', mots: ['laitier', 'laitage', 'laiterie', 'allaiter'], intrus: { laine: 'c\'est le poil du mouton', balai: 'sert à nettoyer le sol', laideur: 'c\'est le contraire de la beauté' } },
  { tete: 'fleur', rac: 'fleur', mots: ['fleuriste', 'fleurir', 'refleurir', 'fleuri'], intrus: { fleuve: 'c\'est un grand cours d\'eau', pleurer: 'c\'est verser des larmes' } },
  { tete: 'jour', rac: 'jour', mots: ['journée', 'journal', 'bonjour', 'journalier'], intrus: { jouet: 'vient de « jouer »', joueur: 'vient de « jouer »' } },
  { tete: 'chant', rac: 'chan', mots: ['chanter', 'chanteuse', 'chanson', 'chantonner'], intrus: { champignon: 'pousse dans les bois', chandelle: 'c\'est une bougie' } },
  { tete: 'colle', rac: 'coll', mots: ['coller', 'décoller', 'collage', 'autocollant', 'recoller'], intrus: { collier: 'c\'est un bijou', colline: 'c\'est une petite montagne' } },
  { tete: 'porte', rac: 'port', mots: ['portail', 'portier', 'portière', 'portillon'], intrus: { portrait: 'c\'est l\'image d\'une personne', portion: 'c\'est une part' } },
  { tete: 'glace', rac: 'gla', mots: ['glacier', 'glaçon', 'glacial', 'glacé'], intrus: { gland: 'c\'est le fruit du chêne', gluant: 'veut dire « qui colle »' } },
  { tete: 'froid', rac: 'froid', mots: ['froideur', 'froidement', 'refroidir', 'froidure'], intrus: { froisser: 'c\'est chiffonner', frotter: 'c\'est passer et repasser dessus' } },
  { tete: 'sel', rac: 'sal', mots: ['salé', 'saler', 'salière', 'dessaler'], intrus: { salir: 'vient de « sale »', salon: 'c\'est une pièce de la maison' } },
  { tete: 'bois', rac: 'bois', mots: ['boisé', 'boiserie', 'déboiser', 'reboiser'], intrus: { boisson: 'vient de « boire »', boiteux: 'veut dire « qui boite »' } },
  { tete: 'dormir', rac: 'dor', mots: ['dormeur', 'endormir', 'dortoir', 'rendormir'], intrus: { doré: 'c\'est la couleur de l\'or', dorade: 'c\'est un poisson' } },
  { tete: 'vent', rac: 'vent', mots: ['venteux', 'éventail', 'ventilateur', 'ventiler'], intrus: { vente: 'vient de « vendre »', ventre: 'c\'est une partie du corps' } },
  { tete: 'grand', rac: 'grand', mots: ['grandir', 'grandeur', 'agrandir', 'grandiose'], intrus: { grange: 'c\'est un bâtiment de la ferme', gronder: 'c\'est disputer quelqu\'un' } },
  { tete: 'nom', rac: 'nom', mots: ['nommer', 'surnom', 'prénom', 'renommer'], intrus: { nombre: 'sert à compter', nombreux: 'vient de « nombre »' } },
  { tete: 'rond', rac: 'rond', mots: ['arrondir', 'rondelle', 'rondeur', 'arrondi'], intrus: { ronfler: 'c\'est faire du bruit en dormant', gronder: 'c\'est disputer quelqu\'un' } },
];
// Une fin à ajouter. bouts : les réponses proposées ; pense : un mot de la même sorte ; mots : [le mot, la fin, ce que ça veut dire]
export const SUFFIXES = [
  { bouts: ['iste', 'ier', 'eur', 'nette'], pense: '« pianiste »', mots: [
    ['dent', 'iste', 'la personne qui soigne les dents'], ['fleur', 'iste', 'la personne qui vend des fleurs'], ['violon', 'iste', 'la personne qui joue du violon'],
    ['accordéon', 'iste', 'la personne qui joue de l\'accordéon'], ['journal', 'iste', 'la personne qui écrit dans le journal']] },
  { bouts: ['iste', 'ier', 'eur', 'nette'], pense: '« pompier » ou « pommier »', mots: [
    ['jardin', 'ier', 'la personne qui s\'occupe d\'un jardin'], ['chocolat', 'ier', 'la personne qui fabrique des chocolats'], ['abricot', 'ier', 'l\'arbre qui donne des abricots']] },
  { bouts: ['iste', 'ier', 'eur', 'nette'], pense: '« danseur »', mots: [['chant', 'eur', 'la personne qui chante'], ['ski', 'eur', 'la personne qui fait du ski']] },
  { bouts: ['nette', 'eur', 'ier', 'eux'], pense: '« fillette » : une petite fille', mots: [
    ['maison', 'nette', 'une petite maison'], ['camion', 'nette', 'un petit camion'], ['chanson', 'nette', 'une petite chanson'], ['savon', 'nette', 'un petit savon']] },
  { bouts: ['on', 'eur', 'ment', 'iste'], pense: '« aiglon » : le petit de l\'aigle', mots: [['ours', 'on', 'le petit de l\'ours'], ['chat', 'on', 'le petit du chat']] },
  { bouts: ['eux', 'ier', 'ment', 'nette'], pense: '« courageux »', mots: [
    ['peur', 'eux', 'qui a souvent peur'], ['danger', 'eux', 'plein de danger'], ['vent', 'eux', 'où il y a beaucoup de vent'], ['malheur', 'eux', 'plein de malheur']] },
  { bouts: ['ment', 'eux', 'eur', 'iste'], pense: '« facilement »', mots: [
    ['lente', 'ment', 'd\'une façon lente'], ['douce', 'ment', 'd\'une façon douce'], ['rapide', 'ment', 'd\'une façon rapide'], ['calme', 'ment', 'd\'une façon calme']] },
  { bouts: ['erie', 'ment', 'eux', 'nette'], pense: '« boulangerie »', mots: [['lait', 'erie', 'l\'endroit où l\'on prépare le lait'], ['biscuit', 'erie', 'l\'endroit où l\'on fait des biscuits']] },
];
// Ces mots-là existent, mais ne sont pas la réponse
export const EXISTE = {
  dentier: 'Un « dentier », ce sont de fausses dents.', chantier: 'Un « chantier », c\'est un endroit où l\'on construit.', journalier: '« Journalier » veut dire « de chaque jour ».',
  laiteux: '« Laiteux » veut dire « blanc comme le lait ».',
  reconnu: '« Reconnu » existe, mais ce n\'est pas le contraire de « connu ».', renom: '« Renom » existe, mais il ne parle pas de la famille.',
};
// [le mot, son explication, le mot caché, trois mots qui lui ressemblent]
export const CACHES = [
  ['atterrir', 'se poser sur la terre', 'terre', 'tirer', 'taire', 'rire'],
  ['fleuriste', 'la personne qui vend des fleurs', 'fleur', 'fleuve', 'pleur', 'liste'],
  ['encadrer', 'mettre dans un cadre', 'cadre', 'cadeau', 'encre', 'carte'],
  ['feuillage', 'toutes les feuilles d\'un arbre', 'feuille', 'fouille', 'village', 'fil'],
  ['emprisonner', 'mettre en prison', 'prison', 'poison', 'raison', 'prise'],
  ['agrandir', 'rendre plus grand', 'grand', 'gronder', 'gland', 'grange'],
  ['éclairage', 'ce qui rend une pièce claire', 'clair', 'claque', 'rage', 'éclat'],
  ['chevelure', 'tous les cheveux', 'cheveu', 'cheval', 'cheville', 'chenille'],
  ['allonger', 'rendre plus long', 'long', 'linge', 'ange', 'nager'],
  ['embarquer', 'monter dans une barque ou un bateau', 'barque', 'marque', 'barbe', 'banque'],
  ['refroidir', 'devenir plus froid', 'froid', 'droit', 'roi', 'froisser'],
  ['jardinage', 'le travail au jardin', 'jardin', 'nage', 'jambe', 'gardien'],
  ['campeur', 'celui qui dort dans un camp', 'camp', 'champ', 'peur', 'lampe'],
  ['ensoleillé', 'éclairé par le soleil', 'soleil', 'sommeil', 'oreille', 'sol'],
  ['déneiger', 'enlever la neige', 'neige', 'nager', 'beige', 'ménage'],
  ['numéroter', 'mettre des numéros', 'numéro', 'métro', 'noter', 'nuit'],
  ['écolier', 'l\'enfant qui va à l\'école', 'école', 'colle', 'collier', 'colis'],
  ['poulailler', 'la maison des poules', 'poule', 'poil', 'ail', 'paille'],
  ['dentifrice', 'ce qui sert à laver les dents', 'dent', 'danse', 'frite', 'vent'],
];

// ---------- Pareil ou contraire ----------

// [la phrase, avec le mot en couleur entre accolades, la bonne réponse, trois fausses]
export const SYNONYMES = [
  ['Lani est {ravie} de son cadeau.', 'contente', 'fatiguée', 'fâchée', 'surprise'],
  ['Momo {bondit} de branche en branche.', 'saute', 'tombe', 'dort', 'regarde'],
  ['Koa a {achevé} son dessin.', 'fini', 'perdu', 'déchiré', 'commencé'],
  ['Nalu a une jolie {demeure} au bord de l\'eau.', 'maison', 'barque', 'plage', 'fleur'],
  ['Hina {aperçoit} une souris.', 'voit', 'mange', 'entend', 'appelle'],
  ['Bao raconte une histoire {drôle}.', 'amusante', 'triste', 'longue', 'vraie'],
  ['Yuki est {épuisée} après la course.', 'fatiguée', 'contente', 'première', 'perdue'],
  ['Le vent a {brisé} la branche.', 'cassé', 'porté', 'mouillé', 'poussé'],
  ['Le spectacle {débute} à midi.', 'commence', 'finit', 'continue', 'manque'],
  ['Une pie a {dérobé} la bague.', 'volé', 'avalé', 'rendu', 'cassé'],
  ['Ahi {souhaite} un vélo pour Noël.', 'veut', 'vend', 'reçoit', 'répare'],
  ['Poe visite un {immense} château.', 'très grand', 'très vieux', 'très beau', 'très froid'],
  ['Hoku est {courageux}.', 'brave', 'timide', 'gentil', 'bavard'],
  ['Ce gâteau est {délicieux}.', 'très bon', 'trop cuit', 'très gros', 'tout froid'],
  ['Le lac est {paisible} ce matin.', 'calme', 'gelé', 'profond', 'sale'],
  ['Mahana {dissimule} un cadeau.', 'cache', 'ouvre', 'emballe', 'choisit'],
  ['Vai a {heurté} une pierre.', 'cogné', 'lancé', 'ramassé', 'peint'],
  ['Momo {bavarde} avec Bao.', 'parle', 'joue', 'marche', 'mange'],
  ['Lulu {ôte} son chapeau.', 'enlève', 'met', 'lave', 'prête'],
  ['Koa est {furieux}.', 'très en colère', 'très content', 'très malade', 'très rapide'],
];
export const CONTRAIRES = [
  ['Ahi est {généreux}.', 'égoïste', 'gentil', 'grand', 'joyeux'],
  ['Momo {accepte} l\'invitation.', 'refuse', 'envoie', 'lit', 'attend'],
  ['Koa est arrivé {premier}.', 'dernier', 'deuxième', 'vite', 'seul'],
  ['Ce sac est {lourd}.', 'léger', 'gros', 'plein', 'solide'],
  ['Poe {avance}.', 'recule', 'court', 'marche', 'tourne'],
  ['Le sol est {sec}.', 'mouillé', 'dur', 'propre', 'chaud'],
  ['Ce jeu est {permis}.', 'interdit', 'gratuit', 'amusant', 'nouveau'],
  ['Nalu a {perdu} la partie.', 'gagné', 'joué', 'raté', 'regardé'],
  ['Le bruit {augmente}.', 'diminue', 'commence', 'change', 'dure'],
  ['Yuki est {prudente}.', 'imprudente', 'polie', 'patiente', 'rapide'],
  ['Cette route est {étroite}.', 'large', 'longue', 'droite', 'vieille'],
  ['Bao est {absent}.', 'présent', 'malade', 'loin', 'en retard'],
  ['Le lion est un animal {sauvage}.', 'domestique', 'féroce', 'rapide', 'immense'],
  ['Kai est {calme}.', 'agité', 'sage', 'endormi', 'gentil'],
  ['Vai {allume} la lampe.', 'éteint', 'éclaire', 'achète', 'casse'],
  ['Ce château est {ancien}.', 'récent', 'vieux', 'abîmé', 'immense'],
  ['Mahana {monte} l\'escalier.', 'descend', 'grimpe', 'lave', 'compte'],
  ['Koa {attrape} la corde.', 'lâche', 'prend', 'voit', 'cherche'],
  ['Hoku est {bavard}.', 'silencieux', 'rigolo', 'curieux', 'gourmand'],
  ['L\'eau de la mare est {trouble}.', 'claire', 'sale', 'froide', 'salée'],
  ['Le train {s\'éloigne}.', 's\'approche', 's\'en va', 'siffle', 'roule'],
];
// Trois mots, du plus faible au plus fort
export const FORCE = [
  ['la crainte', 'la peur', 'l\'épouvante'], ['tiède', 'chaud', 'brûlant'], ['frais', 'froid', 'glacial'], ['la bruine', 'la pluie', 'le déluge'],
  ['la brise', 'le vent', 'la tempête'], ['murmurer', 'parler', 'hurler'], ['sourire', 'rire', 'éclater de rire'], ['grignoter', 'manger', 'dévorer'],
  ['agacé', 'fâché', 'furieux'], ['humide', 'mouillé', 'trempé'], ['mangeable', 'bon', 'délicieux'], ['facile', 'difficile', 'impossible'],
  ['effleurer', 'toucher', 'cogner'], ['aimer bien', 'aimer', 'adorer'],
];
// Trois mots, du plus petit au plus grand
export const TAILLE = [['un ruisseau', 'une rivière', 'un fleuve'], ['une butte', 'une colline', 'une montagne'], ['une flaque', 'une mare', 'un lac'], ['un hameau', 'un village', 'une ville']];

// ---------- Le mot précis ----------

// [le mot général, trois faux, des mots précis]
export const ETIQUETTES = [
  ['les fleurs', ['les arbres', 'les légumes', 'les fruits'], ['rose', 'tulipe', 'marguerite', 'jonquille', 'violette']],
  ['les arbres', ['les fleurs', 'les forêts', 'les insectes'], ['chêne', 'sapin', 'hêtre', 'bouleau', 'érable']],
  ['les meubles', ['les outils', 'les vêtements', 'les maisons'], ['armoire', 'table', 'lit', 'commode', 'buffet']],
  ['les outils', ['les meubles', 'les jouets', 'les bijoux'], ['marteau', 'scie', 'tournevis', 'pince', 'perceuse']],
  ['les vêtements', ['les chaussures', 'les bijoux', 'les tissus'], ['pull', 'robe', 'pantalon', 'manteau', 'chemise']],
  ['les véhicules', ['les outils', 'les routes', 'les moteurs'], ['voiture', 'camion', 'moto', 'autobus', 'tracteur']],
  ['les insectes', ['les oiseaux', 'les reptiles', 'les poissons'], ['fourmi', 'abeille', 'mouche', 'papillon', 'coccinelle']],
  ['les oiseaux', ['les insectes', 'les poissons', 'les reptiles'], ['merle', 'aigle', 'moineau', 'pigeon', 'hirondelle']],
  ['les poissons', ['les coquillages', 'les oiseaux', 'les reptiles'], ['sardine', 'truite', 'requin', 'thon', 'saumon']],
  ['les fruits', ['les légumes', 'les fleurs', 'les gâteaux'], ['pomme', 'poire', 'cerise', 'banane', 'abricot']],
  ['les légumes', ['les fruits', 'les fleurs', 'les desserts'], ['carotte', 'poireau', 'navet', 'chou', 'radis']],
  ['les instruments', ['les chansons', 'les outils', 'les jouets'], ['violon', 'flûte', 'piano', 'tambour', 'guitare']],
  ['les métiers', ['les magasins', 'les sports', 'les outils'], ['boulanger', 'pompier', 'médecin', 'maçon', 'coiffeur']],
  ['les sports', ['les métiers', 'les jouets', 'les vacances'], ['natation', 'judo', 'tennis', 'football', 'escrime']],
  ['les bijoux', ['les vêtements', 'les outils', 'les fleurs'], ['collier', 'bague', 'bracelet', 'broche']],
  ['les boissons', ['les desserts', 'les repas', 'les fruits'], ['eau', 'lait', 'thé', 'café', 'limonade']],
  ['les émotions', ['les couleurs', 'les métiers', 'les maladies'], ['joie', 'peur', 'colère', 'tristesse', 'surprise']],
  ['les fromages', ['les gâteaux', 'les fruits', 'les légumes'], ['gruyère', 'camembert', 'brie', 'roquefort']],
];
// Un article de dictionnaire : le mot, ce qu'il est, ses trois sens ; puis des phrases, chacune avec le numéro du bon sens
export const DICO = [
  ['glace', 'nom féminin', ['Eau gelée, devenue dure.', 'Dessert très froid.', 'Miroir.'], ['Yuki patine sur la {glace} du lac.', 'Lulu choisit une {glace} à la fraise.', 'Hoku se regarde dans la {glace}.']],
  ['carte', 'nom féminin', ['Dessin d\'un pays ou d\'une région.', 'Petit carton pour jouer.', 'Liste des plats d\'un restaurant.'], ['Kai cherche l\'île au trésor sur la {carte}.', 'Momo pose sa dernière {carte} : il a gagné !', 'Lani lit la {carte} et commande une soupe.']],
  ['pièce', 'nom féminin', ['Salle d\'une maison.', 'Monnaie en métal.', 'Histoire jouée au théâtre.'], ['La cuisine est la plus grande {pièce}.', 'Bao paie son pain avec une {pièce}.', 'Hina joue une fée dans la {pièce}.']],
  ['bouton', 'nom masculin', ['Petit rond qui ferme un vêtement.', 'Ce qu\'on presse pour allumer.', 'Petite bosse sur la peau.'], ['Il manque un {bouton} à ma chemise.', 'Appuie sur le {bouton} de la radio.', 'Koa a un {bouton} sur le nez, ça gratte.']],
  ['pied', 'nom masculin', ['Partie du corps, sous la jambe.', 'Bas d\'une montagne, d\'un arbre.', 'Ce qui porte un meuble.'], ['Ahi a mal au {pied} dans ses bottes.', 'Nalu campe au {pied} de la montagne.', 'La table penche : un {pied} est cassé.']],
  ['aile', 'nom féminin', ['Ce qui sert à un oiseau pour voler.', 'Partie plate d\'un avion.', 'Côté d\'un grand bâtiment.'], ['Hina s\'est blessée à l\'{aile}.', 'Par le hublot, on voit l\'{aile}.', 'La reine habite l\'{aile} gauche du château.']],
  ['note', 'nom féminin', ['Son de musique.', 'Nombre donné à un devoir.', 'Petit texte pour se souvenir.'], ['Vai chante une {note} très aiguë.', 'Poe a eu une bonne {note} en dictée.', 'Mahana colle une {note} sur le frigo.']],
  ['queue', 'nom féminin', ['Partie d\'un animal, à l\'arrière.', 'File de personnes qui attendent.', 'Tige d\'un fruit.'], ['Le chien remue la {queue}.', 'Il y a la {queue} devant le cinéma.', 'Yuki tient la cerise par la {queue}.']],
  ['clé', 'nom féminin', ['Objet qui ouvre une serrure.', 'Outil pour serrer.', 'Signe au début d\'une musique.'], ['Bao a perdu la {clé} de sa cabane.', 'Koa répare son vélo avec une {clé}.', 'Lulu dessine une {clé} de sol.']],
  ['feuille', 'nom féminin', ['Partie plate d\'une plante.', 'Morceau de papier.', 'Plaque de métal très mince.'], ['Une {feuille} tombe de l\'arbre.', 'Écris ton nom en haut de la {feuille}.', 'Le chocolat est dans une {feuille} d\'aluminium.']],
  ['opération', 'nom féminin', ['Calcul, comme une addition.', 'Travail du chirurgien.', 'Action menée à plusieurs.'], ['Vai pose son {opération} au tableau.', 'Après son {opération}, Ahi se repose à l\'hôpital.', 'L\'{opération} « plage propre » commence !']],
];
// Une page de dictionnaire : le premier et le dernier mot, le mot qu'on y trouve, trois qui sont ailleurs
export const PAGES = [
  ['cadeau', 'carotte', 'canard', 'cerise', 'bateau', 'cube'], ['lapin', 'lettre', 'leçon', 'lampe', 'livre', 'loup'], ['maison', 'matin', 'marche', 'madame', 'mouton', 'melon'],
  ['poule', 'prison', 'princesse', 'pomme', 'puce', 'pain'], ['fête', 'fleur', 'figue', 'farine', 'forêt', 'fusée'], ['table', 'tente', 'tasse', 'tigre', 'train', 'sable'],
  ['branche', 'brique', 'bras', 'bouton', 'brosse', 'bulle'], ['salade', 'sapin', 'samedi', 'sable', 'serpent', 'soleil'], ['chaise', 'cheval', 'chapeau', 'cerise', 'chiffre', 'chou'],
  ['gant', 'gomme', 'girafe', 'galet', 'grenouille', 'guitare'], ['dent', 'dindon', 'désert', 'danse', 'dragon', 'douche'], ['voile', 'voyage', 'voisin', 'vipère', 'vache', 'vélo'],
  ['neige', 'nuage', 'nid', 'nappe', 'myrtille', 'olive'], ['ramper', 'renard', 'râteau', 'rabot', 'rivière', 'roue'],
];

// ---------- Pour de vrai ou en image ----------

// [la phrase en image, ce qu'elle veut dire, la phrase pour de vrai, ce qu'elle veut dire]
export const PROPRE_FIGURE = [
  ['Ahi {souffle} la réponse à Koa.', 'il la dit tout bas', 'Ahi {souffle} ses bougies.', 'de l\'air sort de sa bouche'],
  ['Hina {dévore} un gros livre.', 'elle le lit très vite', 'Le loup {dévore} sa viande.', 'il la mange'],
  ['Kai est {plongé} dans son livre.', 'il ne pense plus à rien d\'autre', 'Kai a {plongé} dans la mer.', 'il a sauté dans l\'eau'],
  ['Lulu a le cœur {brisé}.', 'il est très triste', 'Le vase est {brisé}.', 'il est en morceaux'],
  ['À Noël, il {pleut} des cadeaux !', 'il y en a beaucoup', 'Il {pleut} sur le toit.', 'de l\'eau tombe du ciel'],
  ['Koa {bout} de colère.', 'il est très en colère', 'L\'eau {bout} dans la casserole.', 'elle est brûlante et fait des bulles'],
  ['Momo a une {montagne} de devoirs.', 'il en a beaucoup', 'Yuki grimpe sur la {montagne}.', 'elle monte vers un sommet'],
  ['Ce bruit me {casse} les oreilles.', 'il est beaucoup trop fort', 'Vai {casse} un œuf.', 'la coquille est en morceaux'],
  ['Nalu {brûle} d\'envie de jouer.', 'elle en a très envie', 'La bûche {brûle} dans la cheminée.', 'elle est en feu'],
  ['Le ruisseau {court} entre les pierres.', 'l\'eau avance vite', 'Koa {court} dans le pré.', 'il va vite, avec ses pattes'],
  ['Hoku {perd} la tête.', 'il ne sait plus ce qu\'il fait', 'Hoku {perd} son bonnet.', 'il ne le trouve plus'],
];
// [la phrase, ce qu'elle veut dire, trois faux]
export const EXPRESSIONS = [
  ['Vai a une {peur bleue} de l\'orage.', 'Elle a très peur.', 'Elle est devenue bleue.', 'Elle a peur du bleu.', 'Elle a un peu froid.'],
  ['Momo {donne sa langue au chat}.', 'Il ne trouve pas la réponse.', 'Il nourrit un chat.', 'Il tire la langue.', 'Il parle à un chat.'],
  ['Koa {a la tête dans les nuages}.', 'Il est distrait.', 'Il est très grand.', 'Il vole en avion.', 'Il a mal à la tête.'],
  ['Bao {a un chat dans la gorge}.', 'Sa voix est enrouée.', 'Il a avalé un chat.', 'Il sait miauler.', 'Il a très faim.'],
  ['Lani {a une faim de loup}.', 'Elle a très faim.', 'Elle a peur du loup.', 'Elle mange un loup.', 'Elle n\'a pas faim.'],
  ['Il {pleut des cordes}.', 'Il pleut très fort.', 'Des cordes tombent.', 'Il pleut un peu.', 'Il va neiger.'],
  ['Nalu {prend ses jambes à son cou}.', 'Elle s\'enfuit en courant.', 'Elle fait de la danse.', 'Elle vient de tomber.', 'Elle a mal au cou.'],
  ['Hoku {pose un lapin} à Lulu.', 'Il ne vient pas au rendez-vous.', 'Il lui offre un lapin.', 'Il dessine un lapin.', 'Il lui fait un câlin.'],
  ['Poe {a la main verte}.', 'Elle sait soigner les plantes.', 'Elle a fait de la peinture.', 'Elle est malade.', 'Elle porte un gant vert.'],
  ['Kai {a un cœur d\'or}.', 'Il est très gentil.', 'Il est très riche.', 'Il a un bijou.', 'Il est malade.'],
  ['Yuki {tombe dans les pommes}.', 'Elle s\'évanouit.', 'Elle cueille des pommes.', 'Elle glisse dans l\'herbe.', 'Elle adore les pommes.'],
  ['Lulu {dort sur ses deux oreilles}.', 'Il dort sans souci.', 'Il se bouche les oreilles.', 'Il dort debout.', 'Il entend mal.'],
  ['Momo {fait la tête}.', 'Il boude.', 'Il dessine une tête.', 'Il se coiffe.', 'Il rit très fort.'],
  ['Ce vélo {coûte les yeux de la tête}.', 'Il est très cher.', 'Il est très beau.', 'Il a deux yeux.', 'Il est gratuit.'],
  ['Koa {a un poil dans la main}.', 'Il est paresseux.', 'Il est très poilu.', 'Il s\'est blessé.', 'Il est très adroit.'],
  ['Bao {voit la vie en rose}.', 'Il est joyeux et confiant.', 'Il a des lunettes roses.', 'Il cueille des roses.', 'Il voit mal.'],
  ['Ahi {a mis les pieds dans le plat}.', 'Il a fait une gaffe.', 'Il a marché dans sa soupe.', 'Il s\'est lavé les pieds.', 'Il a cassé une assiette.'],
];
// [comment, comme quoi, trois faux]
export const COMPARAISONS = [
  ['fort', 'un bœuf', 'un lapin', 'un moineau', 'un escargot'], ['rusé', 'un renard', 'un mouton', 'un poisson', 'un canard'], ['têtu', 'une mule', 'une souris', 'une abeille', 'une fleur'],
  ['muet', 'une carpe', 'une cigale', 'une poule', 'une cloche'], ['doux', 'un agneau', 'un crocodile', 'un hérisson', 'un cactus'], ['bavard', 'une pie', 'une carpe', 'une tortue', 'une huître'],
  ['lent', 'un escargot', 'un lièvre', 'un guépard', 'un avion'], ['rapide', 'l\'éclair', 'l\'escargot', 'la tortue', 'le rocher'], ['gai', 'un pinson', 'un orage', 'un rocher', 'un cimetière'],
  ['sage', 'une image', 'une tempête', 'un singe', 'une puce'], ['léger', 'une plume', 'une enclume', 'un éléphant', 'un camion'], ['rouge', 'une tomate', 'une banane', 'un nuage', 'un citron'],
  ['malin', 'un singe', 'une huître', 'un caillou', 'une chaise'], ['maigre', 'un clou', 'un ballon', 'un éléphant', 'une baleine'], ['propre', 'un sou neuf', 'un cochon', 'une poubelle', 'une flaque'],
];

// ---------- À qui je parle ? ----------

// [à qui, pourquoi, proche ou non, la bonne phrase, trois fausses]
export const SITUATIONS = [
  ['À la directrice', 'pour avoir un livre', false, 'Pourrais-je emprunter ce livre ?', 'File-moi ton bouquin !', 'T\'as un truc à lire ?', 'Allez, passe ton livre !'],
  ['À un monsieur dans la rue', 'pour savoir l\'heure', false, 'Excusez-moi, quelle heure est-il ?', 'Hé, t\'as l\'heure ?', 'C\'est quoi, l\'heure ?', 'Dis l\'heure, vite !'],
  ['À la boulangère', 'pour acheter du pain', false, 'Bonjour, je voudrais du pain.', 'Salut, file du pain !', 'Du pain, vite !', 'T\'as du pain ?'],
  ['Au maître', 'pour qu\'il explique encore', false, 'Pouvez-vous répéter, Monsieur ?', 'J\'ai rien pigé !', 'Hé, répète !', 'C\'est quoi, ce truc ?'],
  ['Au maire', 'à la fin d\'une lettre', false, 'Je vous remercie, Monsieur.', 'Bisous, à plus !', 'Allez, salut !', 'Ciao, ciao !'],
  ['Au médecin', 'en entrant', false, 'Bonjour, Docteur.', 'Yo !', 'Coucou, toi !', 'Ça gaze ?'],
  ['À une dame', 'que tu as bousculée', false, 'Pardon, Madame.', 'Oups, pousse-toi !', 'Ben quoi ?', 'Tu gênes !'],
  ['Au téléphone', 'à une personne inconnue', false, 'Bonjour, qui est à l\'appareil ?', 'C\'est qui ?', 'T\'es qui, toi ?', 'Ouais, quoi ?'],
  ['À Bao, ton meilleur copain', 'pour jouer', true, 'Salut ! Tu viens jouer ?', 'Veuillez jouer avec moi.', 'Monsieur, jouons ensemble.', 'Auriez-vous envie de jouer ?'],
  ['À ta petite sœur', 'pour la consoler', true, 'Viens là, ça va passer.', 'Séchez vos larmes, Madame.', 'Veuillez ne plus pleurer.', 'Mes salutations distinguées.'],
  ['À ta mamie', 'au début d\'une lettre', true, 'Chère Mamie,', 'Madame,', 'Hé, toi !', 'Madame la grand-mère,'],
  ['À ton cousin', 'pour dire merci', true, 'Merci, tu es super !', 'Je vous remercie, Monsieur.', 'Recevez mes remerciements.', 'Soyez remercié.'],
];
export const FAMILIERS = [
  ['Koa a acheté une {bagnole}.', 'voiture', 'moto', 'maison', 'bague'], ['J\'ai lu un {bouquin} de pirates.', 'livre', 'journal', 'bouquet', 'message'],
  ['Bao a la {trouille} du noir.', 'peur', 'joie', 'nuit', 'grippe'], ['Momo est {crevé} ce soir.', 'fatigué', 'fâché', 'percé', 'content'],
  ['Lani a perdu ses {godasses}.', 'chaussures', 'lunettes', 'chaussettes', 'clés'], ['Hoku {bosse} toute la journée.', 'travaille', 'dort', 'joue', 'saute'],
  ['Ce film est {marrant}.', 'drôle', 'long', 'triste', 'marron'], ['Nalu n\'a rien {pigé}.', 'compris', 'mangé', 'vu', 'gagné'],
  ['Range tes {fringues} !', 'vêtements', 'jouets', 'livres', 'crayons'], ['Ce chapeau est {moche}.', 'laid', 'petit', 'mou', 'cher'],
  ['Une pie a {piqué} ma bague.', 'volé', 'cassé', 'avalé', 'rendu'], ['Il faut {se grouiller}.', 'se dépêcher', 'se laver', 'se taire', 'se cacher'],
  ['On {bouffe} à midi.', 'mange', 'part', 'joue', 'dort'], ['Cette {baraque} est très vieille.', 'maison', 'voiture', 'barque', 'route'],
  ['Kai a perdu tout son {fric}.', 'argent', 'temps', 'goûter', 'courage'], ['Ahi a un nouveau {pote}.', 'ami', 'pot', 'chien', 'voisin'],
  ['Cette {flotte} est glacée.', 'eau', 'plage', 'neige', 'soupe'], ['Lulu a trouvé un {boulot}.', 'travail', 'bouleau', 'ballon', 'lit'],
  ['Le {toubib} arrive bientôt.', 'médecin', 'facteur', 'maître', 'train'],
];
// [familier, courant, soutenu]
export const NIVEAUX = [
  ['bouquin', 'livre', 'ouvrage'], ['bagnole', 'voiture', 'automobile'], ['bosser', 'travailler', 'œuvrer'], ['bouffer', 'manger', 'se restaurer'],
  ['godasses', 'chaussures', 'souliers'], ['trouille', 'peur', 'effroi'], ['moche', 'laid', 'disgracieux'], ['flemmard', 'paresseux', 'indolent'],
  ['se grouiller', 'se dépêcher', 'se hâter'], ['piquer', 'voler', 'dérober'], ['baraque', 'maison', 'demeure'], ['boulot', 'travail', 'labeur'],
  ['crevé', 'fatigué', 'las'], ['dingue', 'fou', 'insensé'], ['flotte', 'eau', 'onde'],
];
