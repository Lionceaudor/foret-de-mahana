# 🐼 La Forêt de Mahana

Webapp de révisions du CP au CE2, avec **Mahana la panda**.
Mobile d'abord, installable (PWA), sans compte, sans pub, sans traqueur.

## Lancer en local

```bash
python3 -m http.server 8765
# puis ouvrir http://localhost:8765
```

## Contenu

Chaque profil a une **classe** (CP, CE1 ou CE2), choisie à la création et modifiable dans Options › Modifier.
L'accueil n'affiche que les mondes de la classe du joueur. Ils sont rangés par matière, dans des onglets : maths, français, anglais et découvrir.

### CP (consignes lues par la voix française du jeu : l'enfant ne sait pas encore lire)

- **La Prairie des Nombres** : compter jusqu'à 20 · dizaines et unités, 23 ≠ 32 · nombres en lettres jusqu'à 20 puis 50 ·
  comparer avec <, >, = · avant, après, entre · ranger 5 nombres · compter de 2 en 2 et de 10 en 10 ;
  *La ligne des nombres* (placer un nombre · compter à l'envers · rangs jusqu'au vingtième · suites de formes)
  et *J'enquête* (compter des réponses · remplir un tableau · lire des barres · les faire monter).
- **Le Verger des Calculs** : *Calculer* (tables d'addition à trou jusqu'à 10 puis 20 · doubles · moitiés · ajouter ou enlever 10 · petits problèmes lus à voix haute · problèmes en deux étapes · partager · trouver une part)
  et *Calculer malin* (soustraire jusqu'à 18 · aller à la dizaine suivante · ajouter ou enlever des dizaines · ajouter 9 · additions à deux chiffres · passer par la dizaine · casser une dizaine · moitié de 46 · addition posée).
- **Le Potager de Mahana** : *Mesurer* (euros · heure pile · règle en centimètres · mètre ou centimètre · plus cher, moins cher · préparer une somme · rendre la monnaie), *Formes et places* (formes · solides · rang dans une file · gauche, droite, au-dessus, en dessous · faces du cube et du pavé · points alignés et quadrillage · chemin fléché)
  et *Le temps qui passe* (jours · hier et demain · mois · saisons · calendrier · agenda de Mahana, avec les amis déjà gagnés).
- **La Cabane des Mots** : *Les sons* (même premier son · première lettre · compter les syllabes · première syllabe · accents · les deux sons du c, du g et du s · n ou m),
  *Je lis* (mots simples · mots avec ou, on, ch, eau · mots-outils) et *L'alphabet* (ordre des lettres · ordre alphabétique).
- **Le Nid des Histoires** : *Je lis des phrases* (image ↔ phrase · vrai ou faux · mot manquant · petites histoires ; la voix ne lit la phrase qu'après la réponse)
  et *J'écris* (étiquettes à toucher dans l'ordre : lettres, puis ou/on/ch/eau, puis les mots d'une phrase · point, question ou exclamation · phrase avec « ne… pas »).
- **Le Terrier des Mots Malins** : *Un, une, des* (genre · nombre · féminin des adjectifs · pluriel du verbe · fins avec tu, nous, vous · nom, verbe, adjectif) et *Jouer avec les mots* (familles · contraires · être et avoir au présent · synonymes · décoller et recoller · lettre muette).
- **L'Île aux Perroquets** (anglais) : *Numbers* (1 à 10), *Colours*, *My body* ; dans chaque chapitre : je découvre · j'écoute · le jeu du chapitre
  (« How many? », « What colour? », « Show me! ») · memory des sons. Tout se joue à l'oreille, le mot anglais n'est écrit qu'une fois la réponse trouvée.
- **La Croisière des Dauphins** (anglais, tout s'écoute ; programme de langues vivantes du cycle 2, 2026) : *Hello!* (se saluer, remercier · dire son nom · dire comment on va · suivre une consigne), *Animals* (les animaux · « big » ou « small » · « Is it…? Yes, it is! »),
  *Me and my family* (la photo de famille · « It's my… » · dire son âge), *I like…* (dire ce qu'on aime ou non · « In my lunch box » · « Do you like…? ») ; les trois derniers chapitres finissent par le Memory des sons
- **La Serre des Curieux** (sciences ; programme de sciences et technologie du cycle 2, 2026) : *Vivant ou pas ?* (vivant ou non · trouver les êtres vivants · fabriqué par un être vivant), *Chacun sa maison* (à chaque animal son milieu · qui vit ensemble · le plan d'un jardin),
  *Mon corps* (les articulations · les familles d'aliments · hygiène et sommeil), *L'eau et le chaud* (eau liquide ou solide · lire un thermomètre · lourd ou léger), *À quoi ça sert ?* (fabriqué ou naturel · choisir l'objet utile), *Protéger la nature* (trier les déchets · les bons gestes)
- **Le Grand Ballon** (histoire-géographie ; programme du cycle 2, 2026) : *Le temps de ma vie* (le jour et la nuit · la frise de la journée · hier, aujourd'hui, demain · l'arbre de la famille), *Autour de l'école* (le plan de la classe · les lieux de l'école · reconnaître un objet vu d'en haut · suivre un trajet),
  *Vu du ballon* (la terre et la mer · les continents · les océans · la France, l'Europe, le globe et le planisphère)
- **La Cour des Copains** (enseignement moral et civique ; programme de 2024) : *Mes émotions* (les reconnaître · d'où elles viennent · les apaiser), *Les règles et mes droits* (les règles de l'école · les adultes de l'école · les dangers · les droits de l'enfant),
  *Mon pays* (le drapeau · reconnaître La Marseillaise à l'oreille). L'intimité, au programme aussi, se parle avec un adulte : elle n'est pas dans le jeu
- D'après les programmes du cycle 2 (2024) : nombres en lettres avec l'orthographe recommandée (« vingt-et-un »), doubles et moitiés du programme, égalités à trou A + B = C.

### CE1

L'enfant lit seul, avec des phrases courtes : pas de voix, sauf en anglais. D'après les programmes du cycle 2 : maths et français de 2024, enseignement moral et civique de 2024.
Les mondes arrivent l'un après l'autre ; un onglet de matière apparaît avec son premier monde.

- **Le Port des Centaines** (nombres jusqu'à 1 000) : *Cent, dix, un* (plaques, barres et cubes · 17 unités = 1 dizaine et 7 unités · en lettres · place des chiffres · décomposer),
  *Du plus petit au plus grand* (comparer · ranger 5 nombres · bande des nombres · ligne graduée · encadrer) et *Chacun son rang* (rang dans une course · 30e signe d'un motif · pair ou impair).
- **Le Moulin des Calculs** (15 niveaux) : dans ma tête (le nombre caché des tables d'addition, ajouter ou enlever des dizaines et des centaines, doubles, moitiés), les astuces (ajouter 9, 19, 29, enlever 9, passer par la dizaine, couper pour partager), opérations en colonnes jusqu'à 1 000 (additions de deux ou trois nombres, soustractions en cassant), et un mélange au pavé.
- **La Ferme des Fois** (18 niveaux) : le sens de la multiplication (groupes pareils, écrire le calcul, tourner, zéro fois et une fois), les tables de 2 à 10 une par une, puis multiplier par 10, couper 13 × 7, le nombre caché, combien de paquets, et un mélange au pavé.
- **L'Agence des Enquêtes** (15 niveaux) : ajouter ou enlever (le tout et ses parties, avant et après, choisir le signe, remplir un schéma), de plus et de moins, plusieurs fois et partages, trouver la bonne question, problèmes en deux calculs, puis tableaux à double entrée et diagrammes en barres (lire, faire monter, comparer).
- **La Pizzeria de Momo** (14 niveaux) : couper en parts égales, un demi, un tiers, un quart, lire, dessiner et écrire une fraction, numérateur et dénominateur, comparer et ranger (même nombre en bas, ou une seule part), ajouter et enlever des parts, compléter jusqu'à la pizza entière.
- **Le Gué des Mesures** (14 niveaux) : longueurs (choisir cm, m ou km, estimer, mesurer avec une règle, encadrer), mètres et centimètres (1 m = 100 cm, comparer des sauts, 1 km = 1 000 m), masses (g ou kg, balance, 1 kg = 1 000 g, ranger), problèmes et mélange au pavé.
- **La Clairière des Heures** (13 niveaux) : lire l'horloge (heures pile, et demie, et quart, moins le quart, l'horloge et le réveil), la journée (24 heures, ranger les moments), les durées (1 heure = 60 minutes, choisir l'unité, comparer, heure de fin, durée, attendre).
- **Le Petit Marché** (14 niveaux) : compter des euros et des centimes, 100 centimes = 1 €, le prix à virgule, comparer des porte-monnaie et ranger des prix, payer juste, ajouter deux prix, rendre la monnaie, problèmes et mélange.
- **L'Atelier des Castors** (25 niveaux) : point, droite, segment, milieu et points alignés, angles, carré, rectangle, triangle rectangle, cercle et disque, solides et cubes empilés, se repérer, avancer et pivoter avec un robot, vrai ou faux et mélange.
- **La Ruche des Sons** (22 niveaux) : ce que disent les lettres c, g et s, les sons longs (oin, euil, gn…), choisir l'écriture d'un son, m devant m, b et p, les accents, les lettres muettes, les petits mots, les mots en -eur et -euse, les syllabes.
- **La Cascade des Phrases** (20 niveaux) : la phrase et ses points, raconter, demander, ordonner ou s'exclamer, la négation, le sujet, le verbe et les compléments, les pronoms, les classes de mots, les accords au pluriel et au féminin, le verbe en -nt.
- **Le Verger des Verbes** (17 niveaux) : trouver le verbe, l'infinitif, le radical et la terminaison, puis être, avoir et les verbes en -er au présent, à l'imparfait, au futur et au passé composé, choisir et changer de temps.
- **Les Lanternes du Soir** (14 niveaux) : lire des textes courts et les comprendre : les personnages, le lieu, le moment, l'ordre et le titre, qui se cache derrière « il » et « elle », ce que le texte ne dit pas, les mots inconnus, les fiches, les recettes, les affiches et de plus longues histoires.
- **La Palette des Mots** (17 niveaux) : mots généraux et intrus, ordre alphabétique, sens d'un mot dans le dictionnaire, préfixes et suffixes, familles de mots, synonymes et contraires, sens propre et sens figuré, expressions, mots familiers et mots courants.
- **Le Taxi Noir** (15 niveaux, anglais) : se saluer, dire comment on va, les nombres jusqu'à vingt, les couleurs, les vêtements, la maison, les animaux, « I can » et « I can't », commander au café, les fêtes et un tour de Londres. L'anglais s'écoute, les consignes se lisent.
- **Le Ruisseau Curieux** (sciences, 18 niveaux) : les êtres vivants, les plantes, les animaux et leur milieu, le corps et les aliments, l'eau solide et liquide, le thermomètre, les matières, les outils et l'électricité. D'après « Questionner le monde » (2020), en vigueur au CE1 jusqu'à la rentrée 2027.
- **Le Carnet des Cigognes** (temps et espace, 22 niveaux) : les jours, les mois, le calendrier et les saisons, la famille et ses générations, la frise d'une vie, les objets et l'école d'autrefois, le quartier vu d'en haut, les paysages, les continents, les océans, la France et la vie ailleurs. D'après « Questionner le monde » (2020).
- **La Rue des Voisins** (enseignement moral et civique, 21 niveaux) : la politesse, les émotions, les disputes, les règles, le harcèlement, les différences, les droits et les devoirs, l'égalité, les symboles de la République, le vote, la mairie, les écrans et internet, les dangers et les secours, le tri et les gestes pour la planète. D'après le programme de 2024.

### CE2

- **La Clairière du Temps** (lire l'heure) : 10 étapes jouables
  1. les aiguilles / heures pile · 2. demi-heures · 3. quarts d'heure · 4. minutes de 5 en 5 · 5. à la minute près
  6. matin ou après-midi (24 h) · 7. memory horloge ↔ réveil · 8. la journée de Mahana (ranger dans l'ordre)
  9. les durées (heure de fin, durée entre deux heures, placer l'heure de fin, conversions h/min/s/jour) · 10. la vraie horloge (la petite aiguille avance avec les minutes)
- **Le Sentier de la Découverte** (anglais) : 4 chapitres, consignes en français et mots en anglais,
  chaque mot prononcé par une voix britannique.
  - *My body* (7 étapes) : je découvre · j'écoute · je lis · memory · « Can you show me your… ? » (toucher le dessin) · hand/hands, foot/feet · « This is my… »
  - *Numbers* 1 à 20 (6 étapes, dont « How many? ») · *Colours* (5 étapes, dont « What colour is it? ») · *Animals* (5 étapes, dont « What's this? »)
  - Le premier niveau de chaque chapitre est ouvert : on peut suivre l'ordre de la classe.
- **Le Bus Rouge** (anglais) : *Hello!* (les mots de politesse · se présenter · répondre à une question), *My family* (la photo de famille · « This is my… » · « He » ou « She »), *At school* (dans mon sac · les consignes · sur, sous, dans),
  *Days and weather* (les jours · hier, aujourd'hui, demain · la météo · les mois) et *I like…* (j'aime, je n'aime pas · « Do you like…? » · écrire une phrase). Un passager parle en anglais ; ce qu'il dit s'écrit une fois la réponse trouvée. Un passager monte dans le bus à chaque bonne réponse.
- **La Montagne des Nombres** : *Les grands nombres* jusqu'à 10 000 (blocs · en lettres · place des chiffres · décomposer · comparer · ranger · ligne graduée),
  *Calculer malin* (ajouter 9, 19, 38… · enlever 9, 19, 29… · fois 10, fois 100 · doubles et moitiés · somme et différence · produit et multiple),
  *Poser une opération* (additions et soustractions en colonnes, case par case ; soustraction « par cassage »),
  *Les problèmes* (ajouter ou enlever · de plus, de moins · deux étapes · fois plus, fois moins · partager · combien de façons ; un schéma en barres sert d'indice),
  *Les fractions* (lire · bande graduée · fractions égales · comparer · ajouter et enlever · recouper pour ajouter 1/2 et 1/4) et *Le sommet* (problèmes jusqu'à 3 étapes · grand mélange au pavé de chiffres). Sans voix ni signe ÷.
- **La Ruche des Phrases** (grammaire et orthographe) : *La phrase* (remettre en ordre · quel point · raconter, demander, ordonner · ne… pas · les paroles entre guillemets),
  *La nature des mots* (nom commun ou propre · déterminant · adjectif · adverbe · grand tri), *Le sujet et le verbe* (sujet · sujet, verbe ou complément · accorder),
  *Les accords* (féminin des noms · des adjectifs · pluriel en -s et -x · en -aux · tout le groupe), *Les mots qui se ressemblent* (a/à · et/est · son/sont · on/ont · ou/où · mélange)
  et *Écrire sans faute* (sons « s », « o », « an » · mots invariables · grand mélange). Sans voix.
- **Le Bois des Multiplications** : *Les doubles* (doubles · table de 2), *Comprendre* (groupes égaux · 3 × 5 = 5 × 3), *Tables faciles* (5, 10), *moyennes* (3, 4, 6),
  *Grandes tables* (7, 8, 9) et *Tout retrouver* (nombre caché · « fois plus » · grand mélange au pavé de chiffres). Sans voix, et pas encore de signe ÷.
- **Le Marché des Écureuils** (la monnaie) : *Pièces et billets* (compter · 100 centimes = 1 € · prix à virgule, 2,05 € ≠ 2,50 €), *Comparer* (porte-monnaie · prix),
  *Faire ses courses* (payer en touchant les pièces et les billets · additionner deux prix · poser l'addition, 4,56 € + 15,30 €), *Rendre la monnaie* (en euros · en centimes · « tu es le marchand » · poser la soustraction)
  et *Le grand marché* (problèmes · mélange). Sans voix.
- **La Rivière des Mesures** : *Les longueurs* (choisir l'unité · mesurer à la règle, en cm puis au mm · changer d'unité · 2 m 15 cm = 215 cm · comparer · périmètre),
  *Les masses* (unité · balance · changer d'unité · comparer), *Les contenances* (unité · verre gradué · changer d'unité · comparer)
  et *Tout mélanger* (petits problèmes · grand mélange au pavé de chiffres). Sans voix, sans virgule ni tableau de conversion (programme 2024).
- **Le Chantier des Castors** (géométrie) : *Points et polygones* (point, droite, segment, milieu · polygone ou pas · compter les côtés · côté, sommet, diagonale, angle),
  *Les angles* (l'angle droit · aigu, droit ou obtus, avec l'équerre · compter les angles droits)
  *Les figures* (carré, rectangle, losange · triangle rectangle · les codes · le sommet qui manque · le cercle · du rayon au diamètre · devinettes),
  *La symétrie* (axe ou pas · combien d'axes · l'autre moitié · compléter le quadrillage, axe debout puis couché), *Les solides* (leur nom · face, arête, sommet · compter ce qui est caché · quelles faces · le patron du cube · devinettes)
  et *Le grand chantier* (vrai ou faux · grand mélange). Sans voix.
- **La Veillée des Lucioles** (lecture) : *Qui, où, quand ?* (personnages · lieux · moments), *Dans l'ordre* (avant, après · ranger l'histoire · le bon titre)
  *Qui est « il » ?* (il, elle, ils · un autre nom · le, lui, leur, y), *Entre les lignes* (deviner · ce qu'il ressent · pourquoi), *Lire pour apprendre* (fiches · recettes et règles · affiches et messages)
  et *La grande enquête* (trois niveaux avec une histoire plus longue). On lit le texte seul, puis il reste visible pendant les questions ; après une erreur, des lucioles éclairent la phrase à relire. Sans voix.
- **La Cascade des Opérations** (multiplier et diviser) : *Multiplier de tête* (× 4 et × 8 par doubles · 9 × 40 · 23 × 7 · multiples de 25), *Multiplication posée* (sans retenue · avec retenue · par deux chiffres),
  *Diviser* (partager · l'inverse de la multiplication · avec les tables) et *Le grand plongeon* (choisir l'opération · fois plus, fois moins). Un bassin se remplit à chaque bonne réponse.
- **L'Observatoire des Chouettes** (tableaux et diagrammes) : *Les tableaux* (lire une case · compléter une ligne · trouver un total), *Les diagrammes en barres* (lire une barre · la tirer au doigt jusqu'au bon nombre · choisir l'échelle)
  et *Les enquêtes* (compter les réponses · passer du tableau au diagramme · problèmes sur un diagramme).
- **L'Atelier du Caméléon** (vocabulaire) : *Devant le mot* (le contraire · refaire, défaire · deviner le sens), *La famille du mot* (trouver la famille · ajouter une fin · le mot caché)
  *Pareil ou contraire* (synonymes · contraires · ranger trois mots du plus faible au plus fort), *Le mot précis* (mot général · page du dictionnaire · plusieurs sens),
  *Pour de vrai ou en image* (sens propre ou figuré · expressions · comparaisons) et *À qui je parle ?* (choisir sa phrase · du familier au courant · familier, courant, soutenu). Un caméléon prend la couleur du mot quand la réponse est donnée. Sans voix.
- **La Mare aux Découvertes** (sciences) : *Naître et grandir* (de la graine au fruit · de l'œuf à l'adulte, la métamorphose · le petit et l'adulte), *Qui mange qui ?* (herbivore, carnivore, omnivore · la chaîne alimentaire · si une espèce disparaissait),
  *Nager, voler, ramper* (les déplacements · un corps pour chaque milieu), *Mon corps en action* (muscles, os et articulations · le cœur pendant l'effort · les bonnes habitudes), *Solide, liquide, gaz* (fondre, geler, s'évaporer · les trois états · l'air existe)
  et *La lampe s'allume* (circuit ouvert ou fermé · conducteurs et isolants, prudence avec les prises). D'après « Questionner le monde » (programme du cycle 2, 2020). Une grenouille saute d'un nénuphar à l'autre à chaque bonne réponse. Sans voix.
- **La Caverne aux Souvenirs** (histoire ; programme « Questionner le monde », 2020) : *La frise du temps* (avant, après · les siècles · les cinq périodes), *La Préhistoire* (nomades et chasseurs · premiers villages · peintures des grottes),
  *Gaulois et Romains* (Vercingétorix · les monuments romains · la vie en Gaule romaine), *Le temps des rois* (le château fort · le sacre et les chevaliers · rois et reines du Moyen Âge)
- **Le Voyage des Cigognes** (géographie ; programme « Questionner le monde », 2020) : *Plans et cartes* (la légende · la rose des vents · suivre un trajet), *Le tour du monde* (les six continents · les cinq océans · la France en Europe),
  *La France* (les fleuves · les montagnes · les grandes villes, à toucher sur la carte), *Les paysages* (ville, village, campagne, littoral, montagne · ce qu'on y trouve · y vivre). Cartes simplifiées d'après Natural Earth (domaine public)
- **La Place du Village** (enseignement moral et civique ; programme de 2024) : *À tout le monde* (le bien commun · services publics, secours et associations), *La République* (la devise · le maire · le président · le vote),
  *Dans la rue* (les panneaux · traverser, marcher et rouler sans danger, pour préparer l'attestation de première éducation à la route)
- Vidéos de **Maître Lucas** intégrées via le lecteur YouTube officiel (`youtube-nocookie.com`) :
  dans chaque leçon, et en aide après 2 erreurs. Règle : aucune vidéo de plus de 10 min.
- Gamification : étoiles (1 à 3, jamais 0), pièces (moitié moins quand on rejoue un niveau déjà à 3 étoiles), garde-robe de Mahana à onglets (chapeaux, lunettes, cou, pelage, décors : 53 objets, un porté par onglet, essayés d'un toucher avant achat), un coffre de pièces au bout de chaque chapitre (100 au CP, 50 au CE2), un objet trésor par monde (il ne s'achète pas, il vient avec le dernier coffre), 13 amis de Mahana gagnés en apprenant, badges, confettis.
- Options : prénom et animal, bruitages et voix anglaise séparés, bilan pour les parents (acquis, en cours, à retravailler), recommencer un monde ou tout effacer (protégé par un code parent : l'année de naissance d'un adulte).
  Pas de chrono, pas de « game over » : indices progressifs puis solution expliquée.
- Plusieurs profils ; progression stockée dans le navigateur (`localStorage`), à enregistrer dans un fichier et à recharger depuis Options
  (ou depuis l'écran d'accueil si le navigateur a tout effacé) ;
  synchro prévue via `setSyncAdapter()` dans `js/store.js`.

## Contrôles

À chaque PR, GitHub lance tous les `tools/check_*.py` et `tools/test_*.py` (`.github/workflows/controles.yml`).
Les règles à suivre pour modifier le jeu ou ajouter un monde sont dans `CLAUDE.md`.

## Organisation

```
index.html, manifest.webmanifest, sw.js   PWA
css/style.css                               styles
js/app.js                                   navigation + écrans (profils, accueil, carte, garde-robe, amis, badges, options)
js/store.js                                 profils et progression
js/dessin.js                                le style « peluche » en SVG : volume, yeux, bouche, corps, 4 humeurs
js/mahana.js                                Mahana (accessoires) et catalogue de la garde-robe
js/amis.js                                  les 13 amis de Mahana (dessins SVG, conditions de déblocage)
js/heure/clock.js                           horloge SVG (aiguille des heures pile sur le nombre, sauf avec `real` : étape 10)
js/heure/levels.js                          les 10 étapes, leçons, questions, indices
js/worlds.js                                liste des mondes, niveaux suivants, déblocage
js/shell.js                                 cadre commun des jeux (Mahana, consigne, pièces, fin de manche)
js/bilan.js                                 bilan pour les parents (Options) : niveaux acquis, en cours, à retravailler, pour tous les mondes de la classe
js/test.js                                  mode test caché : 5 touches sur le titre « Options » + code parent (tout ouvert, rien d'enregistré)
js/heure/game.js                            leçon + jeu de questions (lire / placer / durées)
js/heure/memory.js, order.js, durees.js     étapes 7, 8 et 9
js/anglais/levels.js                        vocabulaire, chapitres et niveaux d'anglais
js/anglais/game.js                          leçon + jeux d'anglais (quiz, « show me », memory)
js/anglais/bus.js                           Bus Rouge (anglais CE2) : chapitres, niveaux, questions, mots et phrases
js/anglais/cp.js                            Île aux Perroquets (anglais CP) : chapitres, niveaux, questions ; reprend les mots et les dessins de levels.js
js/anglais/croisiere.js                     Croisière des Dauphins (anglais CP) : chapitres, niveaux, questions ; reprend les mots et la bulle de bus.js
js/anglais/body.js                          les enfants dessinés en SVG, style « peluche » (parties du corps à entourer / toucher)
js/anglais/voice.js                         voix du jeu : lit les fichiers audio de voix/ (la voix du téléphone en secours)
voix/fr, voix/en                            une phrase ou un mot par fichier MP3, gardé sur le téléphone dès qu'il a servi
js/cp/maths.js, francais.js                 mondes du CP : chapitres, niveaux, fabrication des questions
js/cp/francais2.js                          la suite des questions de français du CP (accents, points, fins des verbes, synonymes)
js/cp/maths2.js                             la suite des questions de maths du CP (ligne des nombres, enquêtes, calcul par étapes, prix, chemins)
js/cp/serre.js                              Serre des Curieux (sciences CP) : chapitres, niveaux, questions, dessins (milieux, pantin, thermomètre, balance)
js/cp/ballon.js                             Grand Ballon (histoire-géographie CP) : chapitres, niveaux, questions, dessins vus d'en haut ; les cartes viennent des Cigognes
js/cp/copains.js                            Cour des Copains (enseignement moral et civique CP) : chapitres, niveaux, questions, airs à reconnaître
js/cp/game.js                               leçon + jeu du CP (consignes lues, 🔊 pour réécouter)
js/cp/pics.js                               barres de dizaines, collections, nombres en lettres
js/ce1/mondes.js                            la liste des mondes du CE1, reprise par worlds.js, badges.js et amis.js
js/ce1/outils.js                            ce que les mondes du CE1 partagent (question à quatre réponses, niveau)
js/ce1/nombres.js                           Port des Centaines : chapitres, niveaux, questions
js/ce1/calcul.js                            Moulin des Calculs : chapitres, niveaux, questions
js/ce1/tables.js                            Ferme des Fois : chapitres, niveaux, questions
js/ce1/problemes.js                         Agence des Enquêtes : chapitres, niveaux, problèmes
js/ce1/fractions.js                         Pizzeria de Momo : chapitres, niveaux, dessins des pizzas
js/ce1/mesures.js                           Gué des Mesures : chapitres, niveaux, questions
js/ce1/temps.js                             Clairière des Heures : chapitres, niveaux, questions
js/ce1/monnaie.js                           Petit Marché : chapitres, niveaux, questions
js/ce1/geometrie.js                         Atelier des Castors : chapitres, niveaux, questions
js/ce1/sons.js                              Ruche des Sons : chapitres, niveaux, questions
js/ce1/grammaire.js                         Cascade des Phrases : chapitres, niveaux, questions
js/ce1/verbes.js                            Verger des Verbes : chapitres, niveaux, questions
js/ce1/lecture.js                           Lanternes du Soir : chapitres, niveaux (textes dans js/ce1/textes.js)
js/ce1/mots.js                              Palette des Mots : mots, chapitres, niveaux
js/ce1/anglais.js                           Taxi Noir : chapitres, niveaux, questions en anglais
js/ce1/sciences.js                          sciences au CE1
js/ce1/temps-espace.js                      temps et espace au CE1
js/ce1/civique.js                           enseignement moral et civique au CE1
js/ce2/nombres.js                           Montagne des Nombres : chapitres, niveaux, questions, opérations posées
js/ce2/problemes.js, fractions.js           les problèmes et les fractions de la Montagne des Nombres
js/ce2/phrases.js                           Ruche des Phrases : chapitres, niveaux, phrases étiquetées mot par mot, questions
js/ce2/orthographe.js                       les accords, les homophones et les sons de la Ruche des Phrases
js/ce2/tables.js                            Bois des Multiplications : chapitres, niveaux, questions, astuces
js/argent.js                                pièces et billets (images de img/argent, proportions réelles)
js/ce2/monnaie.js                           Marché des Écureuils : pièces et billets, étal, questions
js/ce2/mesures.js                           Rivière des Mesures : chapitres, niveaux, questions, dessins (règle, balance, verre, figures)
js/ce2/geometrie.js                         Chantier des Castors : chapitres, niveaux, questions, dessins à toucher
js/ce2/dessins.js, symetrie.js, solides.js     ses outils de dessin, puis les questions sur la symétrie et les solides
js/ce2/lecture.js, textes.js, enquetes.js, page.js  Veillée des Lucioles : chapitres et niveaux, textes et questions, page à lire (mots à toucher, phrases éclairées)
js/ce2/cases.js                             les questions où l'on remplit des cases dans l'ordre (opérations, tableaux, fractions)
js/ce2/operations.js                        Cascade des Opérations : chapitres, niveaux, questions, multiplication posée, dessins des bassins
js/ce2/donnees.js                           Observatoire des Chouettes : chapitres, niveaux, questions, dessins des tableaux et des diagrammes
js/ce2/sciences.js, croquis.js              Mare aux Découvertes : chapitres, niveaux et questions, puis les dessins (plantes, têtard, bras, verres, circuit)
js/ce2/histoire.js                          Caverne aux Souvenirs : chapitres, niveaux, questions, dessins (monuments, château, frise) ; reprend les outils de sciences.js
js/ce2/geographie.js, cartes.js             Voyage des Cigognes : chapitres, niveaux et questions, puis les tracés des cartes (monde, Europe, France)
js/ce2/civique.js                          Place du Village : chapitres, niveaux, questions et panneaux de la route
js/ce2/vocabulaire.js, mots.js              Atelier du Caméléon : chapitres, niveaux et questions, puis la liste des mots
js/emojis.js, emojis-liste.js               émojis remplacés par les images Fluent de img/emojis
tools/voix.py                               à relancer après un changement de texte lu à voix haute : fabrique les MP3 manquants avec Piper
tools/emojis.py                             à relancer après l'ajout d'un émoji : copie son image et refait la liste
tools/capture.py                            parcours de base + captures (Galaxy S21 simulé) + icônes PNG
tools/test_etapes.py                        joue les étapes 7 à 9 et prend des captures
tools/check_questions.py                    génère et contrôle 300 manches par niveau
tools/check_anglais.py                      idem pour l'anglais
tools/check_cp.py                           idem pour le CP (et recalcule les réponses)
tools/check_ce1.py, ce1/                    idem pour tous les mondes du CE1 : une règle par niveau, dans tools/ce1/<monde>.js
tools/check_nombres.py                      idem pour les nombres (et refait chaque opération posée)
tools/check_phrases.py                      idem pour la grammaire (et vérifie les phrases étiquetées)
tools/check_tables.py                       idem pour les multiplications (et recalcule les réponses)
tools/check_monnaie.py                      idem pour la monnaie (et recalcule les réponses)
tools/check_mesures.py                      idem pour les mesures (et recalcule les réponses)
tools/check_geometrie.py                    idem pour la géométrie (et remesure les réponses sur le dessin)
tools/check_lecture.py                      idem pour la lecture (et vérifie les phrases à éclairer et les mots à toucher)
tools/check_operations.py                   idem pour la multiplication et la division
tools/check_donnees.py                      idem pour les tableaux et les diagrammes (et remesure les barres sur le dessin)
tools/check_bus.py                          idem pour le Bus Rouge (la réponse correspond à ce que dit la voix, et chaque phrase a son fichier audio)
tools/check_croisiere.py                    idem pour la Croisière des Dauphins
tools/check_vocabulaire.py                  idem pour le vocabulaire (une seule bonne réponse, aucun mot en double)
tools/check_serre.py                        idem pour la Serre des Curieux
tools/check_ballon.py                       idem pour le Grand Ballon (refait les trajets, et demande au dessin si le ballon est sur la terre ou la mer)
tools/check_copains.py                      idem pour la Cour des Copains
tools/check_geographie.py                   idem pour la géographie (et replace fleuves et villes sur la carte)
tools/check_civique.py                      idem pour l'enseignement moral et civique (et relit les panneaux dans leur dessin)
tools/check_histoire.py                     idem pour l'histoire
tools/check_sciences.py                     idem pour les sciences (et relit chaque chaîne alimentaire et chaque circuit)
tools/test_sauvegarde.py                    enregistre, efface, recharge ; refuse les fichiers abîmés
tools/test_robot.py, robot.js               un robot joue tous les niveaux, juste et faux (chromium ou firefox)
tools/test_hors_ligne.py                    ouvre tous les mondes sans réseau : aucun fichier ne doit manquer dans sw.js
tools/test_mode_test.py                     joue tous les niveaux avec le bouton « Répondre » et vérifie que la progression ne bouge pas et que les réponses gardent leur taille
tools/test_coffres.py                       un coffre s'ouvre une seule fois, le dernier d'un monde donne son objet trésor
tools/test_recompenses.py                   amis et badges : chacun arrive pile à son palier, et tous sont atteignables
tools/test_double_appui.py                  un double appui ne saute ni l'explication, ni une question, ni un badge (chromium ou firefox)
tools/test_bilan.py                         vérifie le classement des niveaux et l'écran, avec une sauvegarde pleine, vide et ancienne
tools/test_accueil.py                       vérifie les onglets de l'accueil : chaque monde une fois, le bon onglet ouvert, rien ne déborde
tools/test_cp.py                            joue une manche de chaque niveau du CP, vérifie les fichiers de voix et la migration en CE2
```

Lors d'une mise en ligne, changer `VERSION` dans `sw.js`.

Images des émojis : [Fluent Emoji](https://github.com/microsoft/fluentui-emoji) de Microsoft, licence MIT (`img/emojis-LICENSE.txt`).

Voix : fabriquées avec [Piper](https://github.com/OHF-Voice/piper1-gpl), modèles [SIWIS](https://datashare.ed.ac.uk/handle/10283/2353) (français, CC BY 4.0) et Cori (anglais britannique, domaine public) ; détails dans `voix/LICENSE.txt`.
