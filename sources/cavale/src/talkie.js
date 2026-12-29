/* Talkie : la voix part en direct, en petits paquets de 8 kHz (le son des vrais talkies).
   Pas de format audio à négocier : ça marche pareil entre iPhone et Android. */
let ctx = null, flux = null, noeud = null, source = null, repos = 0, blocs = 0, bus = null; const files = new Map();
const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), pause = ms => new Promise(r => setTimeout(r, ms));
const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} }; // iPhone : le son passe même en mode silencieux
session('playback');
const neufCtx = () => { const A = window.AudioContext || window.webkitAudioContext; files.clear(); bus = null; return A ? new A() : null; };
export function contexte() { if (!ctx) ctx = neufCtx(); if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx; }
const MU = 255, enc = x => { const s = x < 0 ? 0x80 : 0, m = Math.log1p(MU * Math.min(1, Math.abs(x))) / Math.log1p(MU); return s | Math.round(m * 127); }, dec = b => { const m = (b & 127) / 127, v = Math.expm1(m * Math.log1p(MU)) / MU; return b & 0x80 ? -v : v; };
const vivant = () => !!flux && flux.getAudioTracks().some(t => t.readyState === 'live' && !(IOS && t.muted));
const reveiller = c => c.state === 'running' ? null : Promise.race([c.resume().catch(() => {}), pause(500)]); // iPhone : ouvrir le micro met souvent le son en veille
function debrancher() { if (noeud) { if (noeud.vider) noeud.vider(); noeud.onaudioprocess = null; noeud.disconnect(); noeud = null; } if (source) { source.disconnect(); source = null; } }
function brancher(c, envoi) {
  debrancher(); blocs = 0; source = c.createMediaStreamSource(flux); const n = noeud = c.createScriptProcessor(2048, 1, 1), pas = c.sampleRate / 8000, a = 1 - Math.exp(-2 * Math.PI * 3300 / c.sampleRate); let pos = 0, reste = [], bas = 0;
  n.vider = () => { if (reste.length > 200) envoi(btoa(String.fromCharCode(...reste))); reste = []; };
  n.onaudioprocess = e => {
    blocs++; const d = e.inputBuffer.getChannelData(0); e.outputBuffer.getChannelData(0).fill(0); let i = 0; for (; i < d.length; i++) { bas += a * (d[i] - bas); if (i >= pos) { reste.push(enc(Math.max(-1, Math.min(1, bas * 1.6)))); pos += pas; } } pos -= d.length;
    while (reste.length >= 2000) envoi(btoa(String.fromCharCode(...reste.splice(0, 2000))));
  };
  source.connect(n); n.connect(c.destination);
}
let tour = 0;
export async function parler(envoi) {
  const moi = ++tour, c = contexte(); if (!c) throw new Error('audio'); clearTimeout(repos); session('play-and-record');
  if (!vivant()) { if (flux) flux.getTracks().forEach(t => t.stop()); flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
  if (moi !== tour) return; flux.getAudioTracks().forEach(t => { t.enabled = true; }); await reveiller(c); if (moi !== tour) return; brancher(c, envoi);
  /* rien ne sort du micro : le moteur audio est resté bloqué (fréquent sur iPhone), on en reprend un neuf */
  setTimeout(async () => { if (moi !== tour || !noeud || blocs) return; const vieux = ctx; debrancher(); ctx = neufCtx(); if (vieux) vieux.close().catch(() => {}); await reveiller(ctx); if (moi === tour) brancher(ctx, envoi); }, 700);
}
/* garder : on lâche le bouton mais on reste sur la radio. Sur iPhone le micro reste ouvert (coupé), sinon Safari redemande l'autorisation à chaque fois */
export function taire(garder) {
  tour++; debrancher(); const couper = () => { if (flux) flux.getTracks().forEach(t => t.stop()); flux = null; session('playback'); }; clearTimeout(repos);
  if (!garder) return couper(); if (flux) flux.getAudioTracks().forEach(t => { t.enabled = false; }); if (!IOS) repos = setTimeout(() => { if (!noeud) couper(); }, 15000);
}
/* plusieurs voix à la fois : une file par personne, toutes mélangées */
export function entendre(b64, qui = '') {
  const c = contexte(); if (!c) return; const s = atob(b64), n = s.length, b = c.createBuffer(1, n, 8000), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = dec(s.charCodeAt(i));
  if (!bus) { bus = c.createDynamicsCompressor(); bus.connect(c.destination); } const x = c.createBufferSource(); x.buffer = b; x.connect(bus);
  let t = files.get(qui) || 0; if (t < c.currentTime + .02) t = c.currentTime + .18; x.start(t); t += n / 8000; files.set(qui, t > c.currentTime + 3 ? c.currentTime + .2 : t);
}
export const niveau = b64 => { const s = atob(b64); let m = 0; for (let i = 0; i < s.length; i += 4) m = Math.max(m, Math.abs(dec(s.charCodeAt(i)))); return m; };
/* signaux sonores du jeu : [fréquence, début, durée] */
const SONS = { contact: [[880, 0, .1], [880, .16, .1], [880, .32, .1], [1175, .5, .22]], danger: [[330, 0, .22], [262, .26, .34]], releve: [[660, 0, .09], [990, .12, .16]], ok: [[660, 0, .08], [880, .1, .12]], rate: [[392, 0, .12], [330, .14, .18]], objectif: [[587, 0, .1], [784, .12, .1], [587, .24, .1]], sortie: [[523, 0, .12], [659, .14, .12], [784, .28, .24]], go: [[440, 0, .12], [440, .2, .12], [880, .4, .35]], depart: [[440, 0, .15], [660, .2, .25]], capture: [[784, 0, .1], [523, .14, .3]], pris: [[523, 0, .16], [392, .2, .16], [262, .4, .45]], gagne: [[523, 0, .12], [659, .13, .12], [784, .26, .12], [1047, .39, .4]], fin: [[523, 0, .2], [784, .24, .2], [1047, .48, .5]], zone: [[494, 0, .12], [415, .14, .2]], urgence: [[988, 0, .25], [740, .3, .25], [988, .6, .25], [740, .9, .25]] };
export function biper(k, fort = 1) { const c = contexte(); if (!c || c.state !== 'running') return; for (const [f, t, d] of SONS[k] || SONS.ok) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, c.currentTime + t); g.gain.linearRampToValueAtTime(.32 * fort, c.currentTime + t + .012); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + d); o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + d + .02); } }
