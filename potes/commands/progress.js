// 🎯 /quetes • 🏅 /succes • 👑 /titre • 🛡️ /assurance • 💸 /preter et /dette
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt } = require('../utils');
const P = require('../features/progress');

const id6 = () => Math.random().toString(36).slice(2, 8);
const ephem = (i, e) => i.reply({ embeds: [e], flags: MessageFlags.Ephemeral });

module.exports = [
  {
    data: new SlashCommandBuilder().setName('quetes').setDescription('🎯 Tes 3 quêtes du jour (500 pièces chacune + bonus si tu finis tout)'),
    async execute(i) {
      P.checkStats(i.guild.id, i.user.id);
      db.save();
      i.reply({ embeds: [embed(P.questText(i.guild.id, i.user.id), cfg.COLOR_GOLD).setTitle(`🎯 Quêtes du jour de ${i.user.username}`)], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder().setName('succes').setDescription('🏅 Les succès à débloquer (1 000 pièces chacun)')
      .addUserOption((o) => o.setName('membre').setDescription('Le pote')),
    async execute(i) {
      const t = i.options.getUser('membre') || i.user;
      P.checkStats(i.guild.id, t.id);
      const u = db.user(i.guild.id, t.id);
      const have = u.badges || {};
      const lines = Object.entries(P.BADGES).map(([k, [e, name, how]]) => `${have[k] ? e : '🔒'} **${name}** — ${how}${have[k] ? ` ✅ <t:${Math.floor(have[k] / 1000)}:d>` : ''}`);
      const n = Object.keys(have).filter((k) => P.BADGES[k]).length;
      i.reply({ embeds: [embed(`**${n} / ${Object.keys(P.BADGES).length}** débloqués • ${money(P.BADGE_REWARD)} par succès\n\n${lines.join('\n')}`, cfg.COLOR).setTitle(`🏅 Succès de ${t.username}`)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('titre').setDescription('👑 Titres de prestige, affichés dans /rang et les classements')
      .addSubcommand((s) => s.setName('voir').setDescription('Les titres et leurs prix'))
      .addSubcommand((s) => s.setName('acheter').setDescription('Acheter un titre')
        .addStringOption((o) => o.setName('titre').setDescription('Lequel').setRequired(true).addChoices(...P.TITLES.map(([v, n, p]) => ({ name: `${n} — ${fmt(p)} pièces`, value: v })))))
      .addSubcommand((s) => s.setName('porter').setDescription('Changer le titre affiché (parmi ceux que tu as)')
        .addStringOption((o) => o.setName('titre').setDescription('Lequel').setRequired(true).addChoices(...P.TITLES.map(([v, n]) => ({ name: n, value: v })), { name: 'Aucun', value: 'aucun' }))),
    async execute(i) {
      const sub = i.options.getSubcommand();
      const u = db.user(i.guild.id, i.user.id);
      u.titles ??= [];
      if (sub === 'voir') {
        return i.reply({ embeds: [embed(P.TITLES.map(([k, n, p]) => `${n} — ${money(p)}${u.titles.includes(k) ? (u.title === k ? ' ✅ **porté**' : ' ✅ à toi') : ''}`).join('\n') + '\n\nAchète avec `/titre acheter`, change celui affiché avec `/titre porter`.', cfg.COLOR_GOLD).setTitle('👑 Titres de prestige')], flags: MessageFlags.Ephemeral });
      }
      const k = i.options.getString('titre');
      if (sub === 'porter') {
        if (k === 'aucun') { u.title = null; db.save(); return ephem(i, ok('Plus de titre affiché.')); }
        if (!u.titles.includes(k)) return ephem(i, err('Tu n\'as pas ce titre. Achète-le avec `/titre acheter`.'));
        u.title = k; db.save();
        return ephem(i, ok(`Tu portes maintenant le titre **${P.titleOf(u)}**.`));
      }
      const t = P.TITLES.find((x) => x[0] === k);
      if (u.titles.includes(k)) return ephem(i, err('Tu l\'as déjà. Porte-le avec `/titre porter`.'));
      if (u.coins < t[2]) return ephem(i, err(`Il te faut ${money(t[2])}, tu as ${money(u.coins)}.`));
      u.coins -= t[2];
      u.titles.push(k);
      u.title = k;
      db.save();
      i.reply({ embeds: [embed(`👑 ${i.user} devient **${t[1]}** pour ${money(t[2])} !`, cfg.COLOR_GOLD)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('assurance').setDescription(`🛡️ Assurance anti-vol : ${fmt(P.INSURANCE.PRICE)} pièces, 24 h, tu récupères la moitié de ce qu'on te vole`),
    async execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < P.INSURANCE.PRICE) return ephem(i, err(`Il te faut ${money(P.INSURANCE.PRICE)}, tu as ${money(u.coins)}.`));
      u.coins -= P.INSURANCE.PRICE;
      u.insuredUntil = Math.max(Date.now(), u.insuredUntil || 0) + P.INSURANCE.HOURS * 3600_000;
      db.save();
      i.reply({ embeds: [embed(`🛡️ ${i.user} est assuré jusqu'à <t:${Math.floor(u.insuredUntil / 1000)}:f>.\nSi on te vole (\`/vol\` ou vol en bande), l'assurance te rembourse **50 %**.`, cfg.COLOR_OK)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('preter').setDescription('💸 Prête des pièces à un pote, avec intérêts : il rembourse tout seul sur ses gains')
      .addUserOption((o) => o.setName('membre').setDescription('À qui').setRequired(true))
      .addIntegerOption((o) => o.setName('montant').setDescription('Combien tu prêtes').setRequired(true).setMinValue(100))
      .addIntegerOption((o) => o.setName('interets').setDescription(`Intérêts en % (0 à ${P.LOAN.MAX_RATE})`).setMinValue(0).setMaxValue(P.LOAN.MAX_RATE)),
    async execute(i) {
      const t = i.options.getUser('membre');
      const amount = i.options.getInteger('montant');
      const rate = i.options.getInteger('interets') ?? 10;
      if (!t || t.bot || t.id === i.user.id) return ephem(i, err('Choisis un vrai pote.'));
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < amount) return ephem(i, err(`Tu n'as que ${money(u.coins)} sur toi.`));
      const total = Math.round(amount * (1 + rate / 100));
      const id = id6();
      P.loans(i.guild.id)[id] = { lender: i.user.id, borrower: t.id, amount, total, left: total, rate, active: false, at: Date.now() };
      db.save();
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId(`loan:yes:${id}`).setLabel('Accepter le prêt').setEmoji('🤝').setStyle(ButtonStyle.Success),
        new ButtonBuilder().setCustomId(`loan:no:${id}`).setLabel('Refuser').setStyle(ButtonStyle.Secondary));
      i.reply({
        content: `${t}`,
        embeds: [embed(`💸 ${i.user} te propose de te prêter ${money(amount)}.\nTu devras rendre ${money(total)} (**${rate} %** d'intérêts).\n\n🔁 Remboursement automatique : **50 %** de chaque pièce que tu gagnes part chez ${i.user}, jusqu'à ce que ce soit réglé. Tu peux aussi rembourser d'un coup avec \`/dette rembourser\`.`, cfg.COLOR).setTitle('💸 Proposition de prêt')],
        components: [row],
        allowedMentions: { users: [t.id] },
      });
    },
  },
  {
    data: new SlashCommandBuilder().setName('dette').setDescription('💸 Tes prêts et tes dettes')
      .addSubcommand((s) => s.setName('voir').setDescription('Ce que tu dois et ce qu\'on te doit'))
      .addSubcommand((s) => s.setName('rembourser').setDescription('Rembourser une dette d\'un coup')
        .addUserOption((o) => o.setName('membre').setDescription('À qui').setRequired(true))
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien (0 = tout)').setMinValue(0))),
    async execute(i) {
      const all = Object.entries(P.loans(i.guild.id)).filter(([, l]) => l.active);
      if (i.options.getSubcommand() === 'voir') {
        const owe = all.filter(([, l]) => l.borrower === i.user.id).map(([, l]) => `➡️ Tu dois ${money(l.left)} à <@${l.lender}> (sur ${money(l.total)})`);
        const due = all.filter(([, l]) => l.lender === i.user.id).map(([, l]) => `⬅️ <@${l.borrower}> te doit ${money(l.left)} (sur ${money(l.total)})`);
        return i.reply({ embeds: [embed([...owe, ...due].join('\n') || 'Aucun prêt en cours 🙂', cfg.COLOR).setTitle('💸 Tes prêts')], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      }
      const t = i.options.getUser('membre');
      const entry = all.find(([, l]) => l.borrower === i.user.id && l.lender === t.id);
      if (!entry) return ephem(i, err(`Tu ne dois rien à ${t}.`));
      const [id, l] = entry;
      const u = db.user(i.guild.id, i.user.id);
      const want = i.options.getInteger('montant') || l.left;
      const pay = Math.min(want, l.left, u.coins);
      if (pay <= 0) return ephem(i, err('Tu n\'as pas de pièces sur toi.'));
      u.coins -= pay;
      db.user(i.guild.id, l.lender).coins += pay;
      l.left -= pay;
      l.seen = u.coins;
      if (l.left <= 0) delete P.loans(i.guild.id)[id];
      db.save();
      i.reply({ embeds: [ok(`Tu rembourses ${money(pay)} à ${t}.${l.left > 0 ? ` Il reste ${money(l.left)}.` : ' Dette réglée 🤝'}`)], allowedMentions: { users: [] } });
    },
  },
];

module.exports.buttons = {
  async loan(i, [action, id]) {
    const l = P.loans(i.guild.id)[id];
    if (!l || l.active) return i.reply({ content: 'Cette proposition n\'existe plus.', flags: MessageFlags.Ephemeral });
    if (i.user.id !== l.borrower && !(action === 'no' && i.user.id === l.lender)) return i.reply({ content: 'Ce prêt ne te concerne pas.', flags: MessageFlags.Ephemeral });
    if (action === 'no') { delete P.loans(i.guild.id)[id]; db.save(); return i.update({ content: '', embeds: [embed('❌ Prêt refusé.', 0x95a5a6)], components: [] }); }
    const lender = db.user(i.guild.id, l.lender);
    if (lender.coins < l.amount) return i.reply({ content: `<@${l.lender}> n'a plus assez de pièces.`, flags: MessageFlags.Ephemeral });
    const b = db.user(i.guild.id, l.borrower);
    lender.coins -= l.amount;
    b.coins += l.amount;
    l.active = true;
    l.seen = b.coins;
    db.save();
    i.update({ content: '', embeds: [embed(`🤝 Prêt accordé : <@${l.lender}> prête ${money(l.amount)} à <@${l.borrower}>.\nÀ rendre : ${money(l.total)} • remboursement automatique sur ses gains.`, cfg.COLOR_OK).setTitle('💸 Prêt')], components: [], allowedMentions: { users: [] } });
  },
};
