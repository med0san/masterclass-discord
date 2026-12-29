/* Les six personnages du quartier. Chacun a, selon son camp, un pouvoir qui se recharge (min) et un gros coup utilisable une fois.
   Les effets sont dans index.js (fonction pouvoir) ; ce fichier sert aussi à l'affichage sur les téléphones. */
module.exports = {
  concierge: { nom: 'La Concierge',
    C: { p: ['Coup d’œil', 5, 'Combien de fugitifs à moins de 200 m de toi.'], u: ['Tour des étages', 'Relevé précis de tous les fugitifs, tout de suite.'] },
    F: { p: ['Judas', 6, 'Tu vois les chasseurs à moins de 250 m pendant 12 s.'], u: ['Rideaux tirés', 'Ton halo disparaît pendant 1 min 30.'] } },
  facteur: { nom: 'Le Facteur',
    C: { p: ['Avis de passage', 6, 'Où était le fugitif le plus proche il y a 1 min.'], u: ['Recommandé', 'Le fugitif le plus proche en direct pendant 20 s.'] },
    F: { p: ['Mauvaise adresse', 7, 'Au prochain relevé, ton cercle est deux fois plus large.'], u: ['Déménagement', 'Au prochain relevé, ton cercle s’affiche ailleurs.'] } },
  livreur: { nom: 'Le Livreur',
    C: { p: ['Raccourci', 7, 'La direction du fugitif le plus proche pendant 12 s.'], u: ['Express', 'Tu n’as plus à reculer quand un fugitif te sème, jusqu’à la fin.'], uc: ['Express', 'La direction du fugitif le plus proche pendant 45 s.'] },
    F: { p: ['Colis suspect', 6, 'Tu poses un leurre ici : il chauffe comme un vrai fugitif pendant 2 min.'], u: ['Livraison éclair', 'Tu sors deux fois plus vite.'], uc: ['Livraison éclair', 'Tu gagnes un changement de planque en plus.'] } },
  electricien: { nom: 'L’Électricien',
    C: { p: ['Lampadaire', 6, 'Tu éclaires 100 m autour d’ici pendant 3 min : tu es prévenu si un fugitif y passe.'], u: ['Survoltage', 'Le halo de tous les fugitifs grossit de moitié pendant 2 min.'] },
    F: { p: ['Court-jus', 6, 'Les chasseurs ne sentent plus rien dans ton halo pendant 45 s.'], u: ['Panne de secteur', 'Le prochain relevé est annulé pour tout le monde.'] } },
  chat: { nom: 'Le Chat',
    C: { p: ['Moustaches', 6, 'Tu sens les fugitifs de deux fois plus loin pendant 1 min.'], u: ['Coup de griffe', 'Tes contacts durent 2 min au lieu d’une, jusqu’à la fin.'], uc: ['Coup de griffe', 'Tu sens les fugitifs de deux fois plus loin pendant 4 min.'] },
    F: { p: ['Pas feutrés', 6, 'Ton halo est réduit de moitié pendant 1 min.'], u: ['Neuf vies', 'Tu casses un contact et tu deviens introuvable pendant 1 min 30.'], uc: ['Neuf vies', 'Tu disparais des relevés et des radars pendant 1 min 30.'] } },
  mamie: { nom: 'Mamie Balcon',
    C: { p: ['Au voleur !', 8, 'Les fugitifs à moins de 150 m passent en direct pendant 8 s.'], u: ['Voisins vigilants', 'Les deux prochains relevés sont précis.'] },
    F: { p: ['Bon alibi', 6, 'Ta position en direct est coupée, et rien ne peut t’exposer pendant 1 min.'], u: ['Goûter', 'Toi et les fugitifs à moins de 60 m devenez introuvables pendant 1 min.'] } }
};
