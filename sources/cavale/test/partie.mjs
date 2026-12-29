/* Une partie complète avec 12 téléphones simulés, en accéléré, contre le vrai moteur de jeu.
   node test/partie.mjs      (V=25 vitesse, MODE=pacte, PRIS=elimine, TERRAIN=poudrerie, BAVARD=1) */
import { createRequire } from 'module'; import http from 'http'; import WebSocket from 'ws';
const V = +(process.env.V || 25); process.env.CAVALE_VITESSE = V; process.env.CAVALE_OVERPASS = 'http://127.0.0.1:9099/';
const RAD = Math.PI / 180, TER = process.env.TERRAIN, C0 = TER ? { la: 48.93831, ln: 2.55765 } : { la: 48.957, ln: 2.541 };
const dep = (p, x, y) => ({ la: p.la + y / 111320, ln: p.ln + x / (111320 * Math.cos(p.la * RAD)) }), d = (a, b) => Math.hypot((b.ln - a.ln) * 111320 * Math.cos(a.la * RAD), (b.la - a.la) * 111320);
const TAGS = [{ amenity: 'fountain' }, { leisure: 'playground' }, { leisure: 'park', name: 'Parc de la Noue' }, { tourism: 'artwork' }, { amenity: 'bench' }, { place: 'square' }];
const elements = Array.from({ length: 34 }, (_, i) => { const r = 70 + 430 * Math.sqrt((i + 1) / 34), p = dep(C0, r * Math.cos(i * 2.4), r * Math.sin(i * 2.4)); return { type: 'node', id: i, lat: p.la, lon: p.ln, tags: TAGS[i % 6] }; });
http.createServer((q, r) => { q.resume(); q.on('end', () => { r.setHeader('content-type', 'application/json'); r.end(JSON.stringify({ elements: [...elements, { type: 'way', geometry: [-900, 0, 900].map(x => { const p = dep(C0, x, 300 + x / 9); return { lat: p.la, lon: p.ln }; }) }] })); }); }).listen(9099);
const jeu = createRequire(import.meta.url)('../../../cavale'), srv = http.createServer((q, r) => jeu.middleware('/cavale')(q, r, () => { r.statusCode = 404; r.end(); }));
jeu.attach(srv, '/cavale'); await new Promise(r => srv.listen(8091, r));

const attendre = ms => new Promise(r => setTimeout(r, ms)), NOMS = ['Med', 'Yanis', 'Lina', 'Adam', 'Sofia', 'Rayan', 'Inès', 'Kylian', 'Nour', 'Hugo', 'Sarah', 'Théo'];
const errs = [], fuites = [], compte = {}, noter = t => { t = t.replace(new RegExp(NOMS.join('|'), 'g'), '*'); compte[t] = (compte[t] || 0) + 1; }; let code;
const { dedans } = createRequire(import.meta.url)('../../../cavale/terrains'), auHasard = z => { for (;;) { const p = dep(z, (Math.random() - .5) * z.r * 2, (Math.random() - .5) * z.r * 2); if (d(p, z) < z.r && dedans(z.contour, p)) return p; } };
class Joueur {
  constructor(nom, i) { this.nom = nom; this.i = i; this.p = dep(C0, i * 3, 0); this.secret = 'secret-de-test-' + String(i).padStart(4, '0'); this.direct = 0; this.voix = 0; }
  dis(o) { this.ws.send(JSON.stringify({ secret: this.secret, nom: this.nom, ...o })); }
  entrer(cree) { return new Promise(ok => { this.ws = new WebSocket('ws://127.0.0.1:8091/cavale/ws'); this.ws.on('open', () => this.dis(cree ? { t: 'creer' } : { t: 'rejoindre', code })); this.ws.on('message', b => this.recu(JSON.parse(b), ok)); }); }
  recu(m, ok) {
    if (m.t === 'entre') { code = m.code; ok(); } else if (m.t === 'etat') { this.e = m.e; this.verifier(); } else if (m.t === 'traces') this.traces = m; else if (m.t === 'voix') this.voix++; else if (m.t === 'refus') errs.push(m.pourquoi);
    else if (m.t === 'alerte') { noter(m.e.ti); if (process.env.BAVARD) console.log(`${this.nom}: ${m.e.ti} | ${m.e.tx}`); } else if (m.t === 'info') noter('info: ' + m.m);
    else if (m.t === 'jeu') { const rate = Math.random() < .25; setTimeout(() => this.dis({ t: 'objFin', o: m.o, ok: !rate }), 3300); } else if (m.t === 'photo') this.dis({ t: 'vote', n: m.n, ok: Math.random() < .8 });
  }
  /* un chasseur ne doit jamais recevoir la position d'un fugitif qui n'est pas exposé (et l'inverse) */
  verifier() { const s = jeu._salons.get(code), e = this.e; if (!s || !e.carte || e.moi.statut !== 'libre') return; for (const q of e.carte) { const j = s.joueurs.get(q.id); if (!j || j.role === e.moi.role || e.moi.role !== s.joueurs.get(e.moi.id).role) continue; this.direct++; if (!(j.pris && s.T - j.pris.T < 60e3 * V / 20) && (j.expose <= e.T || e.phase !== 'chasse') && !(s.joueurs.get(e.moi.id).fx.judas > e.T)) fuites.push([this.nom, e.moi.role, j.nom, j.role, e.phase, 'e.T ' + e.T, 's.T ' + Math.round(s.T), 'expose ' + Math.round(j.expose), JSON.stringify(j.fx)].join(' ')); } }
  bouger(dt) {
    const e = this.e; if (!e || e.moi.statut !== 'libre') return; const z = e.zone, f = e.moi.role === 'fugitif'; let but = this.but;
    if (f) { const o = (e.objs || []).slice().sort((a, b) => a.d - b.d)[this.i % 2], s = (e.sorties || [])[this.i % (e.sorties || [1]).length]; if (s) but = s.vrai || s; else if (o && Date.now() > (this.t || 0)) { but = o; this.t = Date.now() + 4000; } }
    else { const role = id => (e.joueurs.find(j => j.id === id) || {}).role, c = [...(e.carte || []).filter(q => role(q.id) === 'fugitif'), ...(e.cercles || [])].sort((a, b) => d(this.p, a) - d(this.p, b))[this.i % 2]; if (e.seme != null) but = dep(C0, 220 * Math.sin(this.i), 220 * Math.cos(this.i)); else if (c) but = c; }
    if (!but || d(this.p, but) < (f && e.sorties ? 0 : 6)) but = TER ? auHasard(z) : dep(z, (Math.random() - .5) * z.r * 1.1, (Math.random() - .5) * z.r * 1.1);
    this.but = but; const D = d(this.p, but), v = Math.min(D, (f ? 1.9 : 2.2) * V * dt); if (D > .5) this.p = { la: this.p.la + (but.la - this.p.la) * v / D, ln: this.p.ln + (but.ln - this.p.ln) * v / D };
    this.dis({ t: 'pos', ...this.p, ac: 6 }); if (e.phase !== 'chasse') return; const h = p => Math.random() < p;
    const o = (e.objs || []).find(o => o.ici); if (o && !e.puni && !this.occ) { this.occ = 1; this.dis({ t: 'objDebut', o: o.id }); setTimeout(() => { this.occ = 0; }, 4200); }
    if (e.touchables && e.touchables[0] && h(+(process.env.CAPT || .12))) { const id = e.touchables[0].id, c = tous.find(x => x.e.moi.id === id); this.dis(h(.5) ? { t: 'code', v: c.e.codeCap } : { t: 'toucher', id }); }
    if (e.demande) this.dis({ t: 'avouer', ok: h(.5) }); if (e.pouvoir && !e.pouvoir.recharge && h(.1)) this.dis({ t: 'pouvoir' }); if (e.pouvoir && e.pouvoir.ultime && h(.012)) this.dis({ t: 'pouvoir', gros: true });
    if (e.photo && !e.photo.attend && h(.2)) this.dis({ t: 'photo', d: 'data:image/jpeg;base64,' + 'A'.repeat(4000) }); if (e.tenter) this.dis({ t: 'tenter' }); if (h(.03)) this.dis({ t: 'voix', d: 'AAAA' });
    if (e.reglages.mode === 'pacte' && f) { if (e.propositions.length) this.dis({ t: 'pacte', id: e.propositions[0] }); else if (!e.pacte && h(.1)) { const l = e.joueurs.filter(j => j.role === 'fugitif' && j.id !== e.moi.id && j.statut === 'libre'); if (l.length) this.dis({ t: 'pacte', id: l[Math.floor(Math.random() * l.length)].id }); } else if (e.pacte && e.pacteAge > 60000 && h(.02)) this.dis({ t: 'trahir' }); }
  }
}
const tous = NOMS.map((n, i) => new Joueur(n, i)), h = tous[0]; await h.entrer(true); for (const j of tous.slice(1)) await j.entrer(); for (const j of tous) j.dis({ t: 'pos', ...j.p, ac: 6 });
h.dis(TER ? { t: 'terrain', id: TER } : { t: 'zone', ...C0, r: 550 }); await attendre(400); console.log('salon', code, h.e.joueurs.length, 'joueurs,', h.e.nbLieux, 'lieux', h.e.lieuxEtat);
h.dis({ t: 'reglages', r: { duree: 30, cachette: 1, mode: process.env.MODE || 'classique', pris: process.env.PRIS || 'chasseur' } }); await attendre(80); h.dis({ t: 'lancer' }); await attendre(150);
{ const l = jeu._salons.get(code).lieux.map(l => (l.la - C0.la) * 111320); console.log('voie rapide au nord à 300 m : danger', h.e.danger, 'lieu le plus au nord', Math.round(Math.max(...l)), 'm'); } console.log('phase', h.e.phase, 'chasseurs', h.e.joueurs.filter(j => j.role === 'chasseur').map(j => j.nom).join()); if (h.e.phase !== 'cachette') { console.log(compte); process.exit(1); }
let der = Date.now(), coupe = false; const t0 = der;
while (h.e.phase !== 'fin' && Date.now() - t0 < 160e3) {
  await attendre(250); const n = Date.now(); for (const j of tous) if (j.ws.readyState === 1) j.bouger((n - der) / 1000); der = n;
  if (!coupe && h.e.T > 5 * 60e3) { coupe = true; const x = tous[5]; x.ws.close(); await attendre(300); await x.entrer(); await attendre(100); console.log('reconnexion', x.nom, x.e.moi.role); h.dis({ t: 'pause' }); await attendre(1300); const T = h.e.T; await attendre(1300); console.log('pause tient', h.e.T === T, 'vue par', tous.filter(j => j.e.pause).length); h.dis({ t: 'reprendre' }); await attendre(100); der = Date.now(); }
}
const f = h.e.fin; console.log('\nFIN', f && f.gagnant, f && `${f.sortis}/${f.total}`, 'à', f && Math.round(f.T / 60000) + ' min'); if (f) { console.log(f.rangs.map(r => `${r.nom} ${r.sort} cap${r.captures} obj${r.objectifs} ${r.metres}m`).join(' | ')); console.log(f.titres.map(t => `${t.ti}: ${t.nom} (${t.tx})`).join(' | ')); }
console.log('\nalertes', compte); console.log('traces', h.traces && h.traces.j.length, h.traces && JSON.stringify(h.traces).length + ' octets'); console.log('adversaires vus en direct', tous.reduce((a, j) => a + j.direct, 0), 'fuites', fuites.length, fuites.slice(0, 5), 'voix', tous.reduce((a, j) => a + j.voix, 0), 'refus', errs);
h.dis({ t: 'rejouer' }); await attendre(200); console.log('rejouer', h.e.phase, h.e.zone.r); if (TER) { const s = h.traces; console.log('sorties dans le parc', s.sorties.every(q => dedans(h.e.zone.contour, q)), 'contour rendu', !!s.zone.contour); } process.exit(0);
