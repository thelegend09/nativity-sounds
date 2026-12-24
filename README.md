# Effets sonores nativité

Une page web pour lancer les sons d'une pièce de la Nativité, scène par scène, de Zacharie au temple jusqu'à l'installation à Nazareth.

**Page en ligne : https://thelegend09.github.io/nativity-sounds/**

![La scène des bergers avec le mixage ouvert](docs/capture.png)

Elle contient 44 sons et 36 étapes : 19 scènes, 15 sous-étapes, l'accueil et les crédits. Elle est pensée pour un iPad, mais fonctionne aussi sur un ordinateur ou un téléphone.

## Avant le spectacle

1. Ouvrir la page **avec Internet** sur l'appareil qui servira à la pièce.
2. Attendre le message « Les 44 sons sont prêts ». La page garde alors une copie des sons pour fonctionner sans Internet.
3. Vérifier les volumes dans la salle, avec les vrais haut-parleurs.

## Pendant le spectacle

- **Suivant** passe à l'étape suivante. Les ambiances de l'étape démarrent toutes seules.
- Les boutons sous **À lancer au bon moment** sont à toucher pendant la scène. Un deuxième toucher arrête le son.
- En changeant d'étape, les sons précédents s'arrêtent. Une ambiance commune aux deux étapes continue sans coupure.
- **Tous les sons** donne accès à toute la banque, peu importe l'étape.
- **Tout arrêter** coupe tout.

Au clavier :

| Touche | Action |
|---|---|
| Espace, → ou Page suivante | Étape suivante |
| ← ou Page précédente | Étape précédente |
| Échap | Tout arrêter |

## Régler les volumes

| Où | Ce que ça change |
|---|---|
| **Mixage**, un curseur par son | Ce son, dans l'étape affichée seulement |
| **Mixage**, curseur Principal | Tout |
| **Réglages**, Volume général | Toutes les ambiances, tous les effets ou toutes les musiques |
| **Réglages**, curseur d'un son | Ce son, dans toutes les étapes |

## Modifier les étapes

Dans une étape, toucher **Ajouter ou retirer des sons**. On peut aussi y renommer, déplacer ou supprimer l'étape, et ajouter une scène ou une sous-étape.

## Où sont gardés les réglages

Les volumes et les étapes modifiées restent **dans le navigateur de l'appareil** (`localStorage`). Ils survivent aux mises à jour de la page, mais ne passent pas d'un appareil à l'autre. Effacer les données du navigateur les supprime.

- **Réglages → Copier mes réglages** les copie en texte (JSON), à garder dans une note. Pour les remettre, ou les passer à un autre appareil, coller ce texte dans **Réglages → Sauvegarde**, puis toucher **Importer ces réglages**. L'import remplace les volumes et les étapes de l'appareil.
- Dès qu'on modifie une étape, l'appareil garde sa propre liste et ne reçoit plus les changements d'étapes publiés. **Réglages → Revenir à la liste d'origine** les récupère, mais efface les modifications d'étapes.

## Développement

Il n'y a ni installation ni compilation. Pour lancer la page localement :

```sh
python -m http.server 8000
```

Puis ouvrir http://localhost:8000. Double-cliquer sur `index.html` fonctionne aussi, mais sans fondus ni mode hors ligne.

| Fichier | Rôle |
|---|---|
| `index.html` | Toute la page : styles, interface, sons (`TRACKS`) et étapes (`SHOW`) |
| `sw.js` | Fonctionnement sans Internet |
| `vendor/alpine.min.js` | [Alpine.js](https://alpinejs.dev/) 3.14.9, copié ici pour ne dépendre d'aucun site |
| `sons/` | Les 44 sons |
| `CHANGELOG.md` | Ce qui a changé |
| `AGENTS.md` | Consignes pour les assistants de code |

La page est publiée par GitHub Pages : un push sur le dépôt la met à jour après une minute ou deux.

## Ajouter un son

1. Copier le mp3 dans `sons/` (nom court, sans espace ni accent).
2. Dans `index.html`, ajouter une ligne dans `TRACKS` :

   ```js
   { kind: 'effet', group: 'evenements', emoji: '🔔', name: 'Clochettes', src: 'clochettes.mp3', vol: 70 },
   ```

   - `kind` : `ambiance` (en boucle), `effet` ou `musique`.
   - `group`, pour les effets seulement : `gens`, `animaux`, `portes` ou `evenements`.
   - `vol` : volume de départ, de 0 à 100. 70 joue le fichier tel quel.
3. Pour l'associer à une étape, l'ajouter dans `SHOW`, ou directement dans la page.

## Droits sur les sons

La plupart des sons viennent de [Pixabay](https://pixabay.com/service/license-summary/). Chaque son garde sa propre licence.

Source ou licence **à vérifier** avant de réutiliser : `musique-temple.mp3`, `camel-sound.mp3`, `herode-est-mort.mp3`, `swoosh-gab.mp3`, et les sons de la première version (2025) qui n'ont pas été remplacés.
