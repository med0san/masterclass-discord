/* Terrains tout prêts : un contour exact au lieu d'un simple cercle, et des lieux de jeu choisis à l'avance (données © OpenStreetMap).
   Poudrerie : la grande partie du parc, au sud du canal. Les lieux sont des équipements publics et des croisements d'allées, à plus de 25 m des mares et hors des aires de jeux. */
const TERRAINS = {
  poudrerie: { nom: 'La Poudrerie', la: 48.93831, ln: 2.55765, r: 790, re: 465, conseil: 'Ne passe aucune grille, et attention aux fossés et aux mares.',
    contour: [[48.938,2.5479],[48.94098,2.5589],[48.9427,2.5654],[48.9426,2.5661],[48.9417,2.5668],[48.9388,2.5683],[48.9386,2.568],[48.9381,2.5662],[48.9381,2.5654],[48.9381,2.5636],[48.9378,2.5618],[48.9374,2.5621],[48.9369,2.5619],[48.93665,2.5611],[48.9364,2.5595],[48.9361,2.5585],[48.9358,2.5573],[48.9356,2.5552],[48.9354,2.5543],[48.9353,2.5535],[48.935,2.5525],[48.9347,2.5513],[48.9347,2.5504],[48.9348,2.5495],[48.9348,2.5484],[48.9358,2.5486],[48.9375,2.5476]],
    lieux: [[48.93642,2.55234,"Le point d’eau"],[48.93776,2.56103,"Le point d’eau"],[48.9359,2.55581,"Le point d’eau"],[48.93665,2.56003,"Le coin pique-nique"],[48.93709,2.56169,"Le coin pique-nique"],[48.93653,2.55919,"La table de pique-nique"],[48.94182,2.56518,"Le panneau du parc"],[48.94032,2.56684,"Le point d’eau"],[48.94047,2.56587,"La table de pique-nique"],[48.93993,2.56601,"La table de pique-nique"],[48.94057,2.56345,"La table de pique-nique"],[48.93743,2.54814,"Les agrès de sport"],[48.93921,2.55857,"Le terrain de boules"],[48.93616,2.54975,"Le croisement d’allées"],[48.938,2.55738,"Le croisement d’allées"],[48.93985,2.5608,"Le croisement d’allées"],[48.93805,2.55193,"Le croisement d’allées"],[48.93917,2.55546,"Le croisement d’allées"],[48.93884,2.56386,"Le croisement d’allées"],[48.93882,2.56754,"Le croisement d’allées"],[48.93547,2.5511,"Le croisement d’allées"],[48.93682,2.55678,"Le croisement d’allées"],[48.93576,2.55409,"Le croisement d’allées"],[48.93684,2.55077,"Le croisement d’allées"],[48.93892,2.55688,"Le croisement d’allées"],[48.93823,2.556,"Le croisement d’allées"],[48.93904,2.55995,"Le croisement d’allées"],[48.93785,2.55327,"Le croisement d’allées"],[48.93975,2.56463,"Le croisement d’allées"],[48.93921,2.5624,"Le croisement d’allées"],[48.94004,2.5594,"Le croisement d’allées"],[48.93521,2.54952,"Le croisement d’allées"],[48.93717,2.54949,"Le croisement d’allées"],[48.9388,2.56512,"Le croisement d’allées"],[48.94046,2.56172,"Le croisement d’allées"],[48.93777,2.55071,"Le croisement d’allées"],[48.93735,2.55901,"Le croisement d’allées"],[48.93827,2.56292,"Le croisement d’allées"],[48.93873,2.5532,"Le croisement d’allées"]].map(([la, ln, nom]) => ({ la, ln, nom })) }
};
const K = 111320, plan = (o, p) => [(p[1] - o.ln) * K * Math.cos(o.la * Math.PI / 180), (p[0] - o.la) * K];
/* le point est-il dans le contour, à « marge » mètres près ? */
function dedans(contour, p, marge = 0) {
  const c = contour.map(q => plan(p, q)); let dans = false, ecart = Infinity;
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) {
    const [x1, y1] = c[j], [x2, y2] = c[i]; if ((y1 > 0) !== (y2 > 0) && 0 < (x2 - x1) * -y1 / (y2 - y1) + x1) dans = !dans;
    const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, -(x1 * dx + y1 * dy) / l)) : 0; ecart = Math.min(ecart, Math.hypot(x1 + t * dx, y1 + t * dy));
  }
  return dans || ecart <= marge;
}
module.exports = { TERRAINS, dedans };
