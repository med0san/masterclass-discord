// 🌐 /site : le site du serveur (passione/), avec un lien perso qui connecte directement
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const { embed, err } = require('../utils');

module.exports = [
  {
    data: new SlashCommandBuilder().setName('site').setDescription('🌐 L\'album de Passione : ta vignette, les potes, les classements et tes persos'),
    execute(i) {
      const lien = require('../../passione').lien(i.user.id); // null si le bot tourne sans le site
      if (!lien) return i.reply({ embeds: [err('Le site n\'est pas en ligne pour l\'instant.')], flags: MessageFlags.Ephemeral });
      return i.reply({
        embeds: [embed('Ta vignette, qui est en vocal, les classements, tes quêtes et tous les persos.\n\n🔑 Ce lien te connecte directement : il est **à toi seul**, marche une fois et expire dans 10 minutes.', cfg.COLOR).setTitle('🌐 L\'album de Passione')],
        components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setStyle(ButtonStyle.Link).setURL(lien).setLabel('Ouvrir l\'album').setEmoji('📖'))],
        flags: MessageFlags.Ephemeral,
      });
    },
  },
];
