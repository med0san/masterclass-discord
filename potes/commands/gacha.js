// 🎴 Roll anime : tire des persos d'anime (avec leur image), claim-les et monte ta collection.
// Les persos viennent du top MyAnimeList (API Jikan, gratuite, sans clé). Chaque perso n'a qu'un
// seul propriétaire sur le serveur. Les persos mineurs sont écartés (âge < 18 ou collégien/lycéen).
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, rand } = require('../utils');

const API = 'https://api.jikan.moe/v4';
const PAGES = 24; // 24 × 25 = les 600 persos les plus aimés de MyAnimeList
const CACHE = path.join(process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data'), 'anime-pool.json');
const G = {
  FREE_ROLLS: 6, // rolls gratuits par heure
  ROLL_PRICE: 250, // roll supplémentaire
  CLAIM_CD: 2 * 3600_000, // un claim toutes les 2 h
  CLAIM_WINDOW: 60_000, // 1 min pour claim un roll
};
const RARITY = [
  { max: 25, name: 'Légendaire', emoji: '💎', color: 0xf1c40f, value: 6000 },
  { max: 100, name: 'Épique', emoji: '🟣', color: 0x9b59b6, value: 2000 },
  { max: 250, name: 'Rare', emoji: '🔵', color: 0x3498db, value: 600 },
  { max: Infinity, name: 'Commun', emoji: '⚪', color: 0x95a5a6, value: 200 },
];
const rarityOf = (rank) => RARITY.find((r) => rank <= r.max);

// ---------- Les persos (récupérés une fois, gardés en cache) ----------
let pool = null; // [{ id, name, image, fav, rank }]
let loading = null;
const MINOR = /\b(middle school|junior high|elementary school|grade school|high school|first[- ]year student|second[- ]year student|third[- ]year student)\b/i;
function isMinor(about) {
  if (!about) return false;
  const m = about.match(/\bAge[^:\n]{0,20}:\s*(\d{1,3})/i);
  if (m && +m[1] < 18) return true;
  return MINOR.test(about);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJSON(url) {
  for (let k = 0; k < 4; k++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'PassionePrimeBot/1.0' } }).catch(() => null);
    if (res?.ok) return res.json();
    await sleep(res?.status === 429 ? 3000 : 1500);
  }
  throw new Error(`Jikan injoignable (${url})`);
}
async function loadPool() {
  if (pool) return pool;
  if (loading) return loading;
  loading = (async () => {
    try {
      const cached = JSON.parse(fs.readFileSync(CACHE, 'utf8'));
      if (cached.at > Date.now() - 7 * 86_400_000 && cached.pool?.length) { pool = cached.pool; return pool; }
    } catch { /* pas de cache */ }
    const all = [];
    for (let page = 1; page <= PAGES; page++) {
      const j = await getJSON(`${API}/top/characters?page=${page}`);
      for (const c of j.data || []) all.push(c);
      await sleep(1200); // l'API limite à ~1 requête/s
    }
    const list = all
      .filter((c) => c.images?.jpg?.image_url && !isMinor(c.about))
      .map((c) => ({ id: c.mal_id, name: c.name, image: c.images.jpg.image_url, fav: c.favorites || 0 }))
      .sort((a, b) => b.fav - a.fav)
      .map((c, k) => ({ ...c, rank: k + 1 }));
    pool = list;
    try { fs.mkdirSync(path.dirname(CACHE), { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify({ at: Date.now(), pool })); } catch { /* tant pis */ }
    console.log(`🎴 [potes] ${pool.length} persos d'anime chargés (${all.length - pool.length} écartés)`);
    return pool;
  })().finally(() => { loading = null; });
  return loading;
}
// La série d'un perso (demandée une fois, puis gardée)
const seriesCache = new Map();
async function seriesOf(id) {
  if (seriesCache.has(id)) return seriesCache.get(id);
  let s = null;
  try {
    const j = await getJSON(`${API}/characters/${id}/full`);
    const a = (j.data?.anime || [])[0]?.anime?.title || (j.data?.manga || [])[0]?.manga?.title;
    s = a || null;
  } catch { /* sans série */ }
  seriesCache.set(id, s);
  return s;
}

// ---------- Données du serveur ----------
function gstore(gid) {
  const g = db.guild(gid);
  g.gacha ??= { owners: {}, rolls: {}, trades: {} };
  return g.gacha;
}
const byId = (id) => pool?.find((c) => c.id === +id);

function card(c, series, ownerId, extra = '') {
  const r = rarityOf(c.rank);
  return new EmbedBuilder()
    .setColor(r.color)
    .setTitle(`${r.emoji} ${c.name}`)
    .setDescription(`${series ? `📺 *${series}*\n` : ''}${r.emoji} **${r.name}** • #${c.rank} • valeur ${money(r.value)}\n${ownerId ? `💞 Appartient à <@${ownerId}>` : '✨ Libre : clique vite pour le claim !'}${extra}`)
    .setImage(c.image)
    .setFooter({ text: `❤️ ${fmt(c.fav)} fans sur MyAnimeList` });
}
const claimRow = (msgKey, disabled) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`gacha:claim:${msgKey}`).setLabel('Claim').setEmoji('💖').setStyle(ButtonStyle.Success).setDisabled(disabled))];

function findOwned(gid, userId, query) {
  const q = query.toLowerCase().trim();
  const mine = Object.entries(gstore(gid).owners).filter(([, u]) => u === userId).map(([id]) => byId(id)).filter(Boolean);
  return mine.find((c) => c.name.toLowerCase() === q) || mine.find((c) => c.name.toLowerCase().includes(q));
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('roll').setDescription(`🎴 Tire un perso d'anime au hasard (${G.FREE_ROLLS} gratuits par heure)`),
    async execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      const hour = Math.floor(Date.now() / 3600_000);
      if (u.rollHour !== hour) { u.rollHour = hour; u.rollsUsed = 0; }
      const free = u.rollsUsed < G.FREE_ROLLS;
      if (!free && u.coins < G.ROLL_PRICE) return i.reply({ embeds: [err(`Plus de rolls gratuits cette heure-ci, et il faut ${money(G.ROLL_PRICE)} pour un roll en plus (tu as ${money(u.coins)}).`)], flags: MessageFlags.Ephemeral });
      await i.deferReply();
      let list;
      try { list = await loadPool(); } catch (e) {
        return i.editReply({ embeds: [err('Impossible de joindre la base des persos pour l\'instant, réessaie dans une minute.')] });
      }
      if (!list.length) return i.editReply({ embeds: [err('Aucun perso disponible.')] });
      if (free) u.rollsUsed++; else u.coins -= G.ROLL_PRICE;
      // Les persos rares sortent moins souvent
      const weight = (c) => (c.rank <= 25 ? 1 : c.rank <= 100 ? 3 : c.rank <= 250 ? 6 : 10);
      const total = list.reduce((s, c) => s + weight(c), 0);
      let r = Math.random() * total, c = list[0];
      for (const x of list) { r -= weight(x); if (r < 0) { c = x; break; } }
      const gs = gstore(i.guild.id);
      const owner = gs.owners[c.id];
      const left = free ? `${G.FREE_ROLLS - u.rollsUsed} roll(s) gratuit(s) restant(s) cette heure` : `roll payé ${money(G.ROLL_PRICE)}`;
      const series = await seriesOf(c.id);
      const key = `${Date.now().toString(36)}${rand(10, 99)}`;
      gs.rolls[key] = { id: c.id, at: Date.now(), by: i.user.id };
      for (const [k, v] of Object.entries(gs.rolls)) if (Date.now() - v.at > 10 * 60_000) delete gs.rolls[k];
      db.save();
      await i.editReply({ content: `🎴 ${i.user} roll… *(${left})*`, embeds: [card(c, series, owner)], components: owner ? [] : claimRow(key, false), allowedMentions: { users: [] } });
      if (!owner) setTimeout(() => { if (gs.rolls[key] && !gs.owners[c.id]) i.editReply({ components: claimRow(key, true) }).catch(() => {}); }, G.CLAIM_WINDOW);
    },
  },
  {
    data: new SlashCommandBuilder().setName('collection').setDescription('🎴 Ta collection de persos (ou celle d\'un pote)')
      .addUserOption((o) => o.setName('membre').setDescription('Le pote')),
    async execute(i) {
      const t = i.options.getUser('membre') || i.user;
      await loadPool().catch(() => null);
      const mine = Object.entries(gstore(i.guild.id).owners).filter(([, u]) => u === t.id).map(([id]) => byId(id)).filter(Boolean).sort((a, b) => a.rank - b.rank);
      if (!mine.length) return i.reply({ embeds: [embed(`${t} n'a encore aucun perso. \`/roll\` pour commencer 🎴`)], allowedMentions: { users: [] } });
      const value = mine.reduce((s, c) => s + rarityOf(c.rank).value, 0);
      const lines = mine.slice(0, 25).map((c) => `${rarityOf(c.rank).emoji} **${c.name}** • #${c.rank}`);
      const e = embed(`${lines.join('\n')}${mine.length > 25 ? `\n… et ${mine.length - 25} autres` : ''}\n\n💰 Valeur totale : ${money(value)}`, rarityOf(mine[0].rank).color)
        .setTitle(`🎴 Collection de ${t.displayName || t.username} (${mine.length})`)
        .setThumbnail(mine[0].image);
      i.reply({ embeds: [e], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('vendreperso').setDescription('💰 Vendre un de tes persos à sa valeur (il redevient libre)')
      .addStringOption((o) => o.setName('perso').setDescription('Son nom').setRequired(true)),
    async execute(i) {
      await loadPool().catch(() => null);
      const c = findOwned(i.guild.id, i.user.id, i.options.getString('perso'));
      if (!c) return i.reply({ embeds: [err('Tu n\'as pas ce perso. Regarde `/collection`.')], flags: MessageFlags.Ephemeral });
      const v = rarityOf(c.rank).value;
      delete gstore(i.guild.id).owners[c.id];
      db.user(i.guild.id, i.user.id).coins += v;
      db.save();
      i.reply({ embeds: [ok(`Tu vends **${c.name}** pour ${money(v)}. Il redevient libre 👋`)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('echangeperso').setDescription('🔄 Proposer un échange de persos à un pote')
      .addUserOption((o) => o.setName('membre').setDescription('Avec qui').setRequired(true))
      .addStringOption((o) => o.setName('donne').setDescription('Le perso que tu donnes').setRequired(true))
      .addStringOption((o) => o.setName('recois').setDescription('Le perso que tu veux en échange').setRequired(true)),
    async execute(i) {
      await loadPool().catch(() => null);
      const t = i.options.getUser('membre');
      if (t.bot || t.id === i.user.id) return i.reply({ embeds: [err('Choisis un vrai pote.')], flags: MessageFlags.Ephemeral });
      const give = findOwned(i.guild.id, i.user.id, i.options.getString('donne'));
      const get = findOwned(i.guild.id, t.id, i.options.getString('recois'));
      if (!give) return i.reply({ embeds: [err('Tu n\'as pas le perso que tu veux donner.')], flags: MessageFlags.Ephemeral });
      if (!get) return i.reply({ embeds: [err(`${t} n'a pas ce perso.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      const gs = gstore(i.guild.id);
      const key = Date.now().toString(36);
      gs.trades[key] = { a: i.user.id, b: t.id, give: give.id, get: get.id, at: Date.now() };
      db.save();
      i.reply({
        content: `${t}`,
        embeds: [embed(`🔄 ${i.user} te propose un échange :\n\n➡️ Il te donne ${rarityOf(give.rank).emoji} **${give.name}**\n⬅️ Contre ton ${rarityOf(get.rank).emoji} **${get.name}**`).setThumbnail(give.image)],
        components: [new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId(`gacha:ok:${key}`).setLabel('Accepter').setEmoji('🤝').setStyle(ButtonStyle.Success),
          new ButtonBuilder().setCustomId(`gacha:no:${key}`).setLabel('Refuser').setStyle(ButtonStyle.Secondary))],
        allowedMentions: { users: [t.id] },
      });
    },
  },
];

module.exports.buttons = {
  async gacha(i, [action, key]) {
    const gs = gstore(i.guild.id);
    if (action === 'claim') {
      const roll = gs.rolls[key];
      await loadPool().catch(() => null);
      if (roll && gs.owners[roll.id]) return i.reply({ content: '😬 Quelqu\'un l\'a déjà claim !', flags: MessageFlags.Ephemeral });
      if (!roll || Date.now() - roll.at > G.CLAIM_WINDOW) return i.reply({ content: '⏰ Trop tard pour claim ce roll.', flags: MessageFlags.Ephemeral });
      if (gs.owners[roll.id]) return i.reply({ content: '😬 Quelqu\'un l\'a déjà claim !', flags: MessageFlags.Ephemeral });
      const u = db.user(i.guild.id, i.user.id);
      const wait = (u.lastClaim || 0) + G.CLAIM_CD - Date.now();
      if (wait > 0) return i.reply({ content: `⏳ Prochain claim possible <t:${Math.floor((Date.now() + wait) / 1000)}:R>.`, flags: MessageFlags.Ephemeral });
      gs.owners[roll.id] = i.user.id;
      u.lastClaim = Date.now();
      db.save();
      const c = byId(roll.id);
      return i.update({ content: `💖 ${i.user} claim **${c?.name || 'ce perso'}** !`, embeds: c ? [card(c, seriesCache.get(c.id), i.user.id)] : [], components: [], allowedMentions: { users: [] } });
    }
    const tr = gs.trades[key];
    if (!tr) return i.reply({ content: 'Cet échange n\'existe plus.', flags: MessageFlags.Ephemeral });
    if (i.user.id !== tr.b && !(action === 'no' && i.user.id === tr.a)) return i.reply({ content: 'Cet échange ne te concerne pas.', flags: MessageFlags.Ephemeral });
    delete gs.trades[key];
    if (action === 'no') { db.save(); return i.update({ content: '', embeds: [embed('❌ Échange refusé.', 0x95a5a6)], components: [] }); }
    if (gs.owners[tr.give] !== tr.a || gs.owners[tr.get] !== tr.b) { db.save(); return i.update({ content: '', embeds: [err('Un des deux persos a changé de propriétaire entre-temps.')], components: [] }); }
    gs.owners[tr.give] = tr.b;
    gs.owners[tr.get] = tr.a;
    db.save();
    await loadPool().catch(() => null);
    i.update({ content: '', embeds: [ok(`🔄 Échange fait ! <@${tr.b}> reçoit **${byId(tr.give)?.name}**, <@${tr.a}> reçoit **${byId(tr.get)?.name}**.`)], components: [], allowedMentions: { users: [] } });
  },
};

module.exports._test = { isMinor, loadPool, rarityOf, setPool: (p) => { pool = p; } };
// Préchargement en arrière-plan au démarrage (sans bloquer le bot)
setTimeout(() => loadPool().catch((e) => console.warn('[potes] persos :', e.message)), 20_000);
