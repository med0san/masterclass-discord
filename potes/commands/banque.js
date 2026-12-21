// 🏦 Banque perso : tes pièces à l'abri des vols (/vol, /volbande), avec +1 % d'intérêts par jour
const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt } = require('../utils');

const DAY = 86_400_000;
const BANK = { RATE: 0.01, CAP: 1000 }; // +1 % par jour, 1 000 pièces d'intérêts max par jour

// Intérêts : chaque jour plein écoulé rapporte
function accrue(u) {
  if (!u.bank) return 0;
  const last = u.bankAt || Date.now();
  const days = Math.floor((Date.now() - last) / DAY);
  if (days <= 0) { u.bankAt ??= Date.now(); return 0; }
  let gained = 0;
  for (let d = 0; d < days; d++) { const g = Math.min(BANK.CAP, Math.floor(u.bank * BANK.RATE)); u.bank += g; gained += g; }
  u.bankAt = last + days * DAY;
  return gained;
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('banque').setDescription('🏦 Ta banque perso : à l\'abri des vols, +1 % par jour')
      .addSubcommand((s) => s.setName('voir').setDescription('Ton compte'))
      .addSubcommand((s) => s.setName('deposer').setDescription('Mettre des pièces à l\'abri')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien (0 = tout)').setRequired(true).setMinValue(0)))
      .addSubcommand((s) => s.setName('retirer').setDescription('Reprendre des pièces')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien (0 = tout)').setRequired(true).setMinValue(0))),
    execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      u.bank ??= 0;
      const gained = accrue(u);
      const sub = i.options.getSubcommand();
      const info = () => `🏦 En banque : ${money(u.bank)}\n👛 Sur toi : ${money(u.coins)}\n\n📈 +1 % par jour (max ${fmt(BANK.CAP)} par jour)\n🛡️ Personne ne peut voler ce qui est en banque`;
      if (sub === 'voir') {
        db.save();
        return i.reply({ embeds: [embed(`${gained ? `💰 +${fmt(gained)} d'intérêts depuis ta dernière visite\n\n` : ''}${info()}`, cfg.COLOR).setTitle('🏦 Ta banque perso')], flags: MessageFlags.Ephemeral });
      }
      let n = i.options.getInteger('montant');
      if (sub === 'deposer') {
        if (n === 0) n = u.coins;
        if (n <= 0 || u.coins < n) return i.reply({ embeds: [err(`Tu n'as que ${money(u.coins)} sur toi.`)], flags: MessageFlags.Ephemeral });
        u.coins -= n; u.bank += n; u.bankAt ??= Date.now();
        db.save();
        return i.reply({ embeds: [ok(`🏦 ${money(n)} mis à l'abri.\n\n${info()}`)], flags: MessageFlags.Ephemeral });
      }
      if (n === 0) n = u.bank;
      if (n <= 0 || u.bank < n) return i.reply({ embeds: [err(`Tu n'as que ${money(u.bank)} en banque.`)], flags: MessageFlags.Ephemeral });
      u.bank -= n; u.coins += n;
      db.save();
      i.reply({ embeds: [ok(`👛 Tu reprends ${money(n)}.\n\n${info()}`)], flags: MessageFlags.Ephemeral });
    },
  },
];
