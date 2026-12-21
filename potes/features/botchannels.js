// 🤖 Crée (une seule fois par serveur) une catégorie « BOT » avec un salon par utilité,
// et branche chaque fonction du bot sur son salon (modifiable ensuite avec /config salon).
const { ChannelType } = require('discord.js');
const db = require('../db');
const { homeGuilds, isHome } = require('../home');

const CATEGORY = '🤖-BOT';
const LIST = [
  // [clé, emoji, nom, sujet du salon]
  ['announces', '📢', 'annonces-bot', 'Résultats du dimanche 20h, Wrapped de fin d\'année'],
  ['events', '⚡', 'evenements', 'Drops de pièces, boss (/attaquer), questions éclair, devine le perso, pluies de pièces'],
  ['levels', '🆙', 'niveaux', 'Les montées de niveau de tout le monde'],
  ['ranks', '🏆', 'classements', '/rang • /classement • /succes • /potes • /duos • /wrapped'],
  ['economy', '💰', 'economie', '/daily • /travail • /quetes • /solde • /donner • /boutique • /titre • /cagnotte'],
  ['bank', '🏛️', 'banque', '/banque (perso, à l\'abri des vols) • /alliance (banque commune) • /investir • /assurance • /preter • /dette'],
  ['lottery', '🎟️', 'loterie', '/loterie • tirage le lundi à 17h'],
  ['market', '📈', 'bourse', '/bourse • achète les actions de tes potes'],
  ['casino', '🎰', 'casino', '/coffre • /gratter • /roue • /fusee • /machine • /blackjack • /pileouface'],
  ['heists', '🏦', 'braquages', '/braquage • /volbande • /pari • /vol • /duel • /prime'],
  ['gacha', '🎴', 'roll-anime', '/roll • /index • /collection • /series • /combat • /enchere • /vendreperso • /echangeperso'],
  ['fun', '😂', 'fun', '/8ball • /de • /choix • /tupreferes • /pfc • /note • /ship • /blague'],
  ['gaming', '🎮', 'gaming', '/lfg • /equipes • /quoijouer'],
  ['counting', '🔢', 'compteur', 'On compte 1, 2, 3… chacun son tour. Une erreur = retour à 0 !'],
  ['birthdays', '🎂', 'anniversaires', 'Les anniversaires du serveur • /anniv definir'],
  ['ideas', '💡', 'idees', 'Vos idées pour le serveur et le bot • /idee (votez avec 👍 / 👎)'],
];

// Le séparateur le plus utilisé dans les noms de salons du serveur (ex. « ｜・ »)
function serverSep(guild) {
  const seps = {};
  for (const c of guild.channels.cache.values()) {
    if (c.type !== ChannelType.GuildText) continue;
    const m = c.name.match(/^(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/u);
    if (!m) continue;
    const rest = c.name.slice(m[1].length);
    const sep = rest.slice(0, rest.length - rest.replace(/^[^\p{L}\p{N}]+/u, '').length);
    if (sep) seps[sep] = (seps[sep] || 0) + 1;
  }
  return Object.entries(seps).sort((a, b) => b[1] - a[1])[0]?.[0] || '｜・';
}

async function run(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.botChannelsV4) continue; // V4 : met à jour les sujets des salons (nouvelles commandes)
    g.config.channels ??= {};
    const sep = serverSep(guild);
    let cat = guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && c.name === CATEGORY);
    if (!cat) cat = await guild.channels.create({ name: CATEGORY, type: ChannelType.GuildCategory, reason: 'Salons du bot' }).catch((e) => { console.warn('[potes] catégorie BOT :', e.message); return null; });
    if (!cat) continue;
    const made = [];
    for (const [key, emoji, name, topic] of LIST) {
      const existing = g.config.channels[key] && guild.channels.cache.get(g.config.channels[key]);
      if (existing && existing.parentId === cat.id) {
        if (existing.topic !== topic) await existing.setTopic(topic).catch(() => {});
        continue;
      }
      const ch = await guild.channels.create({ name: `${emoji}${sep}${name}`, type: ChannelType.GuildText, parent: cat.id, topic, reason: 'Salons du bot' }).catch((e) => { console.warn(`[potes] salon ${name} :`, e.message); return null; });
      if (!ch) continue;
      g.config.channels[key] = ch.id;
      made.push(ch);
    }
    g.config.botChannelsV1 = true;
    g.config.botChannelsV2 = true;
    g.config.botChannelsV3 = true;
    g.config.botChannelsV4 = true;
    db.save();
    console.log(`🤖 [potes] ${guild.name} : catégorie BOT, ${made.length} salon(s) ajouté(s)`);
    // Petit mot d'accueil dans chaque salon pour expliquer à quoi il sert
    for (const ch of made) ch.send({ content: `👋 Ce salon sert à : **${ch.topic}**` }).catch(() => {});
  }
}

// 🧹 Sur les autres serveurs (ex. Les scientifiques / Masterclass Maths) : on retire ce que le bot des potes
// y avait créé par erreur — la catégorie 🤖-BOT et ses salons du bot, et le salon « 💾 sauvegarde-bot ».
// On ne touche qu'aux salons reconnus (nom du bot) : un salon ajouté à la main dans la catégorie est gardé.
const bare = (name) => name.replace(/^[^\p{L}\p{N}]+/u, '');
async function cleanOthers(client) {
  const names = new Set(LIST.map((x) => x[2]));
  for (const guild of client.guilds.cache.values()) {
    if (isHome(guild)) continue;
    const backupCh = guild.channels.cache.filter((c) => c.type === ChannelType.GuildText && !c.parentId && c.name.startsWith('💾') && c.topic?.startsWith('potes:sauvegarde'));
    for (const c of backupCh.values()) await c.delete('Bot des potes : pas sur ce serveur').then(() => console.log(`🧹 [potes] ${guild.name} : #${c.name} supprimé`)).catch((e) => console.warn(`[potes] nettoyage ${c.name} :`, e.message));
    const cats = guild.channels.cache.filter((c) => c.type === ChannelType.GuildCategory && c.name === CATEGORY);
    for (const cat of cats.values()) {
      const kids = guild.channels.cache.filter((c) => c.parentId === cat.id);
      for (const c of kids.values()) {
        if (c.type !== ChannelType.GuildText || !names.has(bare(c.name))) continue;
        await c.delete('Bot des potes : pas sur ce serveur').then(() => console.log(`🧹 [potes] ${guild.name} : #${c.name} supprimé`)).catch((e) => console.warn(`[potes] nettoyage ${c.name} :`, e.message));
      }
      if (!guild.channels.cache.some((c) => c.parentId === cat.id)) await cat.delete('Bot des potes : pas sur ce serveur').catch(() => {});
    }
  }
}

module.exports = { run, cleanOthers, LIST, CATEGORY };
