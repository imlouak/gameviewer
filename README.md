
# GamesViewer

GamesViewer est un site web de présentation de jeux vidéo réalisé dans le cadre du projet de Conception Web en L1 Informatique.

Le site présente cinq jeux :
- Minecraft
- Fortnite
- Valorant
- Counter-Strike 2
- ROB RUN

Chaque jeu possède une page dédiée contenant une image, une description et les catégories auxquelles il appartient.

## Fonctionnalités

- Carrousel permettant de naviguer entre les cinq jeux.
- Changement dynamique du thème selon le jeu sélectionné.
- Animation lors du changement de jeu.
- Pages de présentation des jeux.
- Redirection entre les pages Valorant et Counter-Strike 2.
- Formulaire de contact et de suggestion avec validation en JavaScript et affichage des erreurs.
- Bouton de retour en haut de page.
- Effet de déplacement et de zoom au survol des images.
- Adaptation de l'affichage aux différentes tailles d'écran.

## Technologies utilisées

- HTML5 : structure et contenu des pages.
- CSS3 : mise en page, animations et responsive.
- JavaScript : carrousel, changement de thème et validation du formulaire.

Aucun framework ni bibliothèque externe n'est utilisé.

## Organisation du projet

- `index.html` : page d'accueil.
- `styles.css` : importation des fichiers CSS.
- `main.js` : chargement des scripts et fonctionnalités communes.
- `src/css/` : feuilles de style.
- `src/css/games/` : styles communs aux pages de jeux.
- `src/css/responsive/` : adaptation aux tailles d'écran.
- `src/js/` : scripts JavaScript.
- `src/pages/` : pages Contact et À propos.
- `src/pages/games/` : pages de présentation des jeux.
- `src/images/` : images et logos du site.

## Répartition du travail

Projet individuel réalisé par imlouak.

GitHub : https://github.com/imlouak

Portfolio : https://louak.vercel.app

## Utilisation

Ouvrir le fichier `index.html` dans un navigateur web.

Le site fonctionne localement et ne nécessite aucune installation ni serveur. Le formulaire est validé côté client et ne transmet aucune donnée.
