// 🎴 Roll anime : tire des persos d'anime (avec leur image), claim-les et monte ta collection.
// Les persos viennent du top AniList (secours : MyAnimeList via Jikan), APIs gratuites sans clé. Chaque perso n'a qu'un
// seul propriétaire sur le serveur. Les persos mineurs sont écartés (âge < 18 ou collégien/lycéen).
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, rand, isAdmin } = require('../utils');

const CACHE = path.join(process.env.DATA_DIR || path.join(__dirname, '..', '..', 'data'), 'anime-pool.json');
const G = {
  FREE_ROLLS: 6, // rolls gratuits par heure
  ROLL_PRICE: 250, // roll supplémentaire
  CLAIM_CD: 2 * 3600_000, // un claim toutes les 2 h
  CLAIM_WINDOW: 120_000, // 2 min pour claim un roll
};
const RARITY = [
  { max: 25, name: 'Légendaire', emoji: '💎', color: 0xf1c40f, value: 6000 },
  { max: 100, name: 'Épique', emoji: '🟣', color: 0x9b59b6, value: 2000 },
  { max: 250, name: 'Rare', emoji: '🔵', color: 0x3498db, value: 600 },
  { max: Infinity, name: 'Commun', emoji: '⚪', color: 0x95a5a6, value: 200 },
];
const rarityOf = (rank) => RARITY.find((r) => rank <= r.max);

// ---------- Les persos (récupérés une fois, gardés en cache) ----------
// Source principale : AniList (GraphQL). Secours : Jikan (MyAnimeList).
// Le roll marche dès la 1re page téléchargée ; le reste arrive en arrière-plan.
let pool = null; // [{ id, name, image, fav, rank, series }]
let filling = null; // téléchargement en cours
let firstPage = null; // promesse : au moins une page prête
const MINOR = /\b(middle school|junior high|elementary school|grade school|high school|first[- ]year student|second[- ]year student|third[- ]year student)\b/i;
function isMinor(about, age) {
  const a = String(age || '').match(/\d{1,3}/);
  if (a && +a[0] < 18) return true;
  if (!about) return false;
  const m = about.match(/\bAge[^:\n]{0,20}:\s*(\d{1,3})/i);
  if (m && +m[1] < 18) return true;
  return MINOR.test(about);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function req(url, opts = {}) {
  for (let k = 0; k < 3; k++) {
    const res = await fetch(url, { ...opts, headers: { 'User-Agent': 'PassionePrimeBot/1.0', Accept: 'application/json', ...(opts.headers || {}) }, signal: AbortSignal.timeout(10_000) }).catch(() => null);
    if (res?.ok) return res.json();
    await sleep(res?.status === 429 ? 5000 : 1500);
  }
  throw new Error(`source injoignable (${url})`);
}
const AL_QUERY = `query ($page: Int) { Page(page: $page, perPage: 50) { characters(sort: FAVOURITES_DESC) {
  id name { full } image { large } favourites age description(asHtml: false)
  media(perPage: 1, sort: POPULARITY_DESC) { nodes { title { romaji english } } } } } }`;
const SOURCES = {
  anilist: {
    pages: 12,
    wait: 2500,
    async page(n) {
      const j = await req('https://graphql.anilist.co', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: AL_QUERY, variables: { page: n } }) });
      return (j.data?.Page?.characters || []).filter((c) => c.image?.large && !isMinor(c.description, c.age)).map((c) => ({
        id: `a${c.id}`, name: c.name?.full || '?', image: c.image.large, fav: c.favourites || 0,
        series: c.media?.nodes?.[0]?.title?.english || c.media?.nodes?.[0]?.title?.romaji || null,
      }));
    },
  },
  jikan: {
    pages: 24,
    wait: 1200,
    async page(n) {
      const j = await req(`https://api.jikan.moe/v4/top/characters?page=${n}`);
      return (j.data || []).filter((c) => c.images?.jpg?.image_url && !isMinor(c.about)).map((c) => ({
        id: `m${c.mal_id}`, name: c.name, image: c.images.jpg.image_url, fav: c.favorites || 0, series: null,
      }));
    },
  },
};
function rerank() {
  pool.sort((a, b) => b.fav - a.fav).forEach((c, k) => { c.rank = k + 1; });
}
function saveCache(src) {
  try { fs.mkdirSync(path.dirname(CACHE), { recursive: true }); fs.writeFileSync(CACHE, JSON.stringify({ at: Date.now(), src, pool })); } catch { /* tant pis */ }
}
// Renvoie la liste dès qu'au moins une page est prête
function loadPool() {
  if (pool?.length) return Promise.resolve(pool);
  if (firstPage) return firstPage;
  try {
    const cached = JSON.parse(fs.readFileSync(CACHE, 'utf8'));
    if (cached.at > Date.now() - 7 * 86_400_000 && cached.pool?.length) { pool = cached.pool; return Promise.resolve(pool); }
  } catch { /* pas de cache */ }
  firstPage = (async () => {
    for (const [name, src] of Object.entries(SOURCES)) {
      try {
        const p1 = await src.page(1);
        if (!p1.length) continue;
        pool = p1;
        rerank();
        // le reste en arrière-plan
        filling = (async () => {
          for (let n = 2; n <= src.pages; n++) {
            await sleep(src.wait);
            try { const more = await src.page(n); const seen = new Set(pool.map((c) => c.id)); pool.push(...more.filter((c) => !seen.has(c.id))); rerank(); } catch (e) { console.warn(`[potes] persos page ${n} :`, e.message); }
          }
          saveCache(name);
          console.log(`🎴 [potes] ${pool.length} persos chargés depuis ${name}`);
        })().finally(() => { filling = null; });
        return pool;
      } catch (e) { console.warn(`[potes] persos (${name}) :`, e.message); }
    }
    throw new Error('aucune source de persos joignable');
  })().finally(() => { firstPage = null; });
  return firstPage;
}
// La série d'un perso (AniList la donne directement ; pour Jikan on la demande une fois)
const seriesCache = new Map();
async function seriesOf(c) {
  if (c.series) return c.series;
  if (!String(c.id).startsWith('m')) return null;
  if (seriesCache.has(c.id)) return seriesCache.get(c.id);
  let s = null;
  try {
    const j = await req(`https://api.jikan.moe/v4/characters/${String(c.id).slice(1)}/full`);
    s = (j.data?.anime || [])[0]?.anime?.title || (j.data?.manga || [])[0]?.manga?.title || null;
  } catch { /* sans série */ }
  seriesCache.set(c.id, s);
  return s;
}

// ---------- Données du serveur ----------
function gstore(gid) {
  const g = db.guild(gid);
  g.gacha ??= { owners: {}, rolls: {}, trades: {} };
  return g.gacha;
}
const byId = (id) => pool?.find((c) => String(c.id) === String(id));

function card(c, series, ownerId, extra = '', until = 0) {
  const r = rarityOf(c.rank);
  return new EmbedBuilder()
    .setColor(r.color)
    .setTitle(`${r.emoji} ${c.name}`)
    .setDescription(`${series ? `📺 *${series}*\n` : ''}${r.emoji} **${r.name}** • #${c.rank} • valeur ${money(r.value)}\n${ownerId ? `💞 Appartient à <@${ownerId}>` : until ? (until > Date.now() ? `✨ Libre : claim-le <t:${Math.floor(until / 1000)}:R> !` : '⌛ Personne ne l\'a claim à temps') : '✨ Libre'}${extra}`)
    .setImage(c.image)
    .setFooter({ text: `❤️ ${fmt(c.fav)} fans` });
}
const claimRow = (msgKey, disabled) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`gacha:claim:${msgKey}`).setLabel(disabled ? 'Trop tard (2 min écoulées)' : 'Claim').setEmoji(disabled ? '⌛' : '💖').setStyle(disabled ? ButtonStyle.Secondary : ButtonStyle.Success).setDisabled(disabled))];

const ownedBy = (gid, userId) => Object.entries(gstore(gid).owners).filter(([, u]) => u === userId).map(([id]) => byId(id)).filter(Boolean).sort((a, b) => a.rank - b.rank);
function findOwned(gid, userId, query) {
  const q = String(query || '').toLowerCase().trim();
  const mine = ownedBy(gid, userId);
  return mine.find((c) => String(c.id).toLowerCase() === q) || mine.find((c) => c.name.toLowerCase() === q) || mine.find((c) => c.name.toLowerCase().includes(q));
}
// Menu déroulant : les persos d'un membre, filtrés par ce qui est tapé (25 max)
async function suggest(i, userId) {
  await loadPool().catch(() => null);
  const typed = String(i.options.getFocused() || '').toLowerCase();
  const list = ownedBy(i.guild.id, userId).filter((c) => c.name.toLowerCase().includes(typed)).slice(0, 25);
  return i.respond(list.map((c) => ({ name: `${rarityOf(c.rank).emoji} ${c.name} (#${c.rank} • ${rarityOf(c.rank).value} pièces)`.slice(0, 100), value: String(c.id) })));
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
      try { list = await Promise.race([loadPool(), sleep(25_000).then(() => { throw new Error('trop long'); })]); } catch (e) {
        return i.editReply({ embeds: [err('Les persos sont en cours de téléchargement ou la base ne répond pas. Réessaie dans une minute 🙏')] });
      }
      if (!list.length) return i.editReply({ embeds: [err('Aucun perso disponible.')] });
      if (free) u.rollsUsed++; else u.coins -= G.ROLL_PRICE;
      // Les persos rares sortent moins souvent
      const weight = (c) => (c.rank <= 25 ? 1 : c.rank <= 100 ? 3 : c.rank <= 250 ? 6 : 10);
      const total = list.reduce((s, c) => s + weight(c), 0);
      let r = Math.random() * total, c = list[0];
      for (const x of list) { r -= weight(x); if (r < 0) { c = x; break; } }
      const gs = gstore(i.guild.id);
      // Un perso choisi par un admin (/prochainroll) sort au prochain roll, peu importe qui roll
      if (!gs.zoroV1) { gs.zoroV1 = true; const z = list.find((x) => /^(roronoa zoro|zoro roronoa)$/i.test(x.name)); if (z && !gs.owners[z.id]) gs.next = z.id; }
      if (gs.next) { const forced = byId(gs.next); gs.next = null; if (forced && !gs.owners[forced.id]) c = forced; }
      const owner = gs.owners[c.id];
      const left = free ? `${G.FREE_ROLLS - u.rollsUsed} roll(s) gratuit(s) restant(s) cette heure` : `roll payé ${money(G.ROLL_PRICE)}`;
      const series = await Promise.race([seriesOf(c), sleep(4000).then(() => null)]);
      const key = `${Date.now().toString(36)}${rand(10, 99)}`;
      gs.rolls[key] = { id: c.id, at: Date.now(), by: i.user.id };
      for (const [k, v] of Object.entries(gs.rolls)) if (Date.now() - v.at > 10 * 60_000) delete gs.rolls[k];
      db.save();
      const until = Date.now() + G.CLAIM_WINDOW;
      await i.editReply({ content: `🎴 ${i.user} roll… *(${left})*`, embeds: [card(c, series, owner, '', owner ? 0 : until)], components: owner ? [] : claimRow(key, false), allowedMentions: { users: [] } });
      if (!owner) setTimeout(() => { if (gs.rolls[key] && !gs.owners[c.id]) i.editReply({ embeds: [card(c, series, null, '', until)], components: claimRow(key, true) }).catch(() => {}); }, G.CLAIM_WINDOW);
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
      .addStringOption((o) => o.setName('perso').setDescription('Choisis dans la liste').setRequired(true).setAutocomplete(true)),
    autocomplete: (i) => suggest(i, i.user.id),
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
      .addStringOption((o) => o.setName('donne').setDescription('Ton perso à donner (choisis dans la liste)').setRequired(true).setAutocomplete(true))
      .addStringOption((o) => o.setName('recois').setDescription('Son perso que tu veux (choisis d\'abord le membre)').setRequired(true).setAutocomplete(true)),
    autocomplete(i) {
      const focused = i.options.getFocused(true);
      if (focused.name === 'donne') return suggest(i, i.user.id);
      const other = i.options.get('membre')?.value;
      if (!other) return i.respond([{ name: '👆 Choisis d\'abord le membre', value: 'none' }]);
      return suggest(i, other);
    },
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

// ---------- 📖 Index de tous les persos ----------
const PER_PAGE = 15;
const RAR_KEYS = { all: null, leg: 'Légendaire', epi: 'Épique', rare: 'Rare', com: 'Commun' };
function indexView(gid, viewerId, page, rar, q) {
  const owners = gstore(gid).owners;
  let list = (pool || []).slice().sort((a, b) => a.rank - b.rank);
  if (RAR_KEYS[rar]) list = list.filter((c) => rarityOf(c.rank).name === RAR_KEYS[rar]);
  if (q) list = list.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || (c.series || '').toLowerCase().includes(q.toLowerCase()));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  page = Math.min(Math.max(0, page), pages - 1);
  const owned = Object.keys(owners).length, mine = Object.values(owners).filter((u) => u === viewerId).length;
  const lines = list.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE).map((c) => {
    const o = owners[c.id];
    return `\`#${String(c.rank).padStart(3)}\` ${rarityOf(c.rank).emoji} **${c.name}**${c.series ? ` · *${c.series}*` : ''} — ${o ? `💞 <@${o}>` : '✨ libre'}`;
  });
  const key = encodeURIComponent(q || '').slice(0, 40);
  const btn = (id, label, emoji, disabled) => new ButtonBuilder().setCustomId(`gacha:idx:${id}:${rar}:${key}`).setLabel(label).setEmoji(emoji).setStyle(ButtonStyle.Secondary).setDisabled(disabled);
  return {
    embeds: [embed(
      `📊 **${(pool || []).length}** persos • **${owned}** déjà pris • toi : **${mine}**\n${RAR_KEYS[rar] ? `Filtre : ${rarityOf(list[0]?.rank || 999).emoji} ${RAR_KEYS[rar]}\n` : ''}${q ? `Recherche : « ${q} »\n` : ''}\n${lines.join('\n') || '*Aucun perso ne correspond.*'}`,
      cfg.COLOR
    ).setTitle('📖 Index des persos').setFooter({ text: `Page ${page + 1} / ${pages} • /index rarete:… recherche:…` })],
    components: [new ActionRowBuilder().addComponents(
      btn(0, 'Début', '⏮️', page === 0), btn(page - 1, 'Précédent', '◀️', page === 0),
      btn(page + 1, 'Suivant', '▶️', page >= pages - 1), btn(pages - 1, 'Fin', '⏭️', page >= pages - 1))],
    allowedMentions: { users: [] },
  };
}
module.exports.push({
  data: new SlashCommandBuilder().setName('index').setDescription('📖 Tous les persos qu\'on peut roll, et à qui ils appartiennent')
    .addStringOption((o) => o.setName('rarete').setDescription('Filtrer par rareté').addChoices(
      { name: '💎 Légendaire', value: 'leg' }, { name: '🟣 Épique', value: 'epi' }, { name: '🔵 Rare', value: 'rare' }, { name: '⚪ Commun', value: 'com' }))
    .addStringOption((o) => o.setName('recherche').setDescription('Un nom ou une série (ex. « one piece »)').setMaxLength(40)),
  async execute(i) {
    await i.deferReply();
    try { await Promise.race([loadPool(), sleep(20_000).then(() => { throw new Error('long'); })]); } catch {
      return i.editReply({ embeds: [err('La liste des persos se télécharge encore, réessaie dans une minute.')] });
    }
    i.editReply(indexView(i.guild.id, i.user.id, 0, i.options.getString('rarete') || 'all', i.options.getString('recherche') || ''));
  },
});

module.exports.push({
  data: new SlashCommandBuilder().setName('donnerperso').setDescription('🎁 Offrir un de tes persos à un pote')
    .addUserOption((o) => o.setName('membre').setDescription('À qui').setRequired(true))
    .addStringOption((o) => o.setName('perso').setDescription('Choisis dans la liste').setRequired(true).setAutocomplete(true)),
  autocomplete: (i) => suggest(i, i.user.id),
  async execute(i) {
    await loadPool().catch(() => null);
    const t = i.options.getUser('membre');
    if (t.bot || t.id === i.user.id) return i.reply({ embeds: [err('Choisis un vrai pote (pas toi).')], flags: MessageFlags.Ephemeral });
    const c = findOwned(i.guild.id, i.user.id, i.options.getString('perso'));
    if (!c) return i.reply({ embeds: [err('Tu n\'as pas ce perso. Choisis-le dans la liste.')], flags: MessageFlags.Ephemeral });
    gstore(i.guild.id).owners[c.id] = t.id;
    db.save();
    i.reply({ content: `${t}`, embeds: [card(c, c.series || seriesCache.get(c.id), t.id, `\n\n🎁 Offert par ${i.user} !`)], allowedMentions: { users: [t.id] } });
  },
});

module.exports.push({
  data: new SlashCommandBuilder().setName('prochainroll').setDescription('🎴 (Admin) Le prochain /roll, peu importe qui le lance, tombera sur ce perso')
    .addStringOption((o) => o.setName('perso').setDescription('Choisis dans la liste').setRequired(true).setAutocomplete(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  async autocomplete(i) {
    await loadPool().catch(() => null);
    const typed = String(i.options.getFocused() || '').toLowerCase();
    const owners = gstore(i.guild.id).owners;
    const list = (pool || []).filter((c) => !owners[c.id] && c.name.toLowerCase().includes(typed)).slice(0, 25);
    return i.respond(list.map((c) => ({ name: `${rarityOf(c.rank).emoji} ${c.name} (#${c.rank})`.slice(0, 100), value: String(c.id) })));
  },
  async execute(i) {
    if (!isAdmin(i.member)) return i.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
    await loadPool().catch(() => null);
    const c = byId(i.options.getString('perso'));
    if (!c) return i.reply({ embeds: [err('Perso introuvable, choisis-le dans la liste.')], flags: MessageFlags.Ephemeral });
    if (gstore(i.guild.id).owners[c.id]) return i.reply({ embeds: [err(`${c.name} appartient déjà à quelqu'un.`)], flags: MessageFlags.Ephemeral });
    gstore(i.guild.id).next = c.id;
    db.save();
    i.reply({ embeds: [ok(`🎴 Le prochain \`/roll\` tombera sur ${rarityOf(c.rank).emoji} **${c.name}**.`)], flags: MessageFlags.Ephemeral });
  },
});

module.exports.buttons = {
  async gacha(i, [action, key, rar, q]) {
    const gs = gstore(i.guild.id);
    if (action === 'idx') {
      await loadPool().catch(() => null);
      return i.update(indexView(i.guild.id, i.user.id, +key || 0, rar || 'all', decodeURIComponent(q || '')));
    }
    if (action === 'claim') {
      const roll = gs.rolls[key];
      await loadPool().catch(() => null);
      if (roll && gs.owners[roll.id]) return i.reply({ content: '😬 Quelqu\'un l\'a déjà claim !', flags: MessageFlags.Ephemeral });
      if (!roll || Date.now() - roll.at > G.CLAIM_WINDOW) return i.reply({ content: '⏰ Trop tard pour claim ce roll.', flags: MessageFlags.Ephemeral });
      if (gs.owners[roll.id]) return i.reply({ content: '😬 Quelqu\'un l\'a déjà claim !', flags: MessageFlags.Ephemeral });
      const u = db.user(i.guild.id, i.user.id);
      const wait = (u.lastClaim || 0) + G.CLAIM_CD - Date.now();
      if (wait > 0) return i.reply({ content: `⏳ Tu as déjà claim un perso il y a moins de 2 h. Prochain claim possible <t:${Math.floor((Date.now() + wait) / 1000)}:R>. Les autres peuvent encore le prendre !`, flags: MessageFlags.Ephemeral });
      gs.owners[roll.id] = i.user.id;
      u.lastClaim = Date.now();
      db.save();
      const c = byId(roll.id);
      return i.update({ content: `💖 ${i.user} claim **${c?.name || 'ce perso'}** !`, embeds: c ? [card(c, c.series || seriesCache.get(c.id), i.user.id)] : [], components: [], allowedMentions: { users: [] } });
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

module.exports._test = { isMinor, loadPool, rarityOf, SOURCES, setPool: (p) => { pool = p; } };
// Préchargement en arrière-plan au démarrage (sans bloquer le bot)
setTimeout(() => loadPool().catch((e) => console.warn('[potes] persos :', e.message)), 20_000);
module.exports._rates = { G, RARITY, pool: () => pool };
