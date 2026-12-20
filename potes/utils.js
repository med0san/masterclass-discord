const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const cfg = require('./config');
const db = require('./db');

// XP nécessaire pour passer du niveau l au niveau l+1
const xpForLevel = (l) => 5 * l * l + 50 * l + 100;

function levelInfo(totalXp) {
  let level = 0, rest = totalXp;
  while (rest >= xpForLevel(level)) { rest -= xpForLevel(level); level++; }
  return { level, current: rest, needed: xpForLevel(level) };
}

function bar(current, max, size = 14) {
  const filled = Math.max(0, Math.min(size, Math.round((current / max) * size)));
  return '▰'.repeat(filled) + '▱'.repeat(size - filled);
}

const fmt = (n) => Math.floor(n).toLocaleString('fr-FR');
const money = (n) => `**${fmt(n)}** ${cfg.CURRENCY}`;
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function embed(desc, color = cfg.COLOR) {
  const e = new EmbedBuilder().setColor(color);
  if (desc) e.setDescription(desc);
  return e;
}
const ok = (d) => embed(`✅ ${d}`, cfg.COLOR_OK);
const err = (d) => embed(`❌ ${d}`, cfg.COLOR_ERR);

function isAdmin(member) {
  return member.id === cfg.OWNER_ID || member.permissions.has(PermissionFlagsBits.Administrator) || member.permissions.has(PermissionFlagsBits.ManageGuild);
}

// Mots qui permettent de deviner un salon quand il n'a pas été choisi avec /config salon
const GUESS = {
  welcome: ['bienvenue', 'welcome'],
  general: ['general', 'général', 'discussion'],
  levels: ['niveau', 'level', 'rang'],
  birthdays: ['anniv', 'birthday'],
  counting: ['compteur', 'counting'],
  announces: ['annonce'],
  events: ['evenement', 'événement', 'event'],
};

// Le salon choisi pour un usage (bienvenue, niveaux…), sinon on le devine d'après son nom
function channelByKey(guild, key) {
  const id = db.guild(guild.id).config.channels?.[key];
  const set = id && guild.channels.cache.get(id);
  if (set) return set;
  const words = GUESS[key];
  if (!words) return null;
  return guild.channels.cache.find((c) => c.isTextBased?.() && !c.isVoiceBased?.() && !c.isThread?.() && words.some((w) => c.name.toLowerCase().includes(w))) || null;
}

function parseDuration(str) {
  const m = String(str).trim().toLowerCase().match(/^(\d+)\s*(s|sec|m|min|h|j|d)?$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  const u = m[2] || 'm';
  const mult = { s: 1, sec: 1, m: 60, min: 60, h: 3600, j: 86400, d: 86400 }[u];
  return n * mult * 1000;
}

function cooldownLeft(last, ms) {
  const left = (last || 0) + ms - Date.now();
  if (left <= 0) return null;
  const t = Math.ceil(left / 1000); // en secondes, arrondi au-dessus (évite « 9 min 60 s »)
  const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
  return h ? `${h} h ${m} min` : m ? `${m} min${s ? ` ${s} s` : ""}` : `${s} s`;
}

module.exports = { xpForLevel, levelInfo, bar, fmt, money, rand, pick, embed, ok, err, isAdmin, channelByKey, parseDuration, cooldownLeft };
