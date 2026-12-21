// 💾 Sauvegarde des données du bot DANS Discord, pour qu'un redéploiement n'efface plus rien.
// L'hébergeur efface les fichiers du conteneur à chaque mise à jour du code. Donc :
//   - toutes les minutes (et à l'arrêt), les données du serveur sont envoyées en fichier
//     dans un salon privé « sauvegarde-bot » (un seul message, modifié à chaque fois) ;
//   - une copie du jour est gardée en plus (les 7 derniers jours) en cas de pépin ;
//   - au démarrage, si la sauvegarde est plus récente que les données locales, on la recharge.
const { ChannelType, PermissionFlagsBits, AttachmentBuilder } = require('discord.js');
const db = require('../db');
const { homeGuilds, isHome } = require('../home');

const TOPIC = 'potes:sauvegarde — fichier de sauvegarde du bot, ne pas supprimer ni écrire ici';
const EVERY_MS = 60_000;
const KEEP_DAILY = 7;
const LATEST = '💾 Sauvegarde (dernière)';
const DAILY = '🗓️ Copie du';

let client = null;
let current = null;
// Pendant un redéploiement, l'ancien et le nouveau bot tournent quelques instants en même temps.
// Chaque bot a son identifiant : si l'ancien écrit une sauvegarde plus récente juste avant de s'arrêter,
// le nouveau la reprend au lieu de l'écraser (sinon ce qui s'est passé pendant ce moment est perdu).
const INSTANCE = Math.random().toString(36).slice(2, 10);
const BOOT = Date.now();
const ADOPT_WINDOW = 15 * 60_000;
// Passation : au démarrage, le nouveau bot reste « en attente » (il ne répond à rien, ne compte rien)
// tant que l'ancien tourne encore. L'ancien écrit une sauvegarde « finale » en s'arrêtant : le nouveau
// la reprend et prend la main. Comme ça, jamais deux bots actifs en même temps.
const OTHER_ALIVE_MS = 150_000; // une sauvegarde d'un autre bot de moins de 2 min 30 = il tourne encore
const MAX_WAIT_MS = 6 * 60_000;
let live = false;
let warnedTwin = false;
let final = false;
const isLive = () => live;

async function readLatest(guild) {
  const ch = await findChannel(guild, false);
  if (!ch) return null;
  const latest = (await botMessages(ch, guild.members.me.id)).find((m) => m.content.startsWith(LATEST));
  if (!latest) return null;
  try { return await (await fetch(latest.attachments.first().url)).json(); } catch { return null; }
}
function adopt(guild, saved) {
  if (!saved?.data?.users || (saved.savedAt || 0) <= (db.guild(guild.id).savedAt || 0)) return false;
  db.replaceGuild(guild.id, { ...saved.data, savedAt: saved.savedAt });
  db.save();
  console.log(`💾 [potes] ${guild.name} : données de l'ancien bot reprises (${new Date(saved.savedAt).toISOString()})`);
  return true;
}
// Attend que l'ancien bot ait fini, reprend ses dernières données, puis passe actif
async function waitLive(c) {
  const t0 = Date.now();
  for (;;) {
    let busy = false;
    for (const guild of homeGuilds(c)) {
      const saved = await readLatest(guild);
      const other = saved && saved.instance && saved.instance !== INSTANCE;
      if (other && !saved.final && Date.now() - (saved.savedAt || 0) < OTHER_ALIVE_MS) busy = true;
      else if (other) adopt(guild, saved);
    }
    if (!busy || Date.now() - t0 > MAX_WAIT_MS) break;
    console.log('⏳ [potes] l\'ancien bot tourne encore, on attend qu\'il passe la main…');
    await new Promise((r) => setTimeout(r, 3_000)); // on regarde souvent : la passation doit être la plus courte possible
  }
  // dernière reprise au cas où sa sauvegarde finale vient d'arriver
  for (const guild of homeGuilds(c)) adopt(guild, await readLatest(guild));
  live = true;
  console.log(`▶️ [potes] bot actif (après ${Math.round((Date.now() - t0) / 1000)} s d'attente)`);
}

async function findChannel(guild, create) {
  let ch = guild.channels.cache.find((c) => c.type === ChannelType.GuildText && c.topic?.startsWith('potes:sauvegarde'));
  if (ch || !create) return ch || null;
  ch = await guild.channels.create({
    name: '💾｜・sauvegarde-bot',
    type: ChannelType.GuildText,
    topic: TOPIC,
    permissionOverwrites: [
      { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
      { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.ManageMessages] },
    ],
    reason: 'Sauvegarde des niveaux, pièces et stats du bot',
  }).catch((e) => { console.error('[potes] sauvegarde : salon impossible à créer :', e.message); return null; });
  return ch;
}

const botMessages = async (ch, botId) => [...(await ch.messages.fetch({ limit: 50 }).catch(() => new Map())).values()]
  .filter((m) => m.author.id === botId && m.attachments.size);

// Au démarrage : recharge la sauvegarde si elle est plus récente. Renvoie true si une sauvegarde existe.
async function restore(guild) {
  const ch = await findChannel(guild, false);
  if (!ch) return false;
  const msgs = (await botMessages(ch, guild.members.me.id)).sort((a, b) => (b.editedTimestamp || b.createdTimestamp) - (a.editedTimestamp || a.createdTimestamp));
  for (const m of msgs) {
    try {
      const res = await fetch(m.attachments.first().url);
      if (!res.ok) continue;
      const saved = await res.json();
      if (!saved?.data?.users) continue;
      const local = db.guild(guild.id);
      if ((saved.savedAt || 0) > (local.savedAt || 0)) {
        db.replaceGuild(guild.id, { ...saved.data, savedAt: saved.savedAt });
        db.save();
        console.log(`💾 [potes] ${guild.name} : sauvegarde du ${new Date(saved.savedAt).toISOString()} rechargée (${Object.keys(saved.data.users).length} membres)`);
      }
      return true;
    } catch (e) {
      console.warn('[potes] sauvegarde illisible, on essaie la précédente :', e.message);
    }
  }
  return false;
}

async function backupGuild(guild) {
  if (!live) return; // en attente de passation : on n'écrit rien
  const ch = await findChannel(guild, true);
  if (!ch) return;
  const msgs = await botMessages(ch, guild.members.me.id);
  const latest = msgs.find((m) => m.content.startsWith(LATEST));

  // Juste après un démarrage : l'ancien bot a-t-il sauvegardé plus récent que nous ? Alors on le reprend.
  if (latest && Date.now() - BOOT < ADOPT_WINDOW) {
    try {
      const saved = await (await fetch(latest.attachments.first().url)).json();
      if (saved?.instance && saved.instance !== INSTANCE && (saved.savedAt || 0) > (db.guild(guild.id).savedAt || 0)) {
        db.replaceGuild(guild.id, { ...saved.data, savedAt: saved.savedAt });
        db.save();
        console.log(`💾 [potes] ${guild.name} : reprise de la dernière sauvegarde de l'ancien bot (${new Date(saved.savedAt).toISOString()})`);
        return;
      }
    } catch (e) { console.warn('[potes] sauvegarde : lecture impossible', e.message); }
  }

  // Un autre bot écrit des sauvegardes alors qu'on est actif : deux bots tournent avec le même token
  if (latest && Date.now() - BOOT >= ADOPT_WINDOW && !warnedTwin) {
    try {
      const saved = await (await fetch(latest.attachments.first().url)).json();
      if (saved?.instance && saved.instance !== INSTANCE && (saved.savedAt || 0) > (db.guild(guild.id).savedAt || 0) && !saved.final) {
        warnedTwin = true;
        console.warn('⚠️ [potes] un AUTRE bot Masterclass tourne en même temps (même token) !');
        await ch.send('⚠️ **Deux bots Masterclass semblent tourner en même temps** (même token). Ça casse les boutons (braquages, claims…) et compte l\'XP en double. Vérifie sur Northflank qu\'il n\'y a qu\'une seule instance, et qu\'aucun autre service ou PC ne lance le bot.').catch(() => {});
      }
    } catch { /* tant pis */ }
  }

  const g = db.guild(guild.id);
  const savedAt = Date.now();
  g.savedAt = savedAt;
  const file = () => new AttachmentBuilder(Buffer.from(JSON.stringify({ guildId: guild.id, instance: INSTANCE, boot: BOOT, final, savedAt, data: g })), { name: `potes-${guild.id}.json` });
  const content = `${LATEST} — <t:${Math.floor(savedAt / 1000)}:R>`;
  if (latest) await latest.edit({ content, files: [file()], attachments: [] });
  else await ch.send({ content, files: [file()] });

  // Une copie par jour, on garde les 7 dernières
  const day = new Date(savedAt).toISOString().slice(0, 10);
  const daily = msgs.filter((m) => m.content.startsWith(DAILY)).sort((a, b) => b.createdTimestamp - a.createdTimestamp);
  if (!daily.some((m) => m.content.includes(day))) {
    await ch.send({ content: `${DAILY} ${day}`, files: [file()] });
    for (const old of daily.slice(KEEP_DAILY - 1)) await old.delete().catch(() => {});
  }
  db.save();
}

function backupAll() {
  if (!client?.isReady()) return Promise.resolve();
  if (current) return current; // une sauvegarde est déjà en cours : on attend celle-là
  current = (async () => {
    for (const guild of homeGuilds(client)) await backupGuild(guild).catch((e) => console.error(`[potes] sauvegarde ${guild.name} :`, e.message));
  })().finally(() => { current = null; });
  return current;
}

function start(c) {
  client = c;
  setInterval(backupAll, EVERY_MS);
  // À l'arrêt (redéploiement) : dernière sauvegarde avant de quitter
  if (!process.listenerCount('SIGTERM')) {
    process.once('SIGTERM', async () => {
      console.log('💾 [potes] arrêt : dernière sauvegarde (passation au nouveau bot)…');
      final = true;
      const wasLive = live;
      if (wasLive) await Promise.race([(current || Promise.resolve()).then(() => backupAll()), new Promise((r) => setTimeout(r, 8000))]);
      live = false;
      db.saveNow();
      process.exit(0);
    });
  }
}

module.exports = { start, restore, backupAll, waitLive, isLive };
