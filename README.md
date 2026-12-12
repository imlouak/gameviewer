
# GamesViewer

GamesViewer est un site web de présentation de jeux vidéo réalisé dans le cadre du projet de Conception Web en L1 Informatique.

Le site présente cinq jeux :
- Minecraft
- Fortnite
- Valorant
- Counter-Strike 2
- ROB RUN

Chaque jeu possède une page dédiée présentant son fonctionnement, ses mécaniques, son univers et ses particularités.

## Fonctionnalités

- Carrousel permettant de naviguer entre les cinq jeux.
- Changement dynamique des couleurs et du thème selon le jeu sélectionné.
- Animation lors du changement de jeu.
- Pages de présentation avec des textes, des images et une vidéo.
- Sélection interactive des agents de Valorant.
- Formulaire de contact et de suggestion de jeux avec validation en JavaScript et affichage des erreurs.
- Bouton permettant de revenir en haut de la page.
- Effets de zoom sur certaines images.
- Adaptation de l'affichage aux ordinateurs, tablettes et téléphones.

## Technologies utilisées

- HTML : structure et contenu des pages.
- CSS : mise en page, animations et responsive.
- JavaScript : carrousel, thèmes dynamiques, interactions et validation du formulaire.

Aucun framework ni bibliothèque externe n'est utilisé.

## Organisation du projet

- `index.html` : page d'accueil.
- `styles.css` : importation des fichiers CSS.
- `main.js` : chargement des scripts et fonctionnalités communes.
- `src/css/` : feuilles de style.
- `src/css/games/` : styles propres aux jeux.
- `src/css/responsive/` : adaptation aux tailles d'écran.
- `src/js/` : scripts JavaScript.
- `src/pages/` : pages secondaires.
- `src/pages/games/` : pages des cinq jeux.
- `src/images/` : images et vidéo.

## Utilisation

Ouvrir le fichier `index.html` dans un navigateur web.

Le site fonctionne localement et ne nécessite aucune installation ni serveur. Le formulaire est validé côté client et ne transmet aucune donnée.
