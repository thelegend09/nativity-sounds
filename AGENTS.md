# Consignes pour ce dépôt

Régie sonore d'une pièce de la Nativité : une page statique, publiée par GitHub Pages, utilisée surtout sur iPad pendant un spectacle. La fiabilité et la simplicité passent avant les fonctions. Voir `README.md` pour l'utilisation.

## Organisation

- `index.html` : toute la page (CSS, HTML, JS). Garder un seul fichier, sans étape de compilation.
  - `TRACKS` : les sons. `SHOW` : les étapes, par acte.
  - `regie()` : le composant Alpine, avec tout l'état et la logique.
- `sw.js` : hors ligne. Doit rester à la racine, sinon il ne couvre plus toute la page.
- `sons/` : les mp3.
- `vendor/` : Alpine, copié ici. Ne pas ajouter de CDN : la page doit marcher sans Internet.

## Lancer et vérifier

```sh
python -m http.server 8000
```

Il n'y a pas de tests automatiques. Après un changement, ouvrir la page dans Chrome, attendre « Les N sons sont prêts », puis essayer ce qui a changé. Pour l'interface, regarder aussi 1180×820, 820×1180 (iPad) et 390×844 (téléphone).

Ouverte en `file://`, la page passe par un autre chemin (`LOCAL`), sans Web Audio ni fondus. Vérifier les deux si le lancement des sons change.

## Pièges

- **Réglages enregistrés** : `localStorage` et les sauvegardes JSON désignent un son par son `src` (nom de fichier seul) et une étape par sa `key` (son nom d'origine). Renommer un mp3 ou une étape de `SHOW` fait perdre les réglages qui y sont liés. Pour changer seulement le nom affiché d'un son, modifier `name`. Le dossier `sons/` est ajouté par `urlOf()`, jamais dans `TRACKS`.
- **Format des réglages** : s'il change, garder la lecture des anciennes copies dans `readSettings()` et `loadSaved()`.
- **Volumes sur iPad** : Safari ignore `audio.volume`. Tout volume et tout fondu passe par un `GainNode`.
- **Effets** : ils sont décodés en mémoire (`Clip`). Remettre un `<audio>` à zéro juste avant de le jouer fait bégayer le début sur iPad.
- **Cache** : `CACHE` doit être identique dans `index.html` et `sw.js`. Changer sa version seulement si les adresses des fichiers changent : l'appareil doit alors tout retélécharger.
- **Clavier** : les raccourcis doivent rester inactifs dans les champs de texte.

## Conventions

- Interface, commentaires et documentation en français. Messages de commit en anglais.
- Volumes toujours visibles et réglables : pas de correction cachée du niveau d'un son.
- Nouveau son : suivre « Ajouter un son » dans `README.md`. Le dépôt est public : si la licence n'est pas claire, l'ajouter à la liste « à vérifier » du README.
- Tenir `CHANGELOG.md` à jour pour ce qui se voit dans la page, et les nombres de sons et d'étapes dans `README.md`.
- Un push sur `main` met la page en ligne aussitôt. Ne pas pousser sans l'accord d'Olivier.
