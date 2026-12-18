const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, isAdmin, channelByKey } = require('../utils');

const gameRoleName = (g) => `${g.emoji} ${g.name}`;

async function ensureRole(guild, name, color, log) {
  let role = guild.roles.cache.find((r) => r.name === name);
  if (!role) {
    role = await guild.roles.create({ name, color, mentionable: true, reason: 'Setup du bot' });
    log.push(`🎭 Rôle créé : ${role}`);
  }
  return role;
}

function rolePanel() {
  const rows = [];
  let row = new ActionRowBuilder();
  for (const g of cfg.GAMES) {
    if (row.components.length === 5) { rows.push(row); row = new ActionRowBuilder(); }
    row.addComponents(new ButtonBuilder().setCustomId(`roles:toggle:${g.key}`).setLabel(g.name).setEmoji(g.emoji).setStyle(ButtonStyle.Secondary));
  }
  rows.push(row);
  return {
    embeds: [embed('Clique sur les jeux auxquels tu joues pour recevoir le rôle (re-clique pour l\'enlever).\nTu seras notifié quand quelqu\'un cherche des joueurs avec `/lfg` 🔔').setTitle('🎮 Choisis tes jeux')],
    components: rows,
  };
}

async function runSetup(interaction) {
  const guild = interaction.guild;
  const g = db.guild(guild.id);
  g.config.channels ??= {};
  const log = [];
  const me = guild.members.me;

  // 1) Rôles
  await ensureRole(guild, cfg.MEMBER_ROLE, 0x3498db, log);
  for (const game of cfg.GAMES) await ensureRole(guild, gameRoleName(game), game.color, log);
  for (const lr of cfg.LEVEL_ROLES) await ensureRole(guild, lr.name, cfg.COLOR_GOLD, log);

  // 2) Catégories et salons (on réutilise ce qui existe déjà avec le même nom)
  for (const block of cfg.SERVER_TEMPLATE) {
    let cat = guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && c.name === block.category);
    if (!cat) {
      cat = await guild.channels.create({ name: block.category, type: ChannelType.GuildCategory });
      log.push(`📁 Catégorie créée : **${block.category}**`);
    }
    for (const def of block.channels) {
      const type = def.voice ? ChannelType.GuildVoice : ChannelType.GuildText;
      const existingId = g.config.channels[def.key];
      let ch = (existingId && guild.channels.cache.get(existingId)) || guild.channels.cache.find((c) => c.type === type && c.name === def.name);
      if (!ch) {
        const overwrites = def.readonly
          ? [
              { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.SendMessages] },
              { id: me.id, allow: [PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks] },
            ]
          : [];
        ch = await guild.channels.create({ name: def.name, type, parent: cat.id, topic: def.topic, permissionOverwrites: overwrites });
        log.push(`${def.voice ? '🔊' : '💬'} Salon créé : ${ch}`);
      }
      g.config.channels[def.key] = ch.id;
    }
  }
  db.save();

  // 3) Règles
  const rulesCh = channelByKey(guild, 'rules');
  if (rulesCh && !g.config.rulesPosted) {
    await rulesCh.send({ embeds: [embed(cfg.RULES.map((r, i) => `**${i + 1}.** ${r}`).join('\n\n')).setTitle(`📜 Règles de ${guild.name}`)] });
    g.config.rulesPosted = true;
    log.push('📜 Règles publiées');
  }

  // 4) Panneau de rôles
  const rolesCh = channelByKey(guild, 'roles');
  if (rolesCh && !g.config.rolePanelPosted) {
    await rolesCh.send(rolePanel());
    g.config.rolePanelPosted = true;
    log.push('🎮 Panneau de choix des jeux publié');
  }
  db.save();

  return log;
}

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('setup')
      .setDescription('🛠️ (Admin) Crée les salons, rôles, règles et panneaux qui manquent sur le serveur')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(interaction) {
      if (!isAdmin(interaction.member)) return interaction.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      await interaction.deferReply();
      try {
        const log = await runSetup(interaction);
        const desc = log.length ? log.slice(0, 40).join('\n') + (log.length > 40 ? `\n… et ${log.length - 40} autres` : '') : 'Tout était déjà en place 👌';
        await interaction.editReply({ embeds: [embed(desc, cfg.COLOR_OK).setTitle('🛠️ Setup terminé').setFooter({ text: 'Rien n\'a été supprimé. Tu peux relancer /setup sans risque.' })] });
      } catch (e) {
        console.error(e);
        await interaction.editReply({ embeds: [err(`Erreur pendant le setup : \`${e.message}\`\nVérifie que le rôle du bot est **tout en haut** de la liste des rôles et qu'il a la permission **Administrateur**.`)] });
      }
    },
  },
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
      const ch = channelByKey(interaction.guild, 'announces') || interaction.channel;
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
