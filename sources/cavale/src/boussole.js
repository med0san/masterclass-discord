/* Vers où tu regardes : la boussole du téléphone, sinon la direction de ta marche (GPS). */
const ACCORD = typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function';
let suivre = null, brute = null, brutT = 0, angle = null, affiche = 0, dernier = null, demande = false, image = 0;
const rad = Math.PI / 180, ecran = () => (screen.orientation && screen.orientation.angle) || 0;
function orienter(e) {
  let c = null; if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) c = e.webkitCompassHeading; else if (e.absolute && e.alpha != null) c = 360 - e.alpha; if (c == null) return;
  brute = (c + ecran() + 360) % 360; brutT = Date.now(); viser(brute, .25);
}
/* on lisse, et on tourne toujours par le plus court chemin */
function viser(c, k) { if (angle == null) { angle = affiche = c; } else { const d = ((c - angle) % 360 + 540) % 360 - 180; angle = (angle + d * k + 360) % 360; affiche += ((angle - affiche) % 360 + 540) % 360 - 180; } if (!image) image = requestAnimationFrame(() => { image = 0; if (suivre) suivre(affiche); }); }
const ecouter = () => { addEventListener('deviceorientationabsolute', orienter); addEventListener('deviceorientation', orienter); };
/* iPhone : il faut l'accord du joueur, demandé une seule fois sur un appui */
export function demanderBoussole() { if (demande) return; demande = true; ecouter(); if (ACCORD) DeviceOrientationEvent.requestPermission().then(r => { if (r === 'granted') ecouter(); }).catch(() => { demande = false; }); }
export function suivreCap(f) { suivre = f; if (f && angle != null) f(affiche); }
/* sans boussole : le cap du GPS en marchant, ou à défaut le trajet entre deux positions */
export function capGps(g) {
  const c = g.coords, p = { la: c.latitude, ln: c.longitude }; if (Date.now() - brutT < 3000) { dernier = p; return; }
  if (c.heading != null && !Number.isNaN(c.heading) && c.speed > .6) { dernier = p; return viser(c.heading, .6); }
  if (!dernier) { dernier = p; return; } const y = (p.la - dernier.la) * 111320, x = (p.ln - dernier.ln) * 111320 * Math.cos(p.la * rad), d = Math.hypot(x, y); if (d < Math.max(8, Math.min(c.accuracy || 0, 25) * .6)) return; dernier = p; viser((Math.atan2(x, y) / rad + 360) % 360, .7);
}
