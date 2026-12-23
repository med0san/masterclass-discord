# Raclette Royale

Le jeu de soirée : `/soiree/tv` sur le PC branché à la télé, `/soiree` (ou le QR code) sur les téléphones.

- Le jeu complet tourne dans la page de la télé (`src/tv`). Les téléphones (`src/phone`) sont des manettes.
- `relay.js` transmet les messages entre les deux. Il ne garde aucune photo ni réponse.
- Le serveur du site charge `soiree/index.js` (copie de `relay.js`) et `soiree/public` (fichiers construits).

## Modifier

1. `npm install` dans ce dossier, puis `node build.mjs`.
2. Copier `public/` et `relay.js` vers `soiree/public/` et `soiree/index.js`.

Les textes des épreuves sont dans `src/tv/content.js`. Pour tester tout seul : `node server.js`, puis touche B sur la télé pour ajouter des robots.
