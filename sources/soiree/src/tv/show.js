/* Le chef d'orchestre : joueurs, questions aux téléphones, points, coups bas, réactions. */
import { clock, pick, shuffle, clamp, esc, rnd, int } from './clock.js';
import { world } from './scene.js';
import { ui } from './ui.js';
import { net } from './net.js';
import { sfx } from './audio.js';
import { say } from './voice.js';
import { bots } from './bots.js';

export const CURSES = {
  envers: { n: 'Monde à l’envers', d: 'Son téléphone s’affiche la tête en bas' },
  savon: { n: 'Doigts gras', d: 'Ses boutons glissent partout' },
  brume: { n: 'Vapeur de fromage', d: 'Son écran s’embue sans arrêt' },
  miroir: { n: 'Commandes inversées', d: 'Gauche devient droite, haut devient bas' },
  clavier: { n: 'Clavier fondu', d: 'Une lettre sur six se transforme' },
  pinceau: { n: 'Gros pinceau', d: 'Il dessine avec un énorme pinceau' }
};
let seq = 1;
export const show = {
  players: [], log: [], stat: {}, drawings: [], cur: null, vip: null, phase: 'lobby', opts: { voice: true },
  P(id) { return this.players.find(p => p.id === id); },
  here() { return this.players.filter(p => (p.on || p.bot) && p.ready); },
  /** Compte une statistique pour les trophées */
  st(p, k, n = 1) { const s = this.stat[p.id] ||= {}; s[k] = (s[k] || 0) + n; },

  /* ---------- arrivée des téléphones ---------- */
  onIn(id) { let p = this.P(id); if (!p) { p = { id, name: '', color: this.freeColor(), av: null, score: 0, on: true, bot: false, ready: false, dossier: {}, in: {}, ev: [] }; this.players.push(p); } p.on = true; this.elect(); if (p.ready) this.resend(p); else net.send(id, { k: 'who', color: p.color }); this.onChange && this.onChange(); },
  onOut(id) { const p = this.P(id); if (!p) return; p.on = false; p.in = {}; this.elect(); if (!p.ready) this.players = this.players.filter(q => q !== p); this.check(); this.onChange && this.onChange(); },
  freeColor() { const u = new Set(this.players.map(p => p.color)); for (let i = 0; i < 12; i++) if (!u.has(i)) return i; return int(0, 11); },
  elect() { const v = this.P(this.vip); if (!v || !v.on || !v.ready) { const n = this.players.find(p => p.on && p.ready && !p.bot); this.vip = n ? n.id : null; if (n) this.resend(n); } },
  msg(id, d) {
    const p = this.P(id); if (!p || !d) return;
    if (d.k === 'hi') {
      let neuf = !p.ready; let nm = String(d.name || '').replace(/\s+/g, ' ').trim().slice(0, 12) || 'Joueur'; const old = neuf && this.players.find(q => q !== p && q.ready && !q.on && !q.bot && q.name.toLowerCase() === nm.toLowerCase()); if (old) { p.score = old.score; p.gain = old.gain; p.dossier = old.dossier; p.dq = old.dq; p.color = old.color; if (this.stat[old.id]) { this.stat[p.id] = this.stat[old.id]; delete this.stat[old.id]; } for (const l of this.log) { if (l.id === old.id) l.id = p.id; if (l.v === old.id) l.v = p.id; } for (const o of this.drawings) if (o.id === old.id) o.id = p.id; this.kick(old.id); p.back = true; } const taken = n => this.players.some(q => q !== p && q.ready && q.name.toLowerCase() === n.toLowerCase()); if (taken(nm)) { let i = 2; while (taken(nm + ' ' + i)) i++; nm += ' ' + i; }
      p.name = nm; if (typeof d.av === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d.av) && d.av.length < 90000) p.av = d.av;
      p.ready = true; if (neuf) this.arrive(p); else { const c = world.chars.get(id); if (c) c.setAvatar(p.av); ui.tag(p); } this.elect(); this.resend(p); this.onChange && this.onChange();
    }
    else if (d.k === 'x') { if (typeof d.x === 'number') p.in.x = clamp(d.x, -1, 1); if (typeof d.y === 'number') p.in.y = clamp(d.y, -1, 1); if ('h' in d) p.in.h = !!d.h; if (typeof d.sc === 'number' && isFinite(d.sc)) { p.live = d.sc; } if (typeof d.ax === 'number' && typeof d.ay === 'number') p.aim = { x: clamp(d.ax, 0, 1), y: clamp(d.ay, 0, 1) }; if (d.tap) p.ev.push(d.tap); }
    else if (d.k === 'a') this.answer(p, d.n, d.v); else if (d.k === 'dr') { if (this.cur && this.cur.n === d.n) this.cur.draft.set(p.id, d.v); }
    else if (d.k === 're') this.react(p, d.e); else if (d.k === 'dos') { for (const q in (d.v || {})) { if (p.dq && p.dqi && !p.dqi.includes(q)) continue; const v = String(d.v[q] || '').trim().slice(0, 90); if (v) p.dossier[q] = v; else delete p.dossier[q]; } this.onChange && this.onChange(); }
    else if (d.k === 'vip' && id === this.vip) this.onVip && this.onVip(d.a, d.v);
  },
  arrive(p) {
    const c = world.add(p); ui.tag(p); if (!p.score && !p.back && this.phase !== 'lobby') { const s = this.here().filter(q => q !== p).map(q => q.score); p.score = s.length ? Math.min(...s) : 0; }
    if (this.phase === 'jeu') { c.place(0, 2); c.root.visible = false; return; } c.pos.set(rnd(-4, 4), 9, 2); c.set('fall'); sfx.chute(); setTimeout(() => sfx.boing(), 800); setTimeout(() => { if (this.phase !== 'jeu') this.line(); }, 900);
  },
  line(o) { world.row(this.players.filter(p => p.ready).map(p => p.id), o); },
  kick(id) { net.kick(id); this.players = this.players.filter(p => p.id !== id); world.remove(id); ui.untag(id); this.elect(); this.check(); this.onChange && this.onChange(); },

  /* ---------- écrans des téléphones ---------- */
  /** Envoie un écran à un joueur. `end` est une heure du jeu (clock.t). */
  ui(p, d) { p.ui = d; this.resend(p); },
  uiAll(d, l = this.players) { for (const p of l) this.ui(p, typeof d === 'function' ? d(p) : d); },
  resend(p) {
    if (!p.ready) return; const d = p.ui || { s: 'wait', title: 'Regarde la télé' }, m = { k: 'ui', d: { ...d, left: d.end ? Math.max(0, d.end - clock.t) : undefined }, me: { n: p.name, c: p.color, s: Math.round(p.score), r: this.rank(p), vip: p.id === this.vip, cur: p.curse || null, ph: this.phase } };
    if (p.bot) bots.react(p, d); else net.send(p.id, m);
  },
  rank(p) { return 1 + this.players.filter(q => q.ready && q.score > p.score).length; },
  wait(l = this.players, title = 'Regarde la télé', sub = '') { for (const p of l) this.ui(p, { s: 'wait', title, sub, react: true }); },

  /** Pose une question à plusieurs joueurs. mk(p) donne l'écran. Renvoie Map(id → réponse). */
  ask(l, mk, { time = 30, onAns, early = true, minimum = 0 } = {}) {
    l = l.filter(p => this.players.includes(p)); const n = ++seq, end = clock.t + time;
    return new Promise(ok => {
      const c = this.cur = { n, l, res: new Map(), draft: new Map(), ok, onAns, early, t0: clock.t, minimum };
      ui.timer(end, time); for (const p of l) this.ui(p, { ...mk(p), n, end });
      const tick = () => { if (this.cur !== c) return; if (clock.t >= end) return this.flush(); if (early && c.wantEnd && clock.t >= c.t0 + minimum) return this.close(); requestAnimationFrame(tick); }; requestAnimationFrame(tick); this.check();
    });
  },
  answer(p, n, v) { const c = this.cur; if (!c || c.n !== n || !c.l.includes(p) || c.res.has(p.id)) return; c.res.set(p.id, v); const done = { s: 'wait', title: 'C’est envoyé', sub: 'Regarde la télé', react: true }; p.ui = done; if (!p.bot) this.resend(p); sfx.pop(); if (c.onAns) c.onAns(p, v); this.check(); },
  check() { const c = this.cur; if (!c) return; if (c.l.every(p => c.res.has(p.id) || !(p.on || p.bot) || !this.players.includes(p))) c.wantEnd = true; else c.wantEnd = false; },
  async flush() { const c = this.cur; if (!c || c.fl) return; c.fl = true; const miss = c.l.filter(p => !c.res.has(p.id) && p.on && !p.bot); if (miss.length) { net.send(miss.map(p => p.id), { k: 'flush', n: c.n }); await clock.sleep(.7, false); } if (this.cur !== c) return; for (const p of c.l) if (!c.res.has(p.id) && c.draft.has(p.id)) { c.res.set(p.id, c.draft.get(p.id)); } this.close(); },
  close() { const c = this.cur; if (!c) return; this.cur = null; ui.timer(0); for (const p of c.l) if (p.ui && p.ui.n === c.n) this.ui(p, { s: 'wait', title: 'Regarde la télé', react: true }); c.ok(c.res); },
  /** Le meneur passe l'étape en cours */
  skip() { try { speechSynthesis.cancel(); } catch (e) { } if (this.cur) this.flush(); else clock.skip(); },

  buzz(p, ms) { if (p.on && !p.bot) net.send(p.id, { k: 'buzz', ms }); },
  toast(p, txt) { if (p.on && !p.bot) net.send(p.id, { k: 'toast', txt }); },

  /* ---------- points ---------- */
  give(p, n) { p.score = Math.max(0, p.score + n); p.gain = (p.gain || 0) + n; },

  /* ---------- tomates, cornichons, applaudissements ---------- */
  react(p, e) {
    const now = performance.now(); if (now - (p.lastR || 0) < 260) return; p.lastR = now; const c = world.chars.get(p.id); if (!c || this.noReact) return;
    if (e.k === 'tomate' || e.k === 'cornichon') { const q = this.P(e.to), d = q && world.chars.get(q.id); if (!d || !d.root.visible) return; this.st(p, 'lance'); this.st(q, 'touche'); sfx.woosh();
      world.lance(e.k, { x: c.pos.x, y: c.pos.y + 1.6, z: c.pos.z + .3 }, () => ({ x: d.pos.x, y: d.pos.y + 1.7, z: d.pos.z + .2 }), () => { sfx.splat(); d.jump(2.4); d.cur.tilt = rnd(-.6, .6); d.cur.sq = .7; const q3 = world.project(d.pos.x, d.pos.y + 1.7, d.pos.z); this.splat(q3, e.k); if (!q.bot && q.on) net.send(q.id, { k: 'hit', e: e.k, by: p.name }); }); }
    else if (e.k === 'emo' && /^(😂|👏|😱|❤️|💀|🔥)$/u.test(e.v)) { ui.bulle(p.id, e.v, 1.4); }
  },
  splat(q, k) { const e = document.createElement('div'); e.className = 'splat ' + k; e.style.left = q.x + '%'; e.style.top = q.y + '%'; e.style.setProperty('--r', rnd(360) + 'deg'); document.querySelector('#labels').append(e); setTimeout(() => e.remove(), 1500); }
};
