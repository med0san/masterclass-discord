// 😴 Détection AFK en vocal : les absents ne gagnent ni XP vocal, ni minutes, ni temps /potes.
//   1. En sourdine (casque coupé) → AFK.
//   2. Seul dans un vocal : toujours compté (sauf sourdine).
//   3. À plusieurs dans le vocal écouté par le bot (voir listen.js) : personne qui n'a pas parlé depuis
//      AFK_SILENCE_MIN minutes, sans caméra ni partage d'écran et sans autre activité → AFK.
//      Dès qu'elle reparle (ou écrit, ou touche à son micro…), elle compte de nouveau.
//   4. À plusieurs dans un vocal que le bot n'écoute pas : seule la sourdine compte.
const { MessageFlags } = require('discord.js');
const cfg = require('../config');

const MIN = 60_000;
const state = new Map(); // "guildId:userId" → { lastActive }
const key = (guildId, userId) => `${guildId}:${userId}`;

const isDeaf = (v) => !!(v?.selfDeaf || v?.serverDeaf);

function get(member) {
  const k = key(member.guild.id, member.id);
  let s = state.get(k);
  if (!s) { s = { lastActive: Date.now() }; state.set(k, s); }
  return s;
}

// La personne a parlé ou fait quelque chose
function markActive(member) {
  if (!member?.guild || member.user?.bot || !member.voice?.channelId) return;
  get(member).lastActive = Date.now();
}

function onVoiceUpdate(oldState, newState) {
  const member = newState.member || oldState.member;
  if (!member || member.user.bot) return;
  if (!newState.channelId) { state.delete(key(member.guild.id, member.id)); return; }
  const changed =
    oldState.channelId !== newState.channelId ||
    oldState.selfMute !== newState.selfMute ||
    oldState.selfDeaf !== newState.selfDeaf ||
    oldState.selfVideo !== newState.selfVideo ||
    oldState.streaming !== newState.streaming;
  if (changed) get(member).lastActive = Date.now();
}

function isAfk(member, now = Date.now()) {
  const v = member.voice;
  if (isDeaf(v)) return true;
  const listen = require('./listen'); // chargé ici pour éviter une boucle entre les deux fichiers
  if (v.selfVideo || v.streaming) return false;
  // Seul dans un vocal : on peut être là sans parler (jeu, musique…), donc ça compte
  const others = v.channel ? v.channel.members.filter((m) => !m.user.bot && m.id !== member.id && !isDeaf(m.voice)).size : 0;
  if (others === 0) return false;
  // À plusieurs, dans le vocal écouté par le bot : celui qui ne parle plus depuis longtemps est AFK
  if (!listen.listening(member.guild.id, v.channelId)) return false;
  return now - get(member).lastActive >= cfg.AFK_SILENCE_MIN * MIN;
}

// Anciens boutons « Je suis là ! » encore affichés : on les fait simplement disparaître
async function handle(i) {
  if (i.member) markActive(i.member);
  await i.reply({ content: 'Plus besoin de cliquer, le bot entend maintenant qui parle 👂', flags: MessageFlags.Ephemeral }).catch(() => {});
  await i.message?.delete().catch(() => {});
}

module.exports = { markActive, onVoiceUpdate, isAfk, isDeaf, handle, _state: state };
