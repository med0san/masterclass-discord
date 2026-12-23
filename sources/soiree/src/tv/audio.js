/* Tout le son est fabriqué ici : musique d'accordéon, bruitages. Aucun fichier audio. */
let ac, master, musicBus, sfxBus, rev, noiseBuf;
export const vol = { music: .55, sfx: .9 };
export function initAudio() {
  if (ac) { ac.resume(); return ac; }
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createDynamicsCompressor(); master.threshold.value = -14; master.ratio.value = 5; master.connect(ac.destination);
  musicBus = ac.createGain(); musicBus.gain.value = vol.music; musicBus.connect(master); sfxBus = ac.createGain(); sfxBus.gain.value = vol.sfx; sfxBus.connect(master);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  rev = ac.createConvolver(); const ir = ac.createBuffer(2, ac.sampleRate * 1.1, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); } rev.buffer = ir; const rg = ac.createGain(); rg.gain.value = .22; rev.connect(rg); rg.connect(master);
  return ac;
}
export function setVol(k, v) { vol[k] = v; const b = k === 'music' ? musicBus : sfxBus; if (b) b.gain.setTargetAtTime(v, ac.currentTime, .05); }
let duckN = 0;
export function duck(on) { if (!ac) return; duckN = Math.max(0, duckN + (on ? 1 : -1)); musicBus.gain.setTargetAtTime(vol.music * (duckN ? .32 : 1), ac.currentTime, .09); }
const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const hz = n => { const m = /^([a-g])(#|b)?(\d)$/.exec(n); return 440 * Math.pow(2, (NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (m[3] - 4) * 12 - 9) / 12); };
const env = (g, t, a, peak, d, sus = 0, r = .05) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(Math.max(.0008, sus || .0008), t + a + d); g.gain.linearRampToValueAtTime(0, t + a + d + r); };
function osc(type, f, t, dur, peak, bus, { a = .005, slide, det = 0, lp, wet } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur); o.detune.value = det; env(g, t, a, peak, dur);
  let n = o; if (lp) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = lp; o.connect(l); n = l; } n.connect(g); g.connect(bus); if (wet) g.connect(rev); o.start(t); o.stop(t + dur + a + .1);
}
function noise(t, dur, peak, bus, { type = 'bandpass', f = 2000, q = 1, to, a = .002, wet } = {}) {
  const s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const b = ac.createBiquadFilter(); b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, t); if (to) b.frequency.exponentialRampToValueAtTime(to, t + dur); const g = ac.createGain(); env(g, t, a, peak, dur); s.connect(b); b.connect(g); g.connect(bus); if (wet) g.connect(rev); s.start(t, Math.random() * .5); s.stop(t + dur + a + .1);
}
// accordéon : trois anches légèrement désaccordées
function accordion(f, t, dur, v) { const g = ac.createGain(), l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 2600; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .025); g.gain.setValueAtTime(v * .85, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur); for (const [d, k] of [[-13, .5], [0, .5], [12, .5]]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; const q = ac.createGain(); q.gain.value = k; o.connect(q); q.connect(l); o.start(t); o.stop(t + dur + .05); } l.connect(g); g.connect(musicBus); g.connect(rev); }
const CH = { C: ['c3', 'g2', 'e4', 'g4', 'c4'], G: ['g2', 'd3', 'd4', 'g4', 'b3'], F: ['f2', 'c3', 'f4', 'a4', 'c4'], Am: ['a2', 'e2', 'e4', 'a4', 'c4'], Dm: ['d3', 'a2', 'f4', 'a4', 'd4'], E: ['e2', 'b2', 'e4', 'g#4', 'b3'], Em: ['e2', 'b2', 'e4', 'g4', 'b3'] };
const SONGS = {
  lobby: { bpm: 112, ch: 'C C G G F C G C C C G G Dm Am G C', mel: ['e5 g5 e5 c5 d5 e5 c5 -', 'e5 g5 c6 b5 a5 g5 e5 -', 'd5 g5 d5 b4 c5 d5 b4 -', 'd5 f5 a5 g5 f5 e5 d5 -', 'a5 a5 g5 a5 c6 a5 g5 f5', 'g5 g5 f5 g5 c6 g5 e5 c5', 'd5 e5 f5 g5 a5 b5 d6 b5', 'c6 - g5 - c5 - - -', '- - - - - - - -', '- - - - g4 a4 b4 -', '- - - - - - - -', '- - - - d5 e5 f5 -', 'f5 - a5 - d5 - f5 -', 'e5 - a5 - c5 - e5 -', 'd5 c5 b4 a4 g4 a4 b4 d5', 'c5 - - - - - - -'], kit: 'polka' },
  pense: { bpm: 92, ch: 'Am Am Dm Dm Am Am E E', mel: ['a4 - c5 - e5 - c5 -', 'b4 - a4 - - - - -', 'd5 - f5 - a5 - f5 -', 'e5 - d5 - - - - -', 'c5 - b4 - a4 - e4 -', 'a4 - - - c5 - - -', 'b4 - g#4 - e4 - g#4 -', 'b4 - - - - - - -'], kit: 'tic', inst: 'pizz' },
  action: { bpm: 156, ch: 'Am Am Dm E Am Am Dm E F G Am Am F G E E', mel: ['a5 a5 e5 a5 b5 c6 b5 a5', 'e6 e6 c6 a5 b5 c6 a5 -', 'd6 d6 a5 d6 c6 b5 a5 f5', 'g#5 b5 e5 g#5 b5 d6 c6 b5', 'a5 a5 e5 a5 b5 c6 b5 a5', 'e6 e6 c6 a5 b5 c6 e6 -', 'f6 e6 d6 c6 b5 a5 g5 f5', 'e5 g#5 b5 d6 c6 b5 a5 g#5', 'a5 - f5 - a5 c6 a5 -', 'b5 - g5 - b5 d6 b5 -', 'c6 b5 a5 b5 c6 d6 c6 b5', 'a5 - e5 - a5 - - -', 'a5 - f5 - a5 c6 a5 -', 'b5 - g5 - b5 d6 b5 -', 'e6 d6 c6 b5 a5 g#5 f5 e5', 'e5 f5 g#5 a5 b5 c6 d6 e6'], kit: 'galop' },
  tension: { bpm: 74, ch: 'Am Am Dm E', mel: ['- - - - - - - -', '- - - - e5 - - -', '- - - - - - - -', '- - - - g#4 - - -'], kit: 'coeur', inst: 'pizz' },
  fete: { bpm: 128, ch: 'C F C G C F G C', mel: ['c6 c6 - g5 a5 g5 e5 g5', 'a5 a5 - f5 a5 c6 a5 f5', 'g5 g5 - e5 g5 c6 g5 e5', 'd5 e5 f5 a5 g5 f5 e5 d5', 'c6 c6 - g5 a5 g5 e5 g5', 'a5 c6 a5 f5 a5 c6 d6 c6', 'b5 b5 a5 b5 d6 b5 a5 b5', 'c6 - c6 - c6 - - -'], kit: 'polka' }
};
let cur = null, timer = null, step = 0, nextT = 0, tempo = 1;
export function setTempo(k) { tempo = k; }
export function music(name) {
  if (!ac) { cur = name; return; } if (cur === name && timer) return; cur = name; clearInterval(timer); timer = null; if (!name) return;
  step = 0; tempo = 1; nextT = ac.currentTime + .08; const s = SONGS[name], bars = s.mel.map(m => m.split(' ')), ch = s.ch.split(' ');
  timer = setInterval(() => { if (document.hidden) return; if (nextT < ac.currentTime - .5) nextT = ac.currentTime + .05; while (nextT < ac.currentTime + .18) { tick(s, bars, ch, step, nextT); nextT += 30 / (s.bpm * tempo); step++; } }, 45);
}
function tick(s, bars, ch, i, t) {
  const b = Math.floor(i / 8), k = i % 8, c = CH[ch[b % ch.length]], n = bars[b % bars.length][k], e = 30 / s.bpm;
  if (n !== '-') { if (s.inst === 'pizz') osc('triangle', hz(n), t, .28, .2, musicBus, { wet: 1 }); else { let l = 1; while (bars[b % bars.length][k + l] === '-' && l < 3) l++; accordion(hz(n), t, e * l * .92, .062); } }
  if (s.kit === 'polka' || s.kit === 'galop') {
    if (k % 2 === 0) { osc('triangle', hz(c[(k / 2) % 2]), t, .2, .34, musicBus); osc('sine', 120, t, .11, .4, musicBus, { slide: 45 }); }
    else { for (const q of c.slice(2)) osc('sawtooth', hz(q), t, .07, .035, musicBus, { lp: 1800 }); noise(t, .05, .1, musicBus, { type: 'highpass', f: 6000 }); }
    if (k === 2 || k === 6) noise(t, .09, .13, musicBus, { f: 1800, q: .7 });
    if (s.kit === 'galop') osc('square', 1500 + (k % 2) * 260, t, .018, .04, musicBus);
  } else if (s.kit === 'tic') { if (k % 2 === 0) osc('square', k % 4 ? 980 : 1320, t, .02, .05, musicBus, { wet: 1 }); if (k === 0) osc('triangle', hz(c[0]), t, .4, .26, musicBus); if (k === 4) osc('triangle', hz(c[1]), t, .3, .18, musicBus); }
  else if (s.kit === 'coeur') { if (k === 0 || k === 1) osc('sine', 72, t, .16, k ? .3 : .5, musicBus, { slide: 38 }); if (k === 0) for (const q of c.slice(2)) osc('sawtooth', hz(q) / 2, t, 1.5, .02, musicBus, { lp: 500, a: .3 }); }
}
export const sfx = new Proxy({
  pop: t => osc('sine', 420, t, .09, .35, sfxBus, { slide: 980 }),
  clic: t => osc('square', 1500, t, .018, .1, sfxBus),
  ding: t => { osc('sine', 1318, t, .5, .22, sfxBus, { wet: 1 }); osc('sine', 1975, t + .07, .6, .18, sfxBus, { wet: 1 }); },
  bon: t => [523, 659, 784, 1046].forEach((f, i) => osc('triangle', f, t + i * .07, .25, .24, sfxBus, { wet: 1 })),
  raté: t => { osc('sawtooth', 196, t, .22, .2, sfxBus, { lp: 900 }); osc('sawtooth', 147, t + .2, .42, .2, sfxBus, { lp: 800, slide: 120 }); },
  buzz: t => osc('sawtooth', 110, t, .4, .26, sfxBus, { lp: 1200 }),
  woosh: t => noise(t, .35, .3, sfxBus, { f: 500, to: 3200, q: 1.2, a: .08 }),
  splat: t => { noise(t, .2, .5, sfxBus, { f: 900, to: 260, q: .8 }); osc('sine', 190, t, .14, .4, sfxBus, { slide: 60 }); },
  boing: t => { osc('sine', 180, t, .32, .4, sfxBus, { slide: 520 }); },
  choc: t => { osc('sine', 160, t, .16, .6, sfxBus, { slide: 50 }); noise(t, .08, .35, sfxBus, { f: 1200, q: .6 }); },
  chute: t => osc('sine', 1250, t, .85, .22, sfxBus, { slide: 170 }),
  tic: t => osc('square', 1150, t, .025, .13, sfxBus),
  tac: t => osc('square', 830, t, .03, .15, sfxBus),
  fonte: t => { noise(t, .7, .28, sfxBus, { f: 300, to: 120, q: 2 }); osc('sine', 130, t, .6, .3, sfxBus, { slide: 42 }); },
  sous: t => { [2093, 2637, 3136].forEach((f, i) => osc('square', f, t + i * .05, .12, .06, sfxBus, { wet: 1 })); },
  roul: t => { for (let i = 0; i < 26; i++) noise(t + i * .055, .05, .08 + i * .008, sfxBus, { f: 1500, q: .5 }); },
  tada: t => { [[523, 0], [523, .13], [523, .26], [698, .39], [880, .39], [1046, .39]].forEach(([f, d]) => { osc('sawtooth', f, t + d, d >= .39 ? .9 : .11, .13, sfxBus, { lp: 3000, wet: 1 }); }); noise(t + .39, .9, .16, sfxBus, { type: 'highpass', f: 5000, wet: 1 }); },
  stab: t => { [220, 261, 311, 415].forEach(f => osc('sawtooth', f, t, .8, .1, sfxBus, { lp: 1900, wet: 1 })); osc('sine', 60, t, .6, .5, sfxBus); },
  bravo: t => { for (let i = 0; i < 70; i++) noise(t + Math.random() * 1.9, .03, .05 + Math.random() * .09, sfxBus, { f: 900 + Math.random() * 1500, q: .8 }); },
  feu: t => { osc('sine', 300, t, .5, .12, sfxBus, { slide: 1500 }); noise(t + .5, .7, .4, sfxBus, { f: 700, to: 200, q: .5, wet: 1 }); },
  babil: t => { osc('sawtooth', 130 + Math.random() * 90, t, .07, .12, sfxBus, { lp: 700 + Math.random() * 900 }); }
}, { get: (o, k) => (at = 0) => { if (!ac || ac.state !== 'running' || !o[k]) return; try { o[k](ac.currentTime + at + .005); } catch (e) { } } });
