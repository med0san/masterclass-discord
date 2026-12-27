// 👥 /doublecompte (admin) : déclarer ou retirer un double compte
const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money } = require('../utils');
const alts = require('../features/alts');

module.exports = [
  {
    data: new SlashCommandBuilder().setName('doublecompte').setDescription('👥 (Admin) Gérer les doubles comptes')
      .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
      .addSubcommand((s) => s.setName('lier').setDescription('Déclarer un double compte : il ne pourra plus jouer')
        .addUserOption((o) => o.setName('double').setDescription('Le double compte').setRequired(true))
        .addUserOption((o) => o.setName('principal').setDescription('Le compte principal de la personne').setRequired(true))
        .addBooleanOption((o) => o.setName('transferer').setDescription('Transférer ses pièces et sa banque au compte principal')))
      .addSubcommand((s) => s.setName('retirer').setDescription('Ce compte n\'est plus considéré comme un double compte')
        .addUserOption((o) => o.setName('compte').setDescription('Le compte').setRequired(true)))
      .addSubcommand((s) => s.setName('liste').setDescription('Les doubles comptes déclarés')),
    async execute(i) {
      const st = alts.store(i.guild.id);
      const sub = i.options.getSubcommand();
      if (sub === 'liste') {
        const lines = Object.entries(st).map(([d, m]) => `👥 <@${d}> → double de <@${m}>`);
        return i.reply({ embeds: [embed(lines.join('\n') || 'Aucun double compte déclaré.', cfg.COLOR).setTitle('👥 Doubles comptes')], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      }
      if (sub === 'retirer') {
        const u = i.options.getUser('compte');
        delete st[u.id]; db.save();
        return i.reply({ embeds: [ok(`${u} n'est plus considéré comme un double compte.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      }
      const d = i.options.getUser('double'), m = i.options.getUser('principal');
      if (d.id === m.id) return i.reply({ embeds: [err('Choisis deux comptes différents.')], flags: MessageFlags.Ephemeral });
      st[d.id] = m.id;
      let moved = 0;
      if (i.options.getBoolean('transferer')) {
        const ud = db.user(i.guild.id, d.id), um = db.user(i.guild.id, m.id);
        moved = Math.max(0, ud.coins || 0) + Math.max(0, ud.bank || 0);
        um.coins += Math.max(0, ud.coins || 0); um.bank = (um.bank || 0) + Math.max(0, ud.bank || 0);
        ud.coins = 0; ud.bank = 0;
      }
      db.save();
      return i.reply({ embeds: [ok(`${d} est déclaré comme double compte de ${m} : il ne peut plus jouer avec le bot.${moved ? `\n${money(moved)} transférés à ${m}.` : ''}`)], allowedMentions: { users: [] } });
    },
  },
];
