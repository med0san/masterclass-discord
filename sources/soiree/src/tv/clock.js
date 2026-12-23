/* Le temps du jeu : on peut le mettre en pause, l'accélérer (tests) ou passer une attente. */
export const clock = {
  t: 0, speed: 1, paused: 0, _s: new Set(),
  tick(dt) {
    if (this.paused) return 0;
    dt *= this.speed; this.t += dt;
    for (const s of [...this._s]) if (this.t >= s.at) { this._s.delete(s); s.ok(false); }
    return dt;
  },
  /** Attend n secondes de jeu. Renvoie true si l'attente a été passée. */
  sleep(n, skippable = true) { return new Promise(ok => this._s.add({ at: this.t + n, ok, skippable })); },
  skip() { let k = 0; for (const s of [...this._s]) if (s.skippable) { this._s.delete(s); s.ok(true); k++; } return k; }
};
export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const int = (a, b) => Math.floor(rnd(a, b + 1));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, k) => a + (b - a) * k;
export const damp = (a, b, l, dt) => lerp(a, b, 1 - Math.exp(-l * dt));
export const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/gi, 'oe').replace(/æ/gi, 'ae').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1];
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/** « de Med », « d'Inès » */
export const de = n => /^[aeiouyhàâéèêëîïôûœ]/i.test(n) ? `d'${n}` : `de ${n}`;

/** Pioche n éléments jamais sortis sur cette télé : d'abord les nouveaux, puis les anciens. */
export function fresh(key, arr, n = 1, old = []) {
  const id = v => typeof v === 'string' ? v : v.id || v.q || v.c || JSON.stringify(v); let seen = []; try { seen = JSON.parse(localStorage['rr_q_' + key] || '[]'); } catch (e) { }
  const S = new Set(seen); let out = [...shuffle(arr.filter(v => !S.has(id(v)))), ...shuffle(old.filter(v => !S.has(id(v))))].slice(0, n);
  if (out.length < n) { seen = []; out = [...out, ...shuffle([...arr, ...old].filter(v => !out.includes(v)))].slice(0, n); }
  try { localStorage['rr_q_' + key] = JSON.stringify([...seen, ...out.map(id)].slice(-600)); } catch (e) { } return out;
}
