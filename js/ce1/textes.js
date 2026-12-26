// Les textes des Lanternes du Soir (CE1), écrits pour le jeu. Même écriture que ceux de la Veillée des Lucioles (js/ce2/textes.js et js/ce2/page.js).
import { ordre, q, texte } from '../ce2/textes.js';
import { enquete, fiche, partie, phrase } from '../ce2/enquetes.js';

const SANS_TITRE = '? ? ?';
const titre = (ok, faux, lum) => q('Quel est le meilleur titre ?', ok, faux, lum, 'Presque <b>tout le texte</b> parle de ça.', 'Un bon titre parle de <b>toute</b> l\'histoire, pas d\'un petit bout.');
const resume = (ok, faux, lum) => q('Quelle phrase raconte toute l\'histoire ?', ok, faux, lum, 'C\'est <b>le plus important</b> de l\'histoire.', 'Cherche la phrase qui dit le plus <b>important</b>.');

// ---------- 1. Qui, où, quand ? ----------
export const QUI = [
  texte('Le bonnet perdu', [
    'Dans la cour, Adam trouve un bonnet bleu. / Il le montre à Lina. / « Ce n\'est pas le mien », dit-elle.',
    'Nino arrive en courant, les cheveux tout mouillés. / « Mon bonnet ! Merci, Adam ! »'], [
    q('Qui trouve le bonnet ?', 'Adam', ['Lina', 'Nino', 'le maître'], 'trouve un bonnet', 'C\'est <b>Adam</b> qui le trouve dans la cour.'),
    q('À qui est le bonnet ?', 'à Nino', ['à Adam', 'à Lina', 'à personne'], 'Mon bonnet', 'Nino crie « Mon bonnet ! » : il est <b>à Nino</b>.'),
    q('À qui Adam montre-t-il d\'abord le bonnet ?', 'à Lina', ['à Nino', 'à sa sœur', 'à la maîtresse'], 'Il le montre', 'Il le montre <b>à Lina</b>. Mais ce n\'est pas le sien.')]),
  texte('Le concert de la forêt', [
    'Ce soir, les amis jouent de la musique. / Bao tape sur un tambour. / Lani souffle dans une flûte.',
    'Hina la chouette chante tout en haut d\'une branche. / Momo, lui, ne joue pas : il applaudit très fort !'], [
    q('Qui joue du tambour ?', 'Bao', ['Lani', 'Hina', 'Momo'], 'un tambour', '<b>Bao</b> tape sur un tambour.'),
    q('Qui chante ?', 'Hina', ['Bao', 'Momo', 'Lani'], 'chante', '<b>Hina</b> la chouette chante sur sa branche.'),
    q('Qui écoute sans jouer ?', 'Momo', ['Hina', 'Lani', 'Bao'], 'il applaudit', '<b>Momo</b> ne joue pas : il applaudit.')]),
  texte('La cabane', [
    'Rose et son cousin Tom construisent une cabane. / Tom porte les branches. / Rose les attache avec une corde.',
    'Papi leur apporte un vieux tapis. / « Voilà, votre maison est prête ! » dit-il en riant.'], [
    q('Qui est Tom ?', 'le cousin de Rose', ['le frère de Rose', 'le papi de Rose', 'le voisin de Rose'], 'son cousin Tom', 'Tom est <b>le cousin de Rose</b>.'),
    q('Qui attache les branches ?', 'Rose', ['Tom', 'Papi', 'le voisin'], 'avec une corde', '<b>Rose</b> les attache avec une corde.'),
    q('Qui apporte un tapis ?', 'Papi', ['Rose', 'Tom', 'Mamie'], 'un vieux tapis', '<b>Papi</b> leur apporte un vieux tapis.')]),
  texte('Chez le vétérinaire', [
    'Jade a emmené son lapin Caramel chez le vétérinaire. / Dans la salle d\'attente, une dame tient un gros chat sur ses genoux.',
    'Le docteur Petit regarde les dents de Caramel. / « Tout va bien, dit-il. Ce lapin est en pleine forme ! »'], [
    q('Qui est Caramel ?', 'un lapin', ['un chat', 'un docteur', 'un garçon'], 'son lapin Caramel', 'Caramel est <b>le lapin</b> de Jade.'),
    q('Qui soigne les animaux ?', 'le docteur Petit', ['Jade', 'la dame', 'Caramel'], 'regarde les dents', '<b>Le docteur Petit</b> est le vétérinaire.'),
    q('Qui a un chat ?', 'la dame', ['Jade', 'le docteur', 'Caramel'], 'un gros chat', '<b>Une dame</b> tient un gros chat sur ses genoux.')]),
];

export const OU = [
  texte('La balade du dimanche', [
    'Dimanche matin, Zoé et sa maman marchent dans la forêt. / Elles ramassent des châtaignes sous les arbres.',
    'À midi, elles mangent leur pique-nique au bord du lac. / Le soir, elles font griller les châtaignes dans la cheminée.'], [
    q('Où ramassent-elles des châtaignes ?', 'dans la forêt', ['au bord du lac', 'au marché', 'dans le jardin'], ['dans la forêt', 'sous les arbres'], 'Elles les ramassent <b>dans la forêt</b>, sous les arbres.'),
    q('Quand mangent-elles au bord du lac ?', 'à midi', ['le matin', 'le soir', 'la nuit'], 'À midi', 'Le texte dit : « <b>À midi</b>, elles mangent leur pique-nique. »'),
    q('Quel jour se passe l\'histoire ?', 'dimanche', ['samedi', 'mercredi', 'lundi'], 'Dimanche matin', 'Tout se passe <b>dimanche</b>.')]),
  texte('Le doudou', [
    'Avant de dormir, Noé cherche son doudou. / Il n\'est pas dans le lit. / Il n\'est pas sous l\'oreiller.',
    'Papa ouvre la machine à laver. / Le doudou est là, tout propre et tout mouillé ! / Papa le pose sur le radiateur.'], [
    q('Où était le doudou ?', 'dans la machine à laver', ['sous l\'oreiller', 'dans le lit', 'sous la table'], ['la machine à laver', 'tout mouillé'], 'Le doudou était <b>dans la machine à laver</b>.'),
    q('Quand Noé cherche-t-il son doudou ?', 'avant de dormir', ['le matin', 'à midi', 'après l\'école'], 'Avant de dormir', 'Il le cherche <b>avant de dormir</b>.'),
    q('Où Papa pose-t-il le doudou ?', 'sur le radiateur', ['sur le lit', 'sur la chaise', 'dans l\'armoire'], 'Papa le pose', 'Il le pose <b>sur le radiateur</b>, pour le sécher.')]),
  texte('Bonjour de la montagne', [
    'Cher Papi, / Je suis à la montagne depuis samedi. / Hier, nous avons vu une marmotte devant une grotte.',
    'La nuit, je dors dans un chalet en bois. / Demain, nous monterons jusqu\'au sommet !',
    'Je t\'embrasse, Lou'], [
    q('Où est Lou ?', 'à la montagne', ['à la mer', 'à la ferme', 'chez Papi'], 'à la montagne', 'Lou est <b>à la montagne</b>.'),
    q('Quand Lou a-t-elle vu une marmotte ?', 'hier', ['demain', 'samedi', 'cette nuit'], 'une marmotte', '« <b>Hier</b>, nous avons vu une marmotte. »'),
    q('Où Lou dort-elle ?', 'dans un chalet', ['dans une grotte', 'sous une tente', 'dans un train'], 'La nuit', 'Elle dort <b>dans un chalet</b> en bois.')]),
  texte('Le jour du marché', [
    'Tous les mercredis, il y a un marché sur la place. / Karim y va après l\'école avec sa tante.',
    'Ils achètent du fromage, puis des poires. / Ensuite, ils boivent un jus de pomme au café.'], [
    q('Quel jour a lieu le marché ?', 'le mercredi', ['le lundi', 'le samedi', 'le dimanche'], 'Tous les mercredis', 'Le marché a lieu <b>tous les mercredis</b>.'),
    q('Où se trouve le marché ?', 'sur la place', ['dans l\'école', 'au café', 'dans un parc'], 'un marché', 'Il est <b>sur la place</b>.'),
    q('Quand Karim va-t-il au marché ?', 'après l\'école', ['avant l\'école', 'pendant l\'école', 'le soir, très tard'], 'Karim y va', 'Il y va <b>après l\'école</b>, avec sa tante.')]),
];

// ---------- 2. Le fil de l'histoire ----------
export const ORDRE = [
  texte('Le bonhomme de neige', [
    'Ce matin, il a neigé. / Léa met ses gants et sort dans le jardin.',
    'Elle roule une grosse boule, puis une petite. / Elle ajoute une carotte pour le nez.',
    'Le lendemain, il fait chaud. / Il ne reste que la carotte !'], [
    ordre([['Léa sort dans le jardin.', 'met ses gants'], ['Elle roule deux boules.', 'roule une grosse'], ['Elle met une carotte.', 'ajoute une carotte'], ['La neige fond.', 'Il ne reste']]),
    q('Que fait Léa juste avant de sortir ?', 'Elle met ses gants.', ['Elle mange.', 'Elle roule une boule.', 'Elle prend une carotte.'], 'met ses gants', '<b>Elle met ses gants</b>, puis elle sort.'),
    q('Que se passe-t-il à la fin ?', 'Le bonhomme a fondu.', ['Il neige encore.', 'Léa a froid.', 'Léa mange la carotte.'], ['il fait chaud', 'Il ne reste'], 'Il fait chaud : <b>le bonhomme a fondu</b>.')]),
  texte('La graine de Vai', [
    'Vai la grenouille plante une graine dans un pot. / Elle l\'arrose tous les matins.',
    'Un jour, une petite tige verte sort de la terre. / Puis des feuilles poussent.',
    'Enfin, une fleur jaune s\'ouvre au soleil !'], [
    ordre([['Vai plante une graine.', 'plante une graine'], ['Une tige sort.', 'une petite tige'], ['Les feuilles poussent.', 'des feuilles'], ['La fleur s\'ouvre.', 'une fleur jaune']]),
    q('Que fait Vai tous les matins ?', 'Elle arrose la graine.', ['Elle plante une graine.', 'Elle cueille une fleur.', 'Elle change le pot.'], 'tous les matins', '<b>Elle arrose</b> la graine tous les matins.'),
    q('Qu\'est-ce qui sort en premier ?', 'la tige', ['la fleur', 'les feuilles', 'un fruit'], 'sort de la terre', '<b>La tige</b> sort d\'abord. Les feuilles viennent après.')]),
  texte('Une journée au zoo', [
    'La classe arrive au zoo à dix heures. / D\'abord, les élèves vont voir les singes.',
    'Ensuite, ils pique-niquent sous un arbre. / Après le repas, ils regardent les ours se baigner.',
    'À quatre heures, tout le monde remonte dans le car. / Milo dort déjà !'], [
    ordre([['Voir les singes.', 'les singes'], ['Pique-niquer.', 'ils pique-niquent'], ['Regarder les ours.', 'les ours'], ['Remonter dans le car.', 'dans le car']]),
    q('Que voient les élèves en premier ?', 'les singes', ['les ours', 'les lions', 'les oiseaux'], 'D\'abord', '« <b>D\'abord</b>, les élèves vont voir <b>les singes</b>. »'),
    q('Que font-ils juste après le repas ?', 'Ils regardent les ours.', ['Ils voient les singes.', 'Ils dorment.', 'Ils rentrent.'], 'Après le repas', 'Après le repas, <b>ils regardent les ours</b>.')]),
  texte('La dent de Sacha', [
    'Une dent de Sacha bouge depuis trois jours. / Il croque dans une pomme. / Aïe ! La dent tombe dans sa main.',
    'Le soir, il la met sous son oreiller. / Le lendemain matin, il trouve une pièce à la place.'], [
    ordre([['La dent bouge.', 'bouge depuis'], ['Sacha croque une pomme.', 'Il croque'], ['Il met la dent sous l\'oreiller.', 'sous son oreiller'], ['Il trouve une pièce.', 'une pièce']]),
    q('Quand la dent tombe-t-elle ?', 'quand Sacha croque une pomme', ['pendant la nuit', 'quand il se brosse les dents', 'à l\'école'], ['Il croque', 'La dent tombe'], 'Elle tombe <b>quand il croque dans une pomme</b>.'),
    q('Que trouve Sacha le lendemain ?', 'une pièce', ['une pomme', 'sa dent', 'une lettre'], 'Le lendemain', 'Il trouve <b>une pièce</b> à la place de la dent.')]),
];

export const TITRES = [
  texte(SANS_TITRE, [
    'Nalu la loutre a peur de plonger. / Koa lui montre comment faire, encore et encore.',
    'Nalu ferme les yeux, se bouche le nez… et saute ! / Quand elle remonte, elle crie : « Je recommence ! »'], [
    titre('Le premier plongeon de Nalu', ['Koa est fatigué', 'Le nez de Nalu', 'Une journée sans eau'], ['peur de plonger', 'et saute']),
    resume('Nalu apprend à plonger.', ['Nalu perd ses lunettes.', 'Koa tombe dans l\'eau.', 'Nalu se bouche les oreilles.'], ['peur de plonger', 'Je recommence'])]),
  texte(SANS_TITRE, [
    'L\'escargot porte sa maison sur son dos. / Quand il fait sec, il rentre dedans et il ferme la porte avec sa bave.',
    'Quand il pleut, il sort ses cornes et part manger des feuilles. / Au bout de ses grandes cornes, il a deux yeux !'], [
    titre('La vie de l\'escargot', ['La pluie', 'Les feuilles de salade', 'Une maison à vendre'], ['L\'escargot porte', 'Quand il pleut']),
    resume('On apprend comment vit l\'escargot.', ['On apprend à faire une salade.', 'Un escargot perd sa maison.', 'Un escargot fait la course.'], ['L\'escargot porte', 'Quand il pleut'])]),
  texte(SANS_TITRE, [
    'Mina veut faire une surprise à son papa. / Elle dessine un gros gâteau, puis elle cache le dessin dans sa chaussure.',
    'Le matin, Papa met ses chaussures. / « Tiens, un gâteau sous mon pied ! » / Mina rit : « Bon anniversaire ! »'], [
    titre('Une surprise pour Papa', ['Les chaussures sales', 'Mina va à l\'école', 'Le gâteau brûlé'], ['une surprise', 'Bon anniversaire']),
    resume('Mina fait un dessin pour l\'anniversaire de Papa.', ['Mina prépare un vrai gâteau.', 'Papa cherche ses chaussures.', 'Mina a mal au pied.'], ['une surprise', 'elle cache le dessin'])]),
  texte(SANS_TITRE, [
    'Le vent souffle si fort que le nid des mésanges tombe. / Heureusement, il est vide !',
    'Alors, Eliott et sa sœur fabriquent une petite maison en bois. / Ils l\'accrochent dans l\'arbre. / Le lendemain, deux mésanges s\'installent.'], [
    titre('Une maison pour les mésanges', ['Un beau jour d\'été', 'Eliott grimpe à l\'arbre', 'Le vent du nord'], ['fabriquent une petite maison', 'deux mésanges']),
    resume('Deux enfants aident des oiseaux.', ['Des oiseaux aident deux enfants.', 'Un arbre tombe sur une maison.', 'Le vent casse une fenêtre.'], ['fabriquent une petite maison', 'deux mésanges'])]),
];

// ---------- 3. Qui est « elle » ? ----------
export const IL = [
  texte('La trottinette', [
    '{Lina} prête {sa trottinette} à {Hugo}. / [Il|Hugo] roule très vite jusqu\'au {portail}.',
    '[Elle|Lina] lui crie : « Attention ! » / Mais Hugo sourit : « [Elle|sa trottinette] freine très bien ! »'], [
    ['Un seul garçon peut rouler ici.', 'Il a pris la trottinette de Lina.'],
    ['Qui peut crier ?', 'Une trottinette ne crie pas !'],
    ['Hugo parle de ce qui freine.', 'C\'est elle qui freine.']]),
  texte('Le chat et la souris', [
    '{Le chat} dort sur {le tapis}. / {Une souris} passe devant lui. / [Elle|Une souris] vole {un fromage}.',
    '[Il|Le chat] ouvre un œil, mais il est trop paresseux. / La souris revient avec {ses petits}. / [Ils|ses petits] ont faim aussi !'], [
    ['Cherche un nom féminin.', 'C\'est elle qui vole le fromage.'],
    ['Qui peut ouvrir un œil ?', 'Le tapis n\'a pas d\'yeux !'],
    ['« Ils » veut dire qu\'il y en a plusieurs.', '« Ils » au pluriel : il y en a plusieurs.']]),
  texte('Au jardin', [
    '{Mamie} plante {des tomates} avec {Paul}. / [Elles|des tomates] seront mûres cet été.',
    '[Il|Paul] remplit {l\'arrosoir}. / Mais [elle|Mamie] rit : « Il est plus lourd que toi ! »'], [
    ['Qu\'est-ce qui devient mûr ?', 'Elles seront bien rouges cet été.'],
    ['Qui peut remplir un arrosoir ?', 'C\'est lui qui prend l\'eau.'],
    ['Qui rit et parle ?', 'Elle trouve l\'arrosoir trop lourd pour Paul.']]),
  texte('La fusée en carton', [
    '{Zoé} et {Max} fabriquent {une fusée}. / [Elle|une fusée] est aussi haute que la porte !',
    '{Leur chien} saute dedans. / [Il|Leur chien] aboie de joie. / « Partez sans moi, dit Max. [Elle|Zoé] conduira ! »'], [
    ['Qu\'est-ce qui est aussi haut que la porte ?', 'Ils l\'ont faite très grande.'],
    ['Qui aboie ?', 'Max n\'aboie pas !'],
    ['Qui peut conduire à la place de Max ?', 'Max reste là, alors c\'est elle qui conduit.']]),
];

export const NOMS = [
  texte('La visite de Poe', [
    '{Poe} arrive chez {Yuki}. / [La tortue|Poe] a marché toute la matinée.',
    '« Entre vite ! » dit [la renarde|Yuki] en ouvrant {la porte}. / Elle lui sert {une soupe}. / [Ce bon repas|une soupe] la réchauffe.'], [
    ['Quel animal marche lentement ?', 'Poe est une tortue.'],
    ['Qui habite ici et ouvre la porte ?', 'Yuki est une renarde.'],
    ['Qu\'est-ce qui se mange ?', 'La soupe est un bon repas.']]),
  texte('Un drôle de voisin', [
    '{Un écureuil} habite dans l\'arbre de {Manon}. / Chaque matin, [la fillette|Manon] lui donne {une noix}.',
    '[Le petit animal|Un écureuil] la prend et file se cacher. / Il garde [ce trésor|une noix] pour l\'hiver.'], [
    ['Une fillette, c\'est une petite fille.', 'Manon est une fillette.'],
    ['Quel animal est dans l\'histoire ?', 'L\'écureuil est un petit animal.'],
    ['Que garde-t-il pour l\'hiver ?', 'Pour lui, une noix est un trésor !']]),
  texte('Le match', [
    '{Samir} joue contre {Rosa}. / [Le garçon|Samir] lance {la balle} très haut.',
    '[Sa voisine|Rosa] court, saute et la rattrape. / Mais [l\'objet|la balle] lui échappe et tombe dans {une flaque}. / Plouf !'], [
    ['Qui est un garçon ?', 'Samir est le garçon.'],
    ['Qui joue contre Samir ?', 'Rosa est la voisine de Samir.'],
    ['Qu\'est-ce qui peut échapper des mains ?', 'La balle est un objet.']]),
  texte('Au château', [
    '{Le roi} a perdu {sa couronne}. / {Une servante} regarde sous le lit. / [La jeune femme|Une servante] trouve seulement {un chat}.',
    'Mais [la bête|un chat] porte la couronne sur sa tête ! / [Le vieil homme|Le roi] rit si fort que le lit tremble.'], [
    ['Qui est une femme ?', 'C\'est elle qui cherche sous le lit.'],
    ['Quel animal est sous le lit ?', 'Une bête, c\'est un animal.'],
    ['Qui est un homme ?', 'Le roi est un vieil homme.']]),
];

// ---------- 4. Entre les lignes ----------
export const DEVINER = [
  texte('Vite, une serviette !', [
    'Lucas met son bonnet et ses lunettes. / Il marche sur le carrelage mouillé, puis il descend l\'échelle.',
    '« Brr, elle est froide ! » / Sa sœur l\'éclabousse déjà.'], [
    q('Où est Lucas ?', 'à la piscine', ['au ski', 'à l\'école', 'dans son lit'], ['ses lunettes', 'l\'échelle'], 'Un bonnet, une échelle, de l\'eau : il est <b>à la piscine</b> !'),
    q('Qu\'est-ce qui est froid ?', 'l\'eau', ['la soupe', 'la neige', 'la glace'], ['elle est froide', 'l\'éclabousse'], 'Lucas entre dans <b>l\'eau</b>.'),
    q('Que fait la sœur de Lucas ?', 'Elle joue dans l\'eau.', ['Elle dort.', 'Elle mange.', 'Elle lit un livre.'], 'l\'éclabousse', 'Elle l\'éclabousse : <b>elle joue dans l\'eau</b>.')]),
  texte('Le bon parfum', [
    'Dès le trottoir, ça sent le pain chaud. / Emma pousse la porte et une clochette sonne.',
    '« Deux baguettes et un croissant, s\'il vous plaît. » / Sur le chemin du retour, il n\'y a déjà plus de croissant.'], [
    q('Où est Emma ?', 'à la boulangerie', ['à la pharmacie', 'à la piscine', 'à l\'école'], ['le pain chaud', 'Deux baguettes'], 'Du pain, des baguettes : elle est <b>à la boulangerie</b>.'),
    q('Où est passé le croissant ?', 'Emma l\'a mangé.', ['Emma l\'a perdu.', 'Un chien l\'a pris.', 'La dame l\'a gardé.'], 'plus de croissant', 'Personne d\'autre n\'est là : <b>Emma l\'a mangé</b> !'),
    q('À qui parle Emma ?', 'à la boulangère', ['à sa maîtresse', 'à son chien', 'au docteur'], 'Deux baguettes', 'Elle demande du pain <b>à la boulangère</b>.')]),
  texte('Drôle de bruit', [
    'Le ciel devient tout noir. / Boum ! Un éclair traverse les nuages.',
    'Bao court se cacher sous sa couverture. / « Ce n\'est rien, dit Lani, ça va passer. » / Elle ferme vite les volets.'], [
    q('Que se passe-t-il ?', 'Il y a un orage.', ['Il y a un feu.', 'Il neige.', 'C\'est une fête.'], ['tout noir', 'Un éclair'], 'Un ciel noir, un éclair, un grand bruit : c\'est <b>un orage</b>.'),
    q('Pourquoi Bao se cache-t-il ?', 'Il a peur.', ['Il joue.', 'Il a froid.', 'Il veut dormir.'], ['Boum', 'sous sa couverture'], 'Le bruit est très fort : <b>il a peur</b>.'),
    q('Où sont Bao et Lani ?', 'dans une maison', ['dans une barque', 'dans la rue', 'sur la plage'], ['sa couverture', 'les volets'], 'Une couverture, des volets : ils sont <b>dans une maison</b>.')]),
  texte('Attention à la marche', [
    '« Tout le monde est assis ? » demande la dame au volant. / Les portes se ferment.',
    'Par la fenêtre, Tim voit passer les magasins, puis l\'école. / Il appuie sur le bouton rouge. / Au prochain arrêt, il descendra.'], [
    q('Où est Tim ?', 'dans un bus', ['dans un avion', 'dans un bateau', 'sur un vélo'], ['au volant', 'prochain arrêt'], 'Un volant, des portes, un arrêt : il est <b>dans un bus</b>.'),
    q('Qui est la dame ?', 'la conductrice', ['la maîtresse', 'une marchande', 'sa mamie'], 'au volant', 'Elle est au volant : c\'est <b>la conductrice</b>.'),
    q('Pourquoi Tim appuie-t-il sur le bouton ?', 'Il veut descendre.', ['Il a chaud.', 'Il veut jouer.', 'Il a faim.'], ['le bouton rouge', 'il descendra'], 'Le bouton prévient la conductrice : <b>il veut descendre</b>.')]),
];

export const RESSENTIR = [
  texte('Le nouveau vélo', [
    'Ce matin, un vélo rouge attend Lila devant la porte. / Elle saute de joie et embrasse ses parents.',
    'Son petit frère regarde le vélo et baisse la tête. / « Moi aussi, j\'en voudrais un », dit-il tout bas.'], [
    q('Comment se sent Lila ?', 'contente', ['fâchée', 'inquiète', 'triste'], 'saute de joie', 'Elle saute de joie : elle est <b>contente</b>.'),
    q('Comment se sent son petit frère ?', 'jaloux', ['fier', 'amusé', 'effrayé'], ['baisse la tête', 'Moi aussi'], 'Il voudrait un vélo aussi : il est <b>jaloux</b>.'),
    phrase('Touche la phrase qui montre que Lila est contente.', 'saute de joie', 'Quand on est très content, on <b>saute de joie</b>.', 'Que fait Lila quand elle voit le vélo ?')]),
  texte('Le premier jour', [
    'Devant la grille, Enzo serre très fort la main de sa mère. / Sa gorge est toute nouée.',
    'Une fille aux tresses vient vers lui. / « Tu veux jouer aux billes ? » / Enzo lâche la main de sa mère et sourit.'], [
    q('Comment se sent Enzo au début ?', 'inquiet', ['en colère', 'fier', 'joyeux'], ['serre très fort', 'Sa gorge'], 'Il serre la main de sa mère : il est <b>inquiet</b>.'),
    q('Comment se sent Enzo à la fin ?', 'rassuré', ['jaloux', 'fâché', 'triste'], 'lâche la main', 'Il sourit : il est <b>rassuré</b>.'),
    phrase('Touche la phrase qui montre qu\'Enzo n\'a plus peur.', 'lâche la main', 'Il <b>lâche la main</b> de sa mère et il <b>sourit</b>.', 'Cherche ce qu\'il fait à la fin.')]),
  texte('La tour', [
    'Anna pose le dernier cube tout en haut. / Sa tour est plus haute qu\'elle !',
    'Patatras ! Son cousin a couru trop vite. / Anna croise les bras et fronce les sourcils. / « Pardon, dit-il. On la refait à deux ? »'], [
    q('Comment se sent Anna quand la tour tombe ?', 'en colère', ['contente', 'effrayée', 'fière'], 'croise les bras', 'Elle fronce les sourcils : elle est <b>en colère</b>.'),
    phrase('Touche la phrase qui montre qu\'Anna est en colère.', 'croise les bras', '<b>Croiser les bras</b> et <b>froncer les sourcils</b>, c\'est montrer sa colère.', 'Regarde ce que fait Anna avec ses bras.'),
    q('Que veut son cousin ?', 'se faire pardonner', ['casser la tour', 'se moquer d\'Anna', 'rentrer chez lui'], ['Pardon', 'à deux'], 'Il demande pardon et propose son aide : il veut <b>se faire pardonner</b>.')]),
  texte('Au revoir, Biscotte', [
    'Le chaton Biscotte part dans sa nouvelle maison. / Louise le caresse une dernière fois. / Une larme coule sur sa joue.',
    '« Tu pourras venir le voir quand tu veux », dit la voisine. / Louise essuie sa joue et fait un petit sourire.'], [
    q('Comment se sent Louise au début ?', 'triste', ['fière', 'jalouse', 'en colère'], ['une dernière fois', 'Une larme'], 'Une larme coule : elle est <b>triste</b>.'),
    phrase('Touche la phrase qui montre que Louise est triste.', 'Une larme', 'On <b>pleure</b> quand on est triste.', 'Que se passe-t-il sur sa joue ?'),
    q('Pourquoi Louise sourit-elle ?', 'Elle pourra revoir Biscotte.', ['Elle garde Biscotte.', 'Elle aura un chien.', 'Elle va déménager.'], 'venir le voir', 'La voisine l\'invite : <b>elle pourra revoir Biscotte</b>.')]),
];

const mot = (m, ok, faux, lum, good) => q(`Que veut dire « ${m} » ?`, ok, faux, lum, good, 'Relis la phrase. Essaie chaque réponse à la place du mot : laquelle va bien ?');
export const INCONNUS = [
  texte('La vieille barque', [
    'Papi répare sa vieille barque. / Le bois est vermoulu : les insectes l\'ont mangé, il est plein de petits trous.',
    'Papi colmate chaque trou avec de la pâte. / Maintenant, l\'eau ne rentre plus. / Il est radieux : il sourit jusqu\'aux oreilles.'], [
    mot('vermoulu', 'mangé par les insectes', ['tout neuf', 'peint en vert', 'très mouillé'], 'vermoulu', 'Le texte l\'explique : <b>les insectes l\'ont mangé</b>.'),
    mot('colmater', 'boucher', ['agrandir', 'compter', 'dessiner'], ['colmate', 'ne rentre plus'], 'L\'eau ne rentre plus : les trous sont <b>bouchés</b>.'),
    mot('radieux', 'très content', ['très fatigué', 'tout mouillé', 'très vieux'], 'radieux', 'Il sourit jusqu\'aux oreilles : il est <b>très content</b>.')]),
  texte('Le géant affamé', [
    'Un géant affamé frappe à la porte : il n\'a rien mangé depuis trois jours. / Il engloutit dix pains d\'un seul coup !',
    '« Quel glouton ! » murmure la fermière. / Puis le géant bâille, s\'assoupit sur la table et ronfle.'], [
    mot('affamé', 'qui a très faim', ['qui est très grand', 'qui a froid', 'qui est méchant'], 'rien mangé', 'Il n\'a rien mangé depuis trois jours : il a <b>très faim</b>.'),
    mot('engloutir', 'manger très vite', ['cuisiner', 'acheter', 'cacher'], 'engloutit', 'Dix pains d\'un seul coup : il <b>mange très vite</b>.'),
    mot('s\'assoupir', 's\'endormir', ['se lever', 'se mettre en colère', 'se laver'], 's\'assoupit', 'Il bâille, puis il ronfle : il <b>s\'endort</b>.')]),
  texte('La tempête', [
    'Le bateau tangue : il penche à gauche, puis à droite. / Les matelots replient la voile.',
    'Au matin, la mer est paisible. / Plus une vague, plus un bruit. / Une fillette scrute l\'horizon : elle regarde longtemps, sans bouger.'], [
    mot('tanguer', 'pencher d\'un côté et de l\'autre', ['avancer tout droit', 'couler au fond', 's\'arrêter'], 'tangue', 'Il penche à gauche, puis à droite : il <b>se balance</b>.'),
    mot('paisible', 'calme', ['très agitée', 'toute noire', 'glacée'], ['paisible', 'Plus une vague'], 'Plus une vague, plus un bruit : la mer est <b>calme</b>.'),
    mot('scruter', 'regarder avec attention', ['dessiner', 'écouter', 'oublier'], 'scrute', 'Elle regarde longtemps : elle <b>regarde avec attention</b>.')]),
  texte('Le jardin de Tante Alice', [
    'Le potager de Tante Alice est plein de légumes : des carottes, des radis et des petits pois.',
    'Une limace chemine sur une salade. Elle avance tout doucement. / « Va-t\'en, gourmande ! » grogne ma tante.',
    'Puis elle me tend un radis. / Il est si piquant que je grimace !'], [
    mot('un potager', 'un jardin de légumes', ['une grande casserole', 'un marché', 'un petit animal'], 'potager', 'Il est plein de carottes et de radis : c\'est <b>un jardin de légumes</b>.'),
    mot('cheminer', 'avancer lentement', ['manger', 'dormir', 'courir'], 'chemine', 'Elle avance tout doucement : elle <b>marche lentement</b>.'),
    mot('grimacer', 'tordre son visage', ['éclater de rire', 'applaudir', 's\'endormir'], 'je grimace', 'Le radis pique : on <b>tord son visage</b> !')]),
];

// ---------- 5. Lire pour apprendre ----------
export const FICHES = [
  fiche('Le renard', [
    [null, 'Le renard est un animal sauvage au pelage roux.'],
    ['Où vit-il ?', 'Il vit dans la forêt, dans les champs et même en ville. / Sa maison s\'appelle un terrier.'],
    ['Que mange-t-il ?', 'Il mange des souris, des lapins, des œufs et des fruits.'],
    ['Et ses petits ?', 'Les petits s\'appellent des renardeaux. / Ils naissent au printemps.']], [
    partie('Le renard aime-t-il les cerises ? Touche la partie où chercher.', 'Que mange-t-il ?', 'On y lit qu\'il mange <b>des fruits</b>.', 'Une cerise, ça se mange. Quel titre en parle ?'),
    q('Comment s\'appelle la maison du renard ?', 'un terrier', ['un nid', 'une ruche', 'une niche'], 'Sa maison', 'Sa maison s\'appelle <b>un terrier</b>.'),
    q('Quand naissent les renardeaux ?', 'au printemps', ['en été', 'en hiver', 'à l\'automne'], 'Ils naissent', 'Ils naissent <b>au printemps</b>.')]),
  fiche('La pomme', [
    [null, 'La pomme est le fruit du pommier.'],
    ['De la fleur au fruit', 'Au printemps, le pommier a des fleurs blanches. / En été, les pommes grossissent. / On les cueille à l\'automne.'],
    ['Que fait-on avec ?', 'On les croque, ou on en fait du jus, de la compote et des tartes.'],
    ['Comment les garder ?', 'Dans un endroit frais et sombre, les pommes se gardent tout l\'hiver.']], [
    partie('Peut-on boire des pommes ? Touche la partie où chercher.', 'Que fait-on avec ?', 'On y lit qu\'on en fait <b>du jus</b>.', 'Une boisson aux pommes, c\'est du jus. Quel titre dit ce qu\'on fait avec ?'),
    q('Quand cueille-t-on les pommes ?', 'à l\'automne', ['au printemps', 'en hiver', 'au début de l\'été'], 'On les cueille', 'On les cueille <b>à l\'automne</b>.'),
    q('Où faut-il garder les pommes ?', 'dans un endroit frais', ['au soleil', 'dans l\'eau', 'près du four'], 'frais et sombre', 'Elles se gardent <b>au frais</b>, dans le noir.')]),
  fiche('La baleine bleue', [
    [null, 'La baleine bleue est le plus grand animal du monde.'],
    ['Est-ce un poisson ?', 'Non ! / C\'est un mammifère : elle respire de l\'air et nourrit son petit avec du lait.'],
    ['Quelle est sa taille ?', 'Elle mesure presque trente mètres : c\'est plus long que deux bus !'],
    ['Que mange-t-elle ?', 'Elle avale de toutes petites crevettes. / Elle n\'a pas de dents.']], [
    partie('Est-elle plus longue qu\'un camion ? Touche la partie où chercher.', 'Quelle est sa taille ?', 'La <b>taille</b>, c\'est ce qu\'elle mesure.', '« Plus long » parle de mesure.'),
    q('La baleine bleue est-elle un poisson ?', 'Non, un mammifère.', ['Oui, un gros poisson.', 'Non, un oiseau.', 'Non, une crevette.'], 'C\'est un mammifère', 'Elle respire de l\'air : c\'est <b>un mammifère</b>.'),
    q('Que mange la baleine bleue ?', 'de petites crevettes', ['des requins', 'des algues', 'des bateaux'], 'Elle avale', 'Elle avale de toutes <b>petites crevettes</b>.')]),
  fiche('Le facteur', [
    [null, 'Le facteur, ou la factrice, apporte les lettres et les colis.'],
    ['Sa journée', 'Le matin, il trie le courrier, rue par rue. / Ensuite, il part faire sa tournée.'],
    ['Comment se déplace-t-il ?', 'À pied, à vélo ou en voiture.'],
    ['Pourquoi écrire l\'adresse ?', 'Sans adresse, le facteur ne sait pas où aller. / On écrit le nom, la rue et la ville.']], [
    partie('Le facteur a-t-il un vélo ? Touche la partie où chercher.', 'Comment se déplace-t-il ?', 'On y lit qu\'il va <b>à pied, à vélo ou en voiture</b>.', 'Un vélo sert à se déplacer.'),
    q('Que fait le facteur en premier ?', 'Il trie le courrier.', ['Il fait sa tournée.', 'Il écrit des lettres.', 'Il range son vélo.'], 'Le matin', 'Le matin, <b>il trie le courrier</b>.'),
    q('Que faut-il écrire sur une lettre ?', 'l\'adresse', ['son âge', 'l\'heure', 'la météo'], ['Sans adresse', 'On écrit le nom'], 'Sans <b>l\'adresse</b>, la lettre se perd !')]),
];

export const RECETTES = [
  fiche('Le chocolat chaud', [
    ['Il te faut', 'Une tasse de lait, deux carrés de chocolat et une cuillère.'],
    ['Préparation', 'Avec un adulte, fais chauffer le lait. / Mets le chocolat dans la tasse. / Verse le lait chaud dessus. / Mélange bien.']], [
    ordre([['Chauffer le lait.', 'chauffer le lait'], ['Mettre le chocolat.', 'Mets le chocolat'], ['Verser le lait.', 'Verse le lait'], ['Mélanger.', 'Mélange bien']]),
    q('Combien faut-il de carrés de chocolat ?', 'deux', ['un', 'trois', 'quatre'], 'deux carrés', 'Il faut <b>deux</b> carrés de chocolat.'),
    q('Pourquoi faut-il un adulte ?', 'Le lait est très chaud.', ['Le chocolat est cher.', 'La tasse est lourde.', 'La cuillère coupe.'], 'Avec un adulte', 'On peut se brûler : <b>le lait est très chaud</b>.')]),
  fiche('La marionnette chaussette', [
    ['Matériel', 'Une vieille chaussette, deux boutons, de la colle et de la laine.'],
    ['Fabrication', 'Enfile la chaussette sur ta main. / Dessine la place des yeux. / Colle les deux boutons. / Ajoute des cheveux en laine.']], [
    ordre([['Enfiler la chaussette.', 'Enfile'], ['Dessiner la place des yeux.', 'Dessine'], ['Coller les boutons.', 'Colle les'], ['Ajouter les cheveux.', 'Ajoute']]),
    q('À quoi servent les boutons ?', 'à faire les yeux', ['à faire la bouche', 'à fermer la chaussette', 'à faire le nez'], ['la place des yeux', 'les deux boutons'], 'On les colle à la place <b>des yeux</b>.'),
    q('Avec quoi fait-on les cheveux ?', 'avec de la laine', ['avec du papier', 'avec des boutons', 'avec de la colle'], 'des cheveux', 'On les fait <b>avec de la laine</b>.')]),
  fiche('Le jeu du béret', [
    ['Pour jouer', 'Il faut deux équipes, un béret et un meneur.'],
    ['Règle du jeu', 'Chaque joueur reçoit un numéro. / Le meneur crie un numéro. / Les deux joueurs qui ont ce numéro courent vers le béret. / Celui qui le rapporte marque un point.'],
    ['Fin du jeu', 'La première équipe à cinq points gagne.']], [
    q('Qui crie les numéros ?', 'le meneur', ['un joueur', 'toute l\'équipe', 'le gagnant'], 'Le meneur crie', 'C\'est <b>le meneur</b> qui crie.'),
    q('Combien de joueurs courent en même temps ?', 'deux', ['un', 'cinq', 'tous'], 'courent vers', '<b>Deux</b> joueurs courent : un de chaque équipe.'),
    q('Quand une équipe gagne-t-elle ?', 'à cinq points', ['à un point', 'à deux points', 'à dix points'], 'La première équipe', 'La première équipe à <b>cinq points</b> gagne.')]),
  fiche('Planter un radis', [
    ['Il te faut', 'Un pot, de la terre, des graines de radis et de l\'eau.'],
    ['Que faire ?', 'Remplis le pot de terre. / Fais de petits trous avec ton doigt. / Mets une graine dans chaque trou. / Recouvre et arrose un peu.'],
    ['Et après ?', 'Attends quatre semaines : tes radis sont prêts !']], [
    ordre([['Remplir le pot.', 'Remplis'], ['Faire des trous.', 'petits trous'], ['Mettre les graines.', 'une graine'], ['Arroser.', 'arrose']]),
    q('Avec quoi fait-on les trous ?', 'avec son doigt', ['avec une pelle', 'avec un clou', 'avec une graine'], 'petits trous', 'On les fait <b>avec son doigt</b>.'),
    q('Combien de temps faut-il attendre ?', 'quatre semaines', ['quatre jours', 'une nuit', 'un an'], 'Attends', 'Il faut attendre <b>quatre semaines</b>.')]),
];

export const AFFICHES = [
  fiche('Fête de l\'école', [
    ['Quand ?', 'Samedi 14 juin, de 10 heures à 16 heures.'],
    ['Où ?', 'Dans la cour de l\'école. S\'il pleut : dans le gymnase.'],
    ['Au programme', 'Pêche aux canards, danse et grand goûter.'],
    ['Prix', 'Entrée gratuite. / Un ticket de jeu : 1 euro.']], [
    q('Quel jour a lieu la fête ?', 'samedi', ['dimanche', 'vendredi', 'mercredi'], '14 juin', 'La fête a lieu <b>samedi</b> 14 juin.'),
    q('Où ira-t-on s\'il pleut ?', 'dans le gymnase', ['dans la cour', 'à la piscine', 'dans la cantine'], 'S\'il pleut', 'S\'il pleut, la fête aura lieu <b>dans le gymnase</b>.'),
    q('Combien coûte l\'entrée ?', 'rien du tout', ['1 euro', '10 euros', '16 euros'], 'Entrée', 'L\'entrée est <b>gratuite</b> : on ne paie rien.')]),
  fiche('Chat perdu !', [
    [null, 'Notre chat Pacha a disparu lundi, près du parc.'],
    ['Comment est-il ?', 'Il est gris, avec une patte blanche. / Il porte un collier vert.'],
    ['Tu l\'as vu ?', 'Appelle Madame Roche. / Ne cours pas après lui : il a peur !'],
    ['Récompense', 'Un gros gâteau au chocolat !']], [
    q('De quelle couleur est le collier de Pacha ?', 'vert', ['gris', 'blanc', 'rouge'], 'un collier', 'Son collier est <b>vert</b>.'),
    q('Pourquoi ne faut-il pas courir ?', 'Le chat a peur.', ['Le chat mord.', 'Le sol glisse.', 'Le chat dort.'], 'Ne cours pas', '<b>Le chat a peur</b> : il partirait plus loin.'),
    q('Où Pacha a-t-il disparu ?', 'près du parc', ['près de l\'école', 'dans la forêt', 'au marché'], 'a disparu lundi', 'Il a disparu <b>près du parc</b>.')]),
  texte('Un mot sur la table', [
    'Mon grand, / Je suis chez la voisine. / Je rentre à cinq heures.',
    'Ton goûter est dans le placard : du pain et une banane. / N\'oublie pas de donner à manger au poisson.',
    'Bisous, Papa'], [
    q('Qui a écrit ce mot ?', 'Papa', ['la voisine', 'Mamie', 'le poisson'], 'Bisous', 'Il a signé : « Bisous, <b>Papa</b> ».'),
    q('Où est Papa ?', 'chez la voisine', ['au travail', 'dans la cuisine', 'au marché'], 'Je suis chez', 'Il est <b>chez la voisine</b>.'),
    q('Que faut-il faire avant cinq heures ?', 'nourrir le poisson', ['manger le poisson', 'aller chez la voisine', 'acheter du pain'], 'N\'oublie pas', 'Il faut <b>donner à manger au poisson</b>.')]),
  fiche('La bibliothèque', [
    ['Horaires', 'Mardi et vendredi, de 16 heures à 18 heures. / Mercredi et samedi, de 10 heures à 18 heures.'],
    ['Pour emprunter', 'Tu peux prendre quatre livres. / Tu les gardes trois semaines.'],
    ['Merci de…', 'Parler tout bas. / Ranger les livres à leur place. / Laisser ton goûter dans ton sac.']], [
    q('Quel jour peut-on venir à 11 heures ?', 'mercredi', ['mardi', 'vendredi', 'lundi'], 'Mercredi et samedi', '<b>Mercredi</b>, c\'est ouvert de 10 heures à 18 heures.'),
    q('Combien de livres peut-on emprunter ?', 'quatre', ['deux', 'trois', 'dix'], 'Tu peux prendre', 'On peut prendre <b>quatre</b> livres.'),
    q('A-t-on le droit de goûter ici ?', 'Non.', ['Oui, à 16 heures.', 'Oui, le mercredi.', 'Oui, tout bas.'], 'ton goûter', '<b>Non</b> : le goûter reste dans le sac.')]),
];

// ---------- 6. De plus longues histoires ----------
export const HISTOIRES = [
  enquete('Le voleur de chaussettes', [
    'Chez Malo, les chaussettes disparaissent. / Lundi, il en manque une rouge. / Mardi, une bleue. / Mercredi, une à pois !',
    '« Il y a un voleur dans la maison », dit Malo. / Le soir, il se cache derrière le fauteuil avec sa lampe.',
    'À neuf heures, des petites pattes trottent dans le couloir. / Malo allume sa lampe : c\'est Praline, la chienne, une chaussette dans la gueule !',
    'Il la suit jusqu\'au garage. / Là, sur un lit de chaussettes, dorment trois petits chiots. / « Tu voulais leur tenir chaud ! » dit Malo tout doucement.'], [
    q('Quelle chaussette disparaît le lundi ?', 'une rouge', ['une bleue', 'une à pois', 'une verte'], 'Lundi', 'Lundi, il manque <b>une rouge</b>.'),
    q('Que fait Malo pour trouver le voleur ?', 'Il se cache.', ['Il range sa chambre.', 'Il appelle la police.', 'Il achète des chaussettes.'], 'il se cache', '<b>Il se cache</b> derrière le fauteuil, avec sa lampe.'),
    q('Qui prend les chaussettes ?', 'la chienne', ['Malo', 'une souris', 'le voisin'], 'c\'est Praline', 'C\'est <b>Praline, la chienne</b> !'),
    q('Pourquoi Praline prend-elle les chaussettes ?', 'pour réchauffer ses chiots', ['pour jouer', 'pour les manger', 'pour embêter Malo'], ['un lit de chaussettes', 'tenir chaud'], 'Les chaussettes font un lit bien chaud <b>pour ses chiots</b>.')]),
  enquete('La lune de Lani', [
    'Lani la lapine voit la lune briller au fond du puits. / « La lune est tombée dans l\'eau ! Il faut la sauver ! »',
    'Elle attache un seau à une corde et tire de toutes ses forces. / Momo le singe vient l\'aider. / Puis Ahi l\'éléphant arrive aussi.',
    'Crac ! La corde casse et les trois amis tombent sur le dos. / Alors, Lani voit la lune dans le ciel, toute ronde.',
    '« Nous avons réussi ! crie-t-elle. Nous l\'avons remise à sa place ! » / Hina la chouette ne dit rien. / Elle sourit sur sa branche.'], [
    q('Où Lani croit-elle voir la lune ?', 'au fond du puits', ['dans un arbre', 'dans un seau', 'derrière la forêt'], 'au fond du puits', 'Elle la voit briller <b>au fond du puits</b>.'),
    q('Qui aide Lani en premier ?', 'Momo', ['Ahi', 'Hina', 'la lune'], 'vient l\'aider', '<b>Momo</b> le singe vient d\'abord. Ahi arrive après.'),
    q('Pourquoi les amis tombent-ils ?', 'La corde casse.', ['Le puits s\'ouvre.', 'Hina les pousse.', 'Le sol est gelé.'], 'Crac', '<b>La corde casse</b> d\'un coup, et ils tombent.'),
    q('Pourquoi Hina sourit-elle ?', 'La lune était toujours au ciel.', ['Elle a sauvé la lune.', 'Elle a cassé la corde.', 'Elle veut boire.'], ['Hina la chouette', 'Elle sourit'], 'Dans l\'eau, on voyait un <b>reflet</b>. La lune n\'a jamais quitté le ciel !', 'Dans l\'eau, on peut voir son visage. Et la lune ?')]),
  enquete('Le bateau de papier', [
    'Il pleut depuis ce matin. / Nora plie une feuille et fabrique un bateau. / Dessus, elle écrit : « Bonjour ! Qui es-tu ? »',
    'Elle pose le bateau dans le ruisseau, au fond du jardin. / L\'eau l\'emporte sous le pont.',
    'Trois jours plus tard, un garçon sonne à la porte. / Il tient une feuille toute froissée. / « Je m\'appelle Sami. J\'habite près du moulin. »',
    'Depuis, chaque fois qu\'il pleut, Nora et Sami fabriquent des bateaux ensemble.'], [
    q('Avec quoi Nora fait-elle son bateau ?', 'avec une feuille', ['avec du bois', 'avec une boîte', 'avec une coque de noix'], 'plie une feuille', 'Elle <b>plie une feuille</b> de papier.'),
    q('Où Nora pose-t-elle le bateau ?', 'dans le ruisseau', ['dans la mer', 'dans la baignoire', 'dans une flaque'], 'Elle pose', 'Elle le pose <b>dans le ruisseau</b>, au fond du jardin.'),
    q('Comment Sami a-t-il trouvé Nora ?', 'grâce au bateau', ['grâce à un chien', 'grâce au facteur', 'par hasard, à l\'école'], ['Elle pose', 'toute froissée'], 'Il tient la feuille froissée : c\'est <b>le bateau de Nora</b> !', 'Que tient Sami dans sa main ?'),
    q('Que sont devenus Nora et Sami ?', 'des amis', ['des cousins', 'des voleurs', 'des marins'], 'ensemble', 'Ils jouent ensemble chaque fois qu\'il pleut : ce sont <b>des amis</b>.')]),
];

// À quoi sert le texte ? Deux questions posées sur les textes des autres niveaux
const GENRES = {
  histoire: ['à raconter une histoire', 'dans un livre de contes et d\'histoires', 'Il y a des <b>personnages</b>, et il leur arrive quelque chose.'],
  savoir: ['à apprendre des choses vraies', 'dans un livre sur la nature et le monde', 'Tout est <b>vrai</b> : on apprend des choses.'],
  faire: ['à expliquer comment faire', 'dans un livre de recettes et de jeux', 'Il dit <b>de quoi on a besoin</b> et <b>quoi faire</b>.'],
  avis: ['à donner une information', 'sur un mur ou sur une porte', 'Il dit <b>quand</b>, <b>où</b> ou <b>quoi</b>, en peu de mots.'],
};
const genre = (nom, textes) => textes.map((t) => {
  const faux = (i) => Object.keys(GENRES).filter((k) => k !== nom).map((k) => GENRES[k][i]), [but, lieu, good] = GENRES[nom], lum = [t.p[0].split(' / ')[0]];
  const indice = 'Y a-t-il des personnages ? des choses à apprendre ? des choses à faire ? une annonce ?';
  return { ...t, q: [q('À quoi sert ce texte ?', but, faux(0), lum, good, indice), q('Où peux-tu trouver ce texte ?', lieu, faux(1), lum, good, indice)] };
});
export const GENRE = [...genre('histoire', [QUI[0], OU[1], ORDRE[1], DEVINER[2]]), ...genre('savoir', FICHES), ...genre('faire', RECETTES), ...genre('avis', [AFFICHES[0], AFFICHES[1], AFFICHES[3]])];
