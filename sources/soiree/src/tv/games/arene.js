/* La meule qui fond : on se pousse, on saute les cornichons, les parts tombent dans le poêlon. */
import * as T from 'three';
import { clock, rnd, pick, clamp, shuffle } from '../clock.js';
import { world, canvasTex } from '../scene.js'; import { ui } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music, setTempo } from '../audio.js'; import { PAL } from '../../shared/palette.js';
const RAD = 6.2, TOP = 2.2, N = 12, TAU = Math.PI * 2;
let set;
function build() {
  if (set) return set; const g = new T.Group(); world.s.add(g); const lam = (c, o) => new T.MeshLambertMaterial({ color: c, ...o }); set = { g, w: [], arms: [] };
  const crust = lam('#D9812B'), side = lam('#F7C948');
  for (let i = 0; i < N; i++) { const a = i / N * TAU, ge = new T.CylinderGeometry(RAD, RAD, 1.1, 8, 1, false, a, TAU / N); const mat = lam(i % 2 ? '#FFD564' : '#FFCB45'); const w = new T.Group(); const m = new T.Mesh(ge, [crust, mat, side]); m.receiveShadow = true; m.castShadow = true; m.position.y = TOP - .55; w.add(m);
    for (const s of [0, TAU / N]) { const q = new T.Mesh(new T.PlaneGeometry(RAD - .04, 1.09), lam('#F2BC36', { side: T.DoubleSide })); q.position.set(Math.sin(a + s) * RAD / 2, TOP - .55, Math.cos(a + s) * RAD / 2); q.rotation.y = a + s - Math.PI / 2; w.add(q); }
    g.add(w); set.w.push({ g: w, mat, base: mat.color.clone(), a, up: true, t: 0 }); }
  const pan = new T.Mesh(new T.CylinderGeometry(10.5, 10, .5, 48), lam('#26262c')); pan.position.y = .1; pan.receiveShadow = true; g.add(pan); set.hot = new T.Mesh(new T.RingGeometry(0, 10, 48), new T.MeshBasicMaterial({ color: '#FF6A1F', transparent: true, opacity: .55 })); set.hot.rotation.x = -Math.PI / 2; set.hot.position.y = .37; g.add(set.hot);
  for (const k of [0, 1]) { const p = new T.Group(); p.position.y = TOP + .42; const ge = new T.CapsuleGeometry(.3, RAD - 1.5, 6, 14, 20), pos = ge.attributes.position; for (let i = 0; i < pos.count; i++) { const y = pos.getY(i), q = 1 + .1 * Math.sin(y * 6 + Math.atan2(pos.getZ(i), pos.getX(i)) * 3); pos.setXYZ(i, pos.getX(i) * q, y, pos.getZ(i) * q); } ge.computeVertexNormals(); ge.rotateX(Math.PI / 2); ge.translate(0, 0, (RAD - 1.5) / 2 + .8); const m = new T.Mesh(ge, lam('#5F8F2B')); m.castShadow = true; p.add(m); g.add(p); set.arms.push({ p, a: k * Math.PI, w: 0 }); }
  const hub = new T.Mesh(new T.SphereGeometry(.75, 18, 14), lam('#E3B768')); hub.position.y = TOP + .3; hub.castShadow = true; g.add(hub); return set;
}
const wedge = (x, z) => Math.floor(((Math.atan2(x, z) + TAU) % TAU) / TAU * N) % N;
export default {
  id: 'arene', name: 'La meule qui fond', short: 'Reste dessus. Pousse les autres.', min: 2, action: true, curses: ['miroir', 'savon', 'envers'],
  rules: 'Vous êtes sur une meule qui fond. Les parts tombent dans le poêlon une par une. Joystick pour courir, SAUT pour éviter les cornichons géants, et CHARGE pour pousser les copains. Le dernier debout gagne.',
  async run(R) {
    const S = build(); world.view('large'); const others = [world.sets.table]; others.forEach(o => { o.visible = false; }); S.g.visible = true; world.meule.go('haut'); ui.tagsMode('tete');
    try {
      for (let m = 0; m < 3; m++) {
        const l = R(); if (l.length < 2) return; S.w.forEach(w => { w.up = true; w.t = 0; w.g.visible = true; w.g.position.y = 0; w.g.rotation.set(0, 0, 0); w.mat.color.copy(w.base); }); S.arms[0].w = .75; S.arms[1].w = 0; S.arms[0].a = 0; S.arms[1].a = Math.PI; S.arms[1].p.visible = false; S.arms[0].p.visible = true;
        world.cam([0, 13.2, 14.6], [0, 1.7, .6], 38, 3); let boost = 0;
        const F = l.map((p, i) => { const a = i / l.length * TAU + .2, c = world.chars.get(p.id); c.free = true; c.floor = TOP; c.goal = null; c.pos.set(Math.sin(a) * 4.1, TOP, Math.cos(a) * 4.1); c.wantYaw = c.yaw = a + Math.PI; c.set('idle'); c.root.visible = true; p.ev = []; p.in = {}; ui.tag(p); return { p, c, vx: 0, vz: 0, vy: 0, cd: 0, dash: 0, stun: 0, alive: true, ai: 0, hit: null, hitT: -9 }; });
        world.chars.forEach((c, id) => { if (!l.some(p => p.id === id)) c.root.visible = false; });
        const pad = { s: 'pad', kind: 'stick', b1: 'SAUT', b2: 'CHARGE', title: 'Reste sur le fromage' }; show.uiAll(pad, l); music('action');
        ui.panel(`<div class="cry">Manche ${m + 1} sur 3</div>`, 'mid'); sfx.ding(); await clock.sleep(1.1, false); for (const n of ['3', '2', '1']) { ui.panel(`<div class="cry num">${n}</div>`, 'mid'); sfx.tic(); await clock.sleep(.65, false); } ui.panel('<div class="cry">Poussez !</div>', 'mid'); sfx.tada(); setTimeout(() => ui.clear(), 700);
        const t0 = clock.t, out = []; let nextFall = 7, alive = F.length, done;
        const end = new Promise(r => { done = r; });
        const die = f => { f.alive = false; alive--; out.push(f); sfx.splat(); sfx.fonte(); world.burst(f.c.pos.x, .8, f.c.pos.z, 26, 5); world.shake = .8; f.c.root.visible = false; ui.tags.get(f.p.id).hide = true; show.st(f.p, 'plouf'); if (out.length === 1) show.st(f.p, 'premier'); if (f.hit && clock.t - f.hitT < 3 && f.hit !== f.p) { show.give(f.hit, 60); show.st(f.hit, 'ko'); ui.bulle(f.hit.id, `+60 ${f.p.name} dans le poêlon`, 1.8); if (!f.p.bot) show.log.push({ t: 'ko', id: f.hit.id, v: f.p.id }); } show.ui(f.p, { s: 'pad', kind: 'tap', b1: 'POUSSE LES CORNICHONS', title: 'Tu as fondu. Venge-toi : tapote pour les accélérer !' }); f.p.ev = []; };
        const step = dt => {
          const t = clock.t - t0, act = t > 0; S.hot.material.opacity = .45 + Math.sin(clock.t * 5) * .12;
          // parts qui fondent
          if (t > nextFall) { const up = S.w.filter(w => w.up && !w.t); if (up.length > 3) { const w = pick(up); w.t = clock.t; sfx.tac(); if (t > 26 && up.length > 5) { const w2 = pick(up.filter(q => q !== w)); w2.t = clock.t; } } nextFall = t + Math.max(2.6, 5 - t * .05); }
          for (const w of S.w) if (w.t) { const q = clock.t - w.t; if (w.up) { const b = Math.sin(q * 14) > 0; w.mat.color.set(b ? '#FF7A2B' : '#FFE08A'); w.g.position.y = Math.sin(q * 40) * .03; if (q > 2.3) { w.up = false; w.vy = 0; sfx.fonte(); world.shake = .5; } } else if (w.g.visible) { w.vy += 14 * dt; w.g.position.y -= w.vy * dt; if (w.g.position.y < -4) w.g.visible = false; } }
          // cornichons géants
          if (t > 14 && !S.arms[1].p.visible) { S.arms[1].p.visible = true; S.arms[1].w = -.55; S.arms[1].a = S.arms[0].a + Math.PI; } boost = Math.max(0, boost - dt * .25); const k = 1 + t * .018 + boost;
          for (const a of S.arms) { if (!a.p.visible) continue; a.a += a.w * k * dt * 1.35; a.p.rotation.y = a.a; }
          for (const f of F) {
            const p = f.p, c = f.c; if (!f.alive) { boost = Math.min(.9, boost + p.ev.length * .035); p.ev.length = 0; if (p.bot && Math.random() < dt) boost += .02; continue; }
            if (p.bot) brain(f, F, S, dt); if (!(p.on || p.bot)) p.in = {};
            let ix = p.in.x || 0, iz = p.in.y || 0; const L = Math.hypot(ix, iz); if (L > 1) { ix /= L; iz /= L; } f.cd -= dt; f.dash -= dt; f.stun -= dt;
            const ground = c.pos.y <= TOP + .001 && S.w[wedge(c.pos.x, c.pos.z)].up && Math.hypot(c.pos.x, c.pos.z) < RAD + .1;
            while (p.ev.length) { const e = p.ev.shift(); if (e === 1 && ground && f.vy <= 0) { f.vy = 6.7; sfx.boing(); } if (e === 2 && f.cd <= 0) { f.cd = 1.5; f.dash = .24; const a = L > .2 ? Math.atan2(ix, iz) : c.wantYaw; f.vx = Math.sin(a) * 11; f.vz = Math.cos(a) * 11; c.wantYaw = a; sfx.woosh(); } }
            if (f.stun <= 0 && f.dash <= 0) { const ac = ground ? 34 : 14; f.vx += ix * ac * dt; f.vz += iz * ac * dt; const v = Math.hypot(f.vx, f.vz), mx = 4.7; if (v > mx) { const q = Math.max(mx / v, 1 - 6 * dt); f.vx *= q; f.vz *= q; } if (L < .15 && ground) { f.vx *= 1 - Math.min(1, 9 * dt); f.vz *= 1 - Math.min(1, 9 * dt); } } else { f.vx *= 1 - 1.6 * dt; f.vz *= 1 - 1.6 * dt; }
            c.pos.x += f.vx * dt; c.pos.z += f.vz * dt; const r = Math.hypot(c.pos.x, c.pos.z); if (r < 1.05 && c.pos.y < TOP + 1) { c.pos.x *= 1.05 / (r || .01); c.pos.z *= 1.05 / (r || .01); }
            f.vy -= 17 * dt; c.pos.y += f.vy * dt; const sol = r < RAD + .1 && S.w[wedge(c.pos.x, c.pos.z)].up; if (sol && c.pos.y <= TOP && c.pos.y > TOP - .7) { c.pos.y = TOP; if (f.vy < -3) c.cur.sq = .75; f.vy = 0; } c.floor = sol ? TOP : -9; if (!sol && c.pos.y < TOP - .5 && !f.cry) { f.cry = 1; sfx.chute(); } if (c.pos.y < .5) { die(f); continue; } if (c.pos.y >= TOP) f.cry = 0;
            if (L > .15 && f.dash <= 0) c.wantYaw = Math.atan2(ix, iz); c.set(c.pos.y < TOP - .3 || f.stun > 0 ? 'fall' : f.dash > 0 ? 'dash' : c.pos.y > TOP + .1 ? 'cheer' : L > .15 ? 'run' : 'idle');
            // cornichon dans les jambes
            for (const a of S.arms) { if (!a.p.visible || c.pos.y > TOP + .62 || f.stun > .2 || r < 1 || r > RAD + .3) continue; const ang = Math.atan2(c.pos.x, c.pos.z); let d = ang - a.a; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) * r < .62) { const s = Math.sign(a.w), tx = Math.cos(ang) * s, tz = -Math.sin(ang) * s; f.vx = tx * 7 + c.pos.x / r * 4.2; f.vz = tz * 7 + c.pos.z / r * 4.2; f.vy = 4.6; f.stun = .55; f.hit = f.hit && clock.t - f.hitT < 1 ? f.hit : null; sfx.choc(); show.st(p, 'cornichon'); if (!p.bot) show.buzz(p, 60); } }
          }
          for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) { const a = F[i], b = F[j]; if (!a.alive || !b.alive) continue; const dx = b.c.pos.x - a.c.pos.x, dz = b.c.pos.z - a.c.pos.z, d = Math.hypot(dx, dz) || .01; if (d < .86 && Math.abs(a.c.pos.y - b.c.pos.y) < 1.2) { const nx = dx / d, nz = dz / d, o = (.86 - d) / 2; a.c.pos.x -= nx * o; a.c.pos.z -= nz * o; b.c.pos.x += nx * o; b.c.pos.z += nz * o; for (const [q, w, s] of [[a, b, 1], [b, a, -1]]) if (q.dash > 0 && !(w.stun > .25)) { w.vx = nx * s * 9.5; w.vz = nz * s * 9.5; w.vy = 2.6; w.stun = .45; w.hit = q.p; w.hitT = clock.t; q.dash = 0; q.vx *= .2; q.vz *= .2; sfx.choc(); world.shake = Math.max(world.shake, .45); if (!w.p.bot) show.buzz(w.p, 90); } } }
          if (alive <= 1 || t > 80) done();
        };
        world.updaters.add(step); await end; world.updaters.delete(step); show.uiAll({ s: 'wait', title: 'Regarde la télé', react: true }, l);
        const surv = F.filter(f => f.alive), rank = [...surv, ...out.reverse()]; rank.forEach((f, i) => { const g = f.alive ? 350 : Math.round(300 * (1 - i / rank.length)); if (g > 0) show.give(f.p, g); f.g = g; }); surv.forEach(f => { f.c.set('cheer'); f.c.wantYaw = 0; show.st(f.p, 'survie'); });
        music(null); sfx.tada(); if (surv[0]) { world.cam([surv[0].c.pos.x * .8, TOP + 3.2, surv[0].c.pos.z + 6.5], [surv[0].c.pos.x, TOP + 1.2, surv[0].c.pos.z], 38, 3); world.confetti(80, surv[0].c.pos.x, 6, surv[0].c.pos.z, 3); }
        ui.panel(`<div class="cry">${surv.length === 1 ? surv[0].p.name.replace(/</g, '') + ' !' : surv.length ? 'Survivants !' : 'Tous fondus !'}</div>`, 'mid haut'); await say(surv.length === 1 ? pick([`${surv[0].p.name} reste debout. Les autres sont gratinés.`, `Victoire de ${surv[0].p.name} ! Ça croustille en bas.`]) : 'Personne ne lâche. Partage des points.', { mood: 'content' }); await clock.sleep(.6); ui.clear();
      }
    } finally { S.g.visible = false; others.forEach(o => { o.visible = true; }); world.chars.forEach(c => { c.free = false; c.floor = 0; c.pos.y = 0; c.root.visible = true; }); for (const t of ui.tags.values()) t.hide = false; ui.tagsMode('pied'); show.line({ walk: false }); world.view('centre'); world.cut(); }
  }
};
function brain(f, F, S, dt) { // robots : fuir les parts qui fondent, sauter, charger de temps en temps
  const c = f.c, p = f.p; f.ai -= dt; const w = wedge(c.pos.x, c.pos.z), bad = !S.w[w].up || S.w[w].t; if (f.ai <= 0 || (bad && !f.flee)) { f.ai = rnd(.35, .9); f.flee = bad; const ok = S.w.filter(q => q.up && !q.t), near = ok.sort((a, b) => dist(a, c) - dist(b, c))[0] || S.w[0]; const a = near.a + Math.PI / N, r = rnd(2.6, 4.4); f.tx = Math.sin(a) * r; f.tz = Math.cos(a) * r; if (!bad && Math.random() < .45) { const v = pick(F.filter(q => q !== f && q.alive)); if (v) { f.tx = v.c.pos.x; f.tz = v.c.pos.z; if (Math.hypot(f.tx - c.pos.x, f.tz - c.pos.z) < 2.2) p.ev.push(2); } } }
  const dx = f.tx - c.pos.x, dz = f.tz - c.pos.z, d = Math.hypot(dx, dz); p.in = d > .3 ? { x: dx / d, y: dz / d } : {}; const ang = Math.atan2(c.pos.x, c.pos.z), r = Math.hypot(c.pos.x, c.pos.z);
  for (const a of S.arms) if (a.p.visible) { let q = (ang - a.a) * Math.sign(a.w); q = Math.atan2(Math.sin(q), Math.cos(q)); if (q > 0 && q * r < 1.25 && Math.random() < dt * 9) p.ev.push(1); }
}
const dist = (w, c) => { const a = w.a + Math.PI / N; return Math.hypot(Math.sin(a) * 3.6 - c.pos.x, Math.cos(a) * 3.6 - c.pos.z); };
