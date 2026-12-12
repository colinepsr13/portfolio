# 🎨 Portfolio 2025 · Coline Passerard

Application web gratuite : projets avec galeries plein écran, filtres, compétences, parcours,
version français / anglais, installable sur l'écran d'accueil et utilisable hors connexion.

## Mettre en ligne (gratuit, une seule fois)
1. Ce dépôt est **privé** : pour GitHub Pages gratuit, il doit être **public**.
   **Settings** > tout en bas *Danger Zone* > **Change visibility** > **Public**.
2. **Settings** > **Pages** > *Source* : **Deploy from a branch** > *Branch* : `main`, dossier **`/ (root)`** > **Save**.
3. Une minute plus tard : **https://colinepsr13.github.io/portfolio/**

**L'installer sur iPhone** : ouvre le lien dans Safari > **Partager** ⬆️ > **« Sur l'écran d'accueil »**.

## Ajouter ton e-mail
Dans `index.html`, remplace `EMAIL_A_REMPLACER` par ton adresse. Tant que ce n'est pas fait, les boutons e-mail sont cachés.

## Modifier
Les projets sont dans la liste `PROJECTS` de `index.html`, les images dans `img/`.
Après chaque modification, change `VERSION` dans `sw.js` (ex. `portfolio-v2`) pour que les téléphones récupèrent la nouvelle version.
