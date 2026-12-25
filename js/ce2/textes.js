// Les textes de la Veillée des Lucioles (chapitres 1 à 3), écrits pour le jeu. Écriture des textes : voir page.js.
// q(question, bonne réponse, [3 mauvaises], extrait(s) à relire, explication, indice si « relis la phrase » ne suffit pas)
export const texte = (titre, p, q) => ({ titre, p, q });
export const q = (goal, ok, faux, lum, good, indice) => ({ goal, ok, faux, lum: [lum].flat(), good, indice });
// ordre([[étape, extrait à relire]…]) : les étapes, de la première à la dernière
export const ordre = (etapes) => ({ etapes });
const TITRE = 'Le titre parle de <b>toute</b> l\'histoire, pas d\'un petit bout.';
const titre = (ok, faux, lum) => q('Quel est le meilleur titre ?', ok, faux, lum, 'Presque <b>tout le texte</b> parle de ça.', TITRE);
const resume = (ok, faux, lum) => q('Quelle phrase raconte tout le texte en peu de mots ?', ok, faux, lum, 'C\'est <b>l\'essentiel</b> du texte.', 'Cherche la phrase qui dit le plus <b>important</b>.');

// ---------- 1. Qui, où, quand ? ----------
export const QUI = [
  texte('Le nouveau', [
    'Ce matin, la maîtresse ouvre la porte à un garçon aux cheveux roux. / « Voici Tom, dit-elle. Il arrive de Marseille. »',
    'Tom regarde ses chaussures. / Au premier rang, Inès lui fait un grand signe. / « Viens, il y a une place à côté de moi ! »',
    'À la récréation, elle lui présente son frère Sacha, qui est au CM1.'], [
    q('Qui est le nouveau de la classe ?', 'Tom', ['Sacha', 'Inès', 'la maîtresse'], 'Voici Tom', 'C\'est <b>Tom</b> : il arrive de Marseille.'),
    q('Qui propose une place à Tom ?', 'Inès', ['Sacha', 'la maîtresse', 'son voisin'], ['Au premier rang', 'à côté de moi'], '<b>Inès</b> lui fait signe et lui dit de venir.'),
    q('Qui est Sacha ?', 'le frère d\'Inès', ['le frère de Tom', 'le nouveau', 'le maître'], 'son frère Sacha', 'Inès présente son frère : Sacha est <b>le frère d\'Inès</b>.')]),
  texte('Les carottes de Lani', [
    'Lani la lapine compte ses carottes : il en manque trois ! / « Ce n\'est pas moi, dit Momo le singe. Je n\'aime que les pêches. » / « Moi, je dormais », dit Hoku le hérisson.',
    'Soudain, la terre bouge. / Une petite taupe sort la tête, un bout de carotte sur le nez. / « Pardon, j\'avais si faim ! »',
    'Lani sourit et lui donne encore une carotte.'], [
    q('Qui a pris les carottes ?', 'la taupe', ['Momo', 'Hoku', 'Lani'], ['Une petite taupe', 'si faim'], 'C\'est <b>la taupe</b> : elle a un bout de carotte sur le nez !'),
    q('Qui n\'aime que les pêches ?', 'Momo', ['Hoku', 'Lani', 'la taupe'], 'que les pêches', 'C\'est <b>Momo</b> qui le dit.'),
    q('À qui sont les carottes ?', 'à Lani', ['à Hoku', 'à la taupe', 'à Momo'], 'compte ses carottes', 'Lani compte <b>ses</b> carottes : elles sont <b>à Lani</b>.')]),
  texte('La course des escargots', [
    'Zoé et Karim ont trouvé deux escargots sous le pommier. / Celui de Zoé s\'appelle Turbo. / Celui de Karim s\'appelle Fusée.',
    '« Prêts ? Partez ! » crie le grand-père de Karim.',
    'Turbo avance tout droit. / Fusée s\'arrête pour manger une salade, puis s\'endort. / Turbo arrive le premier !'], [
    q('Qui gagne la course ?', 'Turbo', ['Fusée', 'Karim', 'le grand-père'], 'arrive le premier', '<b>Turbo</b> arrive le premier : il a gagné.'),
    q('Qui donne le départ ?', 'le grand-père de Karim', ['Zoé', 'Karim', 'Turbo'], 'Prêts ?', '<b>Le grand-père de Karim</b> crie « Partez ! ».'),
    q('À qui est l\'escargot Fusée ?', 'à Karim', ['à Zoé', 'au grand-père', 'à personne'], 'Celui de Karim', 'Celui de Karim s\'appelle Fusée : il est <b>à Karim</b>.')]),
  texte('L\'anniversaire', [
    'Bao souffle ses bougies : il a huit ans ! / Koa le tigre lui offre un cerf-volant. / Vai la grenouille a préparé des tartes aux fraises.',
    'Mais qui a accroché toutes ces guirlandes ? / Yuki la renarde lève la patte en rougissant. / « J\'ai commencé à cinq heures du matin ! »'], [
    q('De qui fête-t-on l\'anniversaire ?', 'de Bao', ['de Koa', 'de Vai', 'de Yuki'], 'souffle ses bougies', '<b>Bao</b> souffle ses bougies : c\'est son anniversaire.'),
    q('Qui a accroché les guirlandes ?', 'Yuki', ['Vai', 'Koa', 'Bao'], ['guirlandes', 'lève la patte'], '<b>Yuki</b> lève la patte : c\'est elle !'),
    q('Qui a fait les tartes ?', 'Vai', ['Bao', 'Yuki', 'Koa'], 'des tartes', '<b>Vai</b> la grenouille a préparé des tartes aux fraises.')]),
];

export const OU = [
  texte('La lanterne de Poe', [
    'Ce soir, Poe la tortue cherche sa lanterne dans la clairière. / Il fait déjà nuit. / Nalu la loutre l\'aide à fouiller sous les feuilles. / « Ta lanterne n\'est pas ici, dit Nalu. Allons voir plus loin ! »',
    'Les deux amies descendent le sentier. / Là, au bord de la mare, une petite lumière brille entre les roseaux. / « Ma lanterne ! » crie Poe.'], [
    q('Où était la lanterne ?', 'au bord de la mare', ['sous les feuilles', 'en haut d\'un arbre', 'dans la maison'], 'au bord de la mare', 'Elle brillait <b>au bord de la mare</b>, entre les roseaux.'),
    q('Où se passe le début de l\'histoire ?', 'dans la clairière', ['au bord de la mare', 'sur une plage', 'chez Nalu'], 'dans la clairière', 'Au début, Poe cherche <b>dans la clairière</b>.'),
    q('Où Nalu fouille-t-elle ?', 'sous les feuilles', ['dans les roseaux', 'dans un arbre', 'au fond de l\'eau'], 'sous les feuilles', 'Nalu fouille <b>sous les feuilles</b>. Mais la lanterne n\'est pas là !')]),
  texte('Où est Moustache ?', [
    'Ce matin, Moustache dormait sur le canapé du salon. / Maintenant, le chat a disparu !',
    'Jade regarde sous son lit, puis dans le placard de l\'entrée. / Rien. / Son papa cherche dans le jardin, derrière les rosiers.',
    'Tout à coup, le panier à linge se met à miauler… / Moustache s\'y est fait un nid bien chaud !'], [
    q('Où Moustache s\'est-il caché ?', 'dans le panier à linge', ['sous le lit', 'dans le placard', 'derrière les rosiers'], ['panier à linge', 'un nid bien chaud'], 'Le panier miaule : Moustache est <b>dans le panier à linge</b>.'),
    q('Où le chat dormait-il ce matin ?', 'sur le canapé', ['dans le jardin', 'sur le lit de Jade', 'dans l\'entrée'], 'Ce matin', 'Ce matin, il dormait <b>sur le canapé</b>.'),
    q('Où le papa de Jade cherche-t-il ?', 'dans le jardin', ['dans le salon', 'sous le lit', 'dans le placard'], 'Son papa', 'Il cherche <b>dans le jardin</b>, derrière les rosiers.')]),
  texte('Une carte postale', [
    'Chère Mamie,', 'Nous sommes arrivés à la mer samedi. / De ma fenêtre, je vois le phare et les bateaux du port.',
    'Le matin, je ramasse des coquillages sur la plage. / Hier, nous avons pris un bateau pour visiter une petite île.',
    'À mardi, sur le quai de la gare !', 'Gros bisous, Malo'], [
    q('Où Malo passe-t-il ses vacances ?', 'à la mer', ['à la montagne', 'chez sa mamie', 'à la ferme'], 'arrivés à la mer', 'Malo est <b>à la mer</b>.'),
    q('Où Malo ramasse-t-il des coquillages ?', 'sur la plage', ['sur l\'île', 'dans le port', 'devant le phare'], 'des coquillages', 'Il les ramasse <b>sur la plage</b>, le matin.'),
    q('Où Malo retrouvera-t-il sa mamie ?', 'à la gare', ['au port', 'sur la plage', 'sur l\'île'], 'À mardi', 'Il écrit « À mardi, sur le quai <b>de la gare</b> ».')]),
  texte('Un bruit dans la nuit', [
    'Lila et son oncle ont planté leur tente au pied d\'une colline, près d\'une rivière. / La nuit, un bruit les réveille. / Ça gratte dehors !',
    'Son oncle ouvre la tente et éclaire l\'herbe avec sa lampe. / Personne. / Lila, elle, lève les yeux. / Assis sur une branche, un écureuil grignote leur pain !'], [
    q('Où Lila et son oncle dorment-ils ?', 'dans une tente', ['dans une cabane', 'dans une grotte', 'dans un bateau'], 'planté leur tente', 'Ils ont planté leur tente : ils dorment <b>dans la tente</b>.'),
    q('Où est l\'écureuil ?', 'sur une branche', ['dans la tente', 'dans l\'herbe', 'au bord de l\'eau'], 'sur une branche', 'L\'écureuil est assis <b>sur une branche</b>.'),
    q('Où l\'oncle de Lila regarde-t-il ?', 'dans l\'herbe', ['dans l\'arbre', 'dans la rivière', 'dans son sac'], 'éclaire l\'herbe', 'Il éclaire <b>l\'herbe</b>. L\'écureuil, lui, est plus haut !')]),
];

export const QUAND = [
  texte('La sortie à la ferme', [
    'Lundi, la maîtresse annonce une sortie à la ferme. / « Nous partirons jeudi, à neuf heures. »',
    'Mercredi soir, Noé prépare son sac : des bottes, un goûter et une gourde. / Le lendemain, le car démarre à l\'heure.',
    'Avant le pique-nique, les élèves donnent du foin aux chèvres. / Après, ils fabriquent du beurre.'], [
    q('Quel jour a lieu la sortie ?', 'jeudi', ['lundi', 'mercredi', 'vendredi'], 'Nous partirons', 'La maîtresse l\'a dit : ils partent <b>jeudi</b>.'),
    q('Quand Noé prépare-t-il son sac ?', 'la veille de la sortie', ['le jour de la sortie', 'le lundi matin', 'après la sortie'], ['Mercredi soir', 'Nous partirons'], 'Mercredi soir, c\'est <b>la veille</b> de jeudi.', 'La sortie est jeudi. Noé, lui, prépare son sac mercredi soir.'),
    q('Quand les élèves font-ils du beurre ?', 'après le pique-nique', ['avant le pique-nique', 'dans le car', 'le lendemain'], ['Avant le pique-nique', 'du beurre'], 'Avant, ils nourrissent les chèvres. <b>Après le pique-nique</b>, ils font du beurre.')]),
  texte('Le grand sommeil du loir', [
    'Tout l\'été, le loir mange des noisettes et des fruits. / Quand les feuilles tombent, il est tout rond.',
    'Il s\'installe alors dans un trou d\'arbre et s\'endort. / Il dort tout l\'hiver, sans rien manger.',
    'Au printemps, le soleil le réveille. / Le loir est maigre, et il a très faim !'], [
    q('Quand le loir s\'endort-il ?', 'à l\'automne', ['au printemps', 'au début de l\'été', 'à la fin de l\'hiver'], ['Quand les feuilles tombent', 's\'endort'], 'Quand les feuilles tombent, c\'est <b>l\'automne</b>.', 'En quelle saison les feuilles tombent-elles ?'),
    q('Quand le loir se réveille-t-il ?', 'au printemps', ['en plein hiver', 'à l\'automne', 'à la fin de l\'été'], 'le réveille', 'Le soleil le réveille <b>au printemps</b>.'),
    q('Quand le loir est-il tout maigre ?', 'à son réveil', ['quand il s\'endort', 'à la fin de l\'été', 'quand les feuilles tombent'], ['le réveille', 'est maigre'], 'Il n\'a rien mangé de l\'hiver : il est maigre <b>à son réveil</b>.')]),
  texte('Une visite surprise', [
    'Il est midi. / Louis met la table avec sa tante.',
    'Juste avant le dessert, on sonne à la porte. / C\'est Papi, avec une tarte encore tiède ! / « Je l\'ai sortie du four tout à l\'heure », dit-il.',
    'Ils mangent la tarte ensemble. / Ensuite, ils jouent aux cartes jusqu\'au soir.'], [
    q('À quel moment de la journée l\'histoire commence-t-elle ?', 'à midi', ['le soir', 'très tôt le matin', 'pendant la nuit'], 'Il est midi', 'La première phrase le dit : il est <b>midi</b>.'),
    q('Quand Papi sonne-t-il à la porte ?', 'juste avant le dessert', ['après les cartes', 'à la fin de la journée', 'avant midi'], 'on sonne', 'On sonne <b>juste avant le dessert</b>. La tarte tombe bien !'),
    q('Quand jouent-ils aux cartes ?', 'après la tarte', ['avant la tarte', 'en mettant la table', 'avant midi'], ['mangent la tarte', 'aux cartes'], 'Ils mangent la tarte. <b>Ensuite</b>, ils jouent aux cartes.')]),
  texte('Quand Mamie était petite', [
    'Quand Mamie avait huit ans, personne n\'avait de téléphone dans sa poche. / Elle allait à l\'école à pied avec ses cousins. / Le jeudi, il n\'y avait pas classe : elle aidait son père au marché.',
    'Maintenant, Mamie envoie des photos à Lina tous les soirs. / Dimanche, elles iront au marché ensemble.'], [
    q('Quand Mamie aidait-elle son père ?', 'le jeudi', ['le dimanche', 'tous les soirs', 'le matin avant l\'école'], 'Le jeudi', '<b>Le jeudi</b>, il n\'y avait pas classe : elle allait au marché.'),
    q('Quand Mamie envoie-t-elle des photos ?', 'tous les soirs', ['tous les matins', 'le jeudi', 'le dimanche'], 'des photos', 'Elle en envoie <b>tous les soirs</b>.'),
    q('Quand Mamie allait-elle à l\'école à pied ?', 'quand elle était enfant', ['la semaine dernière', 'quand elle était maman', 'dimanche'], ['avait huit ans', 'à pied'], 'Elle avait huit ans : <b>elle était enfant</b>.')]),
];

// ---------- 2. Dans l'ordre ----------
export const AVANT = [
  texte('La soupe de Koa', [
    'Pour commencer, Koa lave les légumes. / Ensuite, il les coupe en petits morceaux. / Puis il les verse dans l\'eau chaude.',
    'Pendant que la soupe cuit, il met la table. / Enfin, il appelle ses amis : « À table ! »'], [
    q('Que fait Koa en premier ?', 'Il lave les légumes.', ['Il coupe les légumes.', 'Il met la table.', 'Il appelle ses amis.'], 'Pour commencer', '« Pour commencer » : <b>il lave les légumes</b>.'),
    q('Que fait Koa juste après avoir coupé les légumes ?', 'Il les verse dans l\'eau.', ['Il les lave.', 'Il met la table.', 'Il appelle ses amis.'], ['Ensuite', 'Puis'], '« Puis » annonce la suite : <b>il les verse dans l\'eau</b>.'),
    q('Que fait Koa pendant que la soupe cuit ?', 'Il met la table.', ['Il coupe les légumes.', 'Il se repose.', 'Il lave les légumes.'], 'Pendant que', '« Pendant que » : les deux choses arrivent en même temps. <b>Il met la table.</b>')]),
  texte('Le château de sable', [
    'Nina trace un grand carré dans le sable. / Elle construit quatre tours. / Avant de faire les murs, elle creuse un fossé tout autour.',
    'Quand les murs sont finis, elle plante un drapeau. / À ce moment-là, une vague arrive… / Il ne reste plus que le drapeau !'], [
    q('Que fait Nina juste avant les murs ?', 'Elle creuse un fossé.', ['Elle construit les tours.', 'Elle plante un drapeau.', 'Elle trace un carré.'], 'Avant de faire', '« <b>Avant</b> de faire les murs, <b>elle creuse un fossé</b>. »'),
    q('Que fait Nina en tout premier ?', 'Elle trace un carré.', ['Elle creuse un fossé.', 'Elle plante un drapeau.', 'Elle fait les murs.'], 'un grand carré', 'L\'histoire commence là : <b>elle trace un carré</b>.'),
    q('Que se passe-t-il quand le drapeau est planté ?', 'Une vague arrive.', ['Nina fait les murs.', 'Nina creuse un fossé.', 'Le drapeau s\'envole.'], ['plante un drapeau', 'une vague'], '« À ce moment-là », <b>une vague arrive</b>. Plouf !')]),
  texte('Le tournesol de Hugo', [
    'Au printemps, Hugo plante une graine de tournesol. / Une semaine plus tard, une petite tige sort de terre. / Elle grandit, grandit… et devient plus haute que lui !',
    'En été, une grande fleur jaune s\'ouvre. / À l\'automne, les mésanges viennent manger ses graines.'], [
    q('Que se passe-t-il en dernier ?', 'Les mésanges mangent les graines.', ['La fleur s\'ouvre.', 'La tige sort de terre.', 'Hugo plante une graine.'], 'À l\'automne', 'À la fin, <b>les mésanges mangent les graines</b>.'),
    q('Que se passe-t-il une semaine après la plantation ?', 'La tige sort de terre.', ['La fleur s\'ouvre.', 'Les mésanges arrivent.', 'La tige dépasse Hugo.'], 'Une semaine plus tard', 'Une semaine plus tard, <b>la tige sort de terre</b>.'),
    q('Que se passe-t-il juste avant que la fleur s\'ouvre ?', 'La tige devient très haute.', ['Hugo plante une graine.', 'Les mésanges mangent.', 'La tige sort de terre.'], ['Elle grandit', 'En été'], 'Avant la fleur, <b>la tige devient très haute</b>.', 'Trouve la fleur, puis relis la phrase d\'avant.')]),
  texte('Le matin de Lulu', [
    'Lulu le koala est assis sur la plus haute branche. / Avant de grimper, il a fait sa toilette. / Et avant sa toilette, il a bu à la source.',
    'Maintenant, il mange des feuilles. / Tout à l\'heure, il fera une longue sieste.'], [
    q('Qu\'a fait Lulu en premier ce matin ?', 'Il a bu à la source.', ['Il a fait sa toilette.', 'Il a grimpé dans l\'arbre.', 'Il a mangé des feuilles.'], ['Avant de grimper', 'avant sa toilette'], 'Boire, puis se laver, puis grimper : <b>il a d\'abord bu</b>.', 'Attention, le texte raconte à l\'envers ! Cherche les mots « avant ».'),
    q('Qu\'a fait Lulu juste avant de grimper ?', 'Il a fait sa toilette.', ['Il a bu à la source.', 'Il a mangé des feuilles.', 'Il a fait la sieste.'], 'Avant de grimper', '« Avant de grimper, <b>il a fait sa toilette</b>. »'),
    q('Que fera Lulu après son repas ?', 'une sieste', ['sa toilette', 'une promenade', 'un nid'], 'Tout à l\'heure', '« Tout à l\'heure » parle de ce qui va arriver : <b>une sieste</b>.')]),
];

export const ORDRE = [
  texte('Une histoire sans titre', [
    'Bao veut faire une surprise à Lani. / Il cueille des mûres au bord du chemin, puis il prépare la pâte. / Il met le gâteau au four et s\'assoit dans l\'herbe. / Il fait chaud… Bao s\'endort !',
    'Une odeur de brûlé le réveille. / Vite, il court ouvrir le four. / Le gâteau est un peu noir, mais Lani en mange deux parts.'], [
    ordre([['Bao cueille des mûres.', 'cueille des mûres'], ['Bao s\'endort.', 's\'endort !'], ['Bao sent une odeur de brûlé.', 'odeur de brûlé'], ['Lani mange du gâteau.', 'deux parts']]),
    titre('Le gâteau trop cuit', ['Bao apprend à nager', 'Lani est fâchée', 'Une promenade en forêt'], ['au four et', 'odeur de brûlé', 'un peu noir'])]),
  texte('Le bonhomme de neige', [
    'Ce matin, le jardin est tout blanc. / Adam et Rose enfilent leurs gants et courent dehors.',
    'Ils roulent une énorme boule, puis une plus petite, qu\'ils posent dessus. / Rose va chercher une carotte à la cuisine : ce sera le nez.',
    'Le lendemain, un grand soleil brille. / Dans l\'herbe, il ne reste que la carotte.'], [
    ordre([['Les enfants mettent leurs gants.', 'leurs gants'], ['Ils roulent deux boules.', 'une énorme boule'], ['Rose va chercher une carotte.', 'à la cuisine'], ['Le bonhomme a fondu.', 'que la carotte']]),
    q('Pourquoi ne reste-t-il que la carotte ?', 'Le soleil a fait fondre la neige.', ['Rose a mangé le bonhomme.', 'Un lapin a tout cassé.', 'Il a encore neigé.'], 'un grand soleil', 'Avec le grand soleil, <b>la neige a fondu</b>.')]),
  texte('Une lettre pour Elio', [
    'Louise écrit à son cousin Elio. / Elle glisse un dessin dans l\'enveloppe et colle un timbre.',
    'Le facteur emporte la lettre dans sa sacoche. / Deux jours plus tard, Elio trouve l\'enveloppe dans sa boîte.',
    'Il accroche le dessin au-dessus de son lit. / Puis il prend un stylo : il a tant de choses à raconter à Louise !'], [
    ordre([['Louise colle un timbre.', 'colle un timbre'], ['Le facteur emporte la lettre.', 'sa sacoche'], ['Elio trouve l\'enveloppe.', 'dans sa boîte'], ['Elio accroche le dessin.', 'accroche le dessin']]),
    q('Que va faire Elio à la fin ?', 'écrire à Louise', ['dormir', 'dessiner un facteur', 'rendre le dessin'], 'prend un stylo', 'Il prend un stylo pour <b>écrire à Louise</b>.')]),
  texte('Le nid des merles', [
    'Deux merles transportent des brindilles dans la haie. / Leur nid est bientôt prêt.',
    'La femelle y pond quatre œufs et les couve pendant deux semaines. / Un matin, les coquilles se fendent !',
    'Les petits ont toujours faim. / Toute la journée, leurs parents leur apportent des vers. / Deux semaines plus tard, les jeunes merles quittent le nid.'], [
    ordre([['Les merles font leur nid.', 'des brindilles'], ['La femelle pond ses œufs.', 'quatre œufs'], ['Les petits sortent des œufs.', 'se fendent'], ['Les jeunes quittent le nid.', 'quittent le nid']]),
    q('Que mangent les petits merles ?', 'des vers', ['des brindilles', 'des graines', 'des mûres'], 'des vers', 'Leurs parents leur apportent <b>des vers</b>.')]),
  texte('Un trou dans la barque', [
    'Nalu et Poe descendent la rivière en barque. / Crac ! La barque touche un rocher. / L\'eau entre par un petit trou.',
    'Nalu rame vite jusqu\'à la rive. / Poe bouche le trou avec de la mousse et de la résine.',
    'Les deux amies repartent en chantant.'], [
    ordre([['La barque touche un rocher.', 'un rocher'], ['Nalu rame jusqu\'à la rive.', 'rame vite'], ['Poe bouche le trou.', 'bouche le trou'], ['Les amies repartent.', 'repartent']]),
    q('Avec quoi Poe bouche-t-elle le trou ?', 'de la mousse et de la résine', ['des feuilles et de la boue', 'une grosse pierre', 'un morceau de bois'], 'bouche le trou', 'Elle prend <b>de la mousse et de la résine</b>.')]),
];

const SANS_TITRE = 'Un texte sans titre';
export const TITRES = [
  texte(SANS_TITRE, [
    'Hina la chouette tend l\'oreille. / Un petit cri vient du fossé. / C\'est un oisillon tombé du nid !',
    'Elle le réchauffe sous son aile toute la nuit. / Au matin, les parents de l\'oisillon le retrouvent enfin.'], [
    titre('Hina aide un oisillon', ['Le grand fossé', 'Hina apprend à voler', 'Un matin sans soleil'], ['un oisillon tombé', 'le réchauffe']),
    resume('Hina prend soin d\'un petit oiseau.', ['Hina cherche à manger.', 'Un oisillon apprend à chanter.', 'Des oiseaux font leur nid.'], ['un oisillon tombé', 'le réchauffe'])]),
  texte(SANS_TITRE, [
    'Le boulanger mélange de la farine, de l\'eau, du sel et de la levure. / Il laisse gonfler la pâte. / Puis il forme des baguettes et les met au four.',
    'Il travaille très tôt, quand tout le monde dort. / Ainsi, le pain est prêt pour le petit déjeuner.'], [
    titre('Comment on fait le pain', ['Les gâteaux de fête', 'Mon petit déjeuner', 'Le sel de la mer'], ['mélange', 'gonfler', 'des baguettes']),
    resume('Le boulanger prépare le pain.', ['Une famille prend son petit déjeuner.', 'Un enfant fait un gâteau.', 'Le boulanger part en vacances.'], ['mélange', 'des baguettes'])]),
  texte(SANS_TITRE, [
    'Ce soir, la lampe du couloir ne marche plus. / Dans la chambre d\'Ilyes, il fait tout noir !',
    'Ilyes serre son doudou. / Petit à petit, ses yeux s\'habituent : il voit la chaise, le tapis, la lune par la fenêtre. / « Ce n\'est que ma chambre », se dit-il. / Et il s\'endort.'], [
    titre('Ilyes n\'a plus peur du noir', ['La lampe magique', 'Un voyage sur la Lune', 'Ilyes perd son doudou'], ['tout noir', 'que ma chambre']),
    resume('Un garçon s\'habitue au noir.', ['Un garçon répare une lampe.', 'Un garçon cherche son doudou.', 'Un garçon range sa chambre.'], ['tout noir', 's\'habituent'])]),
  texte(SANS_TITRE, [
    'Momo lance son cerf-volant. / Le vent l\'emporte… en haut d\'un sapin ! / Koa secoue le tronc, mais rien ne tombe. / Hoku lance sa botte : elle reste coincée aussi !',
    'Alors Hina s\'envole, et décroche tout d\'un coup de bec.'], [
    titre('Le cerf-volant coincé', ['La botte de Hoku', 'Koa coupe un sapin', 'La course dans le vent'], ['en haut d\'un sapin', 'décroche tout']),
    resume('Des amis aident Momo à reprendre son cerf-volant.', ['Hoku perd ses deux bottes.', 'Des amis décorent un sapin.', 'Momo apprend à grimper.'], ['secoue', 'lance sa botte', 'décroche tout'])]),
  texte(SANS_TITRE, [
    'Avant, il y avait une vieille usine au bout de la rue. / Les habitants ont décidé de la remplacer par un jardin.',
    'Les enfants ont dessiné les allées. / Les voisins ont planté des pommiers. / Depuis le printemps, tout le quartier vient y pique-niquer.'], [
    titre('Un jardin pour le quartier', ['Le travail à l\'usine', 'Un pique-nique sous la pluie', 'La récolte des pommes'], ['par un jardin', 'les allées', 'des pommiers']),
    resume('Des voisins créent un jardin ensemble.', ['Des enfants visitent une usine.', 'Des voisins se disputent.', 'Un quartier construit une usine.'], ['par un jardin', 'les allées', 'des pommiers'])]),
];

// ---------- 3. Qui est « il » ? ----------
// Pour chaque [mot|réponse] du texte, dans l'ordre : [indice, explication]
export const IL = [
  texte('Le vélo de Karim', [
    '{Karim} prête {son vélo} à {Rose}. / [Elle|Rose] file jusqu\'au {portail}.',
    '[Il|Karim] court derrière elle en criant : « Freine ! » / « [Il|son vélo] roule vraiment bien ! » répond Rose.'], [
    ['Un seul de ces mots est au féminin.', 'Rose a emprunté le vélo : c\'est elle qui file.'],
    ['Qui peut courir et crier ?', 'Le vélo ne court pas et ne crie pas.'],
    ['Rose parle de quelque chose qui roule.', 'C\'est lui qui roule !']]),
  texte('La girafe a soif', [
    '{La girafe} se penche vers {le bassin}. / [Elle|La girafe] écarte les pattes pour boire.',
    '{Un oiseau} se pose sur son dos. / [Il|Un oiseau] picore {des insectes} dans ses poils. / [Ils|des insectes] la grattaient depuis ce matin !'], [
    ['Qui a des pattes et veut boire ?', 'C\'est elle qui se penche pour boire.'],
    ['Qui picore avec son bec ?', 'Le bassin ne picore pas !'],
    ['« Ils » parle de plusieurs. Quel mot est au pluriel ?', '« Ils » au pluriel : il y en a plusieurs.']]),
  texte('L\'horloge de Mamie', [
    '{Papa} répare {l\'horloge} de {Mamie}. / [Elle|l\'horloge] ne sonne plus depuis lundi.',
    '[Il|Papa] dévisse le dos et souffle sur la poussière. / Dong ! / « Bravo ! » crie Mamie. / [Elle|Mamie] applaudit très fort.'], [
    ['Qu\'est-ce qui peut sonner ?', 'Une horloge sonne, pas Mamie !'],
    ['Qui est en train de réparer ?', 'C\'est lui qui répare.'],
    ['Qui a des mains pour applaudir ? Lis la phrase d\'avant.', 'Elle est contente : son horloge sonne.']]),
  texte('La tempête', [
    '{Le vent} souffle fort sur {la cabane}. / [Elle|la cabane] tremble de partout.',
    '{Bao} cloue une planche sur {la fenêtre}. / [Il|Bao] tape de toutes ses forces.',
    'Au matin, le vent se calme. / [Il|Le vent] a emporté deux tuiles !'], [
    ['Le vent souffle dessus, alors elle tremble.', 'Le vent la fait trembler.'],
    ['Qui tient le marteau ?', 'C\'est lui qui cloue la planche.'],
    ['Qu\'est-ce qui peut emporter des tuiles ?', 'Il a soufflé toute la nuit.']]),
  texte('Le match', [
    '{Les filles} jouent contre {les garçons}. / [Ils|les garçons] marquent le premier but.',
    'Mais {Jade} récupère {le ballon}. / [Elle|Jade] vise, puis tire. / [Il|le ballon] roule entre les jambes du gardien !'], [
    ['« Ils » : du masculin et du pluriel.', 'Pour les filles, on dirait « elles ».'],
    ['« Elle » : une seule fille.', 'Elle a récupéré le ballon, et elle tire.'],
    ['Qu\'est-ce qui roule quand on tire ?', 'Il roule jusqu\'au but.']]),
];

export const NOMS = [
  texte('Une drôle de boule', [
    '{Le renard} aperçoit {un hérisson} sur {le chemin}. / Il s\'approche sans bruit.',
    '[Le petit animal|un hérisson] l\'entend et se roule en boule. / Le renard avance une patte, puis la retire. / Aïe, ça pique !',
    '[Le chasseur|Le renard] repart, tout vexé.'], [
    ['Qui sait se rouler en boule avec ses piquants ?', 'On change de mot pour ne pas se répéter.'],
    ['Qui voulait attraper l\'autre ?', 'Il chassait… mais il s\'est piqué !']]),
  texte('Au musée', [
    '{Le guide} s\'arrête devant {un tableau}. / « [Cette œuvre|un tableau] a deux cents ans », dit-il.',
    '{Mila} s\'approche tout près. / « La dame me regarde ! » s\'écrie [la fillette|Mila].',
    '{Le gardien} sourit. / [L\'homme en uniforme|Le gardien] entend ça tous les jours.'], [
    ['Que montre-t-on dans un musée ?', 'Un tableau est une œuvre d\'art.'],
    ['Une fillette, c\'est une petite fille.', 'Mila est une petite fille.'],
    ['Relis la phrase juste avant.', 'Il porte un uniforme et il surveille les salles.']]),
  texte('Le dragon enrhumé', [
    '{Ahi} éternue, et {un buisson} prend feu ! / {Nalu} accourt avec {un seau}. / [La loutre|Nalu] éteint les flammes.',
    '« Pardon », dit [le petit dragon|Ahi] en reniflant. / Nalu pose [le récipient|un seau] et lui tend un mouchoir.'], [
    ['Qui arrive avec de l\'eau ?', 'C\'est elle qui éteint le feu.'],
    ['Qui peut mettre le feu en éternuant ?', 'Il a craché du feu sans le vouloir.'],
    ['Un récipient, ça sert à transporter quelque chose.', 'Un seau est un récipient : on y met de l\'eau.']]),
  texte('Caramel a mal', [
    '{La vétérinaire} soulève la patte de {Caramel}. / [Le cheval|Caramel] a {un caillou} coincé sous le sabot.',
    '[La jeune femme|La vétérinaire] le retire avec une pince. / « Voilà [le coupable|un caillou] ! » dit-elle en riant.'], [
    ['Qui a mal à la patte ?', 'Caramel, c\'est le nom du cheval.'],
    ['Qui soigne le cheval ?', 'La vétérinaire soigne les animaux.'],
    ['Le coupable, c\'est celui qui a fait mal à Caramel.', 'C\'est lui qui faisait mal !']]),
  texte('La tour Eiffel', [
    '{Gustave Eiffel} termine {sa tour} à {Paris} en 1889. / [Ce monument|sa tour] devait rester debout vingt ans, pas plus !',
    '[L\'ingénieur|Gustave Eiffel] a une idée pour le sauver : y mettre une antenne.',
    'Aujourd\'hui encore, on vient dans [la capitale|Paris] pour l\'admirer.'], [
    ['Qu\'est-ce qui peut rester debout très longtemps ?', 'La tour Eiffel est un monument.'],
    ['Un ingénieur est une personne.', 'C\'est lui qui a construit la tour.'],
    ['Quelle ville est la capitale de la France ?', 'Paris est la capitale de la France.']]),
];

export const LUI = [
  texte('La clé perdue', [
    '{Momo} trouve {une clé} sous {un banc}. / Il [la|une clé] montre à {Vai}.',
    '« C\'est la mienne ! » crie la grenouille. / Momo [lui|Vai] rend la clé. / Vai [le|Momo] remercie d\'un grand bond.'], [
    ['Que montre Momo ?', 'Il montre la clé : il <b>la</b> montre.'],
    ['À qui est la clé ?', 'Il rend la clé à Vai : il <b>lui</b> rend la clé.'],
    ['Qui a rendu la clé à Vai ?', 'Vai remercie Momo : elle <b>le</b> remercie.']]),
  texte('Les crêpes', [
    '{Maman} verse {la pâte} dans {la poêle}. / Elle [la|la pâte] laisse dorer.',
    'Puis elle appelle {les jumeaux}. / Elle [leur|les jumeaux] donne deux crêpes chacun. / « Encore ! » [lui|Maman] crient les garçons.'], [
    ['Qu\'est-ce qui devient doré ?', 'C\'est la pâte qui dore : maman <b>la</b> laisse dorer.'],
    ['« Leur » parle de plusieurs personnes.', 'Elle donne des crêpes aux jumeaux : elle <b>leur</b> donne des crêpes.'],
    ['À qui les garçons demandent-ils des crêpes ?', 'Ils crient à maman : ils <b>lui</b> crient « Encore ! ».']]),
  texte('Le vieux puits', [
    '{Oscar} se penche vers {le puits} avec {sa tante}. / Il [y|le puits] lance {un caillou}. / Un, deux, trois… plouf !',
    'Sa tante [le|Oscar] tient par la main. / « Qui a creusé ce trou ? » [lui|sa tante] demande Oscar.'], [
    ['Où tombe le caillou ?', 'Il lance un caillou dans le puits : il <b>y</b> lance un caillou.'],
    ['À qui sa tante donne-t-elle la main ?', 'Elle tient Oscar : elle <b>le</b> tient.'],
    ['À qui Oscar pose-t-il sa question ?', 'Il demande à sa tante : il <b>lui</b> demande.']]),
  texte('Première baignade', [
    '{La cane} guide {ses canetons} vers {la mare}. / Ils [la|La cane] suivent à la queue leu leu.',
    'Elle [leur|ses canetons] apprend à nager. / Le plus petit hésite… puis il [y|la mare] plonge la tête la première !'], [
    ['Qui marche devant ?', 'Ils suivent la cane : ils <b>la</b> suivent.'],
    ['Qui apprend à nager ?', 'Elle apprend aux canetons : elle <b>leur</b> apprend.'],
    ['Où peut-on plonger ?', 'Il plonge dans la mare : il <b>y</b> plonge.']]),
  texte('Un livre passionnant', [
    '{Inès} emprunte {un livre} à {la bibliothèque}. / Elle [le|un livre] lit en une soirée.',
    '{Son frère} est curieux. / Elle [lui|Son frère] raconte le début, mais pas la fin ! / Samedi, ils [y|la bibliothèque] retournent ensemble.'], [
    ['Que peut-on lire ?', 'Elle lit le livre : elle <b>le</b> lit.'],
    ['Qui voudrait connaître l\'histoire ?', 'Elle raconte à son frère : elle <b>lui</b> raconte.'],
    ['Où peut-on retourner pour emprunter un livre ?', 'Ils retournent à la bibliothèque : ils <b>y</b> retournent.']]),
];
