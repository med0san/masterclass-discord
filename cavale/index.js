/* Cavale : chasse à l'homme grandeur nature, avec le GPS des téléphones.
   Le serveur est l'arbitre : il garde les positions EN MÉMOIRE le temps de la partie (jamais sur le disque)
   et n'envoie à chaque téléphone que ce que ce joueur a le droit de voir. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');
const lieux = require('./lieux'), { TERRAINS, dedans } = require('./terrains');
const PERSOS = require('./persos');

const PUB = path.join(__dirname, 'public');
const VERSION = (() => { try { return JSON.parse(fs.readFileSync(path.join(PUB, 'version.json'), 'utf8')); } catch (e) { return { v: '0', apk: 1 }; } })(); // les téléphones comparent et se rechargent tout seuls
const VITESSE = +(process.env.CAVALE_VITESSE || 1); // tests uniquement : accélère l'horloge du jeu
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.apk': 'application/vnd.android.package-archive' };

const MAX_SALONS = 200, MAX_JOUEURS = 30, MAX_LIEUX = 90;
const S = 1000, MIN = 60 * S;
const CONTACT = 40, CONTACT_FIN = 60, RECUL = 80;            // mètres
const SIGNAL_PERDU = 75 * S, FRAIS = 30 * S;                 // sans nouvelles du GPS (temps réel)
const HORS_GRACE = 15 * S;                                   // hors zone : un chasseur est visible après 15 s ; un fugitif est éliminé après reglages.retour secondes
const INTROUVABLE = 90 * S;
const DEFAUT = { mode: 'cache', duree: 30, cachette: 5, intervalle: 3, chasseurs: 0, pris: 'chasseur', planque: 50, retour: 30, objectifs: true, photo: true, sorties: true, retrecit: true };

const salons = new Map();
const rnd = (a, b) => a + Math.random() * (b - a);
const hasard = t => t[Math.floor(Math.random() * t.length)];
const melanger = t => t.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const serre = (v, a, b) => Math.min(b, Math.max(a, v));
const borne = (v, a, b, d) => { v = Number(v); return Number.isFinite(v) ? serre(v, a, b) : d; };
const pluriel = (n, m, p = m + 's') => `${n} ${n > 1 ? p : m}`;

/* ---------------- géométrie ---------------- */
const RAD = Math.PI / 180;
function dist(a, b) { const x = (b.ln - a.ln) * RAD * Math.cos((a.la + b.la) / 2 * RAD), y = (b.la - a.la) * RAD; return Math.sqrt(x * x + y * y) * 6371000; }
function deplace(p, m, cap) { return { la: p.la + (m * Math.cos(cap)) / 6371000 / RAD, ln: p.ln + (m * Math.sin(cap)) / (6371000 * Math.cos(p.la * RAD)) / RAD }; }
const autourDe = (p, r) => deplace(p, r * Math.sqrt(Math.random()), rnd(0, 6.2832));
const cap = (a, b) => (Math.atan2((b.ln - a.ln) * Math.cos(a.la * RAD), b.la - a.la) / RAD + 360) % 360;
const pt = p => ({ la: +p.la.toFixed(6), ln: +p.ln.toFixed(6) });
const point = m => { const la = Number(m.la), ln = Number(m.ln); return Number.isFinite(la) && Number.isFinite(ln) && Math.abs(la) <= 85 && Math.abs(ln) <= 180 ? { la, ln } : null; };
const flou = p => Math.min((p.pos && p.pos.ac) || 0, 15);

/* ---------------- messages aux joueurs ---------------- */
const envoyer = (ws, o) => { if (ws && ws.readyState === 1) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const info = (p, m) => envoyer(p.ws, { t: 'info', m });
/* k = type de signal (choisit le son et la vibration), ti = titre, tx = détail */
function alerte(p, k, ti, tx = '') { const e = { n: ++p.seq, k, ti, tx }; p.alertes.push(e); if (p.alertes.length > 25) p.alertes.shift(); envoyer(p.ws, { t: 'alerte', e }); }
const tous = s => [...s.joueurs.values()];
const dire = (s, f, k, ti, tx) => { for (const p of tous(s)) if (!f || f(p)) alerte(p, k, ti, tx); };
const estF = p => p.role === 'fugitif' && p.statut === 'libre';
const estC = p => p.role === 'chasseur' && p.statut === 'libre';
const fugitifs = s => tous(s).filter(estF);
const chasseurs = s => tous(s).filter(estC);
const cc = s => s.reglages.mode === 'cache'; // cache-cache : une planque par fugitif, une photo pour le prendre
const pers = l => l.reduce((a, p) => a + (p.duo ? 2 : 1), 0); // un binôme joue à deux sur un seul téléphone
const enJeu = s => s.phase === 'cachette' || s.phase === 'chasse';
const actif = (s, p, k) => p.fx[k] != null && p.fx[k] > s.T; // attention : s.T est négatif pendant l'avance des fugitifs
const enDirect = (s, p) => s.phase === 'chasse' && p.expose > s.T;
const introuvable = (s, f) => actif(s, f, 'introuvable');
const frais = p => p.pos && Date.now() - p.posT < FRAIS;

/* ---------------- salons ---------------- */
function nouveauCode() { for (;;) { const c = String(crypto.randomInt(1000, 10000)); if (!salons.has(c)) return c; } }
function creerSalon() {
  const s = { code: nouveauCode(), joueurs: new Map(), hote: null, phase: 'salon', reglages: { ...DEFAUT }, zone: null, lieux: [], lieuxEtat: '', T: 0, vues: {}, fx: {}, cree: Date.now(), hoteT: Date.now(), vide: 0 };
  salons.set(s.code, s); return s;
}
/* tout ce qui repart de zéro à chaque partie */
function neuf() {
  return { statut: 'libre', role: null, depart: null, pris: null, sorti: null, expose: -1e12, exposePour: '', dehorsT: 0, dehorsTotal: 0, fx: {}, recharge: 0, ultime: true, large: false, ailleurs: false, express: false, eclair: false, griffe: false, cible: null,
    seme: null, codeCap: '', essaisCode: 0, bloqueCode: 0, contacts: 0, metres: 0, captures: 0, trahisons: 0, objectifs: 0, pacte: null, pacteT: 0, propos: null, demande: null, refusT: 0, trace: [], perdu: false, obj: null, puni: -1e12, tenu: 0, tente: null, photoT: 0, aTente: false, planque: null, bouge: null, bouges: 1, proche: false, dehorsR: 0, sursis: 0, prise: null, besoin: 45 * S };
}
function creerJoueur(s, secret, nom, ws) {
  const id = crypto.createHash('sha256').update(s.code + secret).digest('hex').slice(0, 8), pris = new Set(tous(s).map(p => p.perso)), k = Object.keys(PERSOS);
  const p = { id, secret, nom, base: nom, duo: '', ws, voeu: 'auto', perso: hasard(k.filter(x => !pris.has(x)).length ? k.filter(x => !pris.has(x)) : k), pos: null, posT: 0, seq: 0, alertes: [], ...neuf() };
  s.joueurs.set(id, p); if (!s.hote) s.hote = id; return p;
}
function supprimerSalon(s, pourquoi) { for (const p of tous(s)) { envoyer(p.ws, { t: 'fin', pourquoi }); if (p.ws) p.ws.close(); } salons.delete(s.code); }
function nomPropre(s, brut, sauf) {
  const nom = String(brut || '').replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'Joueur';
  const pris = n => tous(s).some(p => p !== sauf && p.base.toLowerCase() === n.toLowerCase());
  if (!pris(nom)) return nom; for (let i = 2; ; i++) if (!pris(`${nom} ${i}`)) return `${nom} ${i}`;
}

/* ---------------- lieux publics de la zone (objectifs, sorties) ---------------- */
function chercherLieux(s) {
  if (!s.zone) return; const cle = [s.zone.la.toFixed(4), s.zone.ln.toFixed(4), s.zone.r].join();
  if (s.lieuxCle === cle) return;
  s.lieuxCle = cle; s.lieuxEtat = 'cherche'; s.lieux = []; s.danger = false; s.surs = [];
  lieux.autour(s.zone).then(t => { if (s.lieuxCle === cle && s.phase === 'salon') { ajouterLieux(s, t); pousser(s); } })
    .catch(e => { console.warn('cavale lieux :', e && e.message); if (s.lieuxCle !== cle || s.lieuxEtat !== 'cherche') return; s.lieuxEtat = 'echec'; pousser(s); });
}
/* deux sources se complètent : OpenStreetMap lu par le serveur, et le plan déjà chargé sur le téléphone de l'hôte (marche même si la première est en panne) */
function ajouterLieux(s, t) {
  if (t.danger) { (s.surs = s.surs || []).push(t.sur); s.lieux = s.lieux.filter(x => x.main || t.sur(x)); } // une source voit la voie rapide, l'autre non : on applique toujours la plus prudente
  const l = t.lieux.filter(x => dist(x, s.zone) < s.zone.r && (s.surs || []).every(f => f(x))); for (const x of l) if (s.lieux.length < MAX_LIEUX && !s.lieux.some(y => dist(x, y) < 25)) s.lieux.push(x);
  if (t.danger) s.danger = true; if (s.lieux.length || s.lieuxEtat === 'echec') s.lieuxEtat = 'ok';
}
const dansZone = (s, q, m = 0) => dist(q, s.zone) <= s.zone.r + m && (!s.zone.contour || dedans(s.zone.contour, q, Math.min(m, 15) + (m ? 10 : 0)));
const lieuxDans = (s, k) => s.lieux.filter(l => dist(l, s.zone) < s.zone.r * k);
const LIEUX_MIN = 4;

/* ---------------- lancement ---------------- */
function lancer(s) {
  const js = tous(s), R = s.reglages;
  if (js.length < 2) return 'Il faut être au moins 2.';
  if (!s.zone) return 'Choisis d’abord la zone de jeu.';
  const sans = js.filter(p => !p.pos); if (sans.length) return `GPS pas encore reçu : ${sans.map(p => p.nom).join(', ')}.`;
  if (s.lieuxEtat === 'cherche' && !cc(s)) return 'Recherche des lieux en cours, encore quelques secondes.';
  const forces = js.filter(p => p.voeu === 'chasseur'), voulu = Math.max(1, Math.min(js.length - 1, R.chasseurs || Math.round(pers(js) / (cc(s) ? 4.5 : 3.5)) || 1));
  const roles = new Map(forces.map(p => [p, 'chasseur'])); let n = forces.length;
  for (const p of melanger(js.filter(p => p.voeu === 'auto'))) roles.set(p, n < voulu ? (n++, 'chasseur') : 'fugitif');
  for (const p of js) if (!roles.has(p)) roles.set(p, 'fugitif');
  const nb = [...roles.values()].filter(r => r === 'chasseur').length;
  if (!nb || nb === js.length) return 'Il faut au moins un chasseur et un fugitif : change les camps.';

  Object.assign(s, { phase: 'cachette', T: -R.cachette * MIN, vues: {}, fx: {}, marques: [], contacts: [], objs: [], objN: 0, objT: MIN, leurres: [], lampes: [], indices: [], canal: {}, halo: 1, precis: 0, panne: false, releveT: 2 * MIN, rayon0: s.zone.r, ech: s.zone.re || s.zone.r, cran: 0, fin: null, pause: null, photo: null, photoN: 0, sorties: null, prises: [], releves: 0, debut: Date.now() });
  for (const p of js) {
    Object.assign(p, neuf()); p.role = p.depart = roles.get(p); p.recharge = MIN; p.codeCap = String(crypto.randomInt(100, 1000));
    if (p.role === 'fugitif') alerte(p, 'depart', 'Tu es fugitif', cc(s) ? `Tu as ${R.cachette} min pour te cacher, puis appuie sur « Je me planque ici ». ${s.zone.conseil || ''}` : `Tu as ${R.cachette} min pour disparaître. ${s.zone.conseil || 'Reste dans la zone.'}`);
    else alerte(p, 'depart', 'Tu es chasseur', `Laisse-leur ${R.cachette} min d’avance.${s.zone.conseil ? ' ' + s.zone.conseil : ''}`);
  }
  if (R.sorties && !cc(s)) { // trois sorties possibles, une seule vraie, toutes dans la zone finale
    const cand = melanger(lieuxDans(s, R.retrecit ? .5 : .8)), l = [];
    for (const ecart of [.45, .3, .18]) { for (const x of cand) if (l.length < 3 && l.every(y => dist(x, y) > s.ech * ecart)) l.push(x); if (l.length === 3) break; }
    if (l.length === 3) { const r = Math.round(serre(s.ech * .16, 60, 130)); s.sorties = { r, bonne: hasard(['A', 'B', 'C']), etapeF: 0, etapeC: 0, l: l.map((x, i) => ({ L: 'ABC'[i], nom: x.nom, vrai: pt(x), ...pt(autourDe(x, r * .6)) })) }; s.sorties.elim = hasard(['A', 'B', 'C'].filter(L => L !== s.sorties.bonne)); }
  }
  return null;
}
const D = s => s.reglages.duree * MIN;
const JALONS = [.4, .667, .833]; // sorties A/B/C, une éliminée, point exact

/* ---------------- halo et relevés ---------------- */
function rayonHalo(s, f) {
  if (introuvable(s, f) || actif(s, f, 'rideaux')) return 0;
  let r = serre(s.ech * .28, 90, 280) * s.halo;
  if ((s.fx.survolt ?? -1e12) > s.T) r *= 1.5; if ((s.fx.avis ?? -1e12) > s.T) r *= 1.3; if (actif(s, f, 'feutre')) r *= .5;
  return r;
}
function exposer(s, p, ms, pour) { if (actif(s, p, 'alibi') || introuvable(s, p)) return false; p.expose = Math.max(p.expose, s.T + ms); p.exposePour = pour; return true; }
/* cache-cache : le relevé montre un cercle autour de la planque, plus petit à chaque fois */
const rayonPlanque = s => { const q = s.reglages.planque; return Math.round(Math.max(q + 10, Math.max(serre(s.ech * .34, 120, 260), q * 1.6) * .86 ** s.releves)); };
function releve(s, opt = {}) {
  const libres = fugitifs(s).filter(p => p.pos), R = cc(s) ? rayonPlanque(s) : serre(s.ech * .16, 50, 150); let vus = 0; const precis = opt.precis || s.precis > 0;
  for (const p of libres) {
    if (introuvable(s, p)) { delete s.vues[p.id]; if (!opt.doux) alerte(p, 'ok', 'Relevé raté', 'Tu es introuvable, rien n’est parti.'); continue; }
    const base = cc(s) && p.planque && !precis ? p.planque : p.pos, jeuC = base === p.planque ? Math.max(4, R - p.planque.r) : null; let c = base, r = precis ? 20 : R;
    if (!opt.doux) {
      if (p.ailleurs) { p.ailleurs = false; for (let i = 0; i < 12; i++) { c = deplace(p.pos, (cc(s) ? rnd(1.6, 2.6) : rnd(2.2, 4)) * R, rnd(0, 6.283)); if (dansZone(s, c)) break; } alerte(p, 'ok', 'Déménagement réussi', 'Ton cercle s’est affiché ailleurs.'); }
      else if (p.large) { p.large = false; r *= 2; }
    }
    s.vues[p.id] = { ...pt(precis && c === p.pos ? c : autourDe(c, jeuC != null && c === base ? jeuC : r * .8)), r: Math.round(r), T: s.T, k: 'releve' }; vus++;
  }
  if (!opt.precis && s.precis > 0) s.precis--; if (!opt.doux) s.releves++;
  dire(s, estC, 'releve', opt.titre || 'Relevé reçu', !vus ? 'Aucun fugitif trouvé.' : cc(s) && !precis ? `${pluriel(vus, 'cercle')} de ${R} m à fouiller. Ils sont dedans, pas forcément au centre.` : `${pluriel(vus, 'cercle')} sur la carte. Ils sont dedans, pas forcément au centre.`);
  dire(s, estF, 'releve', opt.titreF || 'Relevé parti', cc(s) ? (precis ? 'Les chasseurs viennent de voir où tu es.' : `Les chasseurs fouillent un cercle de ${R} m autour de toi.`) : 'Les chasseurs viennent de recevoir un cercle autour de toi. Bouge.');
}
const plusProche = (s, c) => fugitifs(s).filter(f => f.pos && c.pos && !introuvable(s, f)).sort((a, b) => dist(a.pos, c.pos) - dist(b.pos, c.pos))[0];
function ancienne(s, f, ms) { let q = null; for (const t of f.trace) if (t[0] <= s.T - ms) q = t; q = q || f.trace[0]; return q ? { la: q[1], ln: q[2] } : f.pos; }

/* ---------------- pouvoirs des personnages ---------------- */
const F = {
  concierge: { p: (s, p) => { p.fx.judas = s.T + 12 * S; }, u: (s, p) => { p.fx.rideaux = s.T + 90 * S; } },
  facteur: { p: (s, p) => { p.large = true; }, u: (s, p) => { p.ailleurs = true; } },
  livreur: { p: (s, p) => { if (!p.pos) return 'Position inconnue.'; s.leurres.push({ ...pt(p.pos), fin: s.T + 2 * MIN }); }, u: (s, p) => { if (cc(s)) p.bouges++; else p.eclair = true; } },
  electricien: { p: (s, p) => { p.fx.courtjus = s.T + 45 * S; }, u: s => { s.panne = true; dire(s, estF, 'ok', 'Panne de secteur', 'Le prochain relevé est annulé.'); } },
  chat: { p: (s, p) => { p.fx.feutre = s.T + MIN; }, u: (s, p) => { cacher(s, p, INTROUVABLE); } },
  mamie: { p: (s, p) => { p.expose = 0; p.fx.alibi = s.T + MIN; }, u: (s, p) => { for (const f of fugitifs(s)) if (f === p || (f.pos && p.pos && dist(f.pos, p.pos) < 60)) { cacher(s, f, MIN); if (f !== p) alerte(f, 'ok', 'Goûter chez Mamie', `Grâce à ${p.nom}, tu es introuvable pendant 1 min.`); } } }
};
const C = {
  concierge: { p: (s, p) => { const n = fugitifs(s).filter(f => f.pos && dist(f.pos, p.pos) < 200 && !introuvable(s, f)).length; alerte(p, 'ok', n ? `${pluriel(n, 'fugitif')} tout près` : 'Personne par ici', 'À moins de 200 m de toi.'); }, u: s => releve(s, { precis: true, doux: true, titre: 'Tour des étages', titreF: 'La Concierge a fait le tour' }) },
  facteur: { p: (s, p) => { const f = plusProche(s, p); if (!f) return 'Aucun fugitif à trouver.'; s.vues['t' + f.id] = { ...pt(ancienne(s, f, MIN)), r: 20, T: s.T, k: 'trace', nom: f.nom }; dire(s, estC, 'ok', 'Avis de passage', `${f.nom} était là il y a 1 min.`); }, u: (s, p) => { const f = plusProche(s, p); if (!f || !exposer(s, f, 20 * S, 'Recommandé du Facteur')) return 'Aucun fugitif à trouver.'; alerte(f, 'danger', 'Recommandé du Facteur', 'Ta position est en direct pendant 20 s.'); dire(s, estC, 'releve', `${f.nom} en direct`, 'Pendant 20 s.'); } },
  livreur: { p: (s, p) => { const f = plusProche(s, p); if (!f) return 'Aucun fugitif à trouver.'; p.cible = { id: f.id, fin: s.T + 12 * S }; }, u: (s, p) => { if (cc(s)) { const f = plusProche(s, p); if (!f) return 'Aucun fugitif à trouver.'; p.cible = { id: f.id, fin: s.T + 45 * S }; } else { p.express = true; p.seme = null; } } },
  electricien: { p: (s, p) => { s.lampes.push({ ...pt(p.pos), r: 100, fin: s.T + 3 * MIN, vus: new Set(), nom: p.nom }); }, u: s => { s.fx.survolt = s.T + 2 * MIN; dire(s, estF, 'danger', 'Survoltage', 'Vos halos sont plus grands pendant 2 min.'); dire(s, estC, 'ok', 'Survoltage', 'Vous sentez les fugitifs de plus loin pendant 2 min.'); } },
  chat: { p: (s, p) => { p.fx.moustaches = s.T + MIN; }, u: (s, p) => { if (cc(s)) p.fx.moustaches = s.T + 4 * MIN; else p.griffe = true; } },
  mamie: { p: (s, p) => { let n = 0; for (const f of fugitifs(s)) if (f.pos && dist(f.pos, p.pos) < 150 && exposer(s, f, 8 * S, 'Mamie a crié au voleur')) { n++; alerte(f, 'danger', 'Au voleur !', 'Ta position est en direct pendant 8 s.'); } alerte(p, 'ok', n ? `${pluriel(n, 'fugitif')} repéré${n > 1 ? 's' : ''}` : 'Personne à moins de 150 m', ''); }, u: s => { s.precis = 2; dire(s, estC, 'ok', 'Voisins vigilants', 'Les deux prochains relevés sont précis.'); } }
};
function cacher(s, f, ms) { f.fx.introuvable = Math.max(f.fx.introuvable || 0, s.T + ms); f.expose = 0; delete s.vues[f.id]; for (const c of s.contacts.filter(c => c.f === f.id)) { const h = s.joueurs.get(c.c); if (h) alerte(h, 'rate', `${f.nom} a disparu`, 'Tu ne le détectes plus.'); } s.contacts = s.contacts.filter(c => c.f !== f.id); f.demande = null; }
function pouvoir(s, p, gros) {
  if (p.statut !== 'libre' || !(s.phase === 'chasse' && !s.pause)) return;
  if (gros ? !p.ultime : s.T < p.recharge) return;
  if (p.seme) return info(p, `Tu t’es fait semer : éloigne-toi d’abord de ${RECUL} m.`);
  if (!p.pos) return info(p, 'Position inconnue pour l’instant.');
  const camp = p.role === 'chasseur' ? 'C' : 'F', def = PERSOS[p.perso][camp], err = (camp === 'C' ? C : F)[p.perso][gros ? 'u' : 'p'](s, p);
  if (err) return info(p, err);
  if (gros) p.ultime = false; else p.recharge = s.T + def.p[1] * MIN;
  const u = (cc(s) && def.uc) || def.u; alerte(p, 'ok', gros ? u[0] : def.p[0], gros ? u[1] : def.p[2]);
}

/* ---------------- objectifs ---------------- */
const OBJ = { discret: { camp: 'F', jeux: ['serrure', 'interphone', 'fils'] }, relais: { camp: 'F', jeux: ['interphone', 'fils', 'serrure'] }, public: { camp: '*' }, camera: { camp: 'C', jeux: ['portrait'] } };
const R_OBJ = 30, R_PUBLIC = 50, TENIR_PUBLIC = 30 * S;
function poserObjectifs(s) {
  if (s.T < s.objT || s.T > D(s) * .9) return; s.objT = s.T + 20 * S;
  const nF = fugitifs(s).length, restants = s.sorties ? ['A', 'B', 'C'].filter(L => L !== s.sorties.bonne && !s.indices.includes(L)).length : 0;
  const voulu = { discret: Math.max(1, Math.min(4, Math.ceil(nF / 2.5))), relais: restants && s.T < D(s) * JALONS[2] ? 1 : 0, public: s.T > 4 * MIN ? 1 : 0, camera: s.T > 2 * MIN ? 1 : 0 };
  const libres = melanger(lieuxDans(s, .92)).filter(l => s.objs.every(o => dist(o, l) > 70) && !(s.recents || []).includes(l.nom + l.la));
  for (const k of Object.keys(voulu)) while (s.objs.filter(o => o.k === k).length < voulu[k] && libres.length) {
    const l = libres.shift(); if (s.objs.some(o => dist(o, l) <= 70)) continue;
    s.recents = [...(s.recents || []), l.nom + l.la].slice(-6);
    s.objs.push({ id: ++s.objN, k, ...pt(l), nom: l.nom, jeu: OBJ[k].jeux ? hasard(OBJ[k].jeux) : null, T: s.T, prog: 0, par: null });
    if (k === 'public') dire(s, p => p.statut === 'libre', 'objectif', 'Zone à prendre', `${l.nom}. Le premier camp qui y reste seul 30 s l’emporte.`);
    if (k === 'camera') dire(s, estC, 'objectif', 'Une caméra à pirater', `${l.nom}. Elle montre où étaient les fugitifs il y a 2 min.`);
  }
}
const etoile = (s, o) => s.T - o.T > 10 * MIN;
function reduireHalo(s, k) { s.halo = Math.max(.35, s.halo * k); }
function gagnerObjectif(s, o, p) {
  s.objs = s.objs.filter(x => x !== o); s.objT = s.T + rnd(60, 120) * S; const x2 = etoile(s, o);
  for (const q of tous(s)) if (q.obj && q.obj.id === o.id && q !== p) { q.obj = null; envoyer(q.ws, { t: 'jeuStop', m: `${p.nom} l’a fait avant toi.` }); }
  p.objectifs++;
  if (o.k === 'discret') { reduireHalo(s, x2 ? .75 : .87); dire(s, estF, 'ok', 'Objectif réussi', `Grâce à ${p.nom}, le halo de tous les fugitifs rétrécit.`); }
  if (o.k === 'relais') {
    const faux = ['A', 'B', 'C'].filter(L => L !== s.sorties.bonne && !s.indices.includes(L)), L = hasard(faux); if (L) s.indices.push(L);
    dire(s, estF, 'ok', 'Indice sur la sortie', s.indices.length === 2 ? `C’est la ${s.sorties.bonne}. Gardez-le pour vous.` : `Ce n’est pas la ${L}.`);
  }
  if (o.k === 'camera') { for (const f of fugitifs(s)) if (!introuvable(s, f)) s.vues['t' + f.id] = { ...pt(ancienne(s, f, 2 * MIN)), r: 20, T: s.T, k: 'trace', nom: f.nom }; dire(s, estC, 'releve', 'Caméra piratée', `${p.nom} a trouvé où étaient les fugitifs il y a 2 min.`); }
}
function tickPublic(s, o, dt) {
  const dedans = q => frais(q) && dist(q.pos, o) < R_PUBLIC + flou(q), nf = fugitifs(s).filter(dedans), nc = chasseurs(s).filter(dedans); o.la1 = nf.length; o.la2 = nc.length;
  if (nf.length && nc.length) return; // les deux camps : la barre se fige
  const camp = nf.length ? 'F' : nc.length ? 'C' : null;
  if (!camp) { o.prog = Math.max(0, o.prog - dt); if (!o.prog) o.par = null; return; }
  if (o.par && o.par !== camp) { o.prog -= dt * 2; if (o.prog <= 0) { o.prog = 0; o.par = camp; } return; }
  o.par = camp; o.prog += dt; if (o.prog < TENIR_PUBLIC) return;
  s.objs = s.objs.filter(x => x !== o); s.objT = s.T + 90 * S; for (const q of camp === 'F' ? nf : nc) q.objectifs++;
  if (camp === 'F') { reduireHalo(s, .8); dire(s, estF, 'ok', 'Zone prise', 'Le halo de tous les fugitifs rétrécit.'); dire(s, estC, 'rate', 'Zone perdue', 'Les fugitifs l’ont prise.'); }
  else { s.fx.avis = s.T + 5 * MIN; dire(s, estC, 'ok', 'Zone prise', 'Le halo des fugitifs grossit pendant 5 min.'); dire(s, estF, 'danger', 'Zone perdue', 'Vos halos sont plus grands pendant 5 min.'); }
}

/* ---------------- mission photo ---------------- */
const SUJETS = ['un vélo', 'un chat', 'un chien', 'un banc', 'une boîte aux lettres', 'une bouche à incendie', 'un panneau stop', 'un sapin ou une guirlande', 'une plaque de rue', 'un arrêt de bus', 'une fontaine', 'une voiture rouge', 'une statue', 'un nid ou un oiseau', 'un distributeur', 'une horloge', 'une porte bleue', 'un graffiti', 'un ballon', 'un numéro 7'];
const PHOTOS = [[.27, 'fugitif'], [.47, 'chasseur'], [.67, 'fugitif']];
function tickPhoto(s) {
  if (!s.photo) {
    const p = PHOTOS[s.photoN]; if (!p || !s.reglages.photo || s.T < p[0] * D(s)) return; s.photoN++;
    s.photo = { camp: p[1], sujet: hasard(SUJETS), fin: s.T + 3 * MIN, envoi: null };
    dire(s, q => q.role === p[1] && q.statut === 'libre', 'objectif', `Photographiez ${s.photo.sujet}`, 'En 3 min. Une photo réussie compte pour toute l’équipe.'); return;
  }
  const m = s.photo, e = m.envoi, juges = tous(s).filter(q => q.role !== m.camp && q.statut === 'libre' && q.ws);
  if (e) {
    const oui = [...e.votes.values()].filter(Boolean).length, non = e.votes.size - oui, moitie = juges.length / 2;
    if (non > moitie || (Date.now() > e.fin && non > oui)) { m.envoi = null; const a = s.joueurs.get(e.par); if (a) alerte(a, 'rate', 'Photo refusée', 'L’autre camp n’y voit pas ce qu’il faut. Recommence.'); }
    else if (oui > moitie || Date.now() > e.fin) {
      s.photo = null; const a = s.joueurs.get(e.par), nom = a ? a.nom : 'Quelqu’un'; if (a) a.objectifs++;
      if (m.camp === 'fugitif') { reduireHalo(s, .85); dire(s, estF, 'ok', 'Mission photo réussie', `Merci ${nom} : le halo de tous rétrécit.`); }
      else { s.fx.avis = s.T + 5 * MIN; dire(s, estC, 'ok', 'Mission photo réussie', `Merci ${nom} : les halos grossissent pendant 5 min.`); dire(s, estF, 'danger', 'Avis de recherche', 'Vos halos sont plus grands pendant 5 min.'); }
    }
    return;
  }
  if (s.T > m.fin) { s.photo = null; dire(s, q => q.role === m.camp && q.statut === 'libre', 'rate', 'Mission photo ratée', 'Le temps est écoulé.'); }
}

/* ---------------- sorties ---------------- */
const TENIR = 45 * S, TENIR_TOT = 90 * S;
function sortir(s, f) {
  f.statut = 'sorti'; f.sorti = { T: s.T }; f.expose = 0; delete s.vues[f.id]; rompre(s, f); s.contacts = s.contacts.filter(c => c.f !== f.id);
  alerte(f, 'gagne', 'Tu es sorti', 'Ils ne t’auront pas. Suis la fin sur la carte.');
  dire(s, p => p !== f, 'sortie', `${f.nom} s’est échappé`, `Encore ${pers(fugitifs(s))} en cavale.`);
}
function tickSorties(s, dt) {
  const x = s.sorties, d = D(s); if (!x) return;
  const etape = t => JALONS.filter(j => t >= j * d).length, eF = etape(s.T), eC = Math.max(etape(s.T - .1 * d), eF === 3 ? 3 : 0);
  if (eF > x.etapeF) { x.etapeF = eF; const reste = x.l.filter(q => q.L !== x.elim).map(q => q.L).join(' ou ');
    if (eF === 1) dire(s, estF, 'sortie', 'Trois sorties possibles', 'A, B et C sont sur ta carte. Une seule est la vraie.');
    if (eF === 2) dire(s, estF, 'sortie', `La sortie ${x.elim} est éliminée`, `Reste ${reste}. Tu peux tenter ta chance une fois.`);
    if (eF === 3) dire(s, estF, 'sortie', `La sortie est la ${x.bonne}`, 'Le point exact est sur ta carte. Tiens 45 s dessus.'); }
  if (eC > x.etapeC) { x.etapeC = eC;
    if (eC === 1) dire(s, estC, 'sortie', 'Sorties repérées', 'Trois zones sur la carte : A, B et C.');
    if (eC === 2) dire(s, estC, 'sortie', `Ce n’est pas la ${x.elim}`, 'Deux zones restent possibles.');
    if (eC === 3) dire(s, estC, 'sortie', `Ils sortent par la ${x.bonne}`, 'Tu connais la zone, pas le point exact.'); }
  const bonne = x.l.find(q => q.L === x.bonne);
  for (const f of fugitifs(s)) {
    const enContact = s.contacts.some(c => c.f === f.id), k = f.eclair ? .5 : 1;
    if (f.tente && !(frais(f) && dist(f.pos, bonne) < x.r + 10 + flou(f))) { f.tente = null; f.tenu = 0; alerte(f, 'rate', 'Tentative perdue', 'Tu as quitté la zone.'); }
    if (x.etapeF === 3 && frais(f) && dist(f.pos, bonne.vrai) < 25 + flou(f)) { if (f.tente) { f.tente = null; f.tenu = f.tenu / TENIR_TOT * TENIR; } f.besoin = TENIR * k; }
    else if (f.tente) f.besoin = TENIR_TOT * k;
    else { f.tenu = 0; continue; }
    if (!enContact) f.tenu += dt; if (f.tenu >= f.besoin) sortir(s, f);
  }
}

/* ---------------- captures ---------------- */
function rompre(s, p) { if (!p.pacte) return; const q = s.joueurs.get(p.pacte); p.pacte = null; if (q && q.pacte === p.id) { q.pacte = null; return q; } }
function attraper(s, f, c, pourquoi, dehors) { // dehors : sorti de la zone ou de sa planque, éliminé pour de bon
  if (!estF(f)) return; const allie = rompre(s, f);
  Object.assign(f, { pris: { T: s.T, par: c ? c.id : null, dehors: !!dehors }, planque: null, bouge: null, dehorsT: 0, demande: null, propos: null, expose: 0, tenu: 0, tente: null, obj: null, fx: {}, seme: null });
  delete s.vues[f.id]; delete s.vues['t' + f.id]; s.contacts = s.contacts.filter(x => x.f !== f.id); for (const p of tous(s)) if (p.propos === f.id) p.propos = null;
  envoyer(f.ws, { t: 'jeuStop' }); if (c) c.captures++;
  if (dehors) { f.statut = 'elimine'; alerte(f, 'pris', 'Éliminé', `${pourquoi} Suis la fin sur la carte.`); }
  else if (s.reglages.pris === 'chasseur') { f.role = 'chasseur'; f.recharge = s.T + 2 * MIN; f.ultime = false; alerte(f, 'pris', 'Tu es pris', `${pourquoi ? pourquoi + ' ' : ''}Maintenant tu chasses avec les autres.`); }
  else { f.statut = 'elimine'; alerte(f, 'pris', 'Tu es pris', `${pourquoi ? pourquoi + ' ' : ''}Suis la fin de la chasse sur la carte.`); }
  const reste = pers(fugitifs(s)); dire(s, p => p !== f, 'capture', `${f.nom} ${f.duo ? 'sont' : 'est'} ${dehors ? `éliminé${f.duo ? 's' : ''}` : 'pris'}`, `${dehors ? pourquoi.replace('Tu es sorti de ta', 'Sorti de sa').replace('Tu es sorti', 'Sorti') + ' ' : ''}${c ? `Par ${c.nom}. ` : ''}${reste ? `Encore ${reste} en cavale.` : ''}`);
  if (allie) alerte(allie, 'rate', 'Ton pacte est tombé', `${f.nom} s’est fait prendre.`);
}
function tickContacts(s) {
  for (const c of [...s.contacts]) {
    const h = s.joueurs.get(c.c), f = s.joueurs.get(c.f); if (!h || !f || !estC(h) || !estF(f)) { s.contacts = s.contacts.filter(x => x !== c); continue; }
    if (h.pos && f.pos && dist(h.pos, f.pos) > CONTACT_FIN + flou(h) + flou(f)) { s.contacts = s.contacts.filter(x => x !== c); alerte(h, 'rate', `${f.nom} s’éloigne`, 'Contact perdu.'); if (!s.contacts.some(x => x.f === f.id)) alerte(f, 'ok', 'Tu l’as distancé', ''); continue; }
    if (s.T > c.fin && !f.demande) {
      s.contacts = s.contacts.filter(x => x !== c);
      if (!h.express) { h.seme = h.pos ? pt(h.pos) : null; alerte(h, 'rate', 'Il t’a semé', `Éloigne-toi de ${RECUL} m avant de pouvoir chasser à nouveau.`); } else alerte(h, 'rate', 'Temps écoulé', 'Tu peux continuer la chasse.');
      if (!s.contacts.some(x => x.f === f.id)) { f.fx.introuvable = s.T + INTROUVABLE; delete s.vues[f.id]; alerte(f, 'ok', 'Tu l’as semé', 'Tu es introuvable pendant 1 min 30.'); }
    }
  }
  for (const h of chasseurs(s)) {
    if (h.seme && h.pos && dist(h.pos, h.seme) > RECUL) { h.seme = null; alerte(h, 'go', 'Tu peux reprendre la chasse', ''); }
    if (h.seme || !frais(h)) continue;
    for (const f of fugitifs(s)) {
      if (!frais(f) || introuvable(s, f) || dist(h.pos, f.pos) > CONTACT || s.contacts.some(c => c.c === h.id && c.f === f.id)) continue;
      if (!s.contacts.some(c => c.f === f.id)) { f.contacts++; alerte(f, 'contact', 'Contact', 'Un chasseur est à moins de 40 m.'); }
      s.contacts.push({ c: h.id, f: f.id, fin: s.T + (h.griffe ? 2 : 1) * MIN }); alerte(h, 'contact', 'Contact', `${f.nom} est à moins de 40 m. Trouve-le.`);
    }
  }
  for (const f of fugitifs(s)) if (f.demande && Date.now() > f.demande.fin) attraper(s, f, s.joueurs.get(f.demande.par));
}
const aPortee = (s, h, f) => s.contacts.some(c => c.c === h.id && c.f === f.id) || (!h.seme && !introuvable(s, f) && frais(h) && frais(f) && dist(h.pos, f.pos) < CONTACT + flou(h) + flou(f));

/* ---------------- cache-cache : planques et photos ---------------- */
const T_BOUGER = 2 * MIN, ANNULER = 60e3, SURSEOIR = 20e3; // les deux derniers en temps réel
const flouPhoto = p => Math.min((p.pos && p.pos.ac) || 0, 30); // la photo fait foi : on tolère plus d'erreur du GPS
function sePlanquer(s, p, auto) {
  if (!p.pos || (!auto && !frais(p))) return 'Position inconnue pour l’instant.'; if (!dansZone(s, p.pos, 25)) return 'Tu es hors de la zone de jeu.';
  p.planque = { ...pt(p.pos), r: s.reglages.planque }; p.bouge = null; p.dehorsT = 0;
  alerte(p, 'ok', auto ? 'Ta planque est posée ici' : 'Planqué', `Bouge comme tu veux dans le cercle de ${s.reglages.planque} m. Si tu en sors, tu as ${s.reglages.retour} s pour revenir.`);
}
function tickPlanques(s) {
  const ch = chasseurs(s).filter(frais);
  for (const p of fugitifs(s)) {
    if (p.bouge != null && s.T >= p.bouge) p.bouge = null;
    if (!p.planque && p.bouge == null) sePlanquer(s, p, true);
    if (!frais(p)) continue; const d = Math.min(1e9, ...ch.map(c => dist(c.pos, p.pos)));
    if (!p.proche && d < CONTACT) { p.proche = true; p.contacts++; alerte(p, 'contact', 'Chasseur tout près', 'À moins de 40 m. Ne bouge plus.'); } else if (p.proche && d > CONTACT_FIN) p.proche = false;
  }
}
/* celui qui peut annuler une photo bidon : l'hôte, ou quelqu'un d'autre s'il est lui-même dans l'histoire */
const arbitre = (s, x) => [s.joueurs.get(s.hote), ...tous(s)].find(q => q && q.ws && q.id !== x.f && q.id !== x.c);
function prendreEnPhoto(s, c, f, d) {
  const x = { n: s.priseN = (s.priseN || 0) + 1, f: f.id, c: c.id, t0: Date.now(), avant: { planque: f.planque, bouge: f.bouge, bouges: f.bouges, recharge: f.recharge, ultime: f.ultime } };
  s.prises.push(x); if (s.prises.length > 12) s.prises.shift(); attraper(s, f, c); const a = arbitre(s, x); if (a) x.juge = a.id;
  for (const q of tous(s)) envoyer(q.ws, { t: 'prise', n: x.n, par: c.nom, qui: f.nom, d, juge: q === a }); // relayée puis oubliée : rien n'est gardé
}
function annulerPrise(s, p, n) {
  const x = s.prises.find(q => q.n === n), f = x && s.joueurs.get(x.f), c = x && s.joueurs.get(x.c); if (!x || !f || x.juge !== p.id || Date.now() - x.t0 > ANNULER) return;
  s.prises = s.prises.filter(q => q !== x); Object.assign(f, { role: 'fugitif', statut: 'libre', pris: null, ...x.avant, dehorsT: 0, sursis: s.T + 2 * MIN }); if (f.bouge != null) f.bouge = Math.max(f.bouge, s.T + MIN);
  if (c) { c.captures = Math.max(0, c.captures - 1); c.photoT = Date.now() + 56e3; } // une fausse photo coûte 1 min sans appareil
  dire(s, null, 'objectif', 'Prise annulée', `${p.nom} a refusé la photo : ${f.nom} ${f.duo ? 'sont' : 'est'} de nouveau en cavale.`);
}

/* ---------------- fin de partie ---------------- */
function terminer(s, arret) {
  if (s.phase === 'fin') return; const js = tous(s), T = Math.min(D(s), Math.max(0, s.T)), F0 = js.filter(p => p.depart === 'fugitif');
  const ok = F0.filter(p => p.sorti || (!s.sorties && !p.pris)), gagnant = arret ? null : ok.length && (cc(s) || pers(ok) * 2 >= pers(F0)) ? 'fugitifs' : 'chasseurs';
  Object.assign(s, { phase: 'fin', photo: null, pause: null, contacts: [], objs: [], finT: Date.now() });
  const titres = [], max = (l, f) => l.reduce((a, b) => (f(b) > (a ? f(a) : 0) ? b : a), null), add = (p, ti, tx) => { if (p) titres.push({ id: p.id, perso: p.perso, nom: p.nom, ti, tx }); };
  const a = max(js, p => p.metres); add(a, 'Marathonien', a && `${(a.metres / 1000).toFixed(1).replace('.', ',')} km parcourus`);
  const b = max(js, p => p.captures); add(b, 'Limier', b && pluriel(b.captures, 'capture'));
  const c = max(F0, p => p.contacts); add(c, 'Tête brûlée', c && `${c.contacts} fois à moins de 40 m d’un chasseur`);
  const d = max(js, p => p.objectifs); add(d, 'Bricoleur', d && `${pluriel(d.objectifs, 'objectif')} réussi${d.objectifs > 1 ? 's' : ''}`);
  const e = max(js, p => p.trahisons); add(e, 'Judas', e && pluriel(e.trahisons, 'trahison'));
  add(ok.find(p => !p.contacts), 'Fantôme', 'Jamais approché');
  const sort = p => p.depart === 'chasseur' ? 'chasseur' : p.sorti ? 'sorti' : p.pris ? (p.pris.dehors ? 'elimine' : 'pris') : s.sorties ? 'coince' : 'libre';
  const tenu = p => p.sorti ? 1e12 - p.sorti.T : p.pris ? p.pris.T : p.depart === 'fugitif' ? 1e10 : -1;
  s.fin = { gagnant, T, titres, sortis: pers(ok), total: pers(F0), mode: s.reglages.mode,
    rangs: js.sort((x, y) => tenu(y) - tenu(x) || y.captures - x.captures).map(p => ({ id: p.id, nom: p.nom, perso: p.perso, sort: sort(p), T: p.sorti ? p.sorti.T : p.pris ? p.pris.T : T, par: p.pris && p.pris.par ? (s.joueurs.get(p.pris.par) || {}).nom : null, captures: p.captures, metres: Math.round(p.metres), objectifs: p.objectifs,
      gagne: !arret && (p.depart === 'chasseur' ? gagnant === 'chasseurs' : ok.includes(p) || (gagnant === 'fugitifs' && !p.pris && s.reglages.mode === 'classique')) })) };
  const tx = `${pers(ok)} sur ${pers(F0)} ${s.sorties ? 'ont trouvé la sortie' : cc(s) ? 'sont restés cachés jusqu’au bout' : 'ont tenu jusqu’au bout'}.`;
  dire(s, null, 'fin', arret ? 'Partie arrêtée' : gagnant === 'fugitifs' ? 'Les fugitifs gagnent' : 'Les chasseurs gagnent', arret ? 'L’hôte a mis fin à la partie.' : tx);
  s.traces = { t: 'traces', zone: { ...pt(s.zone), r: s.rayon0, contour: s.zone.contour }, D: T, sorties: s.sorties ? s.sorties.l.map(q => ({ L: q.L, ...q.vrai, bonne: q.L === s.sorties.bonne })) : [], j: js.map(p => ({ id: p.id, nom: p.nom, pris: p.pris ? p.pris.T : null, sorti: p.sorti ? p.sorti.T : null, f: p.depart === 'fugitif', p: p.trace })) };
  for (const p of js) envoyer(p.ws, s.traces);
}

/* ---------------- horloge : un battement par seconde ---------------- */
function battre(s, reel) {
  if (!enJeu(s) || s.pause) return;
  const now = Date.now(), dt = reel * VITESSE, d = D(s); s.T += dt;
  if (s.phase === 'cachette' && s.T >= 0) {
    s.phase = 'chasse'; s.T = 0;
    dire(s, estC, 'go', 'La chasse commence', `${s.reglages.duree} min pour tous les ${cc(s) ? 'trouver' : 'avoir'}. Premier relevé dans 2 min.`);
    for (const f of fugitifs(s)) if (f.pos && !dansZone(s, f.pos, 25)) f.sursis = MIN;
    dire(s, estF, 'go', 'Les chasseurs partent', cc(s) ? 'Reste dans ta planque et ne fais pas de bruit.' : s.sorties ? 'Tiens bon, puis trouve la sortie.' : `Tiens ${s.reglages.duree} min.`);
  }
  for (const p of tous(s)) { const t = p.trace[p.trace.length - 1]; if (p.statut === 'libre' && p.pos && now - p.posT < 40e3 && (!t || s.T - t[0] >= 8000)) { const q = pt(p.pos); p.trace.push([Math.round(s.T), q.la, q.ln]); } }
  if (s.phase === 'cachette') return;

  if (s.reglages.retrecit && !cc(s)) { const cran = s.T > d * .7 ? 2 : s.T > d * .37 ? 1 : 0; if (cran > s.cran) { s.cran = cran; s.zone.r = Math.max(120, Math.round(s.rayon0 * (cran === 1 ? .8 : .62))); dire(s, p => p.statut === 'libre', 'zone', 'La zone rétrécit', 'Regarde la limite sur ta carte.'); for (const f of fugitifs(s)) if (f.pos && !dansZone(s, f.pos, 25)) f.sursis = s.T + 3 * MIN; } }
  if (cc(s)) tickPlanques(s);
  for (const p of tous(s)) {
    if (p.statut !== 'libre' || !p.pos) continue; const f = p.role === 'fugitif';
    const flouZ = Math.min(p.pos.ac || 0, 25), ou = !dansZone(s, p.pos, flouZ) ? 'zone' : f && p.planque && dist(p.pos, p.planque) > p.planque.r + flouZ ? 'planque' : null;
    if (ou) {
      if (!p.dehorsT) { p.dehorsT = s.T || 1; p.dehorsR = now; const lieu = ou === 'zone' ? 'de la zone' : 'de ta planque';
        if (f) alerte(p, 'urgence', 'Reviens', p.sursis > s.T ? `Tu es hors ${lieu}. Tu as ${Math.ceil((p.sursis - s.T) / MIN)} min pour rentrer, sinon tu es éliminé.` : `Tu sors ${lieu}. ${s.reglages.retour} s pour revenir, sinon tu es éliminé.`);
        else alerte(p, 'danger', 'Tu es hors zone', 'Reviens vite : visible des fugitifs après 15 s.'); }
      p.dehorsOu = ou;
      if (f) { if (p.sursis > s.T) p.dehorsT = s.T; else if (s.T - p.dehorsT >= s.reglages.retour * S && p.posT - p.dehorsR > 4000 / VITESSE) { attraper(s, p, null, ou === 'zone' ? 'Tu es sorti de la zone.' : 'Tu es sorti de ta planque.', true); continue; } } // il faut une 2e position dehors : un seul saut du GPS n'élimine personne
      else if (s.T - p.dehorsT > HORS_GRACE) { if (p.expose <= s.T) dire(s, q => q.role !== p.role && q.statut === 'libre', 'releve', `${p.nom} est hors zone`, 'En direct tant qu’il est dehors.'); p.expose = s.T + 3 * S * VITESSE; p.exposePour = 'Tu es hors zone'; }
    } else { p.dehorsT = 0; p.sursis = 0; }
    const perdu = now - p.posT > SIGNAL_PERDU;
    if (f && perdu && !p.perdu) { s.vues[p.id] = { ...pt(p.pos), r: 25, T: s.T, k: 'signal' }; alerte(p, 'danger', 'Ton GPS ne répond plus', 'Ta dernière position est affichée aux chasseurs. Rouvre Cavale.'); dire(s, estC, 'releve', `Signal perdu : ${p.nom}`, 'Sa dernière position est sur la carte.'); }
    p.perdu = perdu;
  }
  s.leurres = s.leurres.filter(l => l.fin > s.T); s.lampes = s.lampes.filter(l => l.fin > s.T); s.marques = s.marques.filter(m => s.T - m.T < 90 * S);
  for (const l of s.lampes) for (const f of fugitifs(s)) if (f.pos && !l.vus.has(f.id) && !introuvable(s, f) && dist(f.pos, l) < l.r) { l.vus.add(f.id); dire(s, estC, 'releve', 'Du mouvement sous le lampadaire', `Un fugitif passe près de celui de ${l.nom}.`); }
  if (!cc(s)) tickContacts(s);
  if (s.T >= s.releveT && s.releveT < d) { s.releveT += s.reglages.intervalle * MIN; if (s.panne) { s.panne = false; dire(s, null, 'rate', 'Relevé annulé', 'Panne de secteur.'); } else releve(s); }
  if (s.reglages.objectifs && !cc(s) && s.lieux.length >= LIEUX_MIN) poserObjectifs(s);
  s.objs = s.objs.filter(o => o.par || o.prog || (s.T < d * .93 && dist(o, s.zone) < s.zone.r + 30));
  for (const o of [...s.objs]) if (o.k === 'public') tickPublic(s, o, dt);
  if (!cc(s)) tickPhoto(s); tickSorties(s, dt);
  const reste = fugitifs(s);
  if (!reste.length && s.prises.some(x => x.juge && now - x.t0 < SURSEOIR / VITESSE)) return; // la dernière photo peut encore être refusée
  if (!reste.length || (s.T >= d && (s.T >= d + MIN || !reste.some(f => f.tenu > 0)))) terminer(s);
}

/* ---------------- ce que chaque joueur a le droit de voir ---------------- */
function vue(s, p) {
  const o = { code: s.code, phase: s.phase, hote: s.hote, reglages: s.reglages, zone: s.zone, rayon0: s.rayon0, lieuxEtat: s.lieuxEtat, moi: { id: p.id, nom: p.nom, role: p.role, statut: p.statut, perso: p.perso },
    joueurs: tous(s).map(q => ({ id: q.id, nom: q.nom, duo: q.duo || undefined, perso: q.perso, voeu: q.voeu, role: q.role, statut: q.statut, co: !!q.ws || Date.now() - q.posT < 40e3, gps: !!q.pos, pris: !!q.pris })) };
  if (s.phase === 'salon') { o.lieux = p.id === s.hote ? s.lieux : undefined; o.nbLieux = s.lieux.length; o.danger = !!s.danger; if (p.id === s.hote) o.terrains = Object.entries(TERRAINS).filter(([, t]) => !p.pos || dist(p.pos, t) < 6000).sort(([, a], [, b]) => (p.pos ? dist(p.pos, a) - dist(p.pos, b) : 0)).map(([id, t]) => ({ id, nom: t.nom })); }
  if (s.phase === 'fin') o.fin = s.fin;
  if (!enJeu(s)) return o;
  const d = D(s), chasse = p.role === 'chasseur' || p.statut === 'elimine', moi = p.pos, libre = p.statut === 'libre', solo = s.reglages.mode === 'pacte';
  o.T = Math.round(s.T); o.reste = Math.round(s.phase === 'cachette' ? -s.T : Math.max(0, d - s.T)); o.prolong = s.T > d + 1500;
  if (s.phase === 'chasse') o.releve = s.releveT < d ? Math.max(0, Math.round(s.releveT - s.T)) : null;
  if (s.pause) o.pause = { ...s.pause, moi: s.pause.id === p.id };
  o.carte = []; o.cercles = [];
  for (const q of tous(s)) {
    if (q === p || !q.pos || q.statut !== 'libre') continue; const direct = () => o.carte.push({ id: q.id, ...pt(q.pos) });
    if (q.role === 'chasseur') { if (chasse || enDirect(s, q) || (libre && actif(s, p, 'judas') && moi && dist(moi, q.pos) < 250)) direct(); }
    else if (!chasse) { if (!solo || p.pacte === q.id || !libre) direct(); }
    else if (enDirect(s, q)) direct();
  }
  if (chasse) for (const [k, v] of Object.entries(s.vues)) if (s.T - v.T < 6 * MIN) o.cercles.push({ id: k, la: v.la, ln: v.ln, r: v.r, k: v.k, age: Math.round(s.T - v.T), nom: v.nom || (s.joueurs.get(k) || {}).nom });
  if (chasse) o.lampes = s.lampes.map(l => ({ la: l.la, ln: l.ln, r: l.r })); else if (libre) o.leurres = s.leurres.map(l => ({ la: l.la, ln: l.ln }));
  if (s.sorties) { const x = s.sorties, e = chasse ? x.etapeC : x.etapeF; if (e) o.sorties = x.l.filter(q => e < 2 || (e === 2 ? q.L !== x.elim : q.L === x.bonne)).map(q => ({ L: q.L, la: q.la, ln: q.ln, r: x.r, ...(e === 3 && !chasse ? { nom: q.nom, vrai: q.vrai } : {}) })); if (!chasse && s.indices.length) o.indices = s.indices.length === 2 ? { oui: x.bonne } : { non: s.indices[0] }; if (e < 3 && !(chasse && e >= 2)) o.jalon = Math.max(0, Math.round((JALONS[e] + (chasse ? .1 : 0)) * d - s.T)); }
  if (!libre) return o;

  o.marques = s.marques.filter(m => m.camp === p.role && (!solo || p.role === 'chasseur' || m.id === p.id || m.id === p.pacte)).map(m => ({ la: m.la, ln: m.ln, nom: m.nom }));
  o.pouvoir = { recharge: Math.max(0, Math.round(p.recharge - s.T)), ultime: p.ultime, fx: Object.keys(p.fx).filter(k => actif(s, p, k)).map(k => [k, Math.round(p.fx[k] - s.T)]) };
  o.objs = s.objs.filter(q => OBJ[q.k].camp === '*' || OBJ[q.k].camp === (chasse ? 'C' : 'F')).map(q => ({ id: q.id, k: q.k, la: q.la, ln: q.ln, nom: q.nom, jeu: q.jeu, etoile: etoile(s, q), r: q.k === 'public' ? R_PUBLIC : R_OBJ, d: moi ? Math.round(dist(moi, q)) : null, ici: !!moi && q.k !== 'public' && dist(moi, q) < R_OBJ + flou(p), ...(q.k === 'public' ? { prog: Math.min(1, q.prog / TENIR_PUBLIC), par: q.par, f: q.la1 || 0, c: q.la2 || 0 } : {}) }));
  if (p.puni > s.T) o.puni = Math.round(p.puni - s.T);
  if (s.photo) { const m = s.photo; if (m.camp === p.role) o.photo = { sujet: m.sujet, reste: Math.max(0, Math.round(m.fin - s.T)), attend: !!m.envoi }; else if (m.envoi && !m.envoi.votes.has(p.id)) o.juger = { n: m.envoi.n, sujet: m.sujet }; }
  if (enDirect(s, p)) o.expose = { pour: p.exposePour, reste: Math.round(p.expose - s.T), zone: !!p.dehorsT };
  if (p.dehorsT) o.dehors = p.role === 'fugitif' ? { ou: p.dehorsOu, reste: Math.max(0, Math.ceil((s.reglages.retour * S - (s.T - p.dehorsT) + Math.max(0, p.sursis - s.T)) / S)) } : true;
  const cs = s.contacts.filter(c => c[chasse ? 'c' : 'f'] === p.id); if (cs.length) o.contact = { reste: Math.round(Math.max(...cs.map(c => c.fin)) - s.T), noms: cs.map(c => (s.joueurs.get(chasse ? c.f : c.c) || {}).nom) };
  if (!chasse) {
    const r = rayonHalo(s, p), h = o.halo = { r: Math.round(r), etat: 0, cotes: [] };
    if (moi && r) for (const c of chasseurs(s)) if (frais(c) && !c.seme) { const x = dist(moi, c.pos); if (x < r) { h.etat = Math.max(h.etat, x < r * .4 ? 2 : 1); h.cotes.push(Math.round(cap(moi, c.pos) / 45) * 45 % 360); } }
    if (introuvable(s, p)) o.introuvable = Math.round(p.fx.introuvable - s.T);
    if (cc(s)) { o.planque = p.planque; o.bouges = p.bouges; if (p.bouge != null) o.bouge = Math.max(0, Math.round(p.bouge - s.T)); }
    o.codeCap = p.codeCap; if (p.demande) o.demande = { nom: (s.joueurs.get(p.demande.par) || {}).nom, reste: Math.max(0, p.demande.fin - Date.now()) };
    if (p.tenu > 0) o.tenir = { k: Math.min(1, p.tenu / p.besoin), reste: Math.max(0, Math.ceil((p.besoin - p.tenu) / S)), bloque: !!o.contact };
    if (s.sorties && s.sorties.etapeF === 2 && !p.aTente && !p.tente && moi) { const z = s.sorties.l.find(q => q.L !== s.sorties.elim && dist(moi, q) < s.sorties.r); if (z) o.tenter = z.L; }
    if (solo) { o.pacte = p.pacte; o.pacteAge = p.pacte ? s.T - p.pacteT : 0; o.propositions = fugitifs(s).filter(q => q.propos === p.id && !q.pacte).map(q => q.id); o.propos = p.propos; }
  } else {
    o.seme = p.seme ? Math.max(0, Math.ceil(RECUL - (moi ? dist(moi, p.seme) : 0))) : null;
    let n = 0; if (moi && !p.seme) { const k = actif(s, p, 'moustaches') ? 2 : 1, test = (q, r) => { const x = dist(moi, q); if (r && x < r * k) n = Math.max(n, x < r * k * .33 ? 3 : x < r * k * .66 ? 2 : 1); }; for (const f of fugitifs(s)) if (f.pos && !actif(s, f, 'courtjus')) test(f.pos, rayonHalo(s, f)); for (const l of s.leurres) test(l, serre(s.ech * .28, 90, 280) * s.halo); }
    o.flair = n;
    if (p.cible && p.cible.fin > s.T) { const f = s.joueurs.get(p.cible.id); if (f && estF(f) && f.pos && moi) o.cap = Math.round(cap(moi, f.pos)); }
    o.touchables = s.phase !== 'chasse' || cc(s) ? [] : fugitifs(s).filter(f => aPortee(s, p, f)).map(f => ({ id: f.id, attend: !!f.demande }));
  }
  return o;
}
const pousser = s => { for (const p of tous(s)) if (p.ws) envoyer(p.ws, { t: 'etat', e: vue(s, p) }); };

/* talkie : jusqu'à 5 voix en même temps par camp (ou par pacte) */
const VOIX_MAX = 5;
const canalDe = (s, p) => p.role === 'fugitif' && s.reglages.mode === 'pacte' ? 'P' + [p.id, p.pacte || ''].sort().join('') : p.role;
const equipe = (s, p) => tous(s).filter(q => q !== p && q.statut !== 'elimine' && q.role === p.role && canalDe(s, q) === canalDe(s, p));

let dernierBattement = Date.now();
const horloge = setInterval(() => {
  const now = Date.now(), dt = Math.min(5000, now - dernierBattement); dernierBattement = now;
  for (const s of [...salons.values()]) {
    try {
      battre(s, dt); if (enJeu(s) || s.vientDeFinir !== s.phase) pousser(s); s.vientDeFinir = s.phase;
      const vivant = tous(s).some(p => p.ws || now - p.posT < 60e3); if (vivant) s.vide = 0; else if (!s.vide) s.vide = now;
      const h = s.joueurs.get(s.hote); // hôte parti sans prévenir : quelqu'un d'autre prend la main
      if (h && (h.ws || now - h.posT < 60e3)) s.hoteT = now;
      else if (now - s.hoteT > 60e3) { const n = tous(s).find(q => q.ws); if (n) { s.hote = n.id; s.hoteT = now; alerte(n, 'ok', 'Tu es le nouvel hôte', `${h ? h.nom : 'L’hôte'} ne répond plus.`); pousser(s); } }
      if ((s.vide && now - s.vide > 15 * MIN) || now - s.cree > 8 * 60 * MIN) supprimerSalon(s, 'vide');
      if (s.phase === 'fin' && s.traces && now - s.finT > 30 * MIN) { s.traces = null; for (const p of tous(s)) p.trace = []; }
    } catch (e) { console.error('cavale', s.code, e); }
  }
}, 1000);
if (horloge.unref) horloge.unref();

/* ---------------- position reçue (site ou appli Android) ---------------- */
function recevoirPos(s, p, m) {
  const q = point(m); if (!q) return; q.ac = borne(m.ac, 0, 5000, 50); const now = Date.now(), avant = p.pos;
  if (q.ac > 150 && avant && now - p.posT < 60e3) { p.posT = now; return; } // position trop floue : on garde la précédente
  if (avant && enJeu(s) && !s.pause && p.mesure) { const pas = dist(p.mesure, q), sec = (now - p.mesureT) / 1000; if (q.ac < 40 && pas > 8) { if (p.statut === 'libre' && pas / Math.max(1, sec) < 12 * VITESSE) p.metres += pas; p.mesure = q; p.mesureT = now; } }
  else { p.mesure = q; p.mesureT = now; }
  p.pos = q; p.posT = now; if (!avant && s.phase === 'salon') pousser(s);
}

/* ---------------- actions des joueurs ---------------- */
function agir(s, p, m) {
  const hote = s.hote === p.id, jeu = enJeu(s), chasse = s.phase === 'chasse' && !s.pause, libre = p.statut === 'libre', autre = m.id != null ? s.joueurs.get(String(m.id)) : null;
  switch (m.t) {
    case 'pos': return recevoirPos(s, p, m);
    case 'nom': if (s.phase === 'salon') { p.base = nomPropre(s, m.nom, p); p.nom = p.duo ? `${p.base} & ${p.duo}` : p.base; pousser(s); } return;
    case 'duo': if (s.phase === 'salon') { const d = String(m.nom || '').replace(/[\u0000-\u001f<>&]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14); p.duo = d; p.nom = d ? `${p.base} & ${d}` : p.base; pousser(s); } return;
    case 'perso': if (s.phase === 'salon' && PERSOS[m.v]) { p.perso = m.v; pousser(s); } return;
    case 'voeu': if (s.phase === 'salon' && autre && (hote || autre === p) && ['auto', 'chasseur', 'fugitif'].includes(m.v)) { autre.voeu = m.v; pousser(s); } return;
    case 'hasard': if (hote && s.phase === 'salon') { for (const q of tous(s)) q.voeu = 'auto'; pousser(s); } return;
    case 'reglages': {
      if (!hote || s.phase !== 'salon' || !m.r) return; const r = s.reglages, n = m.r;
      if (n.duree != null) r.duree = Math.round(borne(n.duree, 10, 90, 30));
      if (n.cachette != null) r.cachette = Math.round(borne(n.cachette, 1, 15, 5));
      if (n.intervalle != null) r.intervalle = Math.round(borne(n.intervalle, 1, 10, 4));
      if (n.retour != null) r.retour = Math.round(borne(n.retour, 10, 120, 30) / 10) * 10;
      if (n.planque != null) r.planque = Math.round(borne(n.planque, 30, 200, 50) / 10) * 10;
      if (n.chasseurs != null) r.chasseurs = Math.round(borne(n.chasseurs, 0, MAX_JOUEURS - 1, 0));
      if (['chasseur', 'elimine'].includes(n.pris)) r.pris = n.pris; if (['cache', 'classique', 'pacte'].includes(n.mode)) r.mode = n.mode;
      for (const k of ['objectifs', 'photo', 'sorties', 'retrecit']) if (typeof n[k] === 'boolean') r[k] = n[k];
      return pousser(s);
    }
    case 'zone': { const q = point(m); if (!hote || s.phase !== 'salon' || !q) return; s.zone = { ...pt(q), r: Math.round(borne(m.r, 150, 2000, 500)) }; chercherLieux(s); return pousser(s); }
    case 'terrain': { // zone toute prête : contour et lieux connus d'avance, rien à chercher
      const t = Object.hasOwn(TERRAINS, String(m.id)) && TERRAINS[m.id]; if (!hote || s.phase !== 'salon' || !t) return;
      s.zone = { la: t.la, ln: t.ln, r: t.r, re: t.re, nom: t.nom, ou: t.ou, conseil: t.conseil, contour: t.contour }; s.lieuxCle = 'terrain'; s.lieux = t.lieux.map(l => ({ ...l })); s.lieuxEtat = 'ok'; s.danger = false; s.surs = []; return pousser(s);
    }
    case 'lieu': { const q = point(m); if (!hote || s.phase !== 'salon' || !s.zone || !q || !dansZone(s, q) || s.lieux.length >= MAX_LIEUX) return; s.lieux.push({ ...pt(q), nom: String(m.nom || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 40) || `Point ${s.lieux.length + 1}`, main: true }); return pousser(s); }
    case 'lieux': // lus par le téléphone de l'hôte dans son plan
      if (!hote || s.phase !== 'salon' || !s.zone || s.zone.contour || !Array.isArray(m.l)) return; ajouterLieux(s, lieux.trier(m.l.slice(0, 900), s.zone)); return pousser(s);
    case 'lancer': { if (!hote || s.phase !== 'salon') return; const err = lancer(s); if (err) info(p, err); return pousser(s); }
    case 'rejouer': if (!hote || s.phase !== 'fin') return; for (const q of tous(s)) { Object.assign(q, neuf()); } s.phase = 'salon'; s.fin = null; s.traces = null; s.vues = {}; if (s.zone && s.rayon0) s.zone.r = s.rayon0; return pousser(s);
    case 'arreter': if (hote && jeu) { terminer(s, true); pousser(s); } return;
    case 'exclure': if (!hote || !autre || autre === p) return; envoyer(autre.ws, { t: 'fin', pourquoi: 'exclu' }); if (autre.ws) autre.ws.close(); return retirer(s, autre);
    case 'quitter': envoyer(p.ws, { t: 'fin', pourquoi: 'parti' }); if (p.ws) p.ws.close(); return retirer(s, p);
    case 'pause': // n'importe qui peut tout arrêter en cas de souci, et tout le monde voit où il est
      if (!jeu || s.pause) return; s.pause = { id: p.id, nom: p.nom, ...(p.pos ? pt(p.pos) : {}) }; s.pauseT = Date.now();
      dire(s, null, 'urgence', `${p.nom} a mis la partie en pause`, 'Tout le monde s’arrête. Il est affiché sur la carte.'); return pousser(s);
    case 'reprendre': if (jeu && s.pause && (hote || s.pause.id === p.id)) { const dt = Date.now() - s.pauseT; for (const f of tous(s)) if (f.demande) f.demande.fin += dt; s.pause = null; dire(s, null, 'go', 'La partie reprend', ''); pousser(s); } return;
    case 'marque': { const q = point(m); if (!jeu || !libre || !q) return; s.marques = s.marques.filter(x => x.id !== p.id); s.marques.push({ id: p.id, nom: p.nom, camp: p.role, ...pt(q), T: s.T }); for (const x of equipe(s, p)) alerte(x, 'ok', `${p.nom} a posé un repère`, 'Il est sur la carte.'); return pousser(s); }
    case 'pouvoir': pouvoir(s, p, !!m.gros); return pousser(s);
    case 'code': {
      if (!chasse || !estC(p) || cc(s)) return; if (Date.now() < p.bloqueCode) return info(p, 'Trop d’essais. Attends quelques secondes.');
      const f = fugitifs(s).find(q => q.codeCap === String(m.v) && aPortee(s, p, q));
      if (!f) { if (++p.essaisCode >= 5) { p.essaisCode = 0; p.bloqueCode = Date.now() + 20e3; } return info(p, 'Ce code ne correspond à aucun fugitif autour de toi.'); }
      p.essaisCode = 0; attraper(s, f, p); return pousser(s);
    }
    case 'toucher': {
      if (!chasse || cc(s) || !estC(p) || !autre || !estF(autre) || autre.demande || !aPortee(s, p, autre)) return;
      if (Date.now() - autre.refusT < 10e3) return info(p, `${autre.nom} vient de refuser. Demande-lui son code.`);
      autre.demande = { par: p.id, fin: Date.now() + 25e3 }; alerte(autre, 'contact', `${p.nom} dit t’avoir touché`, 'Réponds sur Cavale. Sans réponse, tu es pris.'); return pousser(s);
    }
    case 'avouer': { if (!estF(p) || !p.demande || s.pause) return; const c = s.joueurs.get(p.demande.par); if (m.ok) attraper(s, p, c); else { p.demande = null; p.refusT = Date.now(); if (c) alerte(c, 'rate', `${p.nom} dit que non`, 'Il faut vraiment le toucher, ou scanner son code.'); } return pousser(s); }
    case 'planquer': { if (!jeu || s.pause || !cc(s) || !estF(p) || !(s.phase === 'cachette' || p.bouge != null)) return; const err = sePlanquer(s, p); if (err) info(p, err); return pousser(s); }
    case 'bouger': if (!chasse || !cc(s) || !estF(p) || !p.planque || p.bouges < 1) return; p.bouges--; p.planque = null; p.dehorsT = 0; p.bouge = s.T + T_BOUGER; alerte(p, 'objectif', 'Tu changes de planque', '2 min pour te cacher ailleurs. On peut te prendre en route.'); return pousser(s);
    case 'prise': { // cache-cache : la photo suffit, sans contact ni accord
      if (!chasse || !cc(s) || !estC(p)) return; const now = Date.now(); if (now - p.photoT < 4000) return info(p, `Attends encore ${Math.ceil((p.photoT + 4000 - now) / 1000)} s avant la prochaine photo.`);
      if (typeof m.d !== 'string' || m.d.length > 140000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(m.d)) return info(p, 'Photo illisible, reprends-la.'); if (!frais(p)) return info(p, 'Ton GPS ne répond pas. Attends quelques secondes et recommence.');
      p.photoT = now; const l = fugitifs(s).filter(f => f.pos && dist(p.pos, f.pos) < CONTACT + flouPhoto(p) + flouPhoto(f)).sort((a, b) => dist(a.pos, p.pos) - dist(b.pos, p.pos));
      if (!l.length) return alerte(p, 'rate', 'Photo refusée', 'Aucun fugitif à moins de 40 m de toi.');
      if (l.length === 1) { prendreEnPhoto(s, p, l[0], m.d); return pousser(s); }
      p.prise = { d: m.d, T: now, ids: l.map(f => f.id) }; return envoyer(p.ws, { t: 'quiEst', l: l.map(f => ({ id: f.id, nom: f.nom, perso: f.perso })) });
    }
    case 'quiEst': { const x = p.prise; p.prise = null; if (!x || !chasse || !estC(p) || !autre || !estF(autre) || !x.ids.includes(autre.id) || Date.now() - x.T > 60e3) return; prendreEnPhoto(s, p, autre, x.d); return pousser(s); }
    case 'annuler': if (jeu && cc(s)) { annulerPrise(s, p, m.n); pousser(s); } return;
    case 'rendre': if (chasse && estF(p)) { attraper(s, p, null); pousser(s); } return;
    case 'objDebut': {
      const o = s.objs.find(x => x.id === m.o); if (!chasse || !libre || !o || !o.jeu || !p.pos || OBJ[o.k].camp !== (p.role === 'chasseur' ? 'C' : 'F')) return;
      if (p.puni > s.T) return info(p, 'Réessaie dans quelques secondes.'); if (p.seme) return info(p, 'Tu t’es fait semer : éloigne-toi d’abord.'); if (dist(p.pos, o) > R_OBJ + flou(p)) return info(p, 'Approche-toi encore.');
      p.obj = { id: o.id, T0: Date.now() }; return envoyer(p.ws, { t: 'jeu', o: o.id, jeu: o.jeu });
    }
    case 'objFin': {
      const o = p.obj && s.objs.find(x => x.id === p.obj.id), duree = p.obj ? Date.now() - p.obj.T0 : 0; p.obj = null; if (!chasse || !libre || !o || o.id !== m.o) return;
      if (m.ok && duree > 3000 && p.pos && dist(p.pos, o) < R_OBJ + 40) gagnerObjectif(s, o, p);
      else { p.puni = s.T + 20 * S; if (p.role === 'fugitif') { if (exposer(s, p, 10 * S, 'Mini-jeu raté')) { alerte(p, 'danger', 'Raté', 'Ta position est en direct pendant 10 s.'); dire(s, estC, 'releve', `${p.nom} s’est fait repérer`, 'En direct pendant 10 s.'); } } else alerte(p, 'rate', 'Raté', 'Réessaie dans 20 s.'); }
      return pousser(s);
    }
    case 'photo': {
      const x = s.photo; if (!chasse || !libre || !x || x.camp !== p.role || x.envoi || Date.now() - p.photoT < 6000) return; if (typeof m.d !== 'string' || m.d.length > 140000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(m.d)) return info(p, 'Photo illisible, reprends-la.');
      p.photoT = Date.now(); x.envoi = { n: (s.photoSeq = (s.photoSeq || 0) + 1), par: p.id, votes: new Map(), fin: Date.now() + 25e3 };
      const juges = tous(s).filter(q => q.role !== x.camp && q.statut === 'libre'), msg = JSON.stringify({ t: 'photo', n: x.envoi.n, sujet: x.sujet, d: m.d }); for (const q of juges) envoyer(q.ws, msg);
      alerte(p, 'ok', 'Photo envoyée', 'L’autre camp a 25 s pour la refuser.'); return pousser(s);
    }
    case 'vote': { const x = s.photo && s.photo.envoi; if (x && x.n === m.n && libre && p.role !== s.photo.camp) { x.votes.set(p.id, !!m.ok); pousser(s); } return; }
    case 'tenter': {
      const x = s.sorties; if (!chasse || !estF(p) || !x || x.etapeF !== 2 || p.aTente || !p.pos) return; const z = x.l.find(q => q.L !== x.elim && dist(p.pos, q) < x.r + 5); if (!z) return; p.aTente = true;
      if (z.L === x.bonne) { p.tente = { L: z.L }; p.tenu = 1; alerte(p, 'sortie', `C’est la bonne : ${z.L}`, `Reste dans la zone ${p.eclair ? 45 : 90} s.`); }
      else { exposer(s, p, 10 * S, 'Mauvaise sortie'); alerte(p, 'danger', 'Mauvaise sortie', 'Ta position est en direct pendant 10 s.'); dire(s, estC, 'releve', `${p.nom} s’est trompé de sortie`, 'En direct pendant 10 s.'); } return pousser(s);
    }
    case 'pacte': // proposer (ou accepter si l'autre a déjà proposé)
      if (!jeu || s.reglages.mode !== 'pacte' || !estF(p) || !autre || autre === p || !estF(autre) || p.pacte || autre.pacte) return;
      if (autre.propos === p.id) { p.pacte = autre.id; autre.pacte = p.id; p.pacteT = autre.pacteT = s.T; p.propos = autre.propos = null; for (const [a, b] of [[p, autre], [autre, p]]) alerte(a, 'ok', `Pacte avec ${b.nom}`, 'Vous vous voyez en direct. Chacun peut trahir l’autre.'); }
      else { p.propos = autre.id; alerte(autre, 'objectif', `${p.nom} propose un pacte`, 'Réponds avec le bouton Pacte.'); } return pousser(s);
    case 'refuser': if (autre && autre.propos === p.id) { autre.propos = null; alerte(autre, 'rate', `${p.nom} refuse le pacte`, ''); pousser(s); } return;
    case 'trahir': {
      if (!chasse || !estF(p) || !p.pacte) return; if (s.T - p.pacteT < MIN) return info(p, 'Trop tôt : un pacte tient au moins 1 min.'); const q = rompre(s, p); if (!q) return pousser(s);
      p.trahisons++; p.fx.feutre = s.T + 3 * MIN; exposer(s, q, MIN, `${p.nom} t’a trahi`); alerte(q, 'danger', `${p.nom} t’a trahi`, 'Ta position est en direct pendant 1 min.'); alerte(p, 'ok', `Tu as trahi ${q.nom}`, 'Ton halo est réduit de moitié pendant 3 min.'); dire(s, estC, 'releve', `${q.nom} a été balancé`, 'En direct pendant 1 min.'); return pousser(s);
    }
    case 'voix': { // talkie : son en direct, relayé et oublié aussitôt
      if (!jeu || !libre || p.seme || typeof m.d !== 'string' || m.d.length > 8000) return; const k = canalDe(s, p), now = Date.now(), c = s.canal[k] || (s.canal[k] = new Map()); for (const [id, fin] of c) if (fin <= now) c.delete(id); if (!c.has(p.id) && c.size >= VOIX_MAX) return; c.set(p.id, now + 700);
      const msg = JSON.stringify({ t: 'voix', id: p.id, nom: p.nom, d: m.d }); for (const q of equipe(s, p)) if (q.ws && q.ws.bufferedAmount < 1e5) envoyer(q.ws, msg); return;
    }
  }
}
function retirer(s, p) {
  rompre(s, p); s.joueurs.delete(p.id); delete s.vues[p.id]; delete s.vues['t' + p.id]; if (s.contacts) s.contacts = s.contacts.filter(c => c.c !== p.id && c.f !== p.id);
  for (const q of tous(s)) { if (q.propos === p.id) q.propos = null; if (q.demande && q.demande.par === p.id) q.demande = null; }
  if (!s.joueurs.size) return salons.delete(s.code);
  if (s.hote === p.id) { s.hote = (tous(s).find(q => q.ws) || tous(s)[0]).id; s.hoteT = Date.now(); } if (s.pause && s.pause.id === p.id) s.pause.id = s.hote;
  if (enJeu(s)) { if (!fugitifs(s).length) terminer(s); else if (!chasseurs(s).length) terminer(s, true); }
  pousser(s);
}

/* ---------------- anti-devinette des codes ---------------- */
const essais = new Map();
const tropEssais = ip => { const e = essais.get(ip); return !!e && e.fin > Date.now() && e.n >= 12; };
function rate(ip) { const e = essais.get(ip); if (!e || e.fin < Date.now()) essais.set(ip, { n: 1, fin: Date.now() + 5 * MIN }); else e.n++; if (essais.size > 5000) essais.clear(); }
const adresse = req => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || '?';
const secretOk = x => typeof x === 'string' && x.length >= 16 && x.length <= 64;
const trouver = (s, secret) => tous(s).find(p => p.secret === secret);

/* ---------------- WebSocket ---------------- */
function surSocket(ws, ip) {
  let s = null, p = null, budget = 60, octets = 4e5, der = Date.now(); ws.vivant = true; ws.on('pong', () => { ws.vivant = true; });
  const sortie = setTimeout(() => { if (!p) ws.close(); }, 20000);
  const entrer = (salon, joueur) => {
    s = salon; p = joueur; clearTimeout(sortie); if (p.ws && p.ws !== ws) { const v = p.ws; p.ws = null; envoyer(v, { t: 'fin', pourquoi: 'ailleurs' }); v.close(); }
    p.ws = ws; envoyer(ws, { t: 'entre', code: s.code, id: p.id, seq: p.seq, v: VERSION.v }); if (s.phase === 'fin' && s.traces) envoyer(ws, s.traces); pousser(s);
  };
  ws.on('message', (brut, bin) => {
    if (bin) return; const now = Date.now(), dt = (now - der) / 1000; der = now; budget = Math.min(60, budget + dt * 15); octets = Math.min(4e5, octets + dt * 4e4); octets -= brut.length; if (--budget < 0 || octets < 0) return;
    let m; try { m = JSON.parse(brut); } catch (e) { return; } if (!m || typeof m !== 'object') return;
    if (m.t === 'ping') return envoyer(ws, { t: 'pong', v: VERSION.v });
    if (!p) {
      if (!secretOk(m.secret)) return; const non = pourquoi => envoyer(ws, { t: 'refus', pourquoi });
      if (m.t === 'creer') { if (salons.size >= MAX_SALONS) return non('plein'); const n = creerSalon(), j = creerJoueur(n, m.secret, nomPropre(n, m.nom), ws); if (PERSOS[m.perso]) j.perso = m.perso; return entrer(n, j); }
      if (m.t !== 'rejoindre') return; if (tropEssais(ip)) return non('essais');
      const n = salons.get(String(m.code)); if (!n) { rate(ip); return non('inconnu'); }
      const deja = trouver(n, m.secret); if (deja) return entrer(n, deja);
      const nom = String(m.nom || '').trim().toLowerCase(), absent = nom && tous(n).find(q => q.base.toLowerCase() === nom && !q.ws && now - q.posT > 10e3); if (absent) { absent.secret = m.secret; return entrer(n, absent); } // même prénom, ancien téléphone déconnecté
      if (n.phase !== 'salon') { rate(ip); return non('commence'); } if (n.joueurs.size >= MAX_JOUEURS) return non('complet');
      const j = creerJoueur(n, m.secret, nomPropre(n, m.nom), ws); if (PERSOS[m.perso]) j.perso = m.perso; return entrer(n, j);
    }
    if (p.ws !== ws || !salons.has(s.code)) return; try { agir(s, p, m); } catch (e) { console.error('cavale agir', m.t, e); }
  });
  ws.on('close', () => { clearTimeout(sortie); if (p && p.ws === ws) { p.ws = null; if (salons.has(s.code) && !enJeu(s)) pousser(s); } }); ws.on('error', () => {});
}

/* ---------------- fichiers + position envoyée par l'appli Android écran éteint ---------------- */
function servir(req, res, base) {
  let u; try { u = decodeURIComponent((req.url || '/').split('?')[0]); } catch (e) { return false; }
  if (u === base) { res.writeHead(302, { Location: base + '/' }); res.end(); return true; } if (!u.startsWith(base + '/')) return false;
  let rel = u.slice(base.length + 1);
  if (req.method === 'POST') {
    if (rel !== 'api/pos') return false; let corps = ''; req.on('data', d => { corps += d; if (corps.length > 4000) req.destroy(); });
    req.on('end', () => {
      const rep = (c, o) => { res.writeHead(c, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(o)); };
      let m; try { m = JSON.parse(corps); } catch (e) { return rep(400, {}); } const s = m && salons.get(String(m.code)), p = s && secretOk(m.secret) && trouver(s, m.secret); if (!p) return rep(404, { fini: true });
      if (m.la != null) recevoirPos(s, p, m); const n = Number(m.seq); rep(200, { seq: p.seq, phase: s.phase, a: Number.isFinite(n) && n >= 0 ? p.alertes.filter(e => e.n > n && (!cc(s) || !enJeu(s) || !estF(p) || ['urgence', 'pris', 'fin'].includes(e.k))) : [] });
    }); return true;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  if (rel === 'api/etat') { const l = [...salons.values()]; res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify({ v: VERSION.v, enJeu: l.filter(enJeu).length, salons: l.length })); return true; } // à regarder avant un déploiement
  if (rel === '' || /^\d{4}$/.test(rel)) rel = 'index.html';
  const f = path.normalize(path.join(PUB, rel)); if (!f.startsWith(PUB + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return false;
  const ext = path.extname(f), st = fs.statSync(f), tag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
  const h = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin', 'Cache-Control': ext === '.woff2' ? 'public, max-age=604800' : ext === '.webp' ? 'public, max-age=3600' : 'no-cache', ETag: tag };
  if (ext === '.apk') h['Content-Disposition'] = 'attachment; filename="Cavale.apk"'; if (req.headers['if-none-match'] === tag) { res.writeHead(304, h); res.end(); return true; }
  let file = f; if (/\bgzip\b/.test(req.headers['accept-encoding'] || '') && fs.existsSync(f + '.gz')) { file = f + '.gz'; h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  h['Content-Length'] = fs.statSync(file).size; res.writeHead(200, h); if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res); return true;
}
function attach(server, base = '') {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 160 * 1024, perMessageDeflate: false });
  server.on('upgrade', (req, socket, tete) => { if ((req.url || '').split('?')[0] === base + '/ws') wss.handleUpgrade(req, socket, tete, ws => surSocket(ws, adresse(req))); });
  const coeur = setInterval(() => { for (const ws of wss.clients) { if (!ws.vivant) { ws.terminate(); continue; } ws.vivant = false; ws.ping(); } }, 20000); if (coeur.unref) coeur.unref();
}
const middleware = base => (req, res, next) => { if (servir(req, res, base)) return; next(); };
module.exports = { attach, middleware, _salons: salons };
