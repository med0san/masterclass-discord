const { SlashCommandBuilder } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { levelInfo, bar, fmt, money, embed } = require('../utils');

function rankOf(guildId, userId) {
  const users = Object.entries(db.guild(guildId).users).sort((a, b) => b[1].xp - a[1].xp);
  return users.findIndex(([id]) => id === userId) + 1;
}

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('rang')
      .setDescription('🆙 Voir ton niveau, ton XP et tes stats (ou celles d\'un pote)')
      .addUserOption((o) => o.setName('membre').setDescription('Le pote à regarder')),
    async execute(interaction) {
      const target = interaction.options.getMember('membre') || interaction.member;
      if (target.user.bot) return interaction.reply({ content: 'Les bots n\'ont pas de niveau 🤖' });
      const u = db.user(interaction.guild.id, target.id);
      const info = levelInfo(u.xp);
      const next = cfg.LEVEL_ROLES.find((r) => r.level > info.level);
      const e = embed()
        .setAuthor({ name: target.displayName, iconURL: target.displayAvatarURL() })
        .setThumbnail(target.displayAvatarURL({ size: 256 }))
        .setTitle(`Niveau ${info.level} • #${rankOf(interaction.guild.id, target.id)} du serveur`)
        .setDescription(`${bar(info.current, info.needed)}  **${fmt(info.current)} / ${fmt(info.needed)} XP**`)
        .addFields(
          { name: '✨ XP total', value: fmt(u.xp), inline: true },
          { name: '🪙 Pièces', value: fmt(u.coins), inline: true },
          { name: '🔥 Série daily', value: `${u.streak} j`, inline: true },
          { name: '💬 Messages', value: fmt(u.messages), inline: true },
          { name: '🎙️ Temps en vocal', value: `${Math.floor(u.voiceMinutes / 60)} h ${u.voiceMinutes % 60} min`, inline: true },
          { name: '🎯 Prochain rôle', value: next ? `${next.name} (niv. ${next.level})` : 'Tous débloqués 👑', inline: true }
        );
      interaction.reply({ embeds: [e] });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('classement')
      .setDescription('🏆 Le top 10 du serveur')
      .addStringOption((o) =>
        o.setName('type').setDescription('Classement de quoi ?').addChoices(
          { name: '✨ Niveau / XP', value: 'xp' },
          { name: '🪙 Les plus riches', value: 'coins' },
          { name: '🎙️ Temps en vocal', value: 'voiceMinutes' },
          { name: '💬 Messages', value: 'messages' }
        )
      ),
    async execute(interaction) {
      const type = interaction.options.getString('type') || 'xp';
      const labels = { xp: '✨ Niveaux', coins: '🪙 Les plus riches', voiceMinutes: '🎙️ Accros au vocal', messages: '💬 Les plus bavards' };
      const medals = ['🥇', '🥈', '🥉'];
      const top = Object.entries(db.guild(interaction.guild.id).users)
        .filter(([, u]) => u[type] > 0)
        .sort((a, b) => b[1][type] - a[1][type])
        .slice(0, 10);
      if (!top.length) return interaction.reply({ embeds: [embed('Personne au classement pour l\'instant. Parlez un peu ! 😄')] });
      const lines = top.map(([id, u], i) => {
        const val = type === 'xp' ? `niv. **${levelInfo(u.xp).level}** (${fmt(u.xp)} XP)` : type === 'coins' ? money(u.coins) : type === 'voiceMinutes' ? `**${Math.floor(u.voiceMinutes / 60)} h ${u.voiceMinutes % 60}**` : `**${fmt(u.messages)}** msg`;
        return `${medals[i] || `\`#${i + 1}\``} <@${id}> — ${val}`;
      });
      interaction.reply({ embeds: [embed(lines.join('\n'), cfg.COLOR_GOLD).setTitle(`🏆 Classement — ${labels[type]}`)], allowedMentions: { users: [] } });
    },
  },
];
