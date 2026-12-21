// Mise au propre du serveur (automatique au démarrage, sans danger si relancée) :
// 1) supprime les salons/catégories créés par l'ancien /setup (le 18/12/2026), sauf « Crée ton vocal »
// 2) range « Crée ton vocal » dans la catégorie des vocaux du serveur
// 3) harmonise les noms des salons texte DÉJÀ EXISTANTS au même style : emoji + séparateur du serveur + nom
const { ChannelType } = require('discord.js');
const db = require('../db');
const { homeGuilds, isHome } = require('../home');

// Fenêtre où l'ancien /setup a créé ses salons (18/12/2026, 18h–19h30 heure de Paris)
const FROM = Date.UTC(2026, 11, 18, 17, 0, 0);
const TO = Date.UTC(2026, 11, 18, 18, 30, 0);
const madeBySetup = (c) => c.createdTimestamp >= FROM && c.createdTimestamp <= TO;

const SETUP_BASES = ['bienvenue', 'règles', 'choisis-tes-jeux', 'annonces', 'général', 'memes', 'clips-et-photos', 'compteur', 'commandes-bot', 'niveaux', 'anniversaires', 'cherche-un-mate', 'fortnite', 'dead-by-daylight', 'valorant-cs', 'minecraft-et-autres'];
const SETUP_VOICE = ['🛋️ Salon chill', '💤 AFK', 'Chill', 'AFK'];
const HUB_NAMES = ['➕ Crée ton vocal', 'Crée ton vocal'];
const SETUP_CATEGORIES = ['📌 INFOS', '💬 DISCUSSION', '🎮 JEUX', '🔊 VOCAUX', '📌-infos-📌', '💬-discussion-💬', '🎮-jeux-🎮', '🔊-vocaux-bot-🔊'];

const EMOJI_RE = /^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*)/u;
// Nom « de base » : on enlève emoji, barres, points, tirets… au début et à la fin
const baseOf = (name) => name.replace(EMOJI_RE, '').replace(/^[^\p{L}\p{N}]+/u, '').replace(/[^\p{L}\p{N}]+$/u, '');

// Emoji choisi pour les salons qui n'en ont pas
const KEYWORDS = [
  [/annonce/, '📢'], [/r[eè]gle/, '📜'], [/bienvenue|welcome/, '👋'], [/g[eé]n[eé]ral/, '💬'], [/media|photo/, '📷'], [/art|dessin/, '🎨'],
  [/sondage|vote/, '💡'], [/meme/, '😂'], [/musique|music|son/, '🎵'], [/clip|video|vid[eé]o/, '🎬'], [/bons?.?plans?|promo|deal/, "💸"],
  [/sortie|soir[eé]e|event/, '🎉'], [/classroom|cours|class/, '🏫'], [/[eé]cole/, '📗'], [/r[eé]vision/, '📕'], [/note/, '📘'],
  [/infini/, '♾️'], [/sim|num[eé]ro|tel/, '📱'], [/quoi|id[eé]e/, '🤔'], [/log|update|maj|patch/, '📝'], [/bot|cmd|commande/, '🤖'],
  [/jeu|game/, '🎮'], [/aide|help/, '❓'], [/poubelle|trash/, '🗑️'], [/aura/, '🌀'],
];
const pickEmoji = (base) => (KEYWORDS.find(([re]) => re.test(base.toLowerCase())) || [null, '📌'])[1];

async function run(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    const all = [...guild.channels.cache.values()];
    const setupText = all.filter((c) => c.type === ChannelType.GuildText && madeBySetup(c) && SETUP_BASES.includes(baseOf(c.name)));
    const setupVoice = all.filter((c) => c.type === ChannelType.GuildVoice && madeBySetup(c) && SETUP_VOICE.includes(c.name) && !g.tempVoices[c.id]);
    const setupCats = all.filter((c) => c.type === ChannelType.GuildCategory && madeBySetup(c) && SETUP_CATEGORIES.includes(c.name));
    let hub = guild.channels.cache.get(g.config.channels?.voiceHub) || all.find((c) => c.type === ChannelType.GuildVoice && HUB_NAMES.includes(c.name));

    // Seuls les serveurs où l'ancien /setup a tourné sont concernés (il y avait créé le rôle « 🫂 Pote »)
    const leftovers = setupText.length + setupVoice.length + setupCats.length;
    const isPotes = leftovers > 0 || guild.roles.cache.some((r) => r.name === '🫂 Pote');
    if (!isPotes || (g.config.harmonizedV1 && !leftovers && hub && g.config.channels?.voiceHub === hub.id)) continue;
    const log = [];

    // 1) Supprimer les salons créés par /setup
    for (const c of [...setupText, ...setupVoice]) {
      if (await c.delete('Salons du bot retirés (demande du propriétaire)').then(() => true).catch(() => false)) log.push(`🗑️ ${c.name}`);
    }

    // 2) « Crée ton vocal » dans la catégorie des vocaux du serveur (celle qui a le plus de vocaux d'origine)
    const setupCatIds = new Set(setupCats.map((c) => c.id));
    const counts = {};
    for (const c of all) if (c.type === ChannelType.GuildVoice && c.parentId && !setupCatIds.has(c.parentId) && !madeBySetup(c) && !g.tempVoices[c.id]) counts[c.parentId] = (counts[c.parentId] || 0) + 1;
    const voiceCat = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!hub && voiceCat) hub = await guild.channels.create({ name: 'Crée ton vocal', type: ChannelType.GuildVoice, parent: voiceCat }).catch(() => null);
    if (hub) {
      if (hub.name !== 'Crée ton vocal') await hub.setName('Crée ton vocal').catch(() => {});
      if (voiceCat && hub.parentId !== voiceCat) { await hub.setParent(voiceCat, { lockPermissions: true }).catch(() => {}); log.push('🔊 Crée ton vocal rangé dans tes vocaux'); }
      g.config.channels = { ...g.config.channels, voiceHub: hub.id };
    }
    // les vocaux perso éventuels quittent aussi les catégories du bot
    for (const id of Object.keys(g.tempVoices)) {
      const c = guild.channels.cache.get(id);
      if (c && setupCatIds.has(c.parentId) && voiceCat) await c.setParent(voiceCat, { lockPermissions: false }).catch(() => {});
    }
    for (const cat of setupCats) {
      if (guild.channels.cache.filter((c) => c.parentId === cat.id).size === 0 && (await cat.delete().then(() => true).catch(() => false))) log.push(`🗑️ catégorie ${cat.name}`);
    }

    // 3) Harmoniser les salons texte existants : on reprend le séparateur le plus utilisé sur le serveur
    const types = [ChannelType.GuildText, ChannelType.GuildAnnouncement, ChannelType.GuildForum];
    const own = [...guild.channels.cache.values()].filter((c) => types.includes(c.type) && !madeBySetup(c));
    const seps = {};
    for (const c of own) {
      const m = c.name.match(EMOJI_RE);
      if (!m) continue;
      const rest = c.name.slice(m[1].length);
      const sep = rest.slice(0, rest.length - rest.replace(/^[^\p{L}\p{N}]+/u, '').length);
      if (sep) seps[sep] = (seps[sep] || 0) + 1;
    }
    const SEP = Object.entries(seps).sort((a, b) => b[1] - a[1])[0]?.[0] || '｜・';
    for (const c of own) {
      const base = baseOf(c.name);
      if (!base) continue;
      const emoji = c.name.match(EMOJI_RE)?.[1] || pickEmoji(base);
      const target = `${emoji}${SEP}${base}`;
      const before = c.name;
      if (target === before) continue;
      if (await c.setName(target, 'Noms harmonisés').then(() => true).catch(() => false)) log.push(`✏️ ${before} → ${target}`);
    }

    g.config.harmonizedV1 = true;
    db.save();
    if (log.length) console.log(`🧹 [potes] ${guild.name} :\n  ${log.join('\n  ')}`);
  }
}

module.exports = { run, baseOf, pickEmoji };
