// 🩹 Récupération après la remise à zéro du 19/12/2026 (redéploiement sans sauvegarde).
// Le bot relit ses propres messages /classement postés AVANT la remise à zéro et
// rend à chacun ce qui y était affiché (XP, pièces, temps en vocal, messages).
// Ne tourne qu'une fois par serveur, et seulement s'il n'y a aucune sauvegarde.
const { ChannelType, PermissionFlagsBits } = require('discord.js');
const db = require('../db');
const { levelInfo } = require('../utils');

const RESET_AT = Date.UTC(2026, 11, 19, 15, 48, 0); // 16:48 heure de Paris
const BOOT = Date.now(); // démarrage de ce conteneur : les classements d'entre RESET_AT et BOOT = gains depuis la remise à zéro
const OLDEST = RESET_AT - 30 * 24 * 3600_000; // on remonte 30 jours au plus
const TYPES = { '✨ Niveaux': 'xp', '🪙 Les plus riches': 'coins', '🎙️ Accros au vocal': 'voiceMinutes', '💬 Les plus bavards': 'messages' };

const num = (s) => parseInt(String(s).replace(/\D/g, ''), 10);
function parseValue(type, txt) {
  let m;
  if (type === 'xp') m = txt.match(/\(([^)]*?)XP\)/);
  else if (type === 'voiceMinutes') { m = txt.match(/\*\*(\d+) h (\d+)\*\*/); return m ? num(m[1]) * 60 + num(m[2]) : null; }
  else m = txt.match(/\*\*([^*]+)\*\*/);
  return m ? num(m[1]) : null;
}

// Lit un message de classement → { type, values: { userId: valeur } }
function parseBoard(msg) {
  const e = msg.embeds[0];
  const title = e?.title || '';
  if (!title.startsWith('🏆 Classement — ')) return null;
  const type = TYPES[title.replace('🏆 Classement — ', '')];
  if (!type || !e.description) return null;
  const values = {};
  for (const line of e.description.split('\n')) {
    const m = line.match(/<@!?(\d+)>\s*—\s*(.+)$/);
    if (!m) continue;
    const v = parseValue(type, m[2]);
    if (Number.isFinite(v)) values[m[1]] = v;
  }
  return Object.keys(values).length ? { type, values, at: msg.createdTimestamp } : null;
}

async function findBoards(guild, botId) {
  const found = {}; // type → classement le plus récent d'avant la remise à zéro
  const since = {}; // type → classement le plus récent d'après (gains depuis la remise à zéro)
  const me = guild.members.me;
  const channels = guild.channels.cache.filter((c) =>
    [ChannelType.GuildText, ChannelType.GuildAnnouncement, ChannelType.GuildVoice].includes(c.type) &&
    c.permissionsFor(me)?.has([PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory]));
  for (const ch of channels.values()) {
    let before;
    for (let page = 0; page < 10; page++) {
      const batch = await ch.messages.fetch({ limit: 100, before }).catch(() => null);
      if (!batch?.size) break;
      for (const msg of batch.values()) {
        if (msg.author.id !== botId || msg.createdTimestamp >= BOOT) continue;
        const b = parseBoard(msg);
        if (!b) continue;
        const into = b.at < RESET_AT ? found : since;
        if (!into[b.type] || b.at > into[b.type].at) into[b.type] = b;
      }
      const last = batch.last();
      if (last.createdTimestamp < OLDEST) break;
      before = last.id;
    }
  }
  return { found, since };
}

async function run(guild, client) {
  const g = db.guild(guild.id);
  if (g.config.recoveredV1) return;
  const { found: boards, since } = await findBoards(guild, client.user.id);
  const report = [];
  // Gains entre la remise à zéro et ce redémarrage (repartis à 0 eux aussi)
  for (const [type, b] of Object.entries(since)) {
    for (const [id, v] of Object.entries(b.values)) {
      const u = db.user(guild.id, id);
      u[type] = (u[type] || 0) + (type === 'coins' ? Math.max(0, v - 100) : v);
    }
    report.push(`${type} gagnés depuis la remise à zéro : ${Object.keys(b.values).length} membres (classement du ${new Date(b.at).toISOString()})`);
  }
  for (const [type, b] of Object.entries(boards)) {
    for (const [id, old] of Object.entries(b.values)) {
      const u = db.user(guild.id, id);
      if (type === 'coins') u.coins = old + Math.max(0, u.coins - 100); // 100 = pièces de départ
      else u[type] = (u[type] || 0) + old; // + ce qui a été gagné depuis le redémarrage
      if (type === 'xp') u.level = levelInfo(u.xp).level;
    }
    report.push(`${type} : ${Object.keys(b.values).length} membres (classement du ${new Date(b.at).toISOString()})`);
  }
  g.config.recoveredV1 = { at: Date.now(), boards: report };
  db.save();
  console.log(`🩹 [potes] ${guild.name} : récupération ${report.length ? `\n  ${report.join('\n  ')}` : ': aucun ancien classement trouvé'}`);
}

module.exports = { run, parseBoard, RESET_AT };
