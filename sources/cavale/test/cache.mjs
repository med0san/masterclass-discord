/* Le cache-cache de bout en bout, à 9, au terrain de la Poudrerie : planques, relevés, sorties, photos, annulation, fin.
   node test/cache.mjs */
import { createRequire } from 'module'; import http from 'http'; import WebSocket from 'ws';
const V = 20; process.env.CAVALE_VITESSE = V; process.env.CAVALE_OVERPASS = 'http://127.0.0.1:9/';
const req = createRequire(import.meta.url), jeu = req('../../../cavale'), { TERRAINS } = req('../../../cavale/terrains'), Z = TERRAINS.poudrerie;
const dep = (p, x, y) => ({ la: p.la + y / 111320, ln: p.ln + x / (111320 * Math.cos(p.la * Math.PI / 180)) }), d = (a, b) => Math.hypot((b.ln - a.ln) * 111320 * Math.cos(a.la * Math.PI / 180), (b.la - a.la) * 111320), att = ms => new Promise(r => setTimeout(r, ms));
const srv = http.createServer((q, r) => jeu.middleware('/cavale')(q, r, () => r.end())); jeu.attach(srv, '/cavale'); await new Promise(r => srv.listen(8094, r));
let code, ko = 0; const ok = (n, v, x = '') => { if (!v) ko++; console.log(v ? 'ok ' : 'KO ', n, x); }, IMG = 'data:image/jpeg;base64,' + 'A'.repeat(90000), tous = [];
class J { constructor(nom, i) { this.nom = nom; this.secret = 'secret-de-cache-' + String(i).padStart(4, '0'); this.p = dep(Z, i * 4, 0); this.al = []; this.prises = []; tous.push(this); }
  dis(o) { this.ws.send(JSON.stringify({ secret: this.secret, nom: this.nom, ...o })); }
  entrer(c) { return new Promise(k => { this.ws = new WebSocket('ws://127.0.0.1:8094/cavale/ws'); this.ws.on('open', () => this.dis(c ? { t: 'creer' } : { t: 'rejoindre', code })); this.ws.on('message', b => { const m = JSON.parse(b); if (m.t === 'entre') { code = m.code; k(); } else if (m.t === 'etat') this.e = m.e; else if (m.t === 'alerte') this.al.push(m.e.ti + ' | ' + m.e.tx); else if (m.t === 'info') this.al.push('info ' + m.m); else if (m.t === 'prise') this.prises.push(m); else if (m.t === 'quiEst') this.qui = m.l; }); }); }
  va(q) { this.p = q; this.pos(); } pos() { if (this.ws.readyState === 1 && !this.muet) this.dis({ t: 'pos', ...this.p, ac: 8 }); } vu(t) { return this.al.some(a => a.includes(t)); } }
const noms = ['Med', 'Yanis', 'Lina', 'Adam', 'Sofia', 'Rayan', 'Ines', 'Kylian', 'Nour'].map((n, i) => new J(n, i)); const [h] = noms; await h.entrer(true); for (const j of noms.slice(1)) await j.entrer();
const bat = setInterval(() => tous.forEach(j => j.pos()), 250); await att(300);
ok('mode par défaut', h.e.reglages.mode === 'cache' && h.e.reglages.duree === 30 && h.e.reglages.intervalle === 3 && h.e.reglages.planque === 50);
h.dis({ t: 'reglages', r: { mode: 'cache', duree: 10, cachette: 3, intervalle: 2, chasseurs: 0, pris: 'chasseur', planque: 50 } }); h.dis({ t: 'terrain', id: 'poudrerie' }); noms[1].dis({ t: 'voeu', id: noms[1].e.moi.id, v: 'chasseur' }); h.dis({ t: 'voeu', id: h.e.moi.id, v: 'fugitif' }); await att(150); h.dis({ t: 'lancer' }); await att(200);
const s = jeu._salons.get(code), S = j => s.joueurs.get(j.e.moi.id), C = noms.filter(j => j.e.moi.role === 'chasseur'), F = noms.filter(j => j.e.moi.role === 'fugitif'); ok('2 chasseurs à 9', C.length === 2, C.map(j => j.nom).join()); ok('ni sorties ni objectifs', !s.sorties);
F.forEach((j, i) => j.va({ la: Z.lieux[i + 3].la, ln: Z.lieux[i + 3].ln })); C.forEach(j => j.va(dep(Z, 0, 0))); await att(300);
for (const j of F.slice(0, -1)) j.dis({ t: 'planquer' }); await att(1200); ok('planque posée', !!F[0].e.planque && F[0].e.planque.r === 50); ok('un chasseur ne voit pas les planques', !JSON.stringify(C[0].e).includes('"planque":{'));
C[0].dis({ t: 'prise', d: IMG }); await att(100); ok('pas de photo avant la chasse', !C[0].prises.length);
while (s.phase !== 'chasse') await att(200); await att(1300); ok('planque automatique', !!F.at(-1).e.planque && F.at(-1).vu('posée ici'));
/* relevés : le fugitif est toujours dans le cercle, et les cercles rétrécissent */
const rayons = []; let dedans = true; while (s.releves < 1) await att(200); await att(1100); for (const c of C[0].e.cercles) { const f = F.find(j => j.e.moi.id === c.id); rayons.push(c.r); if (d(c, f.p) > c.r) dedans = false; } ok('un cercle par fugitif', C[0].e.cercles.length === 7); ok('fugitifs dans leur cercle', dedans, 'r=' + rayons[0]);
/* bouger dans la planque, puis en sortir */
const base = { ...F[0].e.planque }; F[0].va(dep(base, 40, 0)); await att(1200); ok('bouger dans la planque', !F[0].e.dehors); F[0].va(dep(base, 90, 0)); await att(1100); ok('alerte de sortie', F[0].vu('Reviens')); F[0].va(dep(base, 10, 0)); await att(1200);
const bref = S(F[0]).statut; F[1].va(dep(F[1].p, 120, 0)); await att(2600); ok('sorti trop longtemps : éliminé', S(F[1]).statut === 'elimine' && F[1].vu('Éliminé'), 'F0 ' + bref);
/* changement de planque */
F[2].dis({ t: 'bouger' }); await att(150); ok('changement lancé', S(F[2]).bouge != null && S(F[2]).bouges === 0); F[2].va(dep(F[2].p, 150, 20)); await att(1200); ok('pas éliminé en route', S(F[2]).statut === 'libre'); F[2].dis({ t: 'planquer' }); await att(1100); ok('nouvelle planque', d(F[2].e.planque, F[2].p) < 2); F[2].dis({ t: 'bouger' }); await att(150); ok('une seule fois', S(F[2]).bouge == null);
/* photos */
C[0].va(dep(F[3].p, 300, 0)); if (F.some(f => f !== F[3] && d(f.p, C[0].p) < 90)) C[0].va(dep(Z, 5000, 0)); await att(300); C[0].dis({ t: 'prise', d: IMG }); await att(200); ok('trop loin : refusée', C[0].vu('Photo refusée')); await att(4100);
C[0].va(dep(F[3].p, 15, 0)); await att(300); C[0].dis({ t: 'prise', d: IMG }); await att(300); ok('photo = pris, sans accord', S(F[3]).role === 'chasseur' && S(F[3]).pris); ok('tout le monde voit la photo', noms.every(j => j.prises.length === 1)); ok('seul l’hôte peut annuler', noms.filter(j => j.prises[0].juge).map(j => j.nom).join() === 'Med');
F[4].dis({ t: 'annuler', n: 1 }); await att(150); ok('un autre ne peut pas', S(F[3]).role === 'chasseur'); h.dis({ t: 'annuler', n: 1 }); await att(200); ok('annulée : de nouveau fugitif', S(F[3]).role === 'fugitif' && !S(F[3]).pris && S(F[3]).planque && S(C[0]).captures === 0);
C[0].dis({ t: 'prise', d: IMG }); await att(200); ok('photo bidon : 1 min sans appareil', S(F[3]).role === 'fugitif' && C[0].vu('info Attends encore'));
/* deux personnes côte à côte : il faut dire qui */
F[5].va(dep(F[4].p, 12, 0)); S(F[5]).planque = null; C[1].va(dep(F[4].p, 0, 14)); await att(1300); C[1].dis({ t: 'prise', d: IMG }); await att(200); ok('qui est sur la photo ?', C[1].qui && C[1].qui.length === 2); C[1].dis({ t: 'quiEst', id: F[5].e.moi.id }); await att(200); ok('la bonne personne', S(F[5]).role === 'chasseur' && S(F[4]).role === 'fugitif');
/* l'hôte pris en photo : ce n'est pas lui qui juge */
await att(4100); C[1].va(dep(h.p, 10, 0)); await att(300); C[1].dis({ t: 'prise', d: IMG }); await att(300); { const m = noms.filter(j => j.prises.at(-1).qui === 'Med' && j.prises.at(-1).juge).map(j => j.nom); ok('hôte pris : un autre juge', m.length === 1 && m[0] !== 'Med' && m[0] !== C[1].nom, m.join()); }
/* le dernier pris : 20 s pour refuser, puis fin */
const reste = noms.filter(j => S(j).role === 'fugitif' && S(j).statut === 'libre'); console.log('restent', reste.map(j => j.nom).join()); S(reste[0]).fx = {}; while (s.T < 9.2 * 60e3) await att(200); await att(500); ok('ceux qui restent cachés', s.phase === 'chasse' || s.phase === 'fin'); while (s.phase !== 'fin') await att(200); await att(300);
const f = h.e.fin; ok('fin : les cachés gagnent', f.gagnant === 'fugitifs' && f.rangs.filter(r => r.gagne).every(r => r.sort === 'libre') && f.sortis === reste.length, `${f.sortis}/${f.total} ` + f.rangs.map(r => r.nom + ' ' + r.sort + (r.gagne ? '*' : '')).join(', ')); ok('éliminé compté à part', f.rangs.some(r => r.sort === 'elimine'));
h.dis({ t: 'rejouer' }); await att(200); ok('rejouer', h.e.phase === 'salon'); clearInterval(bat); console.log(ko ? `${ko} ÉCHEC(S)` : 'TOUT EST BON'); process.exit(ko ? 1 : 0);
