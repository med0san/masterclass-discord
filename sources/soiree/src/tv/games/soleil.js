/* 1, 2, 3… Raclette ! (un, deux, trois, soleil) avec le droit de pousser les autres. */
import * as T from 'three';
import { clock, rnd, pick, clamp } from '../clock.js';
import { world } from '../scene.js'; import { ui } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music, setTempo } from '../audio.js'; import { PAL } from '../../shared/palette.js';
const Z0 = 12, Z1 = -11; let set;
function build() { if (set) return set; const g = new T.Group(); world.s.add(g); set = g; const lam = c => new T.MeshLambertMaterial({ color: c }); const b = new T.Mesh(new T.BoxGeometry(15.5, .3, Z0 - Z1 + 7), lam('#D9A566')); b.position.set(0, -.13, (Z0 + Z1) / 2); b.receiveShadow = true; g.add(b); for (let i = 0; i < 9; i++) { const l = new T.Mesh(new T.BoxGeometry(15.5, .02, .07), lam('#B9834A')); l.position.set(0, .03, Z0 - i * (Z0 - Z1) / 8); g.add(l); } for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { const q = new T.Mesh(new T.BoxGeometry(.97, .03, .6), lam((i + j) % 2 ? PAL.vertN : PAL.creme)); q.position.set(-7.27 + i * .97, .03, Z1 - j * .6); g.add(q); } return set; }
export default {
  id: 'soleil', name: '1, 2, 3, raclette !', short: 'Avance quand il ne regarde pas', min: 2, action: true, curses: ['envers', 'savon', 'brume'],
  rules: 'Reste appuyé pour courir vers moi quand je suis retourné. Quand je dis « raclette », plus un geste, sinon tu recules. Et tu as deux poussettes : si tu pousses quelqu’un pendant que je regarde, c’est lui qui se fait choper.',
  async run(R) {
    const l = R(), S = build(); S.visible = true; world.sets.table.visible = false; world.meule.go('course'); world.meule.turnSpeed = 13; ui.tagsMode('tete'); const M = world.meule;
    const gap = Math.min(1.5, 13.4 / Math.max(1, l.length - 1));
    const F = l.map((p, i) => { const c = world.chars.get(p.id); c.free = true; c.floor = 0; c.goal = null; c.pos.set((i - (l.length - 1) / 2) * gap, 0, Z0); c.wantYaw = Math.PI; c.lockHead = false; c.set('idle'); p.ev = []; p.in = {}; ui.tag(p); return { p, c, v: 0, stun: 0, push: 2, forced: 0, fin: 0, rt: rnd(.12, .42), nerve: rnd(.4, 1) }; });
    world.chars.forEach((c, id) => { if (!l.some(p => p.id === id)) c.root.visible = false; });
    world.cam([0, 6.2, 20.6], [0, 2.4, -1], 40, 3); world.cut(); const pad = f => ({ s: 'pad', kind: 'run', b1: 'COURIR', b2: `POUSSER (${f.push})`, b2off: f.push <= 0, title: 'Reste appuyé pour courir' }); F.forEach(f => show.ui(f.p, pad(f)));
    let n = 0, watch = false, grace = 0, over = false, fin = [], phase = ''; const t0 = clock.t; let done; const end = new Promise(r => { done = r; });
    const caught = f => { f.stun = 1.5; f.v = 0; f.forced = 0; f.back = 5.5; f.c.set('scared'); sfx.buzz(); show.st(f.p, 'grille'); ui.bulle(f.p.id, 'Grillé !', 1.5); M.look(clamp(f.c.pos.x / 6, -1, 1), -.6); if (!f.p.bot) show.buzz(f.p, 200); if (f.by && clock.t - f.byT < 1.2) { ui.bulle(f.by.id, 'Hi hi hi', 1.6); show.st(f.by, 'traitre'); show.log.push({ t: 'pousse', id: f.by.id, v: f.p.id }); } };
    const step = dt => {
      let lead = Z0;
      for (const f of F) { const c = f.c, p = f.p;
        if (f.fin) { c.wantYaw = 0; continue; }
        if (p.bot) { p.in.h = !watch && clock.t - (f.seen || 0) > f.rt || (watch && clock.t - watch < f.rt * (Math.random() < .5 ? 1 : 1.2)); if (!watch) f.seen = f.seen || clock.t; else f.seen = 0; if (watch && f.push && Math.random() < dt * .16) p.ev.push(2); }
        f.stun -= dt; f.forced -= dt; const go = f.forced > 0 || (p.in.h && f.stun <= 0 && (p.on || p.bot)); f.v += ((go ? (f.forced > 0 ? 2.7 : 1.62) : 0) - f.v) * Math.min(1, dt * (go ? 9 : 16));
        while (p.ev.length) { const e = p.ev.shift(); if (e === 2 && f.push > 0 && f.stun <= 0) { let b = null, bd = 3.6; for (const o of F) { if (o === f || o.fin || o.stun > 0) continue; const d = Math.hypot(o.c.pos.x - c.pos.x, o.c.pos.z - c.pos.z); if (d < bd) { bd = d; b = o; } } if (b) { f.push--; b.forced = .75; b.by = p; b.byT = clock.t; c.set('point'); f.pt = .5; sfx.woosh(); sfx.boing(); ui.bulle(b.p.id, 'Hé !', 1); show.st(p, 'pousse'); show.ui(p, pad(f)); } else show.toast(p, 'Personne à portée'); } }
        if (f.back > 0) { const d = Math.min(f.back, dt * 9); f.back -= d; c.pos.z = Math.min(Z0, c.pos.z + d); c.set('fall'); } else { c.pos.z -= f.v * dt; f.pt -= dt; if (f.stun > 0) c.set('scared'); else if (f.pt > 0) c.set('point'); else if (f.v > .4) c.set('run', .55 + f.v / 5); else c.set(watch ? 'freeze' : 'idle'); if (watch && clock.t - watch > grace && f.v > .42 && f.stun <= 0 && f.last !== n) { f.last = n; caught(f); } }
        c.wantYaw = Math.PI; lead = Math.min(lead, c.pos.z);
        if (c.pos.z <= Z1) { f.fin = fin.push(f); c.pos.z = Z1 - 1.2; c.set('cheer'); sfx.bon(); world.burst(c.pos.x, 1.6, c.pos.z, 40); const g = Math.max(350, 900 - (f.fin - 1) * 130); show.give(p, g); ui.tag(p, { txt: '+' + g, st: 'up' }); show.ui(p, { s: 'wait', title: 'Arrivé !', sub: `+${g} points`, react: true }); if (f.fin === 1) show.st(p, 'sprint'); }
      }
      const tail = Math.max(...F.map(f => f.c.pos.z)), sp = tail - lead; world.gp.set(0, 6 + sp * .16, tail + 8.6); world.gl.set(0, 2.4, tail - 13); world.lam = 1.6;
      if (!over && (fin.length >= Math.max(1, Math.ceil(F.length * .6)) || clock.t - t0 > 125)) { over = true; done(); }
    };
    world.updaters.add(step); M.gturn = Math.PI; await clock.sleep(.6, false);
    (async () => { while (!over) { // le présentateur compte puis se retourne
      watch = false; F.forEach(f => { f.seen = 0; }); M.gturn = Math.PI; M.mood('normal'); music('action'); const d = Math.max(.9, rnd(1.5, 4.4) - n * .12), w = ['Un…', 'Deux…', 'Trois…']; for (let i = 0; i < 3 && !over; i++) { ui.panel(`<div class="cry">${w[i]}</div>`, 'mid haut'); sfx[i % 2 ? 'tac' : 'tic'](); M.talk = .3; await clock.sleep(d / 3 * rnd(.6, 1.4), false); if (over) return; } if (over) break;
      if (n > 1 && Math.random() < .22) { M.gturn = Math.PI * .62; sfx.woosh(); await clock.sleep(.5, false); if (over) break; M.gturn = Math.PI; await clock.sleep(rnd(.3, .9), false); if (over) break; }
      grace = .42; watch = clock.t; M.gturn = 0; M.mood('choc'); music(null); sfx.stab(); ui.panel('<div class="cry rouge">Raclette !</div>', 'mid haut'); M.look(0, -.4); const len = rnd(1.5, 3.1); const q = clock.t; while (clock.t - q < len && !over) { M.look(Math.sin((clock.t - q) * 3) * 1, -.6); await clock.sleep(.08, false); } n++; } })();
    await end; music(null); world.updaters.delete(step); M.gturn = 0; ui.clear(); for (const f of F) if (!f.fin) { const g = Math.round(300 * clamp((Z0 - f.c.pos.z) / (Z0 - Z1), 0, 1)); show.give(f.p, g); if (g) ui.tag(f.p, { txt: '+' + g, st: 'up' }); }
    show.wait(l); sfx.tada(); const g = [...F].sort((a, b) => (show.stat[b.p.id]?.grille || 0) - (show.stat[a.p.id]?.grille || 0))[0]; await say(fin[0] ? `${fin[0].p.name} arrive en premier ! ${show.stat[g.p.id]?.grille > 1 ? `Et ${g.p.name} s’est fait griller ${show.stat[g.p.id].grille} fois.` : ''}` : 'Personne n’est arrivé. Vous êtes trop lourds, c’est la raclette.', { mood: 'content', hold: 1 });
    S.visible = false; world.sets.table.visible = true; M.turnSpeed = 0; M.go('centre'); world.chars.forEach(c => { c.free = false; c.lockHead = true; c.wantYaw = 0; c.root.visible = true; c.pos.y = 0; }); ui.tagsMode('pied'); show.line({ walk: false }); world.view('centre'); world.cut();
  }
};
