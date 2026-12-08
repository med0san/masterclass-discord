# Terminale — sources des chapitres

- `src/<id>.js` : le contenu d'un chapitre (leçons, fiche, DS).
- `node build.js` : vérifie toutes les formules et régénère `public/data/t*.js`
  (`node build.js tln tint` pour quelques chapitres seulement).
- `node testgens.js tln` : teste 400 fois chaque générateur d'exercices de `public/gens-tle.js`.
- `galilee.txt` : la liste des leçons et des vidéos de Galilée utilisées.
