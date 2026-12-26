/* Talkie : la voix part en direct, en petits paquets de 8 kHz (le son des vrais talkies).
   Pas de format audio à négocier : ça marche pareil entre iPhone et Android. */
let ctx = null, flux = null, noeud = null, source = null, tete = 0, repos = 0;
const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} }; // iPhone : le son passe même en mode silencieux
session('playback');
export function contexte() { if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); } if (ctx.state !== 'running') ctx.resume().catch(() => {}); return ctx; }
const MU = 255, enc = x => { const s = x < 0 ? 0x80 : 0, m = Math.log1p(MU * Math.min(1, Math.abs(x))) / Math.log1p(MU); return s | Math.round(m * 127); }, dec = b => { const m = (b & 127) / 127, v = Math.expm1(m * Math.log1p(MU)) / MU; return b & 0x80 ? -v : v; };
export async function parler(envoi) {
  const c = contexte(); if (!c) throw new Error('audio'); clearTimeout(repos); session('play-and-record'); if (!flux) flux = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
  taire(true); source = c.createMediaStreamSource(flux); noeud = c.createScriptProcessor(2048, 1, 1); const pas = c.sampleRate / 8000; let pos = 0, reste = [], bas = 0; const a = 1 - Math.exp(-2 * Math.PI * 3300 / c.sampleRate);
  noeud.onaudioprocess = e => {
    const d = e.inputBuffer.getChannelData(0); e.outputBuffer.getChannelData(0).fill(0); let i = 0; for (; i < d.length; i++) { bas += a * (d[i] - bas); if (i >= pos) { reste.push(enc(Math.max(-1, Math.min(1, bas * 1.6)))); pos += pas; } } pos -= d.length;
    while (reste.length >= 2000) envoi(btoa(String.fromCharCode(...reste.splice(0, 2000)))); noeud.vider = () => { if (reste.length > 200) envoi(btoa(String.fromCharCode(...reste))); reste = []; };
  };
  source.connect(noeud); noeud.connect(c.destination);
}
export function taire(garder) { if (noeud) { if (noeud.vider) noeud.vider(); noeud.onaudioprocess = null; noeud.disconnect(); noeud = null; } if (source) { source.disconnect(); source = null; } const couper = () => { if (flux) flux.getTracks().forEach(t => t.stop()); flux = null; session('playback'); }; clearTimeout(repos); if (!garder) couper(); else repos = setTimeout(() => { if (!noeud) couper(); }, 15000); }
export function entendre(b64) {
  const c = contexte(); if (!c) return; const s = atob(b64), n = s.length, b = c.createBuffer(1, n, 8000), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = dec(s.charCodeAt(i));
  const x = c.createBufferSource(); x.buffer = b; x.connect(c.destination); if (tete < c.currentTime + .02) tete = c.currentTime + .18; x.start(tete); tete += n / 8000; if (tete > c.currentTime + 3) tete = c.currentTime + .2;
}
/* signaux sonores du jeu : [fréquence, début, durée] */
const SONS = { contact: [[880, 0, .1], [880, .16, .1], [880, .32, .1], [1175, .5, .22]], danger: [[330, 0, .22], [262, .26, .34]], releve: [[660, 0, .09], [990, .12, .16]], ok: [[660, 0, .08], [880, .1, .12]], rate: [[392, 0, .12], [330, .14, .18]], objectif: [[587, 0, .1], [784, .12, .1], [587, .24, .1]], sortie: [[523, 0, .12], [659, .14, .12], [784, .28, .24]], go: [[440, 0, .12], [440, .2, .12], [880, .4, .35]], depart: [[440, 0, .15], [660, .2, .25]], capture: [[784, 0, .1], [523, .14, .3]], pris: [[523, 0, .16], [392, .2, .16], [262, .4, .45]], gagne: [[523, 0, .12], [659, .13, .12], [784, .26, .12], [1047, .39, .4]], fin: [[523, 0, .2], [784, .24, .2], [1047, .48, .5]], zone: [[494, 0, .12], [415, .14, .2]], urgence: [[988, 0, .25], [740, .3, .25], [988, .6, .25], [740, .9, .25]] };
export function biper(k, fort = 1) { const c = contexte(); if (!c || c.state !== 'running') return; for (const [f, t, d] of SONS[k] || SONS.ok) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, c.currentTime + t); g.gain.linearRampToValueAtTime(.32 * fort, c.currentTime + t + .012); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + t + d); o.connect(g).connect(c.destination); o.start(c.currentTime + t); o.stop(c.currentTime + t + d + .02); } }
