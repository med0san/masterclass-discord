const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, isAdmin, channelByKey, levelInfo, fmt } = require('../utils');

const gameRoleName = (g) => `${g.emoji} ${g.name}`;

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('annonce')
      .setDescription('📢 (Admin) Publier une belle annonce')
      .addStringOption((o) => o.setName('titre').setDescription('Titre').setRequired(true))
      .addStringOption((o) => o.setName('message').setDescription('Texte (\\n pour sauter une ligne)').setRequired(true))
      .addBooleanOption((o) => o.setName('ping').setDescription('Mentionner @everyone ?'))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(interaction) {
      if (!isAdmin(interaction.member)) return interaction.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const ch = interaction.channel;
      const ping = interaction.options.getBoolean('ping');
      await ch.send({
        content: ping ? '@everyone' : undefined,
        allowedMentions: { parse: ping ? ['everyone'] : [] },
        embeds: [embed(interaction.options.getString('message').replace(/\\n/g, '\n')).setTitle(`📢 ${interaction.options.getString('titre')}`).setFooter({ text: `Par ${interaction.member.displayName}` }).setTimestamp()],
      });
      interaction.reply({ embeds: [ok(`Annonce publiée dans ${ch}`)], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('ajuster')
      .setDescription('🛠️ (Admin) Corriger l\'XP, le temps de vocal, les pièces ou les messages d\'un membre')
      .addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true))
      .addStringOption((o) => o.setName('quoi').setDescription('Ce qu\'on corrige').setRequired(true).addChoices(
        { name: '✨ XP', value: 'xp' },
        { name: '🎙️ Temps en vocal (en minutes)', value: 'voiceMinutes' },
        { name: '🪙 Pièces', value: 'coins' },
        { name: '💬 Messages', value: 'messages' }
      ))
      .addIntegerOption((o) => o.setName('valeur').setDescription('Combien (négatif pour retirer). Pour le vocal : en minutes, ex. 180 = 3 h').setRequired(true))
      .addStringOption((o) => o.setName('mode').setDescription('Ajouter (par défaut) ou remplacer la valeur').addChoices(
        { name: 'Ajouter / retirer', value: 'add' },
        { name: 'Remplacer par cette valeur', value: 'set' }
      ))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(interaction) {
      if (!isAdmin(interaction.member)) return interaction.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const target = interaction.options.getMember('membre');
      if (!target || target.user.bot) return interaction.reply({ embeds: [err('Choisis un vrai membre.')], flags: MessageFlags.Ephemeral });
      const field = interaction.options.getString('quoi');
      const value = interaction.options.getInteger('valeur');
      const mode = interaction.options.getString('mode') || 'add';
      const u = db.user(interaction.guild.id, target.id);
      const before = u[field] || 0;
      u[field] = Math.max(0, mode === 'set' ? value : before + value);
      if (field === 'xp') {
        u.level = levelInfo(u.xp).level;
        for (const lr of cfg.LEVEL_ROLES) {
          const role = interaction.guild.roles.cache.find((r) => r.name === lr.name);
          if (role && u.level >= lr.level && !target.roles.cache.has(role.id)) await target.roles.add(role).catch(() => {});
        }
      }
      db.save();
      const show = (n) => (field === 'voiceMinutes' ? `${Math.floor(n / 60)} h ${n % 60} min` : fmt(n));
      const label = { xp: '✨ XP', voiceMinutes: '🎙️ Temps en vocal', coins: '🪙 Pièces', messages: '💬 Messages' }[field];
      console.log(`🛠️ [potes] ${interaction.user.tag} ajuste ${field} de ${target.user.tag} : ${before} → ${u[field]}`);
      interaction.reply({
        embeds: [ok(`${label} de ${target} : ${show(before)} → **${show(u[field])}**${field === 'xp' ? ` (niveau ${u.level})` : ''}`).setFooter({ text: `Corrigé par ${interaction.member.displayName}` })],
        allowedMentions: { users: [] },
      });
    },
  },
];

// Boutons du panneau de rôles
module.exports.buttons = {
  roles: async (interaction, [action, key]) => {
    if (action !== 'toggle') return;
    const game = cfg.GAMES.find((g) => g.key === key);
    const role = game && interaction.guild.roles.cache.find((r) => r.name === gameRoleName(game));
    if (!role) return interaction.reply({ embeds: [err('Rôle introuvable, un admin doit relancer `/setup`.')], flags: MessageFlags.Ephemeral });
    const has = interaction.member.roles.cache.has(role.id);
    try {
      has ? await interaction.member.roles.remove(role) : await interaction.member.roles.add(role);
      interaction.reply({ embeds: [ok(has ? `Rôle ${role} retiré.` : `Rôle ${role} ajouté ! 🎉`)], flags: MessageFlags.Ephemeral });
    } catch {
      interaction.reply({ embeds: [err('Je n\'ai pas pu changer ton rôle (mon rôle doit être au-dessus des rôles de jeux).')], flags: MessageFlags.Ephemeral });
    }
  },
};
module.exports.gameRoleName = gameRoleName;
