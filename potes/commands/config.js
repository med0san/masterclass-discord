// ⚙️ (Admin) Choisir les salons utilisés par le bot
const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, MessageFlags } = require('discord.js');
const db = require('../db');
const { embed, ok, err, isAdmin, channelByKey } = require('../utils');

const USES = [
  { key: 'levels', name: '🆙 Annonces de niveau' },
  { key: 'welcome', name: '👋 Bienvenue et départs' },
  { key: 'birthdays', name: '🎂 Anniversaires' },
  { key: 'counting', name: '🔢 Compteur' },
  { key: 'announces', name: '📢 Résultats de la semaine, loterie, Wrapped' },
  { key: 'events', name: '⚡ Événements (drops, boss, questions)' },
  { key: 'casino', name: '🎰 Casino' },
  { key: 'economy', name: '💰 Économie' },
  { key: 'bank', name: '🏛️ Banque (alliances, placements)' },
  { key: 'lottery', name: '🎟️ Loterie' },
  { key: 'market', name: '📈 Bourse' },
  { key: 'ranks', name: '🏆 Classements' },
  { key: 'fun', name: '😂 Fun' },
  { key: 'gaming', name: '🎮 Gaming' },
  { key: 'ideas', name: '💡 Idées' },
  { key: 'heists', name: '🏦 Braquages et paris' },
  { key: 'gacha', name: '🎴 Roll anime' },
  { key: 'general', name: '💬 Salon général (secours)' },
];

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('config')
      .setDescription('⚙️ (Admin) Réglages du bot')
      .addSubcommand((s) => s.setName('salon').setDescription('Choisir le salon pour un usage du bot')
        .addStringOption((o) => o.setName('usage').setDescription('Pour quoi ?').setRequired(true).addChoices(...USES.map((u) => ({ name: u.name, value: u.key }))))
        .addChannelOption((o) => o.setName('salon').setDescription('Le salon (vide = retirer le choix)').addChannelTypes(ChannelType.GuildText, ChannelType.GuildAnnouncement)))
      .addSubcommand((s) => s.setName('voir').setDescription('Voir les salons utilisés par le bot'))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(i) {
      if (!isAdmin(i.member)) return i.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const conf = db.guild(i.guild.id).config;
      conf.channels ??= {};
      if (i.options.getSubcommand() === 'salon') {
        const key = i.options.getString('usage');
        const ch = i.options.getChannel('salon');
        if (ch) conf.channels[key] = ch.id; else delete conf.channels[key];
        db.save();
        const use = USES.find((u) => u.key === key).name;
        return i.reply({ embeds: [ok(ch ? `${use} → ${ch}` : `${use} : choix retiré (le bot devinera d'après le nom des salons)`)], flags: MessageFlags.Ephemeral });
      }
      const lines = USES.map((u) => {
        const chosen = conf.channels[u.key] && i.guild.channels.cache.get(conf.channels[u.key]);
        const guessed = !chosen && channelByKey(i.guild, u.key);
        return `${u.name} : ${chosen ? `${chosen}` : guessed ? `${guessed} *(deviné)*` : '*aucun*'}`;
      });
      const hub = conf.channels.voiceHub && i.guild.channels.cache.get(conf.channels.voiceHub);
      lines.push(`🔊 Crée ton vocal : ${hub ? `${hub}` : '*aucun* (`/installer`)'}`);
      i.reply({ embeds: [embed(lines.join('\n')).setTitle('⚙️ Salons du bot').setFooter({ text: 'Modifier : /config salon' })], flags: MessageFlags.Ephemeral });
    },
  },
];
