// 👂 Le bot rejoint le vocal où il y a le plus de monde pour savoir QUI PARLE.
// Il n'enregistre rien : il note seulement l'heure où chacun a parlé pour la dernière fois.
// Il change de vocal tout seul quand un autre devient plus peuplé, et repart quand il n'y a plus personne.
const { ChannelType } = require('discord.js');
const db = require('../db');
const afk = require('./afk');
const { homeGuilds, isHome } = require('../home');

let voice = null;
try { voice = require('@discordjs/voice'); } catch (e) { console.warn('⚠ [potes] @discordjs/voice absent : le bot ne pourra pas écouter qui parle.', e.message); }

const conns = new Map(); // guildId → { channelId, since, ready }
const timers = new Map();

const humansIn = (ch) => ch.members.filter((m) => !m.user.bot && !afk.isDeaf(m.voice)).size;

// Le vocal à écouter : celui avec le plus de monde (au moins 2 : seul, on n'a pas besoin de parler), hors salon AFK et « Crée ton vocal »
function bestChannel(guild) {
  const conf = db.guild(guild.id).config.channels || {};
  const skip = new Set([conf.voiceHub, conf.voiceAfk, guild.afkChannelId].filter(Boolean));
  let best = null, n = 1;
  for (const ch of guild.channels.cache.values()) {
    if (ch.type !== ChannelType.GuildVoice || skip.has(ch.id)) continue;
    if (!ch.joinable) continue;
    const h = humansIn(ch);
    if (h > n) { best = ch; n = h; }
  }
  return best;
}

function leave(guildId) {
  voice?.getVoiceConnection(guildId)?.destroy();
  conns.delete(guildId);
}

async function join(ch) {
  const guild = ch.guild;
  leave(guild.id);
  const c = voice.joinVoiceChannel({ channelId: ch.id, guildId: guild.id, adapterCreator: guild.voiceAdapterCreator, selfDeaf: false, selfMute: true });
  const info = { channelId: ch.id, since: Date.now(), ready: false };
  conns.set(guild.id, info);
  c.on('error', (e) => console.warn('[potes] écoute vocal :', e.message));
  c.on(voice.VoiceConnectionStatus.Disconnected, async () => {
    try {
      await Promise.race([voice.entersState(c, voice.VoiceConnectionStatus.Signalling, 5000), voice.entersState(c, voice.VoiceConnectionStatus.Connecting, 5000)]);
    } catch { if (conns.get(guild.id) === info) leave(guild.id); }
  });
  try {
    await voice.entersState(c, voice.VoiceConnectionStatus.Ready, 20_000);
  } catch (e) {
    console.warn(`[potes] impossible d'écouter ${ch.name} :`, e.message);
    if (conns.get(guild.id) === info) leave(guild.id);
    return;
  }
  info.ready = true;
  info.since = Date.now();
  // Ceux qui sont déjà là ont le temps de parler avant d'être comptés AFK
  for (const m of ch.members.values()) afk.markActive(m, { quiet: true });
  c.receiver.speaking.on('start', (userId) => {
    const m = guild.members.cache.get(userId);
    if (m) afk.markActive(m);
  });
  console.log(`👂 [potes] ${guild.name} : écoute de « ${ch.name} »`);
}

async function update(guild) {
  if (!voice) return;
  const cur = conns.get(guild.id);
  const curCh = cur && guild.channels.cache.get(cur.channelId);
  const best = bestChannel(guild);
  if (!best) { if (cur) leave(guild.id); return; }
  if (curCh && (best.id === curCh.id || humansIn(curCh) >= humansIn(best))) return; // on ne bouge que s'il y a mieux
  await join(best);
}

// Après un mouvement en vocal, on réévalue (avec un petit délai pour éviter de sauter partout)
function schedule(guild) {
  clearTimeout(timers.get(guild.id));
  timers.set(guild.id, setTimeout(() => update(guild).catch((e) => console.warn('[potes] écoute :', e.message)), 5000));
}

function start(client) {
  if (!voice) return;
  for (const g of homeGuilds(client)) schedule(g);
  setInterval(() => { for (const g of homeGuilds(client)) update(g).catch(() => {}); }, 60_000);
}

function onVoiceUpdate(oldState, newState) {
  if (!voice) return;
  const guild = newState.guild;
  // Le bot a été sorti du vocal (expulsé, salon supprimé…)
  if (newState.member?.id === guild.members.me?.id && !newState.channelId) conns.delete(guild.id);
  schedule(guild);
}

// Ce vocal est-il écouté par le bot (et depuis assez longtemps pour juger) ?
function listening(guildId, channelId) {
  const c = conns.get(guildId);
  return !!(c && c.ready && c.channelId === channelId);
}

module.exports = { start, onVoiceUpdate, listening, available: () => !!voice };
