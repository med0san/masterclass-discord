/* La Gazette de la raclette : une vraie une de journal, à garder. */
import { clock, esc, pick, list, de } from './clock.js';
import { show } from './show.js';
import { COLORS, PAL } from '../shared/palette.js';
import { stroke } from '../shared/draw.js';
const load = u => new Promise(r => { if (!u) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; });
const F = 'Bricolage Grotesque Variable', S = 'Shrikhand';
function wrap(x, t, w) { const o = []; let l = ''; for (const m of t.split(' ')) { const n = l ? l + ' ' + m : m; if (x.measureText(n).width > w && l) { o.push(l); l = m; } else l = n; } if (l) o.push(l); return o; }
export async function gazette(trophies) {
  const W = 1200, H = 1700, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), P = show.players.filter(p => p.ready && (p.on || p.bot || p.score > 0)).sort((a, b) => b.score - a.score), im = new Map(); for (const p of P) im.set(p.id, await load(p.av));
  const face = (p, X, Y, r) => { x.save(); x.beginPath(); x.arc(X, Y, r + r * .11, 0, 7); x.fillStyle = COLORS[p.color].c; x.fill(); x.beginPath(); x.arc(X, Y, r, 0, 7); x.clip(); const i = im.get(p.id); if (i) x.drawImage(i, X - r, Y - r, r * 2, r * 2); else { x.fillStyle = PAL.creme; x.fill(); x.fillStyle = PAL.encre; x.font = `800 ${r}px "${F}"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p.name[0], X, Y); } x.restore(); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; };
  const T = (t, X, Y, f, col = PAL.encre, al = 'left') => { x.font = f; x.fillStyle = col; x.textAlign = al; x.fillText(t, X, Y); x.textAlign = 'left'; };
  x.fillStyle = PAL.roseP; x.fillRect(0, 0, W, H); x.fillStyle = PAL.vert; x.fillRect(0, 0, W, 210); // fromage qui coule sous le titre
  x.fillStyle = '#FFC73A'; x.beginPath(); x.moveTo(0, 196); x.lineTo(W, 196); let X = W; const dr = [54, 24, 86, 34, 60, 20, 100, 40, 26, 70, 30, 48]; dr.forEach((h, i) => { const w = W / dr.length; x.quadraticCurveTo(X, 214 + h, X - w / 2, 214 + h); x.quadraticCurveTo(X - w, 214 + h, X - w, 216); X -= w; }); x.closePath(); x.fill();
  T('La Gazette de la raclette', 60, 128, `83px "${S}"`, PAL.beurre); T(new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), W - 60, 180, `600 26px "${F}"`, '#fff', 'right');
  const w = P[0], n = P.length; let y = 420; const cheat = trophies.find(t => t.k === 'parjure'); const titre = `${w.name} écrase ${n > 2 ? 'toute la table' : 'la concurrence'}`; x.font = `100px "${S}"`; let fs = 100; while (wrap(x, titre, 700).length > 2 && fs > 50) { fs -= 6; x.font = `${fs}px "${S}"`; } wrap(x, titre, 700).forEach(l => { T(l, 60, y, `${fs}px "${S}"`); y += fs * 1.02; });
  const ch = `Avec ${Math.round(w.score).toLocaleString('fr-FR')} points, ${w.name} repart avec la couronne${P[1] ? `, devant ${P[1].name}${P[2] ? ` et ${P[2].name}` : ''}` : ''}.${cheat ? ` ${cheat.p.name}, qui avait juré de partager, a refusé de répondre à nos questions.` : ' Les perdants accusent le fromage.'}`; x.font = `500 32px "${F}"`; wrap(x, ch, 680).forEach(l => { T(l, 60, y, `500 32px "${F}"`); y += 42; });
  face(w, 950, 480, 170);
  // classement
  let cy = Math.max(y + 40, 740); T('Le classement', 60, cy, `50px "${S}"`, PAL.vert); cy += 24; P.slice(0, 12).forEach((p, i) => { const col = i % 2, X0 = 60 + col * 270, Y0 = cy + 46 + Math.floor(i / 2) * 74; face(p, X0 + 26, Y0, 24); T(`${i + 1}. ${p.name}`, X0 + 64, Y0 - 2, `800 26px "${F}"`); T(`${Math.round(p.score).toLocaleString('fr-FR')} pts`, X0 + 64, Y0 + 25, `500 21px "${F}"`, PAL.vert); });
  T('Les trophées', 630, cy - 24, `50px "${S}"`, PAL.vert); let ty = cy + 40; trophies.slice(0, 6).forEach(t => { face(t.p, 660, ty, 26); T(t.n, 704, ty - 2, `800 27px "${F}"`); T(`${t.p.name}, ${t.d}`, 704, ty + 26, `500 21px "${F}"`, PAL.vert); ty += 74; });
  let by = Math.max(ty, cy + 46 + Math.ceil(Math.min(12, n) / 2) * 74) + 40;
  const qs = show.log.filter(l => l.t === 'vanne' && l.n > 0).sort((a, b) => b.n - a.n); const seen = new Set(), best = qs.filter(q => !seen.has(q.id) && seen.add(q.id)).slice(0, 2);
  let qb = by; if (best.length) { T('Entendu à table', 60, by, `50px "${S}"`, PAL.vert); let qy = by + 50; for (const q of best) { x.font = `500 25px "${F}"`; wrap(x, q.q.replace(/_+/g, '…'), 500).slice(0, 2).forEach(l => { T(l, 60, qy, `500 25px "${F}"`); qy += 32; }); x.font = `800 33px "${F}"`; wrap(x, `« ${q.r} »`, 500).slice(0, 3).forEach(l => { T(l, 60, qy + 6, `800 33px "${F}"`, PAL.tomate); qy += 39; }); T(show.P(q.id)?.name || '', 60, qy + 6, `600 24px "${F}"`, PAL.vert); qy += 50; } qb = qy; }
  const ds = [...show.drawings].sort((a, b) => b.d.s.length - a.d.s.length).slice(0, 2); if (ds.length) { T('L’expo', 630, by, `50px "${S}"`, PAL.vert); ds.forEach((o, i) => { const X0 = 630 + i * 262, s = 240; x.fillStyle = '#fff'; x.fillRect(X0, by + 26, s, s); x.save(); x.beginPath(); x.rect(X0, by + 26, s, s); x.clip(); x.translate(X0, by + 26); o.d.s.forEach(q => stroke(x, q, s / 300)); x.restore(); T(`${o.w ? o.w[0].toUpperCase() + o.w.slice(1) : 'Faussaire'}`, X0, by + 26 + s + 32, `800 23px "${F}"`); T(show.P(o.id)?.name || '', X0, by + 26 + s + 60, `500 21px "${F}"`, PAL.vert); }); }
  const bot = Math.min(H, Math.max(qb, ds.length ? by + 390 : 0, by) + 50); if (bot < H) { const k = document.createElement('canvas'); k.width = W; k.height = Math.round(bot); k.getContext('2d').drawImage(c, 0, 0); return k; }
  return c;
}
