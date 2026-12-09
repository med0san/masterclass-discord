// outils compacts pour écrire les chapitres de physique-chimie
const R = String.raw;
const Q = a => ({ q: a[0], o: a.slice(1, 5), e: a[5] });
const K = (p, t, idea, ess, f, trap, ex, q1, q2, pb) => {
  const a = [].concat(pb[1]);
  return { p, t, v: "", idea, ess, f: [].concat(f), trap, ex: { q: ex[0], s: ex.slice(1) }, qcm: [Q(q1), Q(q2)],
    pb: Object.assign({ q: pb[0], a, u: pb[2], h: pb[3], s: pb[4] }, a[0] ? { tol: Math.abs(a[0]) * 0.02 } : {}) };
};
const DS = a => ({ q: a[0], o: a.slice(1, 5), e: a[5], pt: a[6] || 2 });
const F = (t, items, f, trap) => ({ t, items, f: [].concat(f || []), trap });
module.exports = { R, K, DS, F };
