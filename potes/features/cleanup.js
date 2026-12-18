// Nettoyage unique : supprime les salons et catégories que l'ancien /setup avait créés.
// On garde « ➕ Crée ton vocal » (et sa catégorie). Les salons que tu avais déjà avant ne sont jamais touchés :
// seuls ceux dont le bot connaît l'identifiant ET créés à partir du 18/12/2026 sont supprimés.
const { ChannelType } = require('discord.js');
const db = require('../db');

const SINCE = Date.UTC(2026, 11, 18, 0, 0, 0);
const OLD_CATEGORIES = ['📌 INFOS', '💬 DISCUSSION', '🎮 JEUX', '🔊 VOCAUX'];

async function run(client) {
  for (const guild of client.guilds.cache.values()) {
    const g = db.guild(guild.id);
    const chans = g.config.channels;
    if (!chans || g.config.cleanedV2) continue;
    const removed = [];
    for (const [key, id] of Object.entries(chans)) {
      if (key === 'voiceHub') continue;
      const ch = guild.channels.cache.get(id);
      if (ch && ch.createdTimestamp >= SINCE && !g.tempVoices[id]) {
        if (await ch.delete('Nettoyage demandé : salons du /setup retirés').then(() => true).catch(() => false)) removed.push(ch.name);
      }
      delete chans[key];
    }
    // Catégories créées par /setup, supprimées seulement si elles sont vides
    for (const name of OLD_CATEGORIES) {
      const cat = guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && c.name === name && c.createdTimestamp >= SINCE);
      if (cat && guild.channels.cache.filter((c) => c.parentId === cat.id).size === 0) {
        if (await cat.delete().then(() => true).catch(() => false)) removed.push(name);
      }
    }
    g.config.cleanedV2 = true;
    g.config.rulesPosted = false;
    g.config.rolePanelPosted = false;
    db.save();
    if (removed.length) console.log(`🧹 [potes] ${guild.name} : ${removed.length} salons/catégories retirés (${removed.join(', ')})`);
  }
}

module.exports = { run };
