/* Profil complet d'un élève : progression du site + XP gagnée sur Discord + niveau. */
const { db } = require("./db");
const site = require("./site");

function profile(uid) {
  const user = db.users[uid]; if (!user) return null;
  const p = db.progress[uid];
  const st = site.stats(p && p.state);
  const dxp = db.discordXp[uid] || { xp: 0, ok: 0, n: 0, defis: 0 };
  const total = st.xp + (dxp.xp || 0);
  return { user, stats: st, discord: dxp, total, level: site.level(total) };
}
const displayName = u => u.global_name || u.username;
const avatarUrl = u => u.avatar ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128` : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id) >> 22n) % 6n)}.png`;

function leaderboard(limit = 50) {
  return Object.keys(db.users).map(profile).filter(Boolean)
    .sort((a, b) => b.total - a.total || b.stats.pct - a.stats.pct)
    .slice(0, limit);
}
function rankOf(uid) {
  const all = Object.keys(db.users).map(profile).filter(Boolean).sort((a, b) => b.total - a.total || b.stats.pct - a.stats.pct);
  const i = all.findIndex(p => p.user.id === uid); return i < 0 ? null : { rank: i + 1, of: all.length };
}
module.exports = { profile, leaderboard, rankOf, displayName, avatarUrl };
