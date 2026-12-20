// 🎯 Primes sur une tête et 🏺 cagnotte commune du serveur
const db = require('../db');

// ---------- Primes ----------
// g.bounties[cibleId] = { total, from: { userId: montant } }
function bounties(gid) {
  const g = db.guild(gid);
  g.bounties ??= {};
  return g.bounties;
}
function addBounty(gid, target, from, amount) {
  const b = (bounties(gid)[target] ??= { total: 0, from: {} });
  b.total += amount;
  b.from[from] = (b.from[from] || 0) + amount;
  db.save();
  return b.total;
}
// Un vol réussi sur la cible : la prime est partagée entre les voleurs. Renvoie le montant total versé.
function claimBounty(gid, target, winners) {
  const b = bounties(gid)[target];
  if (!b?.total || !winners.length) return 0;
  const part = Math.floor(b.total / winners.length);
  for (const w of winners) db.user(gid, w).coins += part;
  delete bounties(gid)[target];
  db.save();
  return part * winners.length;
}

// ---------- Cagnotte commune ----------
const POT = { GOAL: 100_000, BONUS_HOURS: 48 };
function pot(gid) {
  const g = db.guild(gid);
  g.pot ??= { total: 0, from: {} };
  return g.pot;
}
const doubleXpUntil = (gid) => db.guild(gid).config.doubleXpUntil || 0;

module.exports = { bounties, addBounty, claimBounty, POT, pot, doubleXpUntil };
