const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, isAdmin, channelByKey } = require('../utils');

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
