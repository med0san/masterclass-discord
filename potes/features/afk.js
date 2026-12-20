// 😴 Détection AFK en vocal : les absents ne gagnent ni XP vocal, ni minutes, ni temps /potes.
//   1. En sourdine (casque coupé) → AFK.
//   2. Seul dans un vocal : toujours compté (sauf sourdine).
//   3. À plusieurs dans le vocal écouté par le bot (voir listen.js) : personne qui n'a pas parlé depuis
//      AFK_SILENCE_MIN minutes, sans caméra ni partage d'écran et sans autre activité → AFK.
//      Dès qu'elle reparle (ou écrit, ou touche à son micro…), elle compte de nouveau.
//   4. À plusieurs dans un vocal que le bot n'écoute pas : seule la sourdine compte.
const { MessageFlags } = require('discord.js');
const cfg = require('../config');

const db = require('../db');

const MIN = 60_000;
// Dernière activité de chacun, gardée dans les données du bot : un redémarrage
// (mise à jour du code) ne remet plus les compteurs à zéro.
const store = (gid) => { const g = db.guild(gid); g.voiceActive ??= {}; return g.voiceActive; };

const isDeaf = (v) => !!(v?.selfDeaf || v?.serverDeaf);

function lastActive(member) {
  const st = store(member.guild.id);
  if (!st[member.id]) { st[member.id] = Date.now(); db.save(); } // inconnu : on lui laisse le temps
  return st[member.id];
}
function touch(member) {
  store(member.guild.id)[member.id] = Date.now();
  db.save();
}

// La personne a parlé ou fait quelque chose.
// quiet : seulement si on ne la connaît pas encore (ne remet pas à zéro un compteur existant)
function markActive(member, { quiet = false } = {}) {
  if (!member?.guild || member.user?.bot || !member.voice?.channelId) return;
  if (quiet) lastActive(member); else touch(member);
}

function onVoiceUpdate(oldState, newState) {
  const member = newState.member || oldState.member;
  if (!member || member.user.bot) return;
  if (!newState.channelId) { delete store(member.guild.id)[member.id]; db.save(); return; }
  const changed =
    oldState.channelId !== newState.channelId ||
    oldState.selfMute !== newState.selfMute ||
    oldState.selfDeaf !== newState.selfDeaf ||
    oldState.selfVideo !== newState.selfVideo ||
    oldState.streaming !== newState.streaming;
  if (changed) touch(member);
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
  return now - lastActive(member) >= cfg.AFK_SILENCE_MIN * MIN;
}

// Anciens boutons « Je suis là ! » encore affichés : on les fait simplement disparaître
async function handle(i) {
  if (i.member) markActive(i.member);
  await i.reply({ content: 'Plus besoin de cliquer, le bot entend maintenant qui parle 👂', flags: MessageFlags.Ephemeral }).catch(() => {});
  await i.message?.delete().catch(() => {});
}

module.exports = { markActive, onVoiceUpdate, isAfk, isDeaf, handle };
