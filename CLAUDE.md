# Règles du jeu

À lire avant de modifier le jeu, et à cocher avant de proposer un nouveau monde. Les lignes 🤖 sont vérifiées à chaque PR (`.github/workflows/controles.yml`) ; les autres se vérifient à la main.

## Vie privée
Le dépôt est public. Dans le code, les commits, les PR et les commentaires :
- aucun nom, prénom ou e-mail d'une personne réelle ;
- aucun lien vers un outil ou une conversation privés, même ajouté automatiquement en bas d'un commit ou d'une PR ;
- décrire ce qui change dans le jeu, jamais qui l'a demandé ou validé.

## Contenu
- Suivre les programmes officiels du CP, du CE1 et du CE2, et le dire dans le README.
- Une question a une seule bonne réponse, et chaque erreur a un indice qui explique. 🤖
- Pas de chrono, pas de « game over », pas de voix au CE1 ni au CE2 (sauf en anglais).
- Mahana est une fille : « elle », « fière », « contente ».
- Se méfier des mots collés par le code : « de le renard », « que Inès », « à le sapin », et des syllabes proposées au hasard, qui peuvent former un gros mot.
- Le hasard d'une question se tire dans `make`, sans rien garder ailleurs, et l'ordre des tirages d'un niveau en ligne ne change pas : « Revoir mes erreurs » rejoue la question à l'identique. 🤖

## Voix
- Au CP, l'enfant ne lit pas encore : chaque consigne est lue. En anglais, l'accent est britannique.
- Après un changement de texte lu, ou un nouvel ami, relancer `tools/voix.py`. Une voix absente fait échouer le robot. 🤖
- Écouter soi-même les nouveaux mots : le robot sait qu'une voix existe, pas si elle est bien dite.

## Interface
- Pas de taille de bouton propre à un monde : utiliser `--btn`, `--rep`, `--rep-ligne`, `--rep-image` et `--cols` (`css/style.css`).
- Un bouton fait au moins 44 px de côté.
- Une réponse tient dans son bouton et le jeu tient dans l'écran à 360 × 640. 🤖 Regarder aussi à 320 × 568.
- La bonne réponse garde sa taille une fois la question finie. 🤖
- Contraste du texte : 4,5:1 au moins. Une couleur ne porte jamais seule une information.
- Les animations s'arrêtent avec `prefers-reduced-motion`.
- Un bouton sans texte a un `aria-label`.

## Ajouter un monde
Des maquettes d'abord, puis :
1. `js/ce2/….js`, `js/ce1/….js` ou `js/cp/….js` : chapitres, niveaux, questions ; reprendre le moteur `js/cp/game.js`.
2. `js/worlds.js` : le monde et sa matière.
3. `css/style.css` et `img/fonds/` : son décor, en deux images (`nom.svg`, `nom-haut.svg`).
4. `js/mahana.js` : son objet trésor. `js/badges.js` : ses niveaux dans `tous()`. 🤖
5. `js/test.js` : un nouveau type de jeu doit être joué par « Répondre ». 🤖
6. `tools/emojis.py` si un émoji est nouveau.
7. `sw.js` : les nouveaux fichiers dans `FILES`. 🤖
8. `tools/check_….py` : recalculer chaque réponse depuis l'écran, et finir par un `assert`. Ajouter le monde aux listes de `tools/test_cp.py`.
   Au CE1 : ajouter le monde à `js/ce1/mondes.js` (au lieu de `js/worlds.js`), son badge avec `badgeCE1`, et une règle par niveau dans `tools/ce1/<monde>.js`.
9. `README.md` : le contenu du monde et ses fichiers.

## Mettre en ligne
- Tout ce qui arrive sur `main` est en ligne quelques minutes après.
- Changer `VERSION` dans `sw.js`. Si deux PR se suivent, la dernière relit `main` et ajoute 1.
- Garder la clé `foret-bambou-v1` et les identifiants des niveaux : la progression des enfants en dépend.
- Attendre que les contrôles soient verts. Ne jamais retirer ou assouplir un contrôle pour qu'il passe.

## Lancer les contrôles
```bash
python3 -m http.server 8765 &
uv run --with playwright==1.63.0 python tools/test_robot.py            # tous les niveaux, environ 4 min
uv run --with playwright==1.63.0 python tools/test_robot.py firefox    # après « playwright install firefox »
```
Les autres se lancent de la même façon : `tools/check_*.py` pour les questions, `tools/test_*.py` pour les écrans.
