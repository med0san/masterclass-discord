// 🤝 Alliances : exactement 2 personnes, une banque commune qui rapporte des intérêts,
// et la possibilité de TRAHIR son allié pour tout rafler.
const db = require('../db');

const DAY = 86_400_000;
const RULES = {
  INTEREST: 0.02, // +2 % par jour sur la banque commune
  INTEREST_MAX: 2000, // au plus 2 000 pièces d'intérêts par jour
  TRAITOR_DAYS: 3, // un traître ne peut pas refaire d'alliance pendant 3 jours
  BETRAY_WALLET_CHANCE: 0.7, // en trahissant, 70 % de chances de piquer aussi dans le porte-monnaie de l'allié
  BETRAY_WALLET: [20, 40], // … entre 20 et 40 % de ce qu'il a sur lui
};

function store(gid) {
  const g = db.guild(gid);
  g.alliances ??= {};
  return g.alliances;
}
// L'alliance de quelqu'un (ou null)
function of(gid, userId) {
  for (const [id, a] of Object.entries(store(gid))) if (a.a === userId || a.b === userId) return Object.assign(a, { id });
  return null;
}
const partner = (a, userId) => (a.a === userId ? a.b : a.a);

// Intérêts : calculés au moment où on regarde la banque (chaque jour plein écoulé rapporte)
function accrue(a) {
  const days = Math.floor((Date.now() - (a.lastInterest || a.since)) / DAY);
  if (days <= 0) return 0;
  let gained = 0;
  for (let d = 0; d < days; d++) {
    const total = a.shares[a.a] + a.shares[a.b];
    const gain = Math.min(RULES.INTEREST_MAX, Math.floor(total * RULES.INTEREST));
    if (!gain) break;
    // réparti selon ce que chacun a mis
    const partA = total ? Math.floor((gain * a.shares[a.a]) / total) : 0;
    a.shares[a.a] += partA;
    a.shares[a.b] += gain - partA;
    gained += gain;
  }
  a.lastInterest = (a.lastInterest || a.since) + days * DAY;
  return gained;
}
const bank = (a) => a.shares[a.a] + a.shares[a.b];

function create(gid, x, y) {
  const id = Math.random().toString(36).slice(2, 8);
  store(gid)[id] = { a: x, b: y, since: Date.now(), shares: { [x]: 0, [y]: 0 } };
  db.save();
  return of(gid, x);
}
function remove(gid, a) {
  delete store(gid)[a.id];
  db.save();
}
const traitorUntil = (gid, userId) => db.user(gid, userId).traitorUntil || 0;

module.exports = { RULES, store, of, partner, accrue, bank, create, remove, traitorUntil };
