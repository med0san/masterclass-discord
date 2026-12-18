const { SlashCommandBuilder, ChannelType, PermissionFlagsBits, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, isAdmin } = require('../utils');
const tvf = require('../features/tempvoice');

// Vérifie que la personne est dans un vocal perso (et chef si besoin)
function myVoice(i, needChef = true) {
  const ch = i.member.voice.channel;
  const t = ch && tvf.tv(i.guild.id, ch.id);
  if (!t) { i.reply({ embeds: [err('Tu dois être dans un vocal perso (rejoins « ➕ Crée ton vocal »).')], flags: MessageFlags.Ephemeral }); return null; }
  if (needChef && t.owner !== i.user.id) { i.reply({ embeds: [err(`Seul le chef (<@${t.owner}>) peut faire ça.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } }); return null; }
  return { ch, t };
}

const done = async (i, v, txt) => { await i.reply({ embeds: [ok(txt)], flags: MessageFlags.Ephemeral }); tvf.refreshPanel(v.ch, v.t); };

module.exports = [
  {
    data: new SlashCommandBuilder().setName('voc').setDescription('🔊 Contrôle ton vocal perso')
      .addSubcommand((s) => s.setName('panneau').setDescription('Réaffiche le panneau de contrôle'))
      .addSubcommand((s) => s.setName('info').setDescription('Qui est le chef, réglages du vocal'))
      .addSubcommand((s) => s.setName('nom').setDescription('Renomme ton vocal').addStringOption((o) => o.setName('nom').setDescription('Nouveau nom').setRequired(true).setMaxLength(90)))
      .addSubcommand((s) => s.setName('limite').setDescription('Nombre max de personnes (0 = illimité)').addIntegerOption((o) => o.setName('nombre').setDescription('Max').setRequired(true).setMinValue(0).setMaxValue(99)))
      .addSubcommand((s) => s.setName('verrouiller').setDescription('Plus personne de nouveau ne peut entrer'))
      .addSubcommand((s) => s.setName('ouvrir').setDescription('Tout le monde peut entrer'))
      .addSubcommand((s) => s.setName('cacher').setDescription('Le vocal devient invisible pour les autres'))
      .addSubcommand((s) => s.setName('afficher').setDescription('Le vocal redevient visible'))
      .addSubcommand((s) => s.setName('inviter').setDescription('Autorise un pote à entrer même si c\'est verrouillé/caché').addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true)))
      .addSubcommand((s) => s.setName('expulser').setDescription('Vire quelqu\'un du vocal').addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true)))
      .addSubcommand((s) => s.setName('bannir').setDescription('Bannit / débannit quelqu\'un de ton vocal').addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true)))
      .addSubcommand((s) => s.setName('chef').setDescription('Donne le chef à quelqu\'un du vocal').addUserOption((o) => o.setName('membre').setDescription('Nouveau chef').setRequired(true)))
      .addSubcommand((s) => s.setName('recuperer').setDescription('Deviens chef si l\'ancien chef est parti')),
    async execute(i) {
      const sub = i.options.getSubcommand();
      if (sub === 'info') {
        const v = myVoice(i, false); if (!v) return;
        return i.reply({ ...tvf.panel(v.ch, v.t), flags: MessageFlags.Ephemeral });
      }
      if (sub === 'recuperer') {
        const v = myVoice(i, false); if (!v) return;
        if (v.t.owner === i.user.id) return i.reply({ embeds: [err('Tu es déjà le chef 👑')], flags: MessageFlags.Ephemeral });
        if (v.ch.members.has(v.t.owner)) return i.reply({ embeds: [err(`<@${v.t.owner}> est encore là.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
        await tvf.setOwner(v.ch, v.t, i.user.id);
        await i.reply({ embeds: [embed(`👑 ${i.user} devient le chef du vocal !`, cfg.COLOR_GOLD)] });
        return tvf.refreshPanel(v.ch, v.t);
      }
      const v = myVoice(i); if (!v) return;
      const { ch, t } = v;
      const target = i.options.getMember('membre');
      try {
        switch (sub) {
          case 'panneau': {
            const msg = await ch.send(tvf.panel(ch, t));
            t.panelId = msg.id; db.save();
            return i.reply({ embeds: [ok('Panneau posté dans le chat du vocal 🎛️')], flags: MessageFlags.Ephemeral });
          }
          case 'nom': await ch.setName(i.options.getString('nom')); return done(i, v, 'Vocal renommé ✏️');
          case 'limite': { const n = i.options.getInteger('nombre'); await ch.setUserLimit(n); return done(i, v, n ? `Limite : ${n} 👥` : 'Plus de limite 👥'); }
          case 'verrouiller': await tvf.setLock(ch, t, true); return done(i, v, 'Vocal verrouillé 🔒');
          case 'ouvrir': await tvf.setLock(ch, t, false); return done(i, v, 'Vocal ouvert 🔓');
          case 'cacher': await tvf.setHidden(ch, t, true); return done(i, v, 'Vocal caché 👻');
          case 'afficher': await tvf.setHidden(ch, t, false); return done(i, v, 'Vocal visible 👁️');
        }
        if (!target || target.user.bot || target.id === i.user.id) return i.reply({ embeds: [err('Choisis un autre membre (pas toi, pas un bot).')], flags: MessageFlags.Ephemeral });
        switch (sub) {
          case 'inviter':
            t.banned = t.banned.filter((x) => x !== target.id);
            await ch.permissionOverwrites.edit(target.id, { Connect: true, ViewChannel: true });
            db.save();
            target.send(`🔊 ${i.member.displayName} t'invite dans son vocal **${ch.name}** sur ${i.guild.name} : ${ch.url}`).catch(() => {});
            return done(i, v, `${target} peut entrer quand il veut 🎟️`);
          case 'expulser':
            if (target.voice.channelId !== ch.id) return i.reply({ embeds: [err(`${target} n'est pas dans ton vocal.`)], flags: MessageFlags.Ephemeral });
            await target.voice.disconnect(); return done(i, v, `${target} a été expulsé 👢`);
          case 'bannir': return done(i, v, (await tvf.toggleBan(ch, t, target)) ? `${target} est banni du vocal 🚫` : `${target} est débanni ✅`);
          case 'chef':
            if (target.voice.channelId !== ch.id) return i.reply({ embeds: [err('Le nouveau chef doit être dans le vocal.')], flags: MessageFlags.Ephemeral });
            await tvf.setOwner(ch, t, target.id);
            await i.reply({ embeds: [embed(`👑 ${i.user} donne le chef à ${target} !`, cfg.COLOR_GOLD)] });
            return tvf.refreshPanel(ch, t);
        }
      } catch (e) {
        i.reply({ embeds: [err(`Impossible : ${e.message}`)], flags: MessageFlags.Ephemeral }).catch(() => {});
      }
    },
  },
  {
    data: new SlashCommandBuilder().setName('installer').setDescription('🛠️ (Admin) Crée le salon « ➕ Crée ton vocal » (s\'il n\'existe pas)')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(i) {
      if (!isAdmin(i.member)) return i.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const g = db.guild(i.guild.id);
      g.config.channels ??= {};
      const existing = i.guild.channels.cache.get(g.config.channels.voiceHub);
      if (existing) return i.reply({ embeds: [ok(`Le salon ${existing} existe déjà 👍`)], flags: MessageFlags.Ephemeral });
      // On le met dans la même catégorie que ton vocal actuel, sinon dans la 1re catégorie qui contient des vocaux
      const parent = i.member.voice.channel?.parentId
        || i.guild.channels.cache.find((c) => c.type === ChannelType.GuildVoice && c.parentId)?.parentId
        || undefined;
      const hub = await i.guild.channels.create({ name: '➕ Crée ton vocal', type: ChannelType.GuildVoice, parent, position: 0 });
      g.config.channels.voiceHub = hub.id;
      db.save();
      i.reply({ embeds: [ok(`${hub} est prêt ! Rejoins-le pour avoir ton vocal perso 👑`)] });
    },
  },
];

module.exports.buttons = { tv: (i, args) => tvf.handle(i, args) };
