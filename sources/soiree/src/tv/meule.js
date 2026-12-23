/* Jean-Raclette, le présentateur : une meule de fromage avec une moustache en cornichons. */
import * as T from 'three';
import { PAL } from '../shared/palette.js';
import { damp, rnd } from './clock.js';

const lam = (c, o) => new T.MeshLambertMaterial({ color: c, ...o });
export class Meule {
  constructor() {
    const R = 2.6, r = this.root = new T.Group(), b = this.b = new T.Group(); r.add(b);
    const tx = (() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.fillStyle = '#FFD257'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 130; i++) { x.fillStyle = i % 2 ? 'rgba(255,238,170,.5)' : 'rgba(235,160,30,.25)'; x.beginPath(); x.ellipse(rnd(512), rnd(512), rnd(5, 34), rnd(3, 14), rnd(3), 0, 7); x.fill(); } for (let i = 0; i < 9; i++) { const a = rnd(6.28), q = rnd(120, 225); x.fillStyle = 'rgba(214,138,20,.6)'; x.beginPath(); x.ellipse(256 + Math.cos(a) * q, 256 + Math.sin(a) * q, rnd(5, 13), rnd(4, 9), a, 0, 7); x.fill(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
    const add = (g, m, x = 0, y = 0, z = 0, p = b) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); q.castShadow = true; p.add(q); return q; };
    const cyl = new T.CylinderGeometry(R, R, 1, 56); cyl.rotateX(Math.PI / 2); add(cyl, [lam('#D9812B'), lam('#fff', { map: tx }), lam('#E9A13B')]);
    const rim = add(new T.TorusGeometry(R, .15, 10, 56), lam('#C56F22'), 0, 0, .46);
    const cheese = lam('#FFC73A'); this.drips = [];
    for (const [a, l] of [[-2.35, .5], [-2.05, .95], [-1.8, .55], [-1.45, .8], [-1.2, 1.15], [-.95, .5], [-.7, .75]]) { const g = new T.CapsuleGeometry(.17, 1, 4, 12); g.translate(0, -.5, 0); const d = add(g, cheese, Math.cos(a) * (R - .05), Math.sin(a) * (R - .05), .38); this.drips.push({ d, l, p: rnd(6) }); }
    // yeux
    const wh = new T.MeshLambertMaterial({ color: '#fff' }), bk = new T.MeshBasicMaterial({ color: '#1c1206' }); this.eyes = [];
    for (const s of [-1, 1]) { const e = new T.Group(); e.position.set(s * .78, .72, .52); b.add(e); const w = add(new T.SphereGeometry(.52, 24, 18), wh, 0, 0, 0, e); w.scale.z = .55; const pu = add(new T.SphereGeometry(.2, 16, 12), bk, 0, 0, .27, e); pu.scale.z = .35; const gl = add(new T.SphereGeometry(.06, 8, 6), new T.MeshBasicMaterial({ color: '#fff' }), .07, .08, .345, e);
      const lid = add(new T.SphereGeometry(.56, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), lam('#F2B52E'), 0, 0, 0, e); lid.scale.z = .62; this.eyes.push({ e, pu, gl, lid, s }); }
    const nose = add(new T.SphereGeometry(.42, 18, 14), lam('#E3B768'), 0, .12, .72); nose.scale.set(1.05, .85, .9);
    // moustache : deux cornichons
    this.st = []; for (const s of [-1, 1]) { const g = new T.CapsuleGeometry(.25, 1.15, 8, 16, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = 1 + .11 * Math.sin(y * 13 + Math.atan2(p.getZ(i), p.getX(i)) * 3) - Math.max(0, y) * .22; p.setXYZ(i, p.getX(i) * k - s * y * y * .2, y, p.getZ(i) * k); } g.translate(0, .72, 0); g.computeVertexNormals(); const j = new T.Group(); j.position.set(s * .12, -.38, .74); b.add(j); add(g, lam('#5F8F2B'), 0, 0, 0, j); this.st.push({ j, s }); }
    this.mouth = add(new T.SphereGeometry(.5, 20, 14), new T.MeshBasicMaterial({ color: '#5a1712' }), 0, -1.12, .42); this.tongue = add(new T.SphereGeometry(.3, 14, 10), lam('#FF8FA3'), 0, -1.32, .5);
    // bonnet de ski
    const hat = this.hat = new T.Group(); hat.position.set(.35, 2.32, 0); hat.rotation.z = -.16; b.add(hat);
    const dome = add(new T.SphereGeometry(1.15, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2), lam(PAL.tomate), 0, 0, 0, hat); dome.scale.set(1, 1.05, .8); const band = add(new T.TorusGeometry(1.12, .22, 10, 30), lam(PAL.creme), 0, .02, 0, hat); band.rotation.x = Math.PI / 2; band.scale.y = .82; add(new T.SphereGeometry(.36, 14, 10), lam(PAL.creme), 0, 1.4, 0, hat);
    // dos : la croûte
    const back = add(new T.CircleGeometry(R - .05, 48), lam('#C56F22'), 0, 0, -.51); back.rotation.y = Math.PI;
    this.t = 0; this.x = this.gx = 0; this.y = this.gy = 3.1; this.s = this.gs = 1; this.z = this.gz = -4.5; this.talk = 0; this.open = 0; this.m = 'normal'; this.a = { up: .15, lid: .15, sq: 0 }; this.lx = this.ly = 0; this.glx = this.gly = 0; this.turn = this.gturn = 0; this.blink = 2; this.root.position.set(0, 3.1, -4.5);
  }
  mood(m) { this.m = m; }
  look(x, y) { this.glx = x; this.gly = y; }
  go(where) { const v = { centre: [0, 3.1, -4.5, 1], cote: [-6.6, 4.5, -4.5, .78], haut: [0, 26, -14, .9], bas: [-7.4, 2.1, -3, .7], course: [0, 4.2, -17, 1.55], salon: [4.6, 4.1, -4.5, 1.1] }[where]; [this.gx, this.gy, this.gz, this.gs] = v; this.where = where; }
  update(dt) {
    this.t += dt; const t = this.t, M = { normal: [.12, .12], content: [.62, .02], triste: [-.75, .45], choc: [1.15, -.35], louche: [.05, .62], fache: [-.4, .5] }[this.m] || [.12, .12];
    for (const k of ['x', 'y', 'z', 's']) this[k] = damp(this[k], this['g' + k], 4, dt);
    this.a.up = damp(this.a.up, M[0], 9, dt); this.a.lid = damp(this.a.lid, M[1], 9, dt); this.lx = damp(this.lx, this.glx, 7, dt); this.ly = damp(this.ly, this.gly, 7, dt); this.turn = damp(this.turn, this.gturn, this.turnSpeed || 13, dt);
    const talk = this.talk > 0 ? .35 + .65 * Math.abs(Math.sin(t * 17) * Math.sin(t * 7.3)) : 0; this.talk = Math.max(0, this.talk - dt); this.open = damp(this.open, this.m === 'choc' ? 1 : talk, 24, dt);
    this.root.position.set(this.x, this.y + Math.sin(t * 1.5) * .07, this.z); this.root.scale.setScalar(this.s); this.b.rotation.set(0, this.turn + Math.sin(t * .8) * .06, Math.sin(t * 1.1) * .025 + this.open * .02 * Math.sin(t * 11));
    this.st.forEach(({ j, s }) => { j.rotation.z = -s * (Math.PI / 2 - this.a.up - Math.sin(t * 2 + s) * .03 - this.open * .16); });
    this.blink -= dt; const bl = this.blink < .13 ? 1 : 0; if (this.blink < 0) this.blink = rnd(1.5, 4.5);
    this.eyes.forEach(({ pu, gl, lid }) => { pu.position.x = this.lx * .2; pu.position.y = this.ly * .2; gl.position.x = pu.position.x + .07; gl.position.y = pu.position.y + .08; lid.rotation.x = bl ? 1.45 : -.35 + this.a.lid * 1.5; });
    this.mouth.scale.set(.9 + this.open * .1, .1 + this.open * .75, .4); this.tongue.scale.set(.9, .2 + this.open * .7, .5); this.tongue.visible = this.open > .2;
    this.drips.forEach(({ d, l, p }) => { d.scale.y = l * (.75 + .3 * Math.sin(t * .6 + p)); });
  }
}
