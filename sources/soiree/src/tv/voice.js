/* La voix de Jean-Raclette : la synthèse vocale du navigateur, sinon un charabia rigolo. Toujours sous-titré. */
import { clock } from './clock.js';
import { world } from './scene.js';
import { duck, sfx } from './audio.js';

export const voice = { on: true, v: null, sub: null, busy: 0 };
const score = v => (/^fr/i.test(v.lang) ? 10 : 0) + (/fr[-_]FR/i.test(v.lang) ? 3 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) + (/henri|remy|rémy|thomas|paul|claude/i.test(v.name) ? 3 : 0) + (/google/i.test(v.name) ? 4 : 0);
export function voices() { try { return speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)).sort((a, b) => score(b) - score(a)); } catch (e) { return []; } }
export function initVoice() { const f = () => { if (!voice.v) voice.v = voices()[0] || null; }; f(); try { speechSynthesis.onvoiceschanged = f; } catch (e) { } }
let n = 0;
/** Fait parler Jean-Raclette. Résolu quand il a fini (ou si on passe). */
export async function say(text, { mood = 'normal', hold = .35, fast = 1 } = {}) {
  const id = ++n, est = Math.max(1.3, text.length * .064 / fast); world.meule.mood(mood); voice.sub.textContent = text; voice.sub.classList.add('on'); duck(true); world.meule.talk = est;
  let done; const spoken = new Promise(r => { done = r; }); let ended = false;
  const spoke = voice.on && voice.v && clock.speed === 1;
  if (spoke) { try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); const bits = text.replace(/[«»*]/g, '').replace(/Jean-Raclette/g, 'Jean Raclette').match(/[^.!?…]+[.!?…]*/g).map(s => s.trim()).filter(s => /[\p{L}\d]/u.test(s)); voice.u = bits.map((b, i) => { const q = new SpeechSynthesisUtterance(b); q.voice = voice.v; q.lang = voice.v.lang; q.rate = 1.14 * fast; q.pitch = .82; const last = i === bits.length - 1; q.onend = () => { if (last) { ended = true; done(); } }; q.onerror = () => { ended = true; done(); }; return q; }); voice.u.forEach(q => speechSynthesis.speak(q)); } catch (e) { ended = true; done(); } }
  else if (clock.speed === 1) { for (let t = 0; t < est; t += .11) if (Math.random() < .8) sfx.babil(t); }
  const skipped = spoke ? await Promise.race([spoken.then(() => false), clock.sleep(est * 1.9 + 2)]) : await clock.sleep(est);
  if (spoke && !ended) try { speechSynthesis.cancel(); } catch (e) { }
  world.meule.talk = 0; duck(false); if (!skipped) await clock.sleep(hold); if (id === n) { voice.sub.classList.remove('on'); }
  return skipped;
}
