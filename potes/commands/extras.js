// 🎰 Loterie, 🛒 boutique et 🎁 Wrapped
const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt } = require('../utils');
const weekly = require('../features/weekly');

const SHOP = {
  role: { name: '🎨 Rôle perso (nom + couleur)', price: 5000, edit: 1000 },
  boost: { name: '⚡ Boost XP ×2 pendant 1 h', price: 1500 },
};
const nextDraw = () => {
  // prochain dimanche 20h, heure de Paris (affiché avec un horodatage Discord)
  const d = new Date();
  for (let i = 0; i < 8 * 24; i++) {
    const p = weekly.parisNow(d);
    if (p.wd === weekly.LOTTERY_DAY && p.h === weekly.LOTTERY_HOUR) return Math.floor(d.getTime() / 1000 / 3600) * 3600;
    d.setTime(d.getTime() + 3600_000);
  }
  return null;
};

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('loterie')
      .setDescription('🎰 La loterie de la semaine : tirage le lundi à 17h')
      .addSubcommand((s) => s.setName('tickets').setDescription(`Acheter des tickets (${weekly.LOTTERY.PRICE} pièces l'un)`)
        .addIntegerOption((o) => o.setName('nombre').setDescription('Combien de tickets').setRequired(true).setMinValue(1).setMaxValue(weekly.LOTTERY.MAX_PER_WEEK)))
      .addSubcommand((s) => s.setName('voir').setDescription('Le jackpot, tes tickets et tes chances')),
    async execute(i) {
      const lot = weekly.lottery(i.guild.id);
      const mine = lot.tickets[i.user.id] || 0;
      if (i.options.getSubcommand() === 'tickets') {
        const n = i.options.getInteger('nombre');
        if (mine + n > weekly.LOTTERY.MAX_PER_WEEK) return i.reply({ embeds: [err(`Maximum ${weekly.LOTTERY.MAX_PER_WEEK} tickets par semaine (tu en as déjà ${mine}).`)], flags: MessageFlags.Ephemeral });
        const u = db.user(i.guild.id, i.user.id);
        const cost = n * weekly.LOTTERY.PRICE;
        if (u.coins < cost) return i.reply({ embeds: [err(`Il te faut ${money(cost)}, tu as ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
        u.coins -= cost;
        lot.tickets[i.user.id] = mine + n;
        lot.pot += cost;
        db.save();
        return i.reply({ embeds: [embed(`🎟️ ${i.user} prend **${n} ticket${n > 1 ? 's' : ''}** !\nJackpot actuel : ${money(weekly.jackpot(lot))} 🤑`, cfg.COLOR_GOLD)], allowedMentions: { users: [] } });
      }
      const total = Object.values(lot.tickets).reduce((s, x) => s + x, 0);
      const ts = nextDraw();
      const last = lot.last ? `\n\nDernier gagnant : <@${lot.last.winner}> (${money(lot.last.prize)})` : '';
      i.reply({
        embeds: [embed(
          `💰 Jackpot : ${money(weekly.jackpot(lot))}\n` +
            (weekly.boosted(lot) ? `*(toutes les mises ×${weekly.LOTTERY.MULT} + ${money(weekly.LOTTERY.BONUS)} offerts par le serveur)*\n\n` : `*(juste les mises pour l'instant : dès **${weekly.LOTTERY.MIN_PLAYERS} joueurs**, le serveur les double et ajoute ${money(weekly.LOTTERY.BONUS)} !)*\n\n`) +
            `🎟️ Tickets vendus : **${total}** (${Object.keys(lot.tickets).length} joueur${Object.keys(lot.tickets).length > 1 ? 's' : ''})\n` +
            `🙋 Tes tickets : **${mine}**${total ? ` → **${Math.round((mine / total) * 100)} %** de chances` : ''}\n` +
            (ts ? `⏰ Tirage <t:${ts}:R> (<t:${ts}:f>)` : '') + last,
          cfg.COLOR_GOLD
        ).setTitle('🎰 Loterie de la semaine')],
        allowedMentions: { users: [] },
      });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('boutique')
      .setDescription('🛒 Dépense tes pièces')
      .addSubcommand((s) => s.setName('voir').setDescription('Ce qu\'il y a à acheter'))
      .addSubcommand((s) => s.setName('role').setDescription(`🎨 Ton rôle perso : nom et couleur (${fmt(SHOP.role.price)} pièces, puis ${fmt(SHOP.role.edit)} pour le modifier)`)
        .addStringOption((o) => o.setName('nom').setDescription('Nom du rôle').setRequired(true).setMaxLength(32))
        .addStringOption((o) => o.setName('couleur').setDescription('Couleur en hexa, ex. #ff00aa').setRequired(true).setMinLength(6).setMaxLength(7)))
      .addSubcommand((s) => s.setName('boost').setDescription(`⚡ XP ×2 pendant 1 h (${fmt(SHOP.boost.price)} pièces)`)),
    async execute(i) {
      const sub = i.options.getSubcommand();
      const u = db.user(i.guild.id, i.user.id);
      if (sub === 'voir') {
        const boost = u.boostUntil > Date.now() ? `\n\n⚡ Ton boost se termine <t:${Math.floor(u.boostUntil / 1000)}:R>` : '';
        return i.reply({ embeds: [embed(
          `🎨 **Rôle perso** — ${money(SHOP.role.price)} (modifier : ${money(SHOP.role.edit)})\nUn rôle à ton nom, avec la couleur de ton choix. \`/boutique role\`\n\n` +
            `⚡ **Boost XP ×2 pendant 1 h** — ${money(SHOP.boost.price)}\nTout ton XP compte double (messages et vocal). Ça se cumule. \`/boutique boost\`\n\n` +
            `🎟️ **Ticket de loterie** — ${money(weekly.LOTTERY.PRICE)}\n\`/loterie tickets\`\n\nTon solde : ${money(u.coins)}${boost}`
        ).setTitle('🛒 Boutique')] });
      }
      if (sub === 'boost') {
        if (u.coins < SHOP.boost.price) return i.reply({ embeds: [err(`Il te faut ${money(SHOP.boost.price)}, tu as ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
        u.coins -= SHOP.boost.price;
        u.boostUntil = Math.max(Date.now(), u.boostUntil || 0) + 3600_000;
        db.save();
        return i.reply({ embeds: [embed(`⚡ ${i.user} active un **boost XP ×2** jusqu'à <t:${Math.floor(u.boostUntil / 1000)}:t> !`, cfg.COLOR_GOLD)], allowedMentions: { users: [] } });
      }
      // Rôle perso
      const name = i.options.getString('nom').trim();
      const hex = i.options.getString('couleur').trim().replace(/^#?/, '#');
      if (!/^#[0-9a-f]{6}$/i.test(hex)) return i.reply({ embeds: [err('Couleur invalide : mets 6 caractères hexa, ex. `#ff00aa`.')], flags: MessageFlags.Ephemeral });
      let role = u.customRole && i.guild.roles.cache.get(u.customRole);
      const price = role ? SHOP.role.edit : SHOP.role.price;
      if (u.coins < price) return i.reply({ embeds: [err(`Il te faut ${money(price)}, tu as ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
      try {
        if (role) await role.edit({ name, color: hex });
        else {
          const top = i.guild.members.me.roles.highest.position;
          role = await i.guild.roles.create({ name, color: hex, position: Math.max(1, top - 1), reason: `Rôle perso acheté par ${i.user.tag}` });
          u.customRole = role.id;
        }
        await i.member.roles.add(role);
      } catch (e) {
        return i.reply({ embeds: [err(`Impossible de créer le rôle : ${e.message}`)], flags: MessageFlags.Ephemeral });
      }
      u.coins -= price;
      db.save();
      i.reply({ embeds: [embed(`🎨 ${i.user} a maintenant son rôle perso ${role} !`, parseInt(hex.slice(1), 16))], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('wrapped')
      .setDescription('🎁 Le résumé de l\'année')
      .addStringOption((o) => o.setName('pour').setDescription('Le serveur ou toi ?').addChoices({ name: '🌍 Le serveur', value: 'serveur' }, { name: '🙋 Moi', value: 'moi' }))
      .addUserOption((o) => o.setName('membre').setDescription('Le Wrapped d\'un pote')),
    async execute(i) {
      const year = weekly.parisNow().y;
      const target = i.options.getMember('membre');
      if (target || i.options.getString('pour') === 'moi') {
        const m = target || i.member;
        if (m.user.bot) return i.reply({ content: 'Les bots n\'ont pas de Wrapped 🤖' });
        return i.reply({ embeds: [weekly.wrappedMember(i.guild, m, year)], allowedMentions: { users: [] } });
      }
      i.reply({ embeds: [weekly.wrappedServer(i.guild, year)], allowedMentions: { users: [] } });
    },
  },
];
