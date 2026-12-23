/* Les personnages : un corps en pâte à modeler et une tête en forme de pièce, avec la photo ou le dessin du joueur des deux côtés. */
import * as T from 'three';
import { COLORS, PAL } from '../shared/palette.js';
import { damp } from './clock.js';

const G = {};
function geo() {
  if (G.body) return G;
  G.body = new T.CapsuleGeometry(.34, .34, 6, 16); G.arm = new T.CapsuleGeometry(.085, .34, 4, 8); G.arm.translate(0, -.2, 0);
  G.leg = new T.CapsuleGeometry(.1, .2, 4, 8); G.leg.translate(0, -.16, 0);
  G.shoe = new T.SphereGeometry(.14, 12, 8); G.shoe.scale(1, .65, 1.35); G.shoe.translate(0, -.33, .05);
  G.hand = new T.SphereGeometry(.115, 10, 8); G.hand.translate(0, -.44, 0);
  G.head = new T.CylinderGeometry(.54, .54, .2, 40, 1); G.head.rotateX(Math.PI / 2);
  G.rim = new T.TorusGeometry(.54, .06, 10, 40);
  G.face = new T.CircleGeometry(.5, 40);
  G.cone = new T.ConeGeometry(.24, .5, 20); G.cone.translate(0, .25, 0); G.pom = new T.SphereGeometry(.09, 10, 8);
  G.top = new T.CylinderGeometry(.24, .22, .38, 20); G.top.translate(0, .19, 0); G.brim = new T.CylinderGeometry(.38, .38, .04, 24);
  G.crown = new T.CylinderGeometry(.3, .25, .2, 10, 1, true); G.crown.translate(0, .1, 0); G.spike = new T.ConeGeometry(.075, .2, 6);
  G.bow = new T.ConeGeometry(.1, .17, 8); G.bow.rotateZ(Math.PI / 2);
  G.shadow = new T.CircleGeometry(.5, 24); G.shadow.rotateX(-Math.PI / 2);
  return G;
}
let shadowMat;
const S = Math.sin, A = Math.abs;

// Chaque pose remplit : bras (l/r : avant, écart), jambes, hauteur, penché, incliné, tête, écrasement
const POSES = {
  idle(o, t) { o.y = A(S(t * 2.4)) * .035; o.lz = .22 + S(t * 2.4) * .06; o.rz = .22 + S(t * 2.4 + .6) * .06; o.tilt = S(t * 1.2) * .03; o.hz = S(t * 1.2 + 1) * .05; },
  run(o, t) { const w = t * 13; o.lx = S(w) * 1.15; o.rx = -S(w) * 1.15; o.kl = -S(w) * 1.05; o.kr = S(w) * 1.05; o.y = A(S(w)) * .11; o.lean = .22; o.lz = o.rz = .2; o.hz = S(w) * .08; },
  walk(o, t) { const w = t * 8; o.lx = S(w) * .6; o.rx = -S(w) * .6; o.kl = -S(w) * .6; o.kr = S(w) * .6; o.y = A(S(w)) * .05; o.lz = o.rz = .15; },
  freeze(o, t, s) { o.lx = -1.3 + (s % 1) * .6; o.lz = .5 + (s * 7 % 1); o.rx = .4; o.rz = .3 + (s * 3 % 1) * 1.6; o.kl = -.5 * (s * 5 % 1); o.tilt = (s * 11 % 1 - .5) * .35; o.hz = (s * 13 % 1 - .5) * .3; },
  cheer(o, t) { const w = t * 9; o.y = A(S(w * .5)) * .38; o.lz = 2.6 + S(w) * .3; o.rz = 2.6 - S(w) * .3; o.sq = 1 + S(w) * .05; o.hz = S(w * .5) * .12; o.kl = o.kr = -A(S(w * .5)) * .4; },
  dance(o, t, s) { const w = t * 6.6 + s * 6; o.y = A(S(w)) * .1; o.tilt = S(w) * .16; o.lz = 1.2 + S(w) * .9; o.rz = 1.2 - S(w) * .9; o.lx = -.5; o.rx = -.5; o.hz = -S(w) * .22; o.kl = S(w) * .25; o.kr = -S(w) * .25; },
  sad(o, t) { o.lean = .22; o.head = .42; o.lx = o.rx = .12; o.lz = o.rz = .06; o.y = -.03 + S(t * 1.6) * .012; },
  hand(o, t) { POSES.idle(o, t); o.rz = 2.85 + S(t * 5) * .1; },
  think(o, t, s) { o.y = A(S(t * 1.6 + s)) * .02; o.rx = -2.1; o.rz = -.35; o.lx = -.7; o.lz = -.3; o.hz = .14 + S(t * .9 + s * 5) * .08; o.tilt = -.03; },
  write(o, t, s) { o.lean = .12; o.head = .3; o.rx = -1.25 + S(t * 17 + s) * .13; o.rz = -.2 + S(t * 11 + s) * .12; o.lx = -1.1; o.lz = -.3; },
  scared(o, t) { o.lz = 2.3 + S(t * 31) * .13; o.rz = 2.3 + S(t * 29) * .13; o.lx = o.rx = -.4; o.tilt = S(t * 37) * .035; o.y = A(S(t * 23)) * .03; o.hz = S(t * 33) * .06; },
  fall(o, t) { const w = t * 15; o.lz = 1.9 + S(w) * .7; o.rz = 1.9 - S(w) * .7; o.kl = S(w) * .8; o.kr = -S(w) * .8; o.lean = .3; },
  point(o, t) { POSES.idle(o, t); o.rx = -1.5; o.rz = .1; o.lz = .8; o.lx = .3; },
  swear(o, t) { POSES.idle(o, t); o.rz = 2.3; o.rx = -.35; o.lx = -1.1; o.lz = -.65; },
  laugh(o, t) { const w = t * 14; o.y = A(S(w)) * .05; o.lean = -.14 + S(w) * .05; o.head = -.2 + S(w) * .08; o.lx = o.rx = -.8; o.lz = o.rz = -.35; },
  hold(o, t) { o.lx = o.rx = -1.45; o.lz = o.rz = -.12; o.y = A(S(t * 12)) * .04; },
  dash(o) { o.lean = .85; o.lx = o.rx = 1.2; o.lz = o.rz = .3; o.kl = .6; o.kr = -.2; }
};
const ZERO = { lx: 0, lz: .2, rx: 0, rz: .2, kl: 0, kr: 0, y: 0, lean: 0, tilt: 0, head: 0, hz: 0, sq: 1 };

export class Perso {
  constructor(p) {
    const g = geo(), col = new T.Color(COLORS[p.color].c);
    this.p = p; this.seed = (p.color * .37 + .13) % 1; this.state = 'idle'; this.speed = 1; this.t = this.seed * 5; this.cur = { ...ZERO }; this.o = { ...ZERO };
    this.yaw = 0; this.wantYaw = 0; this.pos = new T.Vector3(); this.goal = null; this.vy = 0; this.spin = 0;
    const m = this.mat = new T.MeshLambertMaterial({ color: col }), dark = this.dark = new T.MeshLambertMaterial({ color: col.clone().multiplyScalar(.62) });
    const skin = new T.MeshLambertMaterial({ color: PAL.creme });
    this.root = new T.Group(); this.lift = new T.Group(); this.root.add(this.lift); this.in = new T.Group(); this.lift.add(this.in);
    const mk = (geom, mat, par, x = 0, y = 0, z = 0) => { const q = new T.Mesh(geom, mat); q.position.set(x, y, z); q.castShadow = true; par.add(q); return q; };
    this.body = mk(g.body, m, this.in, 0, .82);
    mk(g.bow, skin, this.in, -.08, 1.12, .3).rotation.z = Math.PI; mk(g.bow, skin, this.in, .08, 1.12, .3);
    const limb = (x, y, ge, tip, mt) => { const j = new T.Group(); j.position.set(x, y, 0); mk(ge, m, j); mk(tip, mt, j); this.in.add(j); return j; };
    this.aL = limb(-.36, 1.06, g.arm, g.hand, skin); this.aR = limb(.36, 1.06, g.arm, g.hand, skin);
    this.lL = limb(-.16, .42, g.leg, g.shoe, dark); this.lR = limb(.16, .42, g.leg, g.shoe, dark);
    this.neck = new T.Group(); this.neck.position.set(0, 1.2, 0); this.in.add(this.neck);
    this.hd = new T.Group(); this.hd.position.set(0, .52, 0); this.neck.add(this.hd);
    mk(g.head, dark, this.hd); mk(g.rim, m, this.hd);
    this.tex = null; this.fm = new T.MeshBasicMaterial({ color: '#fff' });
    const f1 = new T.Mesh(g.face, this.fm), f2 = new T.Mesh(g.face, this.fm); f1.position.z = .108; f2.position.z = -.108; f2.rotation.y = Math.PI; this.hd.add(f1, f2);
    this.hat = new T.Group(); this.hat.position.set(0, .5, 0); this.hat.rotation.z = (this.seed - .5) * .5; this.hd.add(this.hat); this.setHat(p.color % 2 ? 'cone' : 'haut');
    shadowMat ||= new T.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .2, depthWrite: false });
    this.blob = new T.Mesh(g.shadow, shadowMat); this.blob.position.y = .015; this.root.add(this.blob);
    if (p.av) this.setAvatar(p.av); else this.setAvatar(null);
  }
  setHat(kind) {
    if (this.hatKind === kind) return; this.hatKind = kind; const g = geo(); this.hat.clear();
    const add = (ge, c, x = 0, y = 0, z = 0) => { const q = new T.Mesh(ge, new T.MeshLambertMaterial({ color: c, side: T.DoubleSide })); q.position.set(x, y, z); q.castShadow = true; this.hat.add(q); return q; };
    if (kind === 'cone') { add(g.cone, PAL.beurre); add(g.pom, PAL.tomate, 0, .52); }
    else if (kind === 'haut') { add(g.brim, PAL.encre); add(g.top, PAL.encre); const b = add(g.top, this.mat.color); b.scale.set(1.06, .3, 1.06); }
    else if (kind === 'couronne') { add(g.crown, '#FFC928'); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(g.spike, '#FFC928', Math.cos(a) * .28, .28, Math.sin(a) * .28); } }
  }
  setAvatar(url) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const done = () => { const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4; if (this.tex) this.tex.dispose(); this.tex = tx; this.fm.map = tx; this.fm.needsUpdate = true; };
    x.fillStyle = PAL.creme; x.fillRect(0, 0, 256, 256);
    if (!url) { x.fillStyle = PAL.encre; x.beginPath(); x.arc(92, 110, 15, 0, 7); x.arc(164, 110, 15, 0, 7); x.fill(); x.lineWidth = 11; x.lineCap = 'round'; x.strokeStyle = PAL.encre; x.beginPath(); x.arc(128, 138, 46, .35, Math.PI - .35); x.stroke(); done(); return; }
    const im = new Image(); im.onload = () => { x.drawImage(im, 0, 0, 256, 256); done(); }; im.src = url;
  }
  set(state, speed = 1) { if (this.state !== state) { this.state = state; this.t = this.seed * 5; } this.speed = speed; return this; }
  place(x, z, y = 0) { this.pos.set(x, y, z); this.goal = null; this.vy = 0; return this; }
  /** Va jusqu'à un point en marchant. */
  go(x, z, sp = 4, end = 'idle') { this.goal = { x, z, sp, end }; return this; }
  jump(v = 4) { if (this.pos.y <= (this.floor || 0) + .01) this.vy = v; return this; }
  face(yaw) { this.wantYaw = yaw; return this; }
  update(dt) {
    this.t += dt * this.speed;
    if (this.goal) {
      const g = this.goal, dx = g.x - this.pos.x, dz = g.z - this.pos.z, d = Math.hypot(dx, dz), st = g.sp * dt;
      if (d <= st) { this.pos.x = g.x; this.pos.z = g.z; this.goal = null; this.wantYaw = 0; if (g.end) this.set(g.end); }
      else { this.pos.x += dx / d * st; this.pos.z += dz / d * st; this.wantYaw = Math.atan2(dx, dz); this.set('run', Math.min(1.2, g.sp / 4.5)); }
    }
    const fl = this.floor || 0;
    if (!this.free) { if (this.vy || this.pos.y > fl) { this.vy -= 16 * dt; this.pos.y += this.vy * dt; if (this.pos.y <= fl) { this.pos.y = fl; this.vy = 0; this.cur.sq = .72; } } else this.pos.y = fl; }
    const o = Object.assign(this.o, ZERO); (POSES[this.state] || POSES.idle)(o, this.t, this.seed);
    const c = this.cur, k = 1 - Math.exp(-16 * dt); for (const q in ZERO) c[q] += (o[q] - c[q]) * k;
    let dy = this.wantYaw - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); this.yaw += dy * (1 - Math.exp(-12 * dt));
    this.root.position.set(this.pos.x, 0, this.pos.z); this.lift.position.y = this.pos.y; this.blob.position.y = Math.min(this.pos.y, fl) + .015; const bs = Math.max(.3, 1 - (this.pos.y - fl) * .25); this.blob.scale.set(bs, 1, bs); this.blob.visible = this.pos.y > -.5;
    const n = this.in; n.position.y = c.y; n.rotation.set(c.lean, this.yaw + this.spin, c.tilt, 'YXZ'); n.scale.set(2 - c.sq, c.sq, 2 - c.sq);
    this.aL.rotation.set(c.lx, 0, -c.lz); this.aR.rotation.set(c.rx, 0, c.rz); this.lL.rotation.x = c.kl; this.lR.rotation.x = c.kr;
    // la tête garde toujours le visage plutôt tourné vers l'écran
    const lim = Math.max(-.7, Math.min(.7, Math.atan2(S(this.yaw), Math.cos(this.yaw)))); this.neck.rotation.set(c.head - c.lean * .6, this.lockHead === false ? 0 : lim - this.yaw, c.hz);
  }
  dispose() { this.root.removeFromParent(); if (this.tex) this.tex.dispose(); this.fm.dispose(); this.mat.dispose(); this.dark.dispose(); }
}
