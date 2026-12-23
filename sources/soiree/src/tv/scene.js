/* La table de raclette géante : caméra, lumières, accessoires, confettis, tomates. */
import * as T from 'three';
import { PAL, COLORS } from '../shared/palette.js';
import { clock, damp, rnd, clamp, pick } from './clock.js';
import { Perso } from './perso.js';
import { Meule } from './meule.js';

const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
export const canvasTex = cv;

export const world = {
  chars: new Map(), updaters: new Set(), labels: null, q: 1, focus: null,
  init(canvas, labels) {
    this.labels = labels;
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor(PAL.vertN);
    this.s = new T.Scene(); this.s.fog = new T.Fog(PAL.vertN, 26, 60);
    this.c = new T.PerspectiveCamera(38, 16 / 9, .1, 120);
    this.cp = new T.Vector3(0, 4, 15); this.cl = new T.Vector3(0, 2.4, 0); this.gp = this.cp.clone(); this.gl = this.cl.clone(); this.gf = 38; this.lam = 3; this.shake = 0;
    this.s.add(new T.HemisphereLight('#fff4dc', '#8fb59a', 2.1));
    const sun = this.sun = new T.DirectionalLight('#fff0d0', 2.2); sun.position.set(-6, 13, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0015; sun.shadow.normalBias = .03;
    Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 11, bottom: -11, near: 1, far: 40 }); this.s.add(sun, sun.target);
    this.sets = {}; this.table(); this.fx();
    this.size(); addEventListener('resize', () => this.size());
  },
  size() { const w = innerWidth, h = innerHeight; this.r.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * this.q); this.r.setSize(w, h, false); this.c.aspect = w / h; this.fovFix(); },
  fovFix() { const a = innerWidth / innerHeight; this.c.fov = a < 1.7 ? 2 * Math.atan(Math.tan(this.gf * Math.PI / 360) * 1.7778 / a) * 180 / Math.PI : this.gf; this.c.updateProjectionMatrix(); },

  table() {
    const g = this.sets.table = new T.Group(); this.s.add(g);
    // nappe vichy rose
    const nap = cv(256, 256, (x, w) => { x.fillStyle = PAL.creme; x.fillRect(0, 0, w, w); x.fillStyle = 'rgba(255,120,155,.55)'; x.fillRect(0, 0, w / 2, w); x.fillRect(0, 0, w, w / 2); });
    nap.wrapS = nap.wrapT = T.RepeatWrapping; nap.repeat.set(34, 34); this.napTex = nap;
    const fl = this.floor = new T.Mesh(new T.CircleGeometry(48, 48), new T.MeshLambertMaterial({ map: nap })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; this.s.add(fl);
    // mur du fond et guirlande
    const wall = new T.Mesh(new T.CylinderGeometry(46, 46, 40, 48, 1, true, Math.PI * .6, Math.PI * .8), new T.MeshBasicMaterial({ side: T.BackSide, fog: false, map: cv(16, 256, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#042a23'); q.addColorStop(.62, '#0B5D4B'); q.addColorStop(1, '#0d6a56'); x.fillStyle = q; x.fillRect(0, 0, w, h); }) }));
    wall.position.y = 14; this.s.add(wall);
    this.bulbs = []; const bg = new T.SphereGeometry(.17, 10, 8), wire = [];
    for (let k = 0; k < 2; k++) for (let i = 0; i <= 26; i++) { const u = i / 26, x = -19 + u * 38, y = 9.6 + k * 2 - Math.sin(u * Math.PI * (k ? 3 : 2)) ** 2 * 1.7, z = -9 - k * 3; wire.push([k, x, y, z]);
      const b = new T.Mesh(bg, new T.MeshBasicMaterial({ color: PAL.beurre, fog: false })); b.position.set(x, y - .25, z); this.s.add(b); this.bulbs.push(b); }
    for (const k of [0, 1]) { const pts = wire.filter(w => w[0] === k).map(w => new T.Vector3(w[1], w[2], w[3])); this.s.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: '#032019', fog: false }))); }
    // pommes de terre, saucisson, bocal de cornichons
    const lam = (c, o) => new T.MeshLambertMaterial({ color: c, ...o });
    const add = (m, x, y, z, par = g) => { m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; par.add(m); return m; };
    const spud = (x, z, s, c = '#E8C27A') => { const ge = new T.SphereGeometry(1, 18, 14), p = ge.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .09 * Math.sin(p.getX(i) * 5 + x) * Math.cos(p.getZ(i) * 4 + z); p.setXYZ(i, p.getX(i) * 1.3 * k, p.getY(i) * .85 * k, p.getZ(i) * k); } ge.computeVertexNormals(); const m = add(new T.Mesh(ge, lam(c)), x, s * .8, z); m.scale.setScalar(s); m.rotation.y = x * 2; return m; };
    spud(-10.5, -4, 1.5); spud(-8.3, -6.2, 1.2, '#DDB368'); spud(-12.6, -1.4, 1.05, '#EFCD8B'); spud(9, -6.6, 1.1, '#EFCD8B');
    const sau = cv(256, 256, (x, w) => { x.fillStyle = '#C93F4E'; x.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) { x.fillStyle = pick(['#F7C9CC', '#FFE7E3', '#E98A93']); x.beginPath(); x.ellipse(rnd(w), rnd(w), rnd(4, 13), rnd(3, 9), rnd(3), 0, 7); x.fill(); } });
    const slice = (x, y, z, rx, rz, s = 1) => { const m = add(new T.Mesh(new T.CylinderGeometry(1.5, 1.5, .26, 32), [lam('#8E2B33'), lam('#fff', { map: sau }), lam('#fff', { map: sau })]), x, y, z); m.rotation.set(rx, 0, rz); m.scale.setScalar(s); };
    slice(10.4, .15, -2.8, 0, 0); slice(11.6, .42, -3.6, .1, -.12); slice(12.4, 1.4, -5, 1.15, .3);
    const jar = new T.Group(); jar.position.set(10.6, 0, -8.6); g.add(jar);
    for (let i = 0; i < 12; i++) { const m = add(new T.Mesh(new T.CapsuleGeometry(.36, 1.5, 4, 10), lam(i % 3 ? '#6E9B34' : '#587F27')), Math.cos(i * 1.1) * .95, 1.3 + (i % 4) * .85, Math.sin(i * 1.1) * .95, jar); m.rotation.set(rnd(-.5, .5), 0, rnd(-.5, .5)); }
    add(new T.Mesh(new T.CylinderGeometry(1.9, 1.9, 5.2, 28, 1, true), lam('#d8ffe9', { transparent: true, opacity: .24, side: T.DoubleSide, depthWrite: false })), 0, 2.6, 0, jar).castShadow = false;
    add(new T.Mesh(new T.CylinderGeometry(2, 2, .7, 28), lam(PAL.tomate)), 0, 5.4, 0, jar);
    this.meule = new Meule(); this.s.add(this.meule.root);
  },

  fx() {
    const N = 320; this.conf = new T.InstancedMesh(new T.PlaneGeometry(.16, .24), new T.MeshBasicMaterial({ side: T.DoubleSide }), N); this.conf.frustumCulled = false; this.s.add(this.conf);
    this.cfd = Array.from({ length: N }, () => ({ on: false })); const cs = [PAL.tomate, PAL.beurre, PAL.rose, '#6E9B34', '#fff', '#2B5BFF'].map(c => new T.Color(c)); const hid = new T.Matrix4().makeScale(0, 0, 0);
    for (let i = 0; i < N; i++) { this.conf.setMatrixAt(i, hid); this.conf.setColorAt(i, cs[i % cs.length]); }
    this._d = new T.Object3D(); this._hid = hid; this.tom = []; this._ci = 0;
  },
  confetti(n = 160, x = 0, y = 7, z = 1, sx = 9) { for (let i = 0; i < n; i++) { const c = this.cfd[this._ci++ % this.cfd.length]; Object.assign(c, { on: true, x: x + rnd(-sx, sx), y: y + rnd(0, 5), z: z + rnd(-3, 4), vx: rnd(-1, 1), vy: rnd(-1, 1), vz: rnd(-.5, .5), r: rnd(6), w: rnd(-7, 7), life: 6 }); } },
  burst(x, y, z, n = 40, v = 6) { for (let i = 0; i < n; i++) { const c = this.cfd[this._ci++ % this.cfd.length], a = rnd(6.28), b = rnd(.2, 1.4); Object.assign(c, { on: true, x, y, z, vx: Math.cos(a) * Math.cos(b) * v, vy: Math.sin(b) * v * 1.3, vz: Math.sin(a) * Math.cos(b) * v, r: rnd(6), w: rnd(-12, 12), life: 3 }); } },
  /** Un joueur lance une tomate, un cornichon ou une fleur sur quelqu'un. */
  lance(kind, from, to, cb) {
    this._tg ||= new T.SphereGeometry(.2, 12, 10); this._cg ||= new T.CapsuleGeometry(.1, .3, 4, 8);
    const m = new T.Mesh(kind === 'cornichon' ? this._cg : this._tg, new T.MeshLambertMaterial({ color: kind === 'cornichon' ? '#6E9B34' : PAL.tomate })); this.s.add(m);
    this.tom.push({ m, t: 0, a: from, to, cb, kind });
  },

  view(name) { // plans de caméra du plateau
    const v = { centre: [[0, 3.7, 14.6], [0, 2.75, 0], 38], question: [[0, 3.6, 14.6], [0, 2.85, 0], 38], joueurs: [[0, 2.7, 10.2], [0, 1.35, 1], 40], hote: [[0, 3.7, 9.5], [0, 3.6, -4], 38], large: [[-3, 7.5, 18], [0, 2.4, 0], 40] }[name];
    this.cam(...v);
  },
  cam(p, l, f = 38, lam = 3) { this.gp.set(...p); this.gl.set(...l); this.gf = f; this.lam = lam; this.focus = null; },
  cut() { this.cp.copy(this.gp); this.cl.copy(this.gl); this.c.fov = this.gf; this.fovFix(); },
  close(ch, d = 4.2) { this.focus = null; this.gp.set(ch.pos.x + .3, 1.9 + ch.pos.y, ch.pos.z + d); this.gl.set(ch.pos.x, 1.45 + ch.pos.y, ch.pos.z); this.gf = 36; this.lam = 5; },

  add(p) { const c = new Perso(p); this.chars.set(p.id, c); this.s.add(c.root); return c; },
  remove(id) { const c = this.chars.get(id); if (c) { c.dispose(); this.chars.delete(id); } },
  /** Aligne les joueurs devant la table. */
  row(ids, { z = 2.2, w = 12.4, y = 0, walk = true, state = 'idle' } = {}) {
    const n = ids.length, two = n > 9;
    ids.forEach((id, i) => { const c = this.chars.get(id); if (!c) return; const gap = Math.min(1.55, w / Math.max(1, n - 1)); const x = (i - (n - 1) / 2) * gap, zz = z + (two ? (i % 2 ? -.55 : .35) : 0); c.free = false; c.floor = 0; c.spin = 0; c.root.visible = true; c.lockHead = true; c.pos.y = Math.max(0, c.pos.y); if (walk) c.go(x, zz, 6, state); else c.place(x, zz).set(state).face(0); });
  },

  frame(dt, real) {
    const now = clock.t;
    const ns = Math.max(1, Math.ceil(dt / .034)); for (let i = 0; i < ns; i++) for (const u of [...this.updaters]) if (this.updaters.has(u)) u(dt / ns);
    for (const c of this.chars.values()) c.update(dt);
    this.meule.update(dt);
    this.bulbs.forEach((b, i) => { const on = this.party ? ((i + Math.floor(now * 8)) % 3 === 0) : true; b.material.color.set(on ? (this.party ? COLORS[i % 12].c : PAL.beurre) : '#7a5a1e'); });
    // confettis
    let any = false; const d = this._d; this.cfd.forEach((c, i) => { if (!c.on) return; any = true; c.life -= dt; c.vy -= 5 * dt; c.vy = Math.max(c.vy, -2.2); c.vx *= .985; c.vz *= .985; c.x += (c.vx + Math.sin(now * 3 + i) * .5) * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.r += c.w * dt; if (c.life <= 0 || c.y < 0) { c.on = false; this.conf.setMatrixAt(i, this._hid); return; } d.position.set(c.x, c.y, c.z); d.rotation.set(c.r, c.r * .7, i); d.updateMatrix(); this.conf.setMatrixAt(i, d.matrix); });
    if (any) this.conf.instanceMatrix.needsUpdate = true;
    this.tom = this.tom.filter(o => { o.t += dt * 1.7; const b = o.to(); const k = o.t, a = o.a; o.m.position.set(a.x + (b.x - a.x) * k, a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 2.2, a.z + (b.z - a.z) * k); o.m.rotation.x += dt * 9; if (k < 1) return true; this.s.remove(o.m); o.m.material.dispose(); o.cb && o.cb(); return false; });
    // caméra
    const lam = this.lam; for (const q of ['x', 'y', 'z']) { this.cp[q] = damp(this.cp[q], this.gp[q], lam, real); this.cl[q] = damp(this.cl[q], this.gl[q], lam, real); }
    if (Math.abs(this._f - this.gf) > .01 || !this._f) { this._f = this._f ? damp(this._f, this.gf, lam, real) : this.gf; const g = this.gf; this.gf = this._f; this.fovFix(); this.gf = g; }
    this.shake = Math.max(0, this.shake - real * 1.8); const sh = this.shake * this.shake * .5;
    this.c.position.copy(this.cp); this.c.position.x += rnd(-sh, sh); this.c.position.y += rnd(-sh, sh); this.c.lookAt(this.cl);
    if (!this.noRender) this.r.render(this.s, this.c);
    this.perf(real);
  },
  perf(real) { // baisse la qualité toute seule si le PC rame
    this._n = (this._n || 0) + 1; this._a = (this._a || 0) + real; if (this._a < 3) return; const fps = this._n / this._a; this._n = this._a = 0; this.fps = fps;
    if (document.hidden || this.lockQ) return; if (fps < 38 && this.q > .5) { this.q = this.q > .8 ? .75 : .5; if (this.q <= .5) this.sun.castShadow = false; this.size(); }
  },
  /** Position écran (en %) d'un point 3D */
  project(x, y, z) { const v = (this._v ||= new T.Vector3()).set(x, y, z).project(this.c); return { x: (v.x + 1) * 50, y: (1 - v.y) * 50, ok: v.z < 1 }; }
};
