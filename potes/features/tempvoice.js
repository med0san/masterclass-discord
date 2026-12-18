// Salons vocaux temporaires : rejoins "➕ Crée ton vocal" → ton salon perso est créé,
// et il disparaît tout seul quand il est vide.
const { ChannelType, PermissionFlagsBits } = require('discord.js');
const db = require('../db');

async function onVoiceUpdate(oldState, newState) {
  const guild = newState.guild;
  const g = db.guild(guild.id);
  const hubId = g.config.channels?.voiceHub;

  // Quelqu'un rejoint le hub → on crée son salon
  if (hubId && newState.channelId === hubId && newState.member && !newState.member.user.bot) {
    const member = newState.member;
    const hub = newState.channel;
    try {
      const ch = await guild.channels.create({
        name: `🎮 Vocal de ${member.displayName}`.slice(0, 100),
        type: ChannelType.GuildVoice,
        parent: hub.parentId ?? undefined,
        permissionOverwrites: [
          ...hub.permissionOverwrites.cache.map((o) => ({ id: o.id, allow: o.allow, deny: o.deny, type: o.type })),
          { id: member.id, allow: [PermissionFlagsBits.ManageChannels, PermissionFlagsBits.MoveMembers, PermissionFlagsBits.Connect] },
        ],
      });
      g.tempVoices[ch.id] = member.id;
      db.save();
      await member.voice.setChannel(ch).catch(() => {});
    } catch (e) {
      console.error('[tempvoice]', e.message);
    }
  }

  // Un salon temporaire se vide → on le supprime
  const left = oldState.channel;
  if (left && g.tempVoices[left.id] && left.members.filter((m) => !m.user.bot).size === 0) {
    delete g.tempVoices[left.id];
    db.save();
    await left.delete().catch(() => {});
  }
}

// Au démarrage : nettoie les salons temporaires restés vides
async function cleanup(client) {
  for (const guild of client.guilds.cache.values()) {
    const g = db.guild(guild.id);
    for (const id of Object.keys(g.tempVoices)) {
      const ch = guild.channels.cache.get(id);
      if (!ch) { delete g.tempVoices[id]; continue; }
      if (ch.members.size === 0) { delete g.tempVoices[id]; await ch.delete().catch(() => {}); }
    }
  }
  db.save();
}

module.exports = { onVoiceUpdate, cleanup };
