const { SlashCommandBuilder } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { levelInfo, bar, fmt, money, embed } = require('../utils');
const afk = require('../features/afk');
const listen = require('../features/listen');

function rankOf(guildId, userId) {
  const users = Object.entries(db.guild(guildId).users).sort((a, b) => b[1].xp - a[1].xp);
  return users.findIndex(([id]) => id === userId) + 1;
}

const hm = (min) => (min >= 60 ? `${Math.floor(min / 60)} h ${min % 60} min` : `${min} min`);

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('potes')
      .setDescription('🫂 Avec qui tu passes le plus de temps en vocal')
      .addUserOption((o) => o.setName('membre').setDescription('Regarder pour quelqu\'un d\'autre')),
    async execute(interaction) {
      const target = interaction.options.getUser('membre') || interaction.user;
      const pairs = db.guild(interaction.guild.id).pairs || {};
      const mine = Object.entries(pairs)
        .filter(([k]) => k.split('-').includes(target.id))
        .map(([k, min]) => ({ id: k.split('-').find((x) => x !== target.id), min }))
        .sort((a, b) => b.min - a.min)
        .slice(0, 10);
      if (!mine.length) return interaction.reply({ embeds: [embed(`${target} n'a encore passé de temps en vocal avec personne. Allez, en voc ! 🎙️`)], allowedMentions: { users: [] } });
      const medals = ['🥇', '🥈', '🥉'];
      const lines = mine.map((p, idx) => `${medals[idx] || `\`#${idx + 1}\``} <@${p.id}> — **${hm(p.min)}** ensemble`);
      interaction.reply({ embeds: [embed(lines.join('\n'), 0xff6b9d).setTitle(`🫂 Les potes de vocal de ${target.displayName || target.username}`).setFooter({ text: 'Compté quand vous êtes au moins 2 présents dans le même vocal (les AFK ne comptent pas)' })], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('duos')
      .setDescription('💞 Les duos qui passent le plus de temps ensemble en vocal'),
    async execute(interaction) {
      const top = Object.entries(db.guild(interaction.guild.id).pairs || {}).sort((a, b) => b[1] - a[1]).slice(0, 10);
      if (!top.length) return interaction.reply({ embeds: [embed('Pas encore de duo. Allez en vocal à plusieurs ! 🎙️')] });
      const medals = ['🥇', '🥈', '🥉'];
      interaction.reply({ embeds: [embed(top.map(([k, min], idx) => { const [a, b] = k.split('-'); return `${medals[idx] || `\`#${idx + 1}\``} <@${a}> & <@${b}> — **${hm(min)}**`; }).join('\n'), 0xff6b9d).setTitle('💞 Les duos inséparables')], allowedMentions: { users: [] } });
    },
  },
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
        .setTitle(`${require('../features/progress').titleOf(u) ? `${require('../features/progress').titleOf(u)} • ` : ''}Niveau ${info.level} • #${rankOf(interaction.guild.id, target.id)} du serveur`)
        .setDescription(`${bar(info.current, info.needed)}  **${fmt(info.current)} / ${fmt(info.needed)} XP**`)
        .addFields(
          { name: '✨ XP total', value: fmt(u.xp), inline: true },
          { name: '🪙 Pièces', value: fmt(u.coins), inline: true },
          { name: '🔥 Série daily', value: `${u.streak} j`, inline: true },
          { name: '💬 Messages', value: fmt(u.messages), inline: true },
          { name: '🎙️ Temps en vocal', value: `${Math.floor(u.voiceMinutes / 60)} h ${u.voiceMinutes % 60} min`, inline: true },
          { name: '🎯 Prochain rôle', value: next ? `${next.name} (niv. ${next.level})` : 'Tous débloqués 👑', inline: true }
        );
      const badges = require('../features/progress').badgeLine(u);
      if (badges) e.addFields({ name: '🏅 Succès', value: badges });
      const v = target.voice;
      if (v?.channelId) {
        const status = afk.isDeaf(v) ? '😴 En sourdine : pas compté'
          : afk.isAfk(target) ? `😴 Compté AFK (pas parlé depuis ${cfg.AFK_SILENCE_MIN} min alors que d'autres sont là)`
          : listen.listening(interaction.guild.id, v.channelId) ? '✅ Compté (le bot écoute ce vocal 👂)'
          : '✅ Compté';
        e.addFields({ name: `🔊 En ce moment dans ${v.channel}`, value: status });
      }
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
          { name: '💬 Messages', value: 'messages' },
          { name: '📅 XP de la semaine', value: 'wXp' },
          { name: '📅 Vocal de la semaine', value: 'wVoice' }
        )
      ),
    async execute(interaction) {
      const type = interaction.options.getString('type') || 'xp';
      const labels = { xp: '✨ Niveaux', coins: '🪙 Les plus riches', voiceMinutes: '🎙️ Accros au vocal', messages: '💬 Les plus bavards', wXp: '📅 XP de la semaine', wVoice: '📅 Vocal de la semaine' };
      const medals = ['🥇', '🥈', '🥉'];
      const top = Object.entries(db.guild(interaction.guild.id).users)
        .filter(([, u]) => u[type] > 0)
        .sort((a, b) => b[1][type] - a[1][type])
        .slice(0, 10);
      if (!top.length) return interaction.reply({ embeds: [embed('Personne au classement pour l\'instant. Parlez un peu ! 😄')] });
      const lines = top.map(([id, u], i) => {
        const val = type === 'xp' ? `niv. **${levelInfo(u.xp).level}** (${fmt(u.xp)} XP)` : type === 'coins' ? money(u.coins) : type === 'voiceMinutes' || type === 'wVoice' ? `**${Math.floor(u[type] / 60)} h ${u[type] % 60}**` : type === 'wXp' ? `**${fmt(u.wXp)}** XP` : `**${fmt(u.messages)}** msg`;
        const t = require('../features/progress').titleOf(u);
        return `${medals[i] || `\`#${i + 1}\``} <@${id}>${t ? ` *${t}*` : ''} — ${val}`;
      });
      const e = embed(lines.join('\n'), cfg.COLOR_GOLD).setTitle(`🏆 Classement — ${labels[type]}`);
      if (type === 'wXp' || type === 'wVoice') e.setFooter({ text: 'Remis à zéro le dimanche à 20h • top 3 = 1 500 / 800 / 400 pièces' });
      interaction.reply({ embeds: [e], allowedMentions: { users: [] } });
    },
  },
];
