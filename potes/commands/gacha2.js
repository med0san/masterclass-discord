// 🎴 Plus de jeu avec les persos : ⚔️ combats, 📚 séries complètes, 🔨 enchères
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, rand } = require('../utils');
const hooks = require('../hooks');
const { homeGuilds } = require('../home');
const gacha = require('./gacha');
const A = () => gacha._api;

const id6 = () => Math.random().toString(36).slice(2, 8);
const ephem = (i, e) => i.reply({ embeds: [e], flags: MessageFlags.Ephemeral });

// ---------- ⚔️ Combat de persos ----------
// Chaque joueur envoie ses 3 meilleurs persos. Force de base selon la rareté, puis chaque perso fait un « jet » entre ×0,7 et ×1,3.
const POWER = { Légendaire: 100, Épique: 60, Rare: 35, Commun: 20 };
const TEAM = 3;
const team = (gid, uid) => A().ownedBy(gid, uid).slice(0, TEAM);
function fight(teamA, teamB) {
  const rollT = (t) => t.map((c) => ({ c, p: Math.round(POWER[A().rarityOf(c.rank).name] * (0.7 + Math.random() * 0.6)) }));
  const a = rollT(teamA), b = rollT(teamB);
  const sa = a.reduce((s, x) => s + x.p, 0), sb = b.reduce((s, x) => s + x.p, 0);
  return { a, b, sa, sb, winA: sa === sb ? Math.random() < 0.5 : sa > sb };
}
const teamLine = (t) => t.map((x) => `${A().rarityOf(x.c.rank).emoji} ${x.c.name} **${x.p}**`).join('\n');
const teamPreview = (gid, uid) => team(gid, uid).map((c) => `${A().rarityOf(c.rank).emoji} ${c.name}`).join(', ') || '*aucun perso*';
const combatStore = (gid) => { const g = A().gstore(gid); g.combats ??= {}; for (const [k, v] of Object.entries(g.combats)) if (Date.now() - v.at > 10 * 60_000) delete g.combats[k]; return g.combats; };

// ---------- 🔨 Enchères ----------
const AUCTION = { HOURS: 1, MIN_PRICE: 50, STEP: 0.1, MIN_STEP: 50 };
const aucStore = (gid) => { const g = A().gstore(gid); g.auctions ??= {}; return g.auctions; };
const nextBid = (a) => (a.top ? a.price + Math.max(AUCTION.MIN_STEP, Math.ceil(a.price * AUCTION.STEP)) : a.price);
const aucRow = (id, done) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`g2:bid:${id}`).setLabel('Enchérir').setEmoji('🔨').setStyle(ButtonStyle.Success).setDisabled(!!(done)))];
function aucEmbed(a) {
  const c = A().byId(a.charId);
  const r = c && A().rarityOf(c.rank);
  const e = embed(
    `${r ? `${r.emoji} **${c.name}** (${r.name}, #${c.rank})${c.series ? ` · *${c.series}*` : ''}` : 'Perso'}\n` +
      `👤 Vendeur : <@${a.seller}>\n\n` +
      (a.top ? `💰 Meilleure offre : ${money(a.price)} par <@${a.top}>\n` : `💰 Prix de départ : ${money(a.price)}\n`) +
      (a.done ? '' : `🔨 Prochaine enchère : ${money(nextBid(a))}\n⏰ Fin <t:${Math.floor(a.until / 1000)}:R>\n\n*Ton argent est bloqué tant que tu es le meilleur. Si quelqu'un surenchérit, il t'est rendu.*`),
    cfg.COLOR_GOLD
  ).setTitle(a.done ? '🔨 Enchère terminée' : '🔨 Enchère en cours');
  if (c?.image) e.setThumbnail(c.image);
  return e;
}
async function endAuction(guild, id) {
  const store = aucStore(guild.id);
  const a = store[id];
  if (!a || a.done) return;
  a.done = true;
  delete store[id];
  const owners = A().gstore(guild.id).owners;
  let text;
  if (!a.top) text = '😶 Aucune offre : le perso reste à son propriétaire.';
  else if (owners[a.charId] !== a.seller) {
    db.user(guild.id, a.top).coins += a.price; // le vendeur n'a plus le perso : on rembourse
    text = `🚫 Vente annulée : <@${a.seller}> n'a plus ce perso. <@${a.top}> est remboursé.`;
  } else {
    owners[a.charId] = a.top;
    db.user(guild.id, a.seller).coins += a.price;
    hooks.emit('auctionSold', guild.id, a.seller);
    text = `🎉 Adjugé ! <@${a.top}> remporte le perso pour ${money(a.price)}. <@${a.seller}> encaisse l'argent.`;
  }
  db.save();
  const ch = guild.channels.cache.get(a.channelId);
  const msg = ch && a.messageId && (await ch.messages.fetch(a.messageId).catch(() => null));
  await msg?.edit({ embeds: [aucEmbed(a)], components: aucRow(id, true) }).catch(() => {});
  await ch?.send({ embeds: [embed(text, a.top ? cfg.COLOR_OK : 0x95a5a6).setTitle('🔨 Enchère')], allowedMentions: { users: a.top ? [a.top, a.seller] : [] } }).catch(() => {});
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('combat').setDescription('⚔️ Combat de persos : tes 3 meilleurs contre les 3 siens, le gagnant rafle la mise')
      .addUserOption((o) => o.setName('adversaire').setDescription('Qui tu défies').setRequired(true))
      .addIntegerOption((o) => o.setName('mise').setDescription('Combien chacun met').setRequired(true).setMinValue(10)),
    async execute(i) {
      await A().loadPool().catch(() => null);
      const t = i.options.getUser('adversaire');
      const mise = i.options.getInteger('mise');
      if (!t || t.bot || t.id === i.user.id) return ephem(i, err('Défie un vrai pote !'));
      if (!team(i.guild.id, i.user.id).length) return ephem(i, err('Tu n\'as aucun perso. Fais des `/roll` et claim-en d\'abord 🎴'));
      if (!team(i.guild.id, t.id).length) return ephem(i, err(`${t} n'a aucun perso.`));
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < mise) return ephem(i, err(`Il te faut ${money(mise)}, tu as ${money(u.coins)}.`));
      const id = id6();
      combatStore(i.guild.id)[id] = { a: i.user.id, b: t.id, mise, at: Date.now() };
      db.save();
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId(`g2:fight:${id}`).setLabel('Accepter le combat').setEmoji('⚔️').setStyle(ButtonStyle.Danger),
        new ButtonBuilder().setCustomId(`g2:flee:${id}`).setLabel('Fuir').setEmoji('🏃').setStyle(ButtonStyle.Secondary));
      i.reply({
        content: `${t}`,
        embeds: [embed(`${i.user} te défie en **combat de persos** pour ${money(mise)} !\n\n🟥 **Son équipe** : ${teamPreview(i.guild.id, i.user.id)}\n🟦 **Ton équipe** : ${teamPreview(i.guild.id, t.id)}\n\n*Ce sont vos 3 meilleurs persos. Force : 💎 100 • 🟣 60 • 🔵 35 • ⚪ 20, plus un peu de chance (×0,7 à ×1,3).*`, 0xe74c3c).setTitle('⚔️ Combat de persos')],
        components: [row],
        allowedMentions: { users: [t.id] },
      });
    },
  },
  {
    data: new SlashCommandBuilder().setName('series').setDescription('📚 Tes séries d\'anime : complète-les pour toucher un bonus chaque jour')
      .addUserOption((o) => o.setName('membre').setDescription('Le pote')),
    async execute(i) {
      await A().loadPool().catch(() => null);
      const t = i.options.getUser('membre') || i.user;
      const prog = gacha.seriesProgress(i.guild.id, t.id).filter((s) => s.have > 0).sort((a, b) => (b.have / b.size) - (a.have / a.size) || b.size - a.size);
      const done = prog.filter((s) => s.have === s.size);
      const todo = prog.filter((s) => s.have < s.size).slice(0, 10);
      const bonus = gacha.seriesBonus(i.guild.id, t.id).total;
      i.reply({
        embeds: [embed(
          `Possède **tous** les persos d'un anime (ceux qu'on peut roll) pour toucher **${gacha.SERIES_PER_PERSO} pièces par perso de la série**, chaque jour avec \`/daily\`.\n\n` +
            `✅ **Séries complètes** (${done.length}) : ${done.map((s) => `${s.name} (+${fmt(s.size * gacha.SERIES_PER_PERSO)})`).join(', ') || '*aucune pour l\'instant*'}\n` +
            `💰 Bonus par jour : ${money(bonus)}\n\n` +
            `⏳ **Les plus proches :**\n${todo.map((s) => `**${s.name}** — ${s.have}/${s.size} • il manque : ${s.missing.slice(0, 4).map((c) => c.name).join(', ')}${s.missing.length > 4 ? '…' : ''}`).join('\n') || '*Claim des persos pour commencer une série !*'}`,
          cfg.COLOR
        ).setTitle(`📚 Séries de ${t.username}`)],
        allowedMentions: { users: [] },
      });
    },
  },
  {
    data: new SlashCommandBuilder().setName('enchere').setDescription('🔨 Mets un de tes persos aux enchères pendant 1 h')
      .addStringOption((o) => o.setName('perso').setDescription('Ton perso').setRequired(true).setAutocomplete(true))
      .addIntegerOption((o) => o.setName('prix').setDescription('Prix de départ').setRequired(true).setMinValue(AUCTION.MIN_PRICE)),
    autocomplete: async (i) => {
      await A().loadPool().catch(() => null);
      const typed = String(i.options.getFocused() || '').toLowerCase();
      const list = A().ownedBy(i.guild.id, i.user.id).filter((c) => c.name.toLowerCase().includes(typed)).slice(0, 25);
      return i.respond(list.map((c) => ({ name: `${A().rarityOf(c.rank).emoji} ${c.name} (#${c.rank})`.slice(0, 100), value: String(c.id) })));
    },
    async execute(i) {
      await A().loadPool().catch(() => null);
      const c = A().findOwned(i.guild.id, i.user.id, i.options.getString('perso'));
      if (!c) return ephem(i, err('Perso introuvable dans ta collection.'));
      if (Object.values(aucStore(i.guild.id)).some((a) => a.charId === c.id)) return ephem(i, err('Ce perso est déjà aux enchères.'));
      const id = id6();
      const a = { seller: i.user.id, charId: c.id, price: i.options.getInteger('prix'), top: null, until: Date.now() + AUCTION.HOURS * 3600_000, channelId: i.channel.id, done: false };
      aucStore(i.guild.id)[id] = a;
      await i.reply({ embeds: [aucEmbed(a)], components: aucRow(id, false), allowedMentions: { users: [] } });
      a.messageId = (await i.fetchReply()).id;
      db.save();
    },
  },
];

module.exports.buttons = {
  async g2(i, [action, id]) {
    if (action === 'fight' || action === 'flee') {
      const f = combatStore(i.guild.id)[id];
      if (!f) return i.reply({ content: 'Ce combat n\'existe plus.', flags: MessageFlags.Ephemeral });
      if (action === 'flee' && (i.user.id === f.b || i.user.id === f.a)) {
        delete combatStore(i.guild.id)[id]; db.save();
        return i.update({ content: '', embeds: [embed(`🏃 <@${i.user.id}> ${i.user.id === f.b ? 'a fui le combat' : 'a annulé le combat'}.`, 0x95a5a6)], components: [], allowedMentions: { users: [] } });
      }
      if (i.user.id !== f.b) return i.reply({ content: 'Ce combat ne te concerne pas.', flags: MessageFlags.Ephemeral });
      await A().loadPool().catch(() => null);
      const ua = db.user(i.guild.id, f.a), ub = db.user(i.guild.id, f.b);
      if (ua.coins < f.mise || ub.coins < f.mise) return i.reply({ content: `Il faut ${money(f.mise)} chacun.`, flags: MessageFlags.Ephemeral });
      const ta = team(i.guild.id, f.a), tb = team(i.guild.id, f.b);
      if (!ta.length || !tb.length) return i.reply({ content: 'Un des deux n\'a plus de persos.', flags: MessageFlags.Ephemeral });
      delete combatStore(i.guild.id)[id];
      const r = fight(ta, tb);
      const [w, l] = r.winA ? [f.a, f.b] : [f.b, f.a];
      db.user(i.guild.id, w).coins += f.mise;
      db.user(i.guild.id, l).coins -= f.mise;
      db.save();
      hooks.emit('combatWin', i.guild.id, w);
      return i.update({
        content: '',
        embeds: [embed(`🟥 <@${f.a}> — **${r.sa}**\n${teamLine(r.a)}\n\n🟦 <@${f.b}> — **${r.sb}**\n${teamLine(r.b)}\n\n🏆 **<@${w}> gagne** et rafle ${money(f.mise)} !`, cfg.COLOR_OK).setTitle('⚔️ Combat de persos')],
        components: [],
        allowedMentions: { users: [] },
      });
    }
    if (action === 'bid') {
      const a = aucStore(i.guild.id)[id];
      if (!a || a.done || Date.now() > a.until) return i.reply({ content: 'Cette enchère est terminée.', flags: MessageFlags.Ephemeral });
      if (i.user.id === a.seller) return i.reply({ content: 'Tu ne peux pas enchérir sur ton propre perso 😏', flags: MessageFlags.Ephemeral });
      if (i.user.id === a.top) return i.reply({ content: 'Tu as déjà la meilleure offre.', flags: MessageFlags.Ephemeral });
      const price = nextBid(a);
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < price) return i.reply({ content: `Il te faut ${money(price)} (tu as ${money(u.coins)}).`, flags: MessageFlags.Ephemeral });
      if (a.top) db.user(i.guild.id, a.top).coins += a.price; // on rend l'argent à l'ancien meilleur
      u.coins -= price;
      a.price = price; a.top = i.user.id;
      if (a.until - Date.now() < 60_000) a.until = Date.now() + 60_000; // enchère de dernière seconde : +1 min
      db.save();
      return i.update({ embeds: [aucEmbed(a)], components: aucRow(id, false), allowedMentions: { users: [] } });
    }
  },
};

// Toutes les 15 s : termine les enchères écoulées
module.exports.tick = async (client) => {
  for (const guild of homeGuilds(client)) {
    for (const [id, a] of Object.entries(aucStore(guild.id))) if (Date.now() >= a.until) await endAuction(guild, id).catch((e) => console.error('[potes] enchère', e));
  }
};
module.exports._test = { fight, POWER, AUCTION, nextBid };
