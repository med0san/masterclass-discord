// 🔊 Vocaux perso : rejoins « Crée ton vocal » → ton salon est créé et tu en es le 👑 chef.
// Un panneau de contrôle (boutons) est posté dans le chat du vocal. Le salon disparaît quand il est vide.
const {
  ChannelType, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, UserSelectMenuBuilder,
  ModalBuilder, TextInputBuilder, TextInputStyle, MessageFlags,
} = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err } = require('../utils');
const { homeGuilds, isHome } = require('../home');

const OWNER_PERMS = [PermissionFlagsBits.ManageChannels, PermissionFlagsBits.MoveMembers, PermissionFlagsBits.Connect, PermissionFlagsBits.ViewChannel];

// Données d'un vocal (compatible avec l'ancien format où on stockait juste l'id du chef)
function tv(guildId, channelId) {
  const g = db.guild(guildId);
  let t = g.tempVoices[channelId];
  if (!t) return null;
  if (typeof t === 'string') t = g.tempVoices[channelId] = { owner: t, banned: [], locked: false, hidden: false };
  t.banned ??= [];
  return t;
}

function panel(ch, t) {
  const e = embed(
    `👑 Chef : <@${t.owner}>\n` +
      `${t.locked ? '🔒 Verrouillé' : '🔓 Ouvert'} • ${t.hidden ? '👻 Caché' : '👁️ Visible'} • 👥 ${ch.userLimit ? `${ch.userLimit} max` : 'Illimité'}` +
      (t.banned.length ? `\n🚫 Bannis : ${t.banned.map((id) => `<@${id}>`).join(' ')}` : '') +
      '\n\n*Seul le chef peut utiliser ces boutons. Commandes aussi dispo : `/voc`*'
  ).setTitle(`🎛️ ${ch.name}`);
  const b = (id, label, emoji, style = ButtonStyle.Secondary) => new ButtonBuilder().setCustomId(`tv:${id}:${ch.id}`).setLabel(label).setEmoji(emoji).setStyle(style);
  return {
    embeds: [e],
    allowedMentions: { users: [] },
    components: [
      new ActionRowBuilder().addComponents(
        b('rename', 'Renommer', '✏️'),
        b('limit', 'Limite', '👥'),
        t.locked ? b('unlock', 'Ouvrir', '🔓', ButtonStyle.Success) : b('lock', 'Verrouiller', '🔒', ButtonStyle.Danger),
        t.hidden ? b('show', 'Afficher', '👁️', ButtonStyle.Success) : b('hide', 'Cacher', '👻'),
        b('claim', 'Devenir chef', '👑', ButtonStyle.Primary)
      ),
      new ActionRowBuilder().addComponents(new UserSelectMenuBuilder().setCustomId(`tv:kick:${ch.id}`).setPlaceholder('👢 Expulser quelqu\'un du vocal')),
      new ActionRowBuilder().addComponents(new UserSelectMenuBuilder().setCustomId(`tv:ban:${ch.id}`).setPlaceholder('🚫 Bannir / débannir du vocal')),
      new ActionRowBuilder().addComponents(new UserSelectMenuBuilder().setCustomId(`tv:transfer:${ch.id}`).setPlaceholder('👑 Donner le chef à…')),
    ],
  };
}

async function refreshPanel(ch, t) {
  if (!t.panelId) return;
  const msg = await ch.messages.fetch(t.panelId).catch(() => null);
  if (msg) await msg.edit(panel(ch, t)).catch(() => {});
}

// ---------- Actions (partagées entre boutons et /voc) ----------
async function setOwner(ch, t, newId) {
  const old = t.owner;
  if (old && old !== newId) await ch.permissionOverwrites.delete(old).catch(() => {});
  t.owner = newId;
  await ch.permissionOverwrites.edit(newId, { ManageChannels: true, MoveMembers: true, Connect: true, ViewChannel: true }).catch(() => {});
  db.save();
}
async function setLock(ch, t, locked) {
  t.locked = locked;
  await ch.permissionOverwrites.edit(ch.guild.roles.everyone, { Connect: locked ? false : null });
  // les gens déjà dedans peuvent revenir s'ils se déco
  if (locked) for (const m of ch.members.values()) if (!m.user.bot && m.id !== t.owner) await ch.permissionOverwrites.edit(m.id, { Connect: true }).catch(() => {});
  db.save();
}
async function setHidden(ch, t, hidden) {
  t.hidden = hidden;
  await ch.permissionOverwrites.edit(ch.guild.roles.everyone, { ViewChannel: hidden ? false : null });
  if (hidden) for (const m of ch.members.values()) if (!m.user.bot) await ch.permissionOverwrites.edit(m.id, { ViewChannel: true }).catch(() => {});
  db.save();
}
async function toggleBan(ch, t, member) {
  if (t.banned.includes(member.id)) {
    t.banned = t.banned.filter((x) => x !== member.id);
    await ch.permissionOverwrites.delete(member.id).catch(() => {});
    db.save();
    return false;
  }
  t.banned.push(member.id);
  await ch.permissionOverwrites.edit(member.id, { Connect: false, ViewChannel: false });
  if (member.voice?.channelId === ch.id) await member.voice.disconnect().catch(() => {});
  db.save();
  return true;
}

// ---------- Événements vocaux ----------
async function onVoiceUpdate(oldState, newState) {
  const guild = newState.guild;
  const g = db.guild(guild.id);
  const hubId = g.config.channels?.voiceHub;

  // Quelqu'un rejoint le hub → on crée son vocal
  if (hubId && newState.channelId === hubId && newState.member && !newState.member.user.bot) {
    const member = newState.member;
    const hub = newState.channel;
    try {
      const ch = await guild.channels.create({
        name: `Vocal de ${member.displayName}`.slice(0, 100),
        type: ChannelType.GuildVoice,
        parent: hub.parentId ?? undefined,
        bitrate: Math.min(guild.maximumBitrate || 96000, 96000),
        permissionOverwrites: [
          ...hub.permissionOverwrites.cache.map((o) => ({ id: o.id, allow: o.allow, deny: o.deny, type: o.type })),
          { id: member.id, allow: OWNER_PERMS },
          { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.Connect, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ManageChannels, PermissionFlagsBits.MoveMembers] },
        ],
      });
      const t = (g.tempVoices[ch.id] = { owner: member.id, banned: [], locked: false, hidden: false, created: Date.now() });
      db.save();
      await member.voice.setChannel(ch).catch(() => {});
      const msg = await ch.send({ content: `${member}`, ...panel(ch, t), allowedMentions: { users: [member.id] } }).catch(() => null);
      if (msg) { t.panelId = msg.id; db.save(); }
    } catch (e) {
      console.error('[tempvoice]', e.message);
    }
  }

  // Quelqu'un quitte un vocal perso
  const left = oldState.channel;
  if (left && oldState.channelId !== newState.channelId) {
    const t = tv(guild.id, left.id);
    if (!t) return;
    const humans = left.members.filter((m) => !m.user.bot);
    if (humans.size === 0) {
      delete g.tempVoices[left.id];
      db.save();
      await left.delete().catch(() => {});
    } else if (oldState.member?.id === t.owner) {
      // Le chef est parti → la couronne passe automatiquement à quelqu'un d'autre
      const heir = humans.first();
      await setOwner(left, t, heir.id);
      left.send({ embeds: [embed(`👑 Le chef est parti, ${heir} devient le nouveau chef du vocal !`, cfg.COLOR_GOLD)] }).catch(() => {});
      refreshPanel(left, t);
    }
  }
}

// Au démarrage : nettoie les vocaux perso restés vides
async function cleanup(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    for (const id of Object.keys(g.tempVoices)) {
      const ch = guild.channels.cache.get(id);
      if (!ch) { delete g.tempVoices[id]; continue; }
      if (ch.members.filter((m) => !m.user.bot).size === 0) { delete g.tempVoices[id]; await ch.delete().catch(() => {}); }
    }
  }
  db.save();
}

// ---------- Boutons, menus et fenêtres du panneau ----------
async function handle(i, [action, chId]) {
  const ch = i.guild.channels.cache.get(chId);
  const t = ch && tv(i.guild.id, chId);
  if (!t) return i.reply({ embeds: [err('Ce vocal n\'existe plus.')], flags: MessageFlags.Ephemeral });

  if (action === 'claim') {
    if (t.owner === i.user.id) return i.reply({ embeds: [err('Tu es déjà le chef 👑')], flags: MessageFlags.Ephemeral });
    if (ch.members.has(t.owner)) return i.reply({ embeds: [err(`<@${t.owner}> est encore là, demande-lui de te donner le chef.`)], flags: MessageFlags.Ephemeral });
    if (i.member.voice.channelId !== ch.id) return i.reply({ embeds: [err('Tu dois être dans le vocal.')], flags: MessageFlags.Ephemeral });
    await setOwner(ch, t, i.user.id);
    await i.reply({ embeds: [embed(`👑 ${i.user} devient le chef du vocal !`, cfg.COLOR_GOLD)] });
    return refreshPanel(ch, t);
  }
  if (t.owner !== i.user.id) return i.reply({ embeds: [err(`Seul le chef (<@${t.owner}>) peut faire ça.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });

  // Ouverture des fenêtres (modales)
  if (action === 'rename' && i.isButton()) {
    return i.showModal(new ModalBuilder().setCustomId(`tv:rename:${chId}`).setTitle('Renommer le vocal').addComponents(
      new ActionRowBuilder().addComponents(new TextInputBuilder().setCustomId('v').setLabel('Nouveau nom').setStyle(TextInputStyle.Short).setMaxLength(90).setValue(ch.name).setRequired(true))));
  }
  if (action === 'limit' && i.isButton()) {
    return i.showModal(new ModalBuilder().setCustomId(`tv:limit:${chId}`).setTitle('Limite de personnes').addComponents(
      new ActionRowBuilder().addComponents(new TextInputBuilder().setCustomId('v').setLabel('Nombre max (0 = illimité)').setStyle(TextInputStyle.Short).setMaxLength(2).setValue(String(ch.userLimit || 0)).setRequired(true))));
  }

  try {
    let msg;
    if (action === 'rename') { await ch.setName(i.fields.getTextInputValue('v').slice(0, 100)); msg = 'Vocal renommé ✏️ (Discord limite à 2 renommages toutes les 10 min)'; }
    if (action === 'limit') {
      const n = parseInt(i.fields.getTextInputValue('v'), 10);
      if (Number.isNaN(n) || n < 0 || n > 99) return i.reply({ embeds: [err('Mets un nombre entre 0 et 99.')], flags: MessageFlags.Ephemeral });
      await ch.setUserLimit(n); msg = n ? `Limite : ${n} personnes 👥` : 'Plus de limite 👥';
    }
    if (action === 'lock') { await setLock(ch, t, true); msg = 'Vocal verrouillé 🔒 (ceux déjà dedans peuvent revenir)'; }
    if (action === 'unlock') { await setLock(ch, t, false); msg = 'Vocal ouvert 🔓'; }
    if (action === 'hide') { await setHidden(ch, t, true); msg = 'Vocal caché 👻'; }
    if (action === 'show') { await setHidden(ch, t, false); msg = 'Vocal visible 👁️'; }
    if (action === 'kick' || action === 'ban' || action === 'transfer') {
      const target = await i.guild.members.fetch(i.values[0]).catch(() => null);
      if (!target || target.user.bot) return i.reply({ embeds: [err('Choisis un vrai membre.')], flags: MessageFlags.Ephemeral });
      if (target.id === i.user.id) return i.reply({ embeds: [err('Pas sur toi-même 😅')], flags: MessageFlags.Ephemeral });
      if (action === 'kick') {
        if (target.voice?.channelId !== ch.id) return i.reply({ embeds: [err(`${target} n'est pas dans ton vocal.`)], flags: MessageFlags.Ephemeral });
        await target.voice.disconnect(); msg = `${target} a été expulsé 👢`;
      }
      if (action === 'ban') msg = (await toggleBan(ch, t, target)) ? `${target} est banni du vocal 🚫` : `${target} est débanni ✅`;
      if (action === 'transfer') {
        if (target.voice?.channelId !== ch.id) return i.reply({ embeds: [err('Le nouveau chef doit être dans le vocal.')], flags: MessageFlags.Ephemeral });
        await setOwner(ch, t, target.id);
        await i.reply({ embeds: [embed(`👑 ${i.user} donne le chef à ${target} !`, cfg.COLOR_GOLD)] });
        return refreshPanel(ch, t);
      }
    }
    await i.reply({ embeds: [ok(msg)], flags: MessageFlags.Ephemeral });
    refreshPanel(ch, t);
  } catch (e) {
    i.reply({ embeds: [err(`Impossible : ${e.message}`)], flags: MessageFlags.Ephemeral }).catch(() => {});
  }
}

module.exports = { onVoiceUpdate, cleanup, handle, tv, panel, setOwner, setLock, setHidden, toggleBan, refreshPanel };
