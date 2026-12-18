// Renommage unique : les salons créés par l'ancien /setup prennent le style du serveur
// (texte : « 👋｜・bienvenue », vocaux sans emoji). Rien n'est supprimé.
// Seuls les salons dont le bot connaît l'identifiant ET créés à partir du 18/12/2026 sont touchés.
const { ChannelType } = require('discord.js');
const db = require('../db');

const SINCE = Date.UTC(2026, 11, 18, 0, 0, 0);
const txt = (emoji, name) => `${emoji}｜・${name}`;

const NEW_NAMES = {
  welcome: txt('👋', 'bienvenue'),
  rules: txt('📜', 'règles'),
  roles: txt('🎭', 'choisis-tes-jeux'),
  announces: txt('📢', 'annonces'),
  general: txt('💬', 'général'),
  memes: txt('😂', 'memes'),
  clips: txt('📸', 'clips-et-photos'),
  counting: txt('🔢', 'compteur'),
  botcmds: txt('🤖', 'commandes-bot'),
  levels: txt('🆙', 'niveaux'),
  birthdays: txt('🎂', 'anniversaires'),
  lfg: txt('🔎', 'cherche-un-mate'),
  game_fortnite: txt('🔫', 'fortnite'),
  game_dbd: txt('🔪', 'dead-by-daylight'),
  game_fps: txt('🎯', 'valorant-cs'),
  game_other: txt('⛏️', 'minecraft-et-autres'),
  voiceHub: 'Crée ton vocal',
  voiceChill: 'Chill',
  voiceAfk: 'AFK',
};
const CATEGORIES = {
  '📌 INFOS': '📌-infos-📌',
  '💬 DISCUSSION': '💬-discussion-💬',
  '🎮 JEUX': '🎮-jeux-🎮',
  '🔊 VOCAUX': '🔊-vocaux-bot-🔊',
};

async function run(client) {
  for (const guild of client.guilds.cache.values()) {
    const g = db.guild(guild.id);
    const chans = g.config.channels;
    if (!chans || g.config.renamedV1) continue;
    const renamed = [];
    for (const [key, id] of Object.entries(chans)) {
      const ch = guild.channels.cache.get(id);
      const name = NEW_NAMES[key];
      if (!ch || !name || ch.name === name || ch.createdTimestamp < SINCE) continue;
      if (await ch.setName(name, 'Style du serveur').then(() => true).catch(() => false)) renamed.push(name);
    }
    for (const [oldName, newName] of Object.entries(CATEGORIES)) {
      const cat = guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && c.name === oldName && c.createdTimestamp >= SINCE);
      if (cat && (await cat.setName(newName).then(() => true).catch(() => false))) renamed.push(newName);
    }
    g.config.renamedV1 = true;
    db.save();
    if (renamed.length) console.log(`✏️ [potes] ${guild.name} : ${renamed.length} salons renommés au style du serveur`);
  }
}

module.exports = { run };
