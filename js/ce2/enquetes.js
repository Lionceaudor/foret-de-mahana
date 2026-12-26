// Les textes de la Veillée des Lucioles, chapitres 4 à 6. Même écriture que textes.js, avec en plus :
// des intertitres (un par paragraphe, null quand il n'y en a pas), une phrase ou un intertitre à toucher.
import { ordre, q, texte } from './textes.js';

// phrase : extrait de la phrase à toucher ; partie : l'intertitre à toucher
export const phrase = (goal, extrait, good, indice) => ({ goal, phrase: extrait, good, indice });
export const partie = (goal, titre, good, indice) => ({ goal, partie: titre, good, indice });
export const fiche = (titre, parties, q) => ({ ...texte(titre, parties.map((x) => x[1]), q), h: parties.map((x) => x[0]) });
// Une enquête : un long texte, et ses questions dans l'ordre de l'histoire
export const enquete = (...x) => ({ ...texte(...x), suivre: true });

// ---------- 4. Lire entre les lignes ----------
export const DEVINER = [
  texte('Au suivant !', [
    '« Au suivant ! » appelle une dame en blouse blanche. / Samir se lève en se tenant la joue.',
    'Il s\'allonge dans le grand fauteuil et ouvre la bouche. / « C\'est une toute petite carie, dit la dame. Ce sera vite réparé ! »'], [
    q('Chez qui est Samir ?', 'chez le dentiste', ['chez le coiffeur', 'chez le boulanger', 'chez sa tante'], ['ouvre la bouche', 'carie'], 'Ouvrir la bouche, une carie… Il est <b>chez le dentiste</b> !'),
    q('Où Samir a-t-il mal ?', 'à une dent', ['au pied', 'au ventre', 'au genou'], ['la joue', 'carie'], 'Il se tient la joue et il a une carie : il a mal <b>à une dent</b>.'),
    q('Que faisait Samir au début ?', 'Il attendait son tour.', ['Il dormait.', 'Il se brossait les dents.', 'Il mangeait.'], 'Au suivant', '« Au suivant ! » : c\'est son tour. Avant, <b>il attendait</b>.')]),
  texte('Dans dix minutes', [
    'Un long sifflement retentit. / Derrière la vitre, les champs défilent à toute vitesse.',
    '« Vos billets, s\'il vous plaît ! » dit un homme à casquette. / Manon cherche dans sa poche. / Dans dix minutes, elle descendra sur le quai, et Papi sera là.'], [
    q('Où est Manon ?', 'dans un train', ['dans un avion', 'dans un ascenseur', 'à l\'école'], ['les champs', 'sur le quai'], 'Les champs défilent, il y a un quai : elle est <b>dans un train</b>.'),
    q('Que cherche Manon dans sa poche ?', 'son billet', ['un bonbon', 'ses clés', 'une photo de Papi'], ['Vos billets', 'dans sa poche'], 'L\'homme demande les billets : elle cherche <b>son billet</b>.'),
    q('Qui est l\'homme à casquette ?', 'le contrôleur', ['Papi', 'un cuisinier', 'un voisin'], 'Vos billets', 'Celui qui vérifie les billets, c\'est <b>le contrôleur</b>.')]),
  texte('Sur la pente', [
    'Anouk souffle sur ses gants. / Elle plante ses bâtons et regarde la pente toute blanche.',
    '« Plie les genoux ! » crie son moniteur. / Anouk s\'élance, tourne entre les drapeaux… et se retrouve sur les fesses. / Elle a de la neige jusque dans le cou. / Elle éclate de rire.'], [
    q('Que fait Anouk ?', 'du ski', ['du vélo', 'de la danse', 'de la natation'], ['ses bâtons', 'Plie les genoux'], 'Des bâtons, une pente, de la neige : elle fait <b>du ski</b>.'),
    q('Comment finit sa descente ?', 'Elle tombe.', ['Elle gagne une médaille.', 'Elle s\'arrête debout.', 'Elle casse un bâton.'], 'sur les fesses', 'Elle se retrouve sur les fesses : <b>elle est tombée</b>.'),
    q('Anouk s\'est-elle fait mal ?', 'Non, elle rit.', ['Oui, elle pleure.', 'Oui, au genou.', 'Oui, au bras.'], 'éclate de rire', '<b>Elle éclate de rire</b> : tout va bien !')]),
  texte('Chut !', [
    'Personne ne parle. / On entend seulement les pages qui se tournent.',
    'Paul pose trois romans sur le comptoir. / « Tu les as déjà finis ? » chuchote la dame. / Paul hoche la tête, puis file chercher deux bandes dessinées.'], [
    q('Où est Paul ?', 'à la bibliothèque', ['à la piscine', 'au cinéma', 'au marché'], ['les pages', 'trois romans'], 'Des livres et du silence : il est <b>à la bibliothèque</b>.'),
    q('Pourquoi la dame chuchote-t-elle ?', 'pour ne pas déranger', ['parce qu\'elle est fâchée', 'pour faire peur à Paul', 'parce qu\'elle a mal'], ['Personne ne parle', 'chuchote'], 'Les autres lisent : elle parle tout bas <b>pour ne pas les déranger</b>.'),
    q('Que peut-on dire de Paul ?', 'Il aime lire.', ['Il s\'ennuie.', 'Il n\'aime pas les livres.', 'Il a peur du noir.'], ['déjà finis', 'deux bandes dessinées'], 'Trois romans finis, et il en veut encore : <b>il aime lire</b> !')]),
];

export const RESSENTIR = [
  texte('Le parc', [
    'Léo regarde par la fenêtre et soupire. / Il avait déjà préparé son ballon. / Il enfile ses bottes et prend son parapluie.',
    '« Nous irons au parc une autre fois, dit sa maman. Viens, on va à la bibliothèque. »'], [
    q('Quel temps fait-il ?', 'Il pleut.', ['Il fait beau.', 'Il y a du vent.', 'Il fait très chaud.'], 'son parapluie', 'Des bottes et un parapluie : <b>il pleut</b> !'),
    q('Comment se sent Léo ?', 'déçu', ['fier', 'effrayé', 'amusé'], ['soupire', 'son ballon'], 'Il voulait jouer au parc : il est <b>déçu</b>.'),
    phrase('Touche la phrase qui montre que Léo est déçu.', 'soupire', 'Quand on est déçu, on <b>soupire</b>.', 'Que fait-on quand on est déçu ? On souffle un peu…')]),
  texte('Le grand jour', [
    'Derrière le rideau, Aya entend le public. / Ses mains tremblent et son ventre se serre.',
    '« C\'est à toi », murmure la maîtresse. / Aya avance, respire et se met à chanter. / À la fin, toute la salle se lève pour l\'applaudir !'], [
    q('Comment se sent Aya avant de chanter ?', 'inquiète', ['fâchée', 'jalouse', 'fatiguée'], 'Ses mains tremblent', 'Ses mains tremblent, son ventre se serre : elle est <b>inquiète</b>.'),
    phrase('Touche la phrase qui montre qu\'Aya est inquiète.', 'Ses mains tremblent', 'Les <b>mains</b> et le <b>ventre</b> d\'Aya montrent son inquiétude.', 'Cherche ce qui se passe dans son corps.'),
    q('Qu\'a pensé le public ?', 'Il a adoré.', ['Il s\'est ennuyé.', 'Il a eu peur.', 'Il n\'a rien entendu.'], 'toute la salle', 'Toute la salle se lève pour applaudir : <b>le public a adoré</b> !')]),
  texte('Le dernier biscuit', [
    'Il ne reste qu\'un biscuit dans la boîte. / Malik tend la main, mais sa sœur est plus rapide.',
    'Malik tape du pied et devient tout rouge. / Sa sœur le regarde, puis casse le biscuit en deux. / « Tiens, gros ronchon ! »'], [
    q('Comment se sent Malik sans biscuit ?', 'en colère', ['fier', 'content', 'effrayé'], 'tape du pied', 'Il tape du pied, il est tout rouge : il est <b>en colère</b>.'),
    phrase('Touche la phrase qui montre que Malik est en colère.', 'tape du pied', '<b>Taper du pied</b> et devenir <b>rouge</b> : c\'est la colère !', 'Que fait Malik avec son pied ?'),
    q('Que peut-on dire de sa sœur ?', 'Elle partage.', ['Elle garde tout.', 'Elle a peur de Malik.', 'Elle n\'a pas faim.'], 'en deux', 'Elle casse le biscuit en deux : <b>elle partage</b>.')]),
  texte('Dans la cave', [
    'Clac ! La lampe s\'éteint. / Quelque chose frôle la jambe de Lou. / Son cœur bat très fort et elle n\'ose plus bouger.',
    '« Miaou ! » / Lou éclate de rire et prend le petit coquin dans ses bras.'], [
    q('Comment se sent Lou dans le noir ?', 'effrayée', ['fière', 'jalouse', 'fâchée'], 'Son cœur bat', 'Son cœur bat fort, elle ne bouge plus : elle est <b>effrayée</b>.'),
    phrase('Touche la phrase qui montre que Lou a peur.', 'Son cœur bat', 'Un <b>cœur qui bat très fort</b> et ne plus oser bouger : c\'est la peur.', 'Que se passe-t-il dans son corps ?'),
    q('Qu\'est-ce qui a frôlé la jambe de Lou ?', 'un chat', ['une souris', 'une araignée', 'un fantôme'], ['Miaou', 'petit coquin'], '« Miaou ! » : c\'était <b>un chat</b>.')]),
  texte('Le gâteau de Timéo', [
    'Timéo a cassé les œufs et mesuré la farine sans aucune aide. / Il pose son gâteau sur la table avec un immense sourire.',
    '« C\'est moi qui l\'ai fait ! » répète-t-il. / Ses cousins en reprennent deux fois.'], [
    q('Comment se sent Timéo ?', 'fier', ['triste', 'inquiet', 'fâché'], ['immense sourire', 'C\'est moi'], 'Il a réussi tout seul : il est <b>fier</b> de lui.'),
    phrase('Touche la phrase qui montre que le gâteau est bon.', 'deux fois', 'On en <b>reprend</b> seulement quand c\'est bon !', 'Que font ceux qui le mangent ?')]),
];

export const POURQUOI = [
  texte('Encore un bon livre ?', [
    'Hier soir, Eva a lu sous sa couette jusqu\'à minuit. / Ce matin, elle n\'a pas entendu son réveil.',
    'Elle court, un lacet défait, une tartine à la main. / La grille de l\'école est déjà fermée. / Le gardien sourit : « Encore un bon livre ? »'], [
    q('Pourquoi Eva n\'a-t-elle pas entendu son réveil ?', 'Elle a lu trop tard.', ['Il est cassé.', 'Elle est malade.', 'C\'est dimanche.'], 'jusqu\'à minuit', 'Elle a lu jusqu\'à minuit : <b>elle n\'a pas assez dormi</b>.'),
    q('Pourquoi Eva court-elle ?', 'Elle est en retard.', ['Il pleut.', 'Elle fait la course.', 'Un chien la suit.'], ['Elle court', 'déjà fermée'], 'La grille est déjà fermée : <b>elle est en retard</b>.'),
    q('Pourquoi le gardien sourit-il ?', 'Il sait qu\'Eva adore lire.', ['Il veut sa tartine.', 'Il part en vacances.', 'Il ne connaît pas Eva.'], 'Le gardien', '« Encore » : ce n\'est pas la première fois. <b>Il sait qu\'elle adore lire</b>.')]),
  texte('Les salades de Papi', [
    'Le soir, Papi couvre ses salades avec un vieux drap. / « Cette nuit, il va geler », dit-il.',
    'Le lendemain, l\'herbe est toute blanche. / Les fleurs du voisin sont noires et molles. / Papi soulève le drap : ses salades sont bien vertes !'], [
    q('Pourquoi Papi met-il un drap ?', 'à cause du froid', ['à cause du soleil', 'à cause des oiseaux', 'pour faire joli'], 'il va geler', 'Il va geler : le drap protège les salades <b>du froid</b>.'),
    q('Pourquoi les fleurs du voisin sont-elles noires ?', 'Elles ont gelé.', ['Elles ont trop chaud.', 'Quelqu\'un les a peintes.', 'Un chat les a mangées.'], ['il va geler', 'Les fleurs'], 'Il a gelé pendant la nuit : <b>les fleurs ont gelé</b>.'),
    q('Pourquoi les salades sont-elles restées vertes ?', 'Le drap les a protégées.', ['Papi les a arrosées.', 'Il n\'a pas gelé.', 'Le voisin les a cueillies.'], ['un vieux drap', 'bien vertes'], '<b>Le drap les a protégées</b> du gel.')]),
  texte('La valise', [
    'Depuis hier, le chien Filou ne touche plus à sa gamelle. / Il reste couché à côté de la valise de Nino.',
    '« Je reviens dimanche », dit Nino en lui grattant l\'oreille. / Filou pose sa patte sur la valise. / Alors Nino en sort un pull et le laisse dans le panier du chien.'], [
    q('Pourquoi Filou ne mange-t-il plus ?', 'Il est triste.', ['Il a trop mangé.', 'Sa gamelle est vide.', 'Il dort tout le temps.'], ['sa gamelle', 'de la valise de Nino'], 'Il a compris que Nino s\'en va : <b>il est triste</b>.'),
    q('Pourquoi Filou pose-t-il sa patte sur la valise ?', 'Il veut garder Nino.', ['Il a mal à la patte.', 'Il cherche son os.', 'Il veut la casser.'], ['Je reviens', 'sa patte'], 'Pas de valise, pas de départ : <b>il veut garder Nino</b>.'),
    q('Pourquoi Nino laisse-t-il son pull ?', 'pour consoler Filou', ['Il est trop petit.', 'Il est tout sale.', 'pour alléger la valise'], ['sa patte', 'un pull'], 'Le pull sent Nino : c\'est <b>pour consoler Filou</b>.', 'Que sent le pull de Nino ?')]),
  texte('Attention, crapauds !', [
    'Les crapauds dorment tout l\'hiver dans la forêt. / Au printemps, ils partent pondre dans l\'étang. / Mais une route passe entre les deux !',
    'Des habitants ont posé un petit filet au bord de la route. / Chaque matin, ils ramassent les crapauds dans des seaux et les portent de l\'autre côté.'], [
    q('Pourquoi les crapauds vont-ils à l\'étang ?', 'pour pondre', ['pour dormir', 'pour se cacher', 'pour jouer'], 'partent pondre', 'Ils vont <b>pondre leurs œufs</b> dans l\'eau.'),
    q('Pourquoi la route est-elle un danger ?', 'à cause des voitures', ['à cause du froid', 'à cause des poissons', 'à cause des arbres'], 'une route passe', 'Le texte ne le dit pas, mais tu le sais : <b>des voitures</b> y roulent !', 'Qu\'est-ce qui roule sur une route ?'),
    q('Pourquoi les habitants les portent-ils ?', 'pour les faire traverser', ['pour les vendre', 'pour les manger', 'pour les garder'], 'de l\'autre côté', 'Dans les seaux, les crapauds <b>traversent la route</b> sans danger.')]),
];

// ---------- 5. Lire pour apprendre ----------
export const FICHES = [
  fiche('La luciole', [
    [null, 'La luciole est un petit insecte qui brille dans le noir.'],
    ['Où vit-elle ?', 'Elle aime les prés, les haies et les jardins. / Les lampadaires la gênent : elle préfère les nuits bien noires.'],
    ['Que mange-t-elle ?', 'La jeune luciole mange des escargots et des limaces. / Devenue adulte, elle ne mange presque plus.'],
    ['Pourquoi brille-t-elle ?', 'Sa lumière est un signal. / Elle l\'aide à trouver un compagnon ou une compagne.']], [
    partie('Peut-on voir une luciole dans un jardin ? Touche la partie où chercher.', 'Où vit-elle ?', 'Le jardin est un <b>endroit</b> : la réponse est là.', 'Le jardin, c\'est un <b>endroit</b>. Quel titre parle d\'un endroit ?'),
    q('À quoi sert la lumière de la luciole ?', 'à trouver un compagnon', ['à se réchauffer', 'à faire peur', 'à voir son chemin'], 'Elle l\'aide', 'C\'est un signal pour <b>trouver un compagnon</b> ou une compagne.'),
    q('Qu\'est-ce qui gêne la luciole ?', 'les lampadaires', ['les haies', 'la nuit', 'les escargots'], 'la gênent', '<b>Les lampadaires</b> éclairent trop : elle aime la nuit noire.')]),
  fiche('Le hérisson', [
    [null, 'Le hérisson est un petit mammifère couvert de piquants.'],
    ['Que mange-t-il ?', 'Il mange des insectes, des vers et des limaces. / Attention : le lait le rend malade !'],
    ['Que fait-il en hiver ?', 'Il dort dans un nid de feuilles jusqu\'au printemps.'],
    ['Comment se défend-il ?', 'Il se roule en boule. / Il a plus de cinq mille piquants !']], [
    partie('Peux-tu lui donner du lait ? Touche la partie où chercher.', 'Que mange-t-il ?', 'On y lit que <b>le lait le rend malade</b>.', 'Le lait, c\'est de la nourriture. Quel titre en parle ?'),
    partie('Un renard arrive ! Que va-t-il faire ? Touche la partie où chercher.', 'Comment se défend-il ?', 'On y lit qu\'il <b>se roule en boule</b>.', 'Le renard est un danger. Que fait-on face à un danger ?'),
    q('Où le hérisson dort-il en hiver ?', 'dans un nid de feuilles', ['dans un arbre', 'dans l\'eau', 'dans la neige'], 'Il dort', 'Il dort <b>dans un nid de feuilles</b> jusqu\'au printemps.')]),
  fiche('Les volcans', [
    [null, 'Un volcan est un endroit où de la roche fondue peut sortir de la Terre.'],
    ['Que se passe-t-il quand il se réveille ?', 'De la lave, des cendres et des gaz en sortent. / La lave est de la roche si chaude qu\'elle coule.'],
    ['Est-ce dangereux ?', 'Oui. / Des savants surveillent les volcans pour prévenir les habitants à temps.'],
    ['Y en a-t-il en France ?', 'À La Réunion, le Piton de la Fournaise se réveille souvent. / En Auvergne, les volcans sont endormis.']], [
    partie('Qui surveille les volcans ? Touche la partie où chercher.', 'Est-ce dangereux ?', '<b>Des savants</b> les surveillent, car c\'est dangereux.', 'Pourquoi surveille-t-on quelque chose ?'),
    partie('Y a-t-il un volcan à La Réunion ? Touche la partie où chercher.', 'Y en a-t-il en France ?', 'La Réunion est une île <b>française</b>.', 'La Réunion est une île française.'),
    q('Qu\'est-ce que la lave ?', 'de la roche fondue', ['de l\'eau chaude', 'du sable', 'de la fumée'], 'si chaude', 'C\'est <b>de la roche</b> si chaude qu\'elle coule.')]),
  fiche('Les pompiers', [
    [null, 'Les pompiers viennent au secours des gens, le jour comme la nuit.'],
    ['Que font-ils ?', 'Ils éteignent les incendies. / Mais le plus souvent, ils soignent des malades et des blessés.'],
    ['Comment les appeler ?', 'On compose le 18 ou le 112. / On dit son nom, l\'adresse et ce qui se passe.'],
    ['Qui peut devenir pompier ?', 'Des femmes et des hommes en bonne santé. / Beaucoup sont volontaires : ils ont aussi un autre métier.']], [
    partie('Il y a le feu ! Quel numéro faire ? Touche la partie où chercher.', 'Comment les appeler ?', 'Pour les <b>appeler</b>, on compose le 18 ou le 112.', 'Un numéro, ça sert à téléphoner.'),
    q('Que font les pompiers le plus souvent ?', 'Ils soignent des gens.', ['Ils éteignent des feux.', 'Ils sauvent des chats.', 'Ils lavent leur camion.'], 'le plus souvent', 'Le plus souvent, <b>ils soignent</b> des malades et des blessés.'),
    q('Que faut-il dire au téléphone ?', 'l\'adresse', ['son âge', 'la météo', 'le nom de son école'], 'On dit son nom', 'Sans <b>l\'adresse</b>, les pompiers ne savent pas où aller !')]),
];

export const CONSIGNES = [
  fiche('La salade de fruits', [
    ['Il te faut', 'Deux oranges, trois bananes, une pomme et un peu de miel.'],
    ['Préparation', 'Épluche les fruits. / Avec un adulte, coupe-les en morceaux. / Ajoute le miel et mélange. / Laisse une heure au frais.']], [
    ordre([['Éplucher les fruits.', 'Épluche'], ['Couper les fruits.', 'coupe-les'], ['Ajouter le miel.', 'Ajoute'], ['Mettre au frais.', 'au frais']]),
    q('Combien faut-il de bananes ?', 'trois', ['une', 'deux', 'quatre'], 'trois bananes', 'Il faut <b>trois</b> bananes et deux oranges.'),
    q('Que faut-il faire avec un adulte ?', 'couper les fruits', ['mélanger', 'ajouter le miel', 'attendre une heure'], 'Avec un adulte', 'Un couteau, ça coupe : on se fait aider pour <b>couper les fruits</b>.')]),
  fiche('Le jeu du foulard', [
    ['Le but', 'Rapporter le foulard dans son camp.'],
    ['Comment jouer ?', 'On fait deux équipes. / On pose un foulard au milieu du terrain. / Dans chaque équipe, chaque joueur a un numéro. / Quand le meneur crie un numéro, les deux joueurs qui le portent courent vers le foulard.'],
    ['Attention !', 'Si tu es touché avec le foulard, l\'autre équipe marque le point.']], [
    q('Que faut-il faire pour gagner ?', 'rapporter le foulard', ['toucher le meneur', 'crier un numéro', 'cacher le foulard'], 'Rapporter', 'Le but est de <b>rapporter le foulard</b> dans son camp.'),
    q('Le meneur crie « 3 ». Qui court ?', 'les deux numéros 3', ['trois joueurs', 'tout le monde', 'le meneur'], 'Quand le meneur', 'Il y a un numéro 3 dans chaque équipe : <b>les deux</b> courent.'),
    q('Et si tu es touché avec le foulard ?', 'L\'autre équipe marque.', ['Tu marques un point.', 'Tu changes de numéro.', 'Le jeu est fini.'], 'Si tu es touché', '<b>L\'autre équipe marque</b> le point. Cours vite !')]),
  fiche('Des radis dans un pot', [
    ['Quand ?', 'De mars à septembre.'],
    ['Il te faut', 'Un pot, du terreau, des graines et un arrosoir.'],
    ['Comment faire ?', 'Remplis le pot de terreau. / Pose les graines sans les serrer. / Couvre-les d\'un peu de terre. / Arrose un peu chaque jour. / Un mois plus tard, croque tes radis !']], [
    ordre([['Remplir le pot.', 'Remplis'], ['Poser les graines.', 'Pose les'], ['Couvrir de terre.', 'Couvre-les'], ['Arroser.', 'Arrose']]),
    q('Quel mois peut-on semer des radis ?', 'en avril', ['en janvier', 'en novembre', 'en décembre'], 'De mars', '<b>Avril</b> est entre mars et septembre.', 'Quel mois est entre mars et septembre ?'),
    q('Combien de temps faut-il attendre ?', 'un mois', ['un jour', 'une semaine', 'un an'], 'croque tes radis', 'On croque les radis <b>un mois</b> plus tard.')]),
  fiche('À la piscine', [
    ['Avant de nager', 'Prends une douche. / Mets ton bonnet : il est obligatoire.'],
    ['Dans l\'eau', 'Reste dans le petit bassin si tu ne sais pas nager.'],
    ['Au bord du bassin', 'Il est interdit de courir, car le sol glisse. / On mange dehors, sur la pelouse.']], [
    q('Pourquoi est-il interdit de courir ?', 'Le sol glisse.', ['C\'est trop petit.', 'Ça fait du bruit.', 'L\'eau est froide.'], 'interdit de courir', 'On court, on glisse, on tombe : <b>le sol glisse</b> !'),
    q('Qu\'est-ce qui est obligatoire ?', 'un bonnet', ['un masque', 'des palmes', 'des lunettes'], 'obligatoire', '<b>Le bonnet</b> est obligatoire pour tout le monde.'),
    q('Où peut-on prendre son goûter ?', 'sur la pelouse', ['au bord du bassin', 'sous la douche', 'dans le petit bassin'], 'On mange', 'On mange dehors, <b>sur la pelouse</b>.')]),
];

export const AFFICHES = [
  fiche('La fête de l\'école', [
    [null, 'Samedi 20 juin, de 14 heures à 18 heures, dans la cour.'],
    ['Les jeux', 'Pêche aux canards, course en sac et chamboule-tout.'],
    ['Le goûter', 'Les CM2 vendent des gâteaux. / L\'argent paiera leur voyage à la mer.'],
    ['Et s\'il pleut ?', 'La fête aura lieu dans le gymnase.']], [
    q('À quelle heure la fête finit-elle ?', 'à 18 heures', ['à 14 heures', 'à 20 heures', 'à 16 heures'], 'Samedi', 'De 14 heures à <b>18 heures</b> : elle finit à 18 heures.'),
    q('À quoi servira l\'argent des gâteaux ?', 'à payer un voyage', ['à réparer la cour', 'à acheter des canards', 'à payer le gymnase'], 'paiera', 'L\'argent paiera <b>le voyage à la mer</b> des CM2.'),
    q('Il pleut le 20 juin. Où vas-tu ?', 'dans le gymnase', ['dans la cour', 'à la mer', 'à la maison'], 'La fête aura lieu', 'S\'il pleut, la fête est <b>dans le gymnase</b>.')]),
  fiche('Chat perdu', [
    [null, 'Caramel a disparu mardi, rue des Lilas.'],
    ['Comment le reconnaître ?', 'Il est roux, avec une patte blanche et un collier vert.'],
    ['Vous l\'avez vu ?', 'Il est très timide : ne courez pas après lui. / Appelez-nous, même tard le soir !'],
    ['Récompense', 'Un énorme gâteau au chocolat. / La famille Petit']], [
    q('Comment reconnaître Caramel ?', 'à sa patte blanche', ['à son collier rouge', 'à sa queue noire', 'à ses yeux bleus'], 'Il est roux', 'Il est roux, avec <b>une patte blanche</b> et un collier vert.'),
    q('Que faire si on voit Caramel ?', 'appeler la famille Petit', ['courir après lui', 'le garder chez soi', 'lui donner du gâteau'], 'Appelez-nous', '« Appelez-nous » : il faut <b>appeler la famille</b>.'),
    q('Pourquoi ne faut-il pas courir après lui ?', 'Il aurait peur.', ['Il mord.', 'Il court trop vite.', 'Il est blessé.'], 'très timide', 'Il est timide : <b>il aurait peur</b> et se sauverait.')]),
  texte('Un message pour l\'école', [
    'Bonjour Madame Roy,', 'Léna a de la fièvre : elle ne viendra pas en classe aujourd\'hui.',
    'Pouvez-vous donner ses devoirs à Hugo, notre voisin ? / Il les déposera chez nous ce soir.',
    'Merci beaucoup !', 'Le papa de Léna'], [
    q('Qui a écrit ce message ?', 'le papa de Léna', ['Léna', 'Hugo', 'Madame Roy'], 'Le papa', 'La signature est à la fin : c\'est <b>le papa de Léna</b>.'),
    q('Qui est sûrement Madame Roy ?', 'la maîtresse de Léna', ['la maman de Léna', 'la voisine', 'la sœur de Hugo'], ['en classe', 'ses devoirs'], 'Elle donne les devoirs : c\'est <b>la maîtresse</b>.', 'Qui donne des devoirs aux élèves ?'),
    q('Que doit faire Hugo ?', 'apporter les devoirs', ['soigner Léna', 'écrire à Madame Roy', 'rester chez lui'], ['à Hugo', 'déposera'], 'Hugo habite à côté : il va <b>apporter les devoirs</b>.')]),
  fiche('La bibliothèque', [
    ['Horaires', 'Mercredi et samedi, de 10 heures à 18 heures. / Fermée le lundi. / Les autres jours, de 16 heures à 18 heures.'],
    ['Emprunter', 'La carte est gratuite pour les enfants. / Tu peux prendre cinq livres pendant trois semaines.'],
    ['L\'heure du conte', 'Chaque mercredi à 15 heures, dans la salle bleue.']], [
    q('Quel jour la bibliothèque est-elle fermée ?', 'le lundi', ['le mercredi', 'le samedi', 'le jeudi'], 'Fermée', 'Elle est fermée <b>le lundi</b>.'),
    q('Combien de livres peut-on emprunter ?', 'cinq', ['trois', 'dix', 'quinze'], 'cinq livres', '<b>Cinq livres</b>, pendant trois semaines.', 'Attention : cherche les livres, pas les semaines !'),
    q('Quand peut-on écouter un conte ?', 'le mercredi à 15 heures', ['le samedi à 10 heures', 'le lundi à 16 heures', 'tous les jours à 18 heures'], 'à 15 heures', 'L\'heure du conte est <b>le mercredi à 15 heures</b>.')]),
];

// ---------- 6. La grande enquête ----------
export const MYSTERES = [
  enquete('Le gâteau disparu', [
    'Cet après-midi, Bao a posé un gâteau aux noix sur la souche. / Il est ensuite parti chercher des lanternes pour la veillée. / À son retour, la souche était vide !',
    'Bao a réuni ses amis. / « Moi, je dormais », a dit Hina la chouette en bâillant. / « J\'étais au potager », a dit Lani la lapine, les pattes pleines de terre. / Momo le singe n\'a rien dit. / Il regardait ses pieds.',
    'Bao a observé le sol : aucune trace de pas. / Puis il a levé la tête. / Tout en haut du grand chêne, il y avait des miettes sur une branche.',
    '« J\'ai vu de gros nuages noirs, a enfin murmuré Momo. / Alors j\'ai rangé le gâteau dans le creux de l\'arbre. / J\'en ai juste goûté un petit morceau… » / Tout le monde a éclaté de rire.'], [
    q('Pourquoi Bao a-t-il quitté la souche ?', 'pour chercher des lanternes', ['pour dormir', 'pour voir Lani', 'pour cueillir des noix'], 'des lanternes', 'Il est parti <b>chercher des lanternes</b> pour la veillée.'),
    q('Où était Lani ?', 'au potager', ['dans son lit', 'dans le chêne', 'près de la souche'], 'au potager', 'Elle a encore les pattes pleines de terre : elle était <b>au potager</b>.'),
    phrase('Touche la phrase qui montre que Momo est gêné.', 'Il regardait ses pieds', 'Quand on est gêné, on <b>baisse les yeux</b>.', 'Où regarde-t-on quand on cache quelque chose ?'),
    q('Qu\'est-ce que Bao ne trouve pas sur le sol ?', 'des traces de pas', ['des noix', 'des feuilles', 'sa lanterne'], 'aucune trace', 'Il n\'y a <b>aucune trace de pas</b>. Bizarre !'),
    phrase('Touche la phrase qui parle de l\'indice trouvé dans l\'arbre.', 'des miettes', '<b>Des miettes</b> sur une branche : le gâteau est passé par là !', 'Cherche ce que Bao voit quand il lève la tête.'),
    q('Qui a déplacé le gâteau ?', 'Momo', ['Hina', 'Lani', 'Bao'], ['a enfin murmuré', 'j\'ai rangé'], '<b>Momo</b> avoue : il a rangé le gâteau dans l\'arbre.'),
    q('Pourquoi Momo l\'a-t-il déplacé ?', 'pour le protéger', ['pour tout manger', 'pour fâcher Bao', 'pour le vendre'], ['nuages noirs', 'j\'ai rangé'], 'Il allait pleuvoir : Momo a mis le gâteau <b>à l\'abri</b>.', 'Que font les gros nuages noirs, en général ?'),
    ordre([['Bao pose le gâteau.', 'sur la souche'], ['Le gâteau disparaît.', 'était vide'], ['Bao voit des miettes.', 'des miettes'], ['Momo dit la vérité.', 'a enfin murmuré']])]),
  enquete('Le fantôme du grenier', [
    'Depuis trois nuits, Théo entend des bruits au-dessus de sa chambre. / Toc… toc… frrrt ! / « C\'est un fantôme », dit son petit frère Max.',
    'Théo ne croit pas aux fantômes. / Samedi, il étale de la farine sur le plancher du grenier. / « Si quelqu\'un passe, il laissera des traces », explique-t-il.',
    'Dimanche matin, les deux frères montent l\'escalier sans bruit. / Dans la farine, il y a de petites marques de pattes ! / Elles vont d\'un trou dans le toit jusqu\'à un vieux fauteuil.',
    'Max se penche derrière le fauteuil. / Là, un loir dort dans un nid de laine, la queue sur le nez. / Autour de lui, il y a une montagne de noisettes.',
    '« Voilà notre fantôme, chuchote Théo. Il fait rouler ses provisions toute la nuit ! » / Max referme la porte tout doucement.'], [
    q('Quand Théo entend-il des bruits ?', 'la nuit', ['le matin', 'à midi', 'pendant l\'école'], 'Depuis trois nuits', 'Il les entend depuis trois <b>nuits</b>.'),
    q('Que pense Max au début ?', 'C\'est un fantôme.', ['C\'est un loir.', 'C\'est le vent.', 'C\'est son frère.'], 'C\'est un fantôme', 'Max croit que c\'est <b>un fantôme</b>.'),
    q('Pourquoi Théo met-il de la farine ?', 'pour voir des traces', ['pour faire un gâteau', 'pour nettoyer', 'pour nourrir le loir'], ['de la farine sur', 'laissera des traces'], 'Celui qui passe <b>laisse des traces</b> dans la farine. Malin !'),
    phrase('Touche la phrase qui prouve qu\'un animal est passé.', 'marques de pattes', '<b>Des marques de pattes</b> : un fantôme n\'a pas de pattes !', 'Que trouvent-ils dans la farine ?'),
    q('Où dort le loir ?', 'derrière le fauteuil', ['dans la farine', 'sur le toit', 'dans l\'escalier'], ['Max se penche', 'un loir dort'], 'Max le trouve <b>derrière le fauteuil</b>.'),
    q('Qu\'est-ce qui faisait « toc, toc, frrrt » ?', 'des noisettes qui roulent', ['le fauteuil', 'la porte', 'les pas de Max'], ['de noisettes', 'ses provisions'], 'Ses provisions, ce sont <b>les noisettes</b> : elles roulent !', 'Quelles sont les provisions du loir ?'),
    q('Pourquoi Max ferme-t-il la porte doucement ?', 'pour laisser dormir le loir', ['Il a peur du fantôme.', 'La porte est cassée.', 'Il joue à cache-cache.'], ['un loir dort', 'tout doucement'], 'Le loir dort : Max ne veut <b>pas le réveiller</b>.'),
    ordre([['Théo entend des bruits.', 'Depuis trois nuits'], ['Il étale de la farine.', 'de la farine sur'], ['Ils voient des marques.', 'marques de pattes'], ['Max trouve le loir.', 'un loir dort']])]),
];

export const AVENTURES = [
  enquete('La bouteille à la mer', [
    'Un matin, Kai le dauphin trouve une bouteille coincée dans les algues. / À l\'intérieur, il y a un papier roulé. / « Je ne peux pas l\'ouvrir avec mes nageoires ! » dit-il.',
    'Il pousse la bouteille jusqu\'à la plage. / Nalu la loutre tire sur le bouchon. / Pop ! / Sur le papier, on a dessiné une île, un palmier et une croix rouge.',
    '« C\'est l\'île aux Palmes ! » s\'écrie Vai la grenouille. / Les trois amis partent aussitôt. / Vai s\'assoit sur le dos de Kai, et Nalu nage à côté.',
    'Sous le palmier, ils creusent longtemps. / Enfin, la pelle de Nalu tape contre un coffre. / Dedans, il n\'y a ni or ni bijoux, mais des centaines de graines ! / Un petit mot les accompagne : « Plantez-les, et l\'île sera un vrai trésor. »',
    'Au printemps suivant, des fleurs de toutes les couleurs couvrent l\'île.'], [
    q('Où Kai trouve-t-il la bouteille ?', 'dans les algues', ['sur la plage', 'sous le palmier', 'dans un coffre'], 'dans les algues', 'La bouteille était coincée <b>dans les algues</b>.'),
    q('Pourquoi Kai n\'ouvre-t-il pas la bouteille ?', 'Il n\'a pas de mains.', ['Il a peur.', 'Elle est vide.', 'Il est pressé.'], 'mes nageoires', 'Avec des nageoires, <b>on ne peut pas tirer un bouchon</b> !'),
    q('Que montre la croix rouge ?', 'où creuser', ['un hôpital', 'où habite Kai', 'où nager'], ['une croix rouge', 'ils creusent'], 'La croix montre <b>où creuser</b> : le coffre est là.', 'Que font les amis en arrivant sur l\'île ?'),
    q('Comment Vai va-t-elle sur l\'île ?', 'sur le dos de Kai', ['en bateau', 'à la nage', 'en volant'], 'sur le dos', 'Elle voyage <b>sur le dos de Kai</b>.'),
    phrase('Touche la phrase qui dit ce qu\'il y a dans le coffre.', 'de graines', 'Pas d\'or : <b>des graines</b> !', 'Cherche le mot « Dedans ».'),
    q('Que demande le petit mot ?', 'de planter les graines', ['de les manger', 'de les vendre', 'de rendre le coffre'], 'Plantez-les', '« Plantez-les » : il faut <b>planter les graines</b>.'),
    q('Quel est le vrai trésor ?', 'les fleurs de l\'île', ['des bijoux', 'la bouteille', 'une pelle en or'], ['un vrai trésor', 'des fleurs'], 'Les graines ont poussé : le trésor, ce sont <b>les fleurs</b>.'),
    ordre([['Kai trouve une bouteille.', 'dans les algues'], ['Nalu tire le bouchon.', 'le bouchon'], ['La pelle tape un coffre.', 'contre un coffre'], ['L\'île est pleine de fleurs.', 'des fleurs']])]),
  enquete('Dans le brouillard', [
    'Sarah et son père marchent vers le refuge de montagne. / Tout à coup, le brouillard tombe. / On ne voit plus le sentier !',
    '« On s\'arrête, dit son père. Marcher sans rien voir, c\'est dangereux. » / Ils s\'assoient contre un rocher et enfilent leurs gros pulls. / Sarah partage son chocolat.',
    'Soudain, elle dresse l\'oreille. / Ding, ding… / « Des cloches ! Il y a un troupeau tout près. » / Elle sort son sifflet et souffle trois fois.',
    'Un chien blanc surgit du brouillard, suivi d\'une bergère. / « Vous avez bien fait de ne pas bouger, dit-elle. Le ravin est juste là. »',
    'Une heure plus tard, ils boivent une bonne soupe au refuge. / Le chien s\'endort sur les pieds de Sarah.'], [
    q('Où vont Sarah et son père ?', 'au refuge', ['au ravin', 'à la ferme', 'à l\'école'], 'vers le refuge', 'Ils marchent <b>vers le refuge</b> de montagne.'),
    q('Pourquoi s\'arrêtent-ils ?', 'On ne voit plus rien.', ['Ils sont arrivés.', 'Le chien leur fait peur.', 'Sarah a mal au pied.'], ['plus le sentier', 'On s\'arrête'], 'Avec le brouillard, <b>on ne voit plus rien</b> : c\'est dangereux.'),
    phrase('Touche la phrase qui montre qu\'il fait froid.', 'leurs gros pulls', 'Ils mettent <b>leurs gros pulls</b> : il fait froid.', 'Que met-on quand on a froid ?'),
    q('D\'où vient le bruit « ding, ding » ?', 'd\'un troupeau', ['de l\'école', 'du sifflet', 'du refuge'], 'Des cloches', 'Ce sont les cloches <b>d\'un troupeau</b>.'),
    q('Pourquoi Sarah siffle-t-elle ?', 'pour qu\'on les trouve', ['pour faire de la musique', 'pour réveiller son père', 'pour chasser le chien'], ['un troupeau', 'son sifflet'], 'Un berger est sûrement près du troupeau : elle siffle <b>pour qu\'on les trouve</b>.', 'Qui y a-t-il souvent à côté d\'un troupeau ?'),
    q('Que pouvait-il arriver s\'ils marchaient ?', 'tomber dans le ravin', ['rater la soupe', 'perdre le chien', 'casser le sifflet'], 'Vous avez bien fait', 'Le ravin était juste là : ils pouvaient <b>tomber dedans</b>.'),
    q('Que pense le chien de Sarah ?', 'Il l\'aime bien.', ['Il a peur d\'elle.', 'Il est fâché.', 'Il veut la mordre.'], 's\'endort sur', 'Il s\'endort sur ses pieds : <b>il l\'aime bien</b> !'),
    ordre([['Le brouillard tombe.', 'le brouillard tombe'], ['Sarah entend des cloches.', 'Des cloches'], ['Un chien blanc arrive.', 'Un chien blanc'], ['Ils boivent une soupe.', 'une bonne soupe']])]),
];

export const ENQUETE = [
  enquete('Le nez rouge', [
    'Lundi matin, toute la ville rit : la statue de la place a le nez rouge ! / Le maire, lui, ne rit pas du tout. / « Qui a fait ça ? » gronde-t-il.',
    'Lila mène l\'enquête avec son carnet. / Au pied de la statue, elle trouve une plume noire et blanche, et une goutte rouge. / Elle renifle : ça sent la cerise !',
    'Le boulanger a les mains rouges, car il prépare des tartes aux framboises. / « Je n\'ai pas quitté ma cuisine depuis quatre heures », jure-t-il.',
    'La fleuriste montre le cerisier de sa cour. / « On me vole des cerises tous les matins », soupire-t-elle.',
    'Le lendemain, Lila se cache derrière un banc. / À six heures, une pie se pose sur la tête de la statue. / Elle tient une grosse cerise dans son bec. / Elle l\'écrase sur le nez de pierre et se régale.',
    'Lila referme son carnet. / « Affaire classée, Monsieur le maire ! »'], [
    q('Qu\'est-ce qui fait rire toute la ville ?', 'le nez de la statue', ['le nez du maire', 'le carnet de Lila', 'une tarte'], 'toute la ville', 'La statue a <b>le nez rouge</b> !'),
    q('Comment se sent le maire ?', 'fâché', ['amusé', 'fier', 'endormi'], ['ne rit pas', 'gronde'], 'Il ne rit pas et il gronde : il est <b>fâché</b>.'),
    phrase('Touche la phrase qui montre que la goutte n\'est pas de la peinture.', 'ça sent la cerise', 'La peinture ne sent pas <b>la cerise</b> !', 'Lila utilise son nez…'),
    q('Pourquoi le boulanger a-t-il les mains rouges ?', 'à cause des framboises', ['à cause de la peinture', 'à cause des cerises', 'à cause du froid'], 'Le boulanger', 'Il fait des tartes <b>aux framboises</b>. Ce n\'est pas lui !'),
    q('Qui vole les cerises de la fleuriste ?', 'la pie', ['le boulanger', 'le maire', 'Lila'], ['On me vole', 'dans son bec'], '<b>La pie</b> arrive avec une grosse cerise dans le bec.'),
    q('D\'où vient la plume noire et blanche ?', 'de la pie', ['du chapeau du maire', 'du carnet', 'd\'un pigeon gris'], ['une plume', 'une pie se pose'], 'La pie est noire et blanche : c\'est <b>sa plume</b>.', 'Quel oiseau se pose sur la statue ?'),
    q('Pourquoi le nez est-il rouge ?', 'La pie y écrase des cerises.', ['Quelqu\'un l\'a peint.', 'La statue a un rhume.', 'Le boulanger l\'a touché.'], 'Elle l\'écrase', '<b>Le jus des cerises</b> coule sur le nez. Mystère résolu !'),
    ordre([['Toute la ville rit.', 'toute la ville'], ['Lila trouve une plume.', 'une plume'], ['La fleuriste se plaint.', 'On me vole'], ['Lila voit la pie.', 'une pie se pose']])]),
  enquete('La nuit sans lucioles', [
    'Ce soir, c\'est la grande veillée. / Tous les amis sont assis dans la clairière, mais il fait trop noir pour lire. / Aucune luciole ne brille !',
    '« Elles étaient là hier », s\'étonne Lulu le koala. / Koa le tigre remarque alors une lumière très blanche, au bout du chemin. / C\'est un grand lampadaire tout neuf, près du pont.',
    'Yuki la renarde ouvre son livre sur les insectes et le lit à la lueur du lampadaire. / « Écoutez ! Quand il y a trop de lumière, les lucioles se cachent et n\'allument plus leur lanterne. »',
    'Les amis frappent chez Hoku le hérisson, qui a posé le lampadaire. / « Je voulais seulement que personne ne tombe dans la rivière », dit-il, tout triste.',
    'Poe la tortue a une idée. / « Mettons une petite lampe qui s\'allume seulement quand quelqu\'un passe ! »',
    'Hoku éteint le lampadaire. / Une lueur apparaît dans l\'herbe, puis dix, puis cent. / « Chut, dit Poe. L\'histoire peut commencer. »'], [
    q('Quel est le problème, ce soir ?', 'Il fait trop noir pour lire.', ['Il pleut.', 'Le livre est perdu.', 'Tout le monde dort.'], ['trop noir', 'Aucune luciole'], 'Sans lucioles, <b>il fait trop noir pour lire</b>.'),
    q('Qu\'y a-t-il de nouveau près du pont ?', 'un lampadaire', ['une rivière', 'une clairière', 'une luciole'], 'tout neuf', '<b>Un grand lampadaire</b> tout neuf : c\'est le premier indice.'),
    q('Où Yuki trouve-t-elle l\'explication ?', 'dans un livre', ['chez Hoku', 'sur le pont', 'dans l\'herbe'], 'son livre', 'Elle la lit <b>dans son livre</b> sur les insectes.'),
    q('Pourquoi les lucioles se cachent-elles ?', 'Il y a trop de lumière.', ['Elles ont peur de Hoku.', 'Elles ont froid.', 'Elles sont tombées dans l\'eau.'], 'trop de lumière', '<b>Trop de lumière</b> : elles n\'allument plus leur lanterne.'),
    q('Pourquoi Hoku a-t-il posé le lampadaire ?', 'pour éviter un accident', ['pour chasser les lucioles', 'pour lire chez lui', 'pour décorer le pont'], 'Je voulais', 'Il voulait que personne ne tombe : c\'était <b>pour éviter un accident</b>.'),
    q('Quelle est l\'idée de Poe ?', 'une petite lampe qui s\'éteint', ['un lampadaire plus grand', 'fermer le pont', 'rentrer à la maison'], 'Mettons', 'La petite lampe s\'allume quand on passe, puis <b>elle s\'éteint</b>.'),
    phrase('Touche la phrase qui montre que les lucioles reviennent.', 'Une lueur apparaît', 'Une lueur, puis dix, puis cent : <b>les revoilà</b> !', 'Que voit-on dans l\'herbe à la fin ?'),
    ordre([['Aucune luciole ne brille.', 'Aucune luciole'], ['Koa voit un lampadaire.', 'Koa le tigre'], ['Hoku explique tout.', 'Je voulais'], ['Les lucioles reviennent.', 'Une lueur apparaît']])]),
];
