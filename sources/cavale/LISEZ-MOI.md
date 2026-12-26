# Cavale

Chasse à l'homme GPS entre potes : `/cavale` sur les téléphones, ou l'appli Android `cavale/public/Cavale.apk`.

- `cavale/index.js` : l'arbitre (salons, positions, halo, relevés, contacts, objectifs, sorties, pactes, talkie). Tout est en mémoire, rien sur le disque.
- `cavale/persos.js` : les six personnages et leurs pouvoirs (textes et temps de recharge). Les effets sont dans `index.js`.
- `cavale/lieux.js` : les lieux publics de la zone (OpenStreetMap), en gardant ceux du même côté que le centre si une voie rapide ou ferrée la coupe.
- `cavale/public` : fichiers construits. Les sources sont ici, dans `src/`.

## Modifier

1. `npm install` dans ce dossier, puis `node build.mjs`.
2. `node test/partie.mjs` joue une partie complète à 12 en accéléré (`MODE=pacte`, `PRIS=elimine`, `CAPT=.01` pour moins de captures).
3. `python3 test/ecrans.py /tmp/ecrans` ouvre de vrais navigateurs et photographie tous les écrans.
4. `node server.cjs` lance le jeu tout seul sur http://localhost:8090/cavale/ (`CAVALE_VITESSE=20` pour accélérer).

L'appli Android affiche le site : elle ne change que si on touche à `android/` (`construire.sh`). Il faut signer avec la même clé, sinon les téléphones refusent la mise à jour. La clé n'est pas dans ce dépôt.

Un déploiement coupe les parties en cours : ne pas pousser pendant que ça joue.
