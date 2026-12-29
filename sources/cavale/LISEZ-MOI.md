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

Un déploiement coupe les parties en cours : regarder `https://maths.zetsu.fr/cavale/api/etat` avant de pousser (`enJeu` doit être à 0).

## Mises à jour

`build.mjs` écrit `version.json`. Les téléphones comparent leur version à celle du serveur et se rechargent tout seuls, sauf pendant une partie. L'APK n'est qu'une coquille autour du site : pas besoin de la réinstaller.

## Images 3D

Les scripts Blender sont dans `3d/` (`pip install bpy`). `lot.py` rend les personnages, `rue_final.py` la rue, `cle.py` l'affiche, `icones3d.py` les icônes, `exporter.py` convertit tout dans `cavale/public/img`. Voitures, banc, poubelle et bouche à incendie : KayKit City Builder Bits (CC0). Police : Bungee (OFL).

## Terrains tout prêts
`cavale/terrains.js` : un contour exact (au lieu d'un cercle) et des lieux de jeu choisis à l'avance. L'hôte voit le bouton « Terrain : … » s'il est à moins de 6 km. La Poudrerie = la partie du parc au sud du canal. `re` est le rayon d'un cercle de même surface : il règle la taille des halos et des relevés. Test : `TERRAIN=poudrerie node test/partie.mjs` et `python3 test/terrain.py`.
Les canaux et les rivières comptent comme les voies ferrées : le jeu ne place rien de l'autre côté.

## Cache-cache (mode par défaut)
`reglages.mode = 'cache'`. Chaque fugitif pose une planque (`planquer`, rayon `reglages.planque`), peut en changer une fois (`bouger`, 2 min). Relevé = cercle autour de la planque, qui rétrécit de 14 % à chaque fois (`rayonPlanque`). Capture = photo (`prise`), sans contact ni accord : fugitif à moins de 40 m, plus l'erreur du GPS. La photo est relayée à tous et jamais gardée. L'arbitre (l'hôte, ou un autre joueur s'il est concerné) peut l'annuler (`annuler`).
Dans tous les modes, un fugitif hors zone (ou hors planque) est éliminé après 10 s, avec un délai de 3 min si c'est la zone qui a rétréci.
Radio : bouton casque chez les fugitifs, coupée d'office au départ de la chasse en cache-cache.
Tests : `node test/cache.mjs` et `python3 test/cache-ecrans.py`.

**Binôme** : `duo` (salon) ajoute un second prénom sur le même téléphone, pour quelqu’un sans 4G. Le nom affiché devient « Adam & Karim », et il compte pour deux (`pers`). Test : `node test/binome.mjs`.

**Radio** : jusqu’à 5 voix en même temps par camp, une file audio par personne (`talkie.js`). Sur iPhone, le micro reste ouvert (coupé) entre deux appuis, et le moteur audio est recréé si rien ne sort. « Tester » dans le salon rejoue 3 s de sa propre voix. Test : `python3 test/talkie.py`.
**Flèche** : `boussole.js`, boussole du téléphone, sinon direction de la marche. Test : `python3 test/boussole.py`.
`reglages.retour` : secondes pour revenir en zone avant l’élimination (30 par défaut).
