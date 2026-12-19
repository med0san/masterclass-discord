// 😴 Détection AFK en vocal : les gens absents ne gagnent ni XP vocal, ni minutes, ni temps /potes.
// Un bot ne peut pas savoir qui parle sans rejoindre le vocal, donc on combine 3 règles :
//   1. En sourdine (casque coupé) → AFK tout de suite.
//   2. Micro coupé depuis longtemps sans rien faire → AFK.
//   3. Aucune activité depuis longtemps → le bot demande « t'es là ? » dans le chat du vocal.
//      Pas de réponse à temps → AFK jusqu'à ce que la personne se manifeste.
// « Activité » = rejoindre/changer de vocal, couper/remettre son micro, caméra ou stream,
// écrire un message, utiliser une commande ou un bouton du bot.
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const { embed, ok, err } = require('../utils');

const MIN = 60_000;
const state = new Map(); // "guildId:userId" → { lastActive, muteSince, afk, check: { channelId, messageId, sentAt } }
const key = (guildId, userId) => `${guildId}:${userId}`;

function get(member) {
  const k = key(member.guild.id, member.id);
  let s = state.get(k);
  if (!s) {
    s = { lastActive: Date.now(), muteSince: isMuted(member.voice) ? Date.now() : null, afk: false, check: null };
    state.set(k, s);
  }
  return s;
}

const isDeaf = (v) => !!(v?.selfDeaf || v?.serverDeaf);
const isMuted = (v) => !!(v?.selfMute || v?.serverMute);

async function deleteCheck(guild, s) {
  if (!s.check) return;
  const { channelId, messageId } = s.check;
  s.check = null;
  const ch = guild.channels.cache.get(channelId);
  const msg = ch && (await ch.messages.fetch(messageId).catch(() => null));
  if (msg) await msg.delete().catch(() => {});
}

// La personne a fait quelque chose → elle n'est plus AFK
function markActive(member) {
  if (!member?.guild || member.user?.bot) return;
  const s = state.get(key(member.guild.id, member.id));
  if (!s) return; // pas en vocal : rien à suivre
  s.lastActive = Date.now();
  s.afk = false;
  if (s.check) deleteCheck(member.guild, s).catch(() => {});
}

function onVoiceUpdate(oldState, newState) {
  const member = newState.member || oldState.member;
  if (!member || member.user.bot) return;
  const k = key(member.guild.id, member.id);

  // Quitte le vocal → on oublie tout
  if (!newState.channelId) {
    const s = state.get(k);
    if (s) { state.delete(k); deleteCheck(member.guild, s).catch(() => {}); }
    return;
  }

  const s = get(member);
  if (isMuted(newState) && !isMuted(oldState)) s.muteSince = Date.now();
  if (!isMuted(newState)) s.muteSince = null;

  // Un changement fait par la personne elle-même = activité
  const changed =
    oldState.channelId !== newState.channelId ||
    oldState.selfMute !== newState.selfMute ||
    oldState.selfDeaf !== newState.selfDeaf ||
    oldState.selfVideo !== newState.selfVideo ||
    oldState.streaming !== newState.streaming;
  if (changed) markActive(member);
}

// Est-ce que cette personne compte comme AFK en ce moment ?
function isAfk(member, now = Date.now()) {
  if (isDeaf(member.voice)) return true;
  const s = get(member);
  if (s.afk) return true;
  if (isMuted(member.voice) && s.muteSince && now - Math.max(s.muteSince, s.lastActive) >= cfg.AFK_MUTE_MIN * MIN) return true;
  return false;
}

// Appelé chaque minute par le compteur vocal, pour les gens qui gagneraient de l'XP
async function checkPresence(member, channel, now = Date.now()) {
  const s = get(member);
  if (s.afk) return;

  // Une question est en attente : pas de réponse à temps → AFK
  if (s.check) {
    if (now - s.check.sentAt < cfg.AFK_CHECK_ANSWER_MIN * MIN) return;
    s.afk = true;
    const ch = member.guild.channels.cache.get(s.check.channelId);
    const msg = ch && (await ch.messages.fetch(s.check.messageId).catch(() => null));
    if (msg) {
      await msg.edit({
        content: `${member}`,
        embeds: [embed(`😴 ${member} ne répond pas : compté **AFK**.\nPlus d'XP vocal tant qu'il ne revient pas. Clique sur le bouton, écris un message ou coupe/remets ton micro pour revenir.`, 0x95a5a6)],
        components: [row(member.id)],
        allowedMentions: { users: [] },
      }).catch(() => {});
    }
    return;
  }

  // Trop longtemps sans activité → on pose la question
  if (now - s.lastActive < cfg.AFK_CHECK_MIN * MIN) return;
  const sent = await channel.send({
    content: `${member}`,
    embeds: [embed(`👀 ${member}, t'es toujours là ?\nClique sur le bouton dans les **${cfg.AFK_CHECK_ANSWER_MIN} min**, sinon tu es compté AFK et tu ne gagnes plus d'XP vocal.`, cfg.COLOR)],
    components: [row(member.id)],
    allowedMentions: { users: [member.id] },
  }).catch(() => null);
  // Si le bot ne peut pas écrire dans ce vocal, on ne bloque personne
  if (sent) s.check = { channelId: channel.id, messageId: sent.id, sentAt: now };
  else s.lastActive = now;
}

const row = (userId) => new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`afk:here:${userId}`).setLabel('Je suis là !').setEmoji('🙋').setStyle(ButtonStyle.Success)
);

// Bouton « Je suis là ! »
async function handle(i, [action, userId]) {
  if (action !== 'here') return;
  if (i.user.id !== userId) return i.reply({ embeds: [err('Ce bouton n\'est pas pour toi 😉')], flags: MessageFlags.Ephemeral });
  const s = state.get(key(i.guild.id, i.user.id));
  if (s) { s.lastActive = Date.now(); s.afk = false; s.check = null; }
  await i.reply({ embeds: [ok('Bien reçu, tu regagnes de l\'XP vocal 🎙️')], flags: MessageFlags.Ephemeral });
  await i.message.delete().catch(() => {});
}

module.exports = { markActive, onVoiceUpdate, isAfk, isDeaf, checkPresence, handle, _state: state };
