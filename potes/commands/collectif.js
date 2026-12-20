// 🎯 /prime : mettre une prime sur la tête d'un pote • 🏺 /cagnotte : objectif commun du serveur • 💡 /idee
const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, channelByKey } = require('../utils');
const col = require('../features/collectif');

const bar = (p) => '🟩'.repeat(Math.round(p * 12)) + '⬛'.repeat(12 - Math.round(p * 12));

module.exports = [
  {
    data: new SlashCommandBuilder().setName('prime').setDescription('🎯 Mets une prime sur la tête d\'un pote : celui qui le vole la récupère')
      .addSubcommand((s) => s.setName('mettre').setDescription('Mettre (ou augmenter) une prime')
        .addUserOption((o) => o.setName('cible').setDescription('Sur qui').setRequired(true))
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(100)))
      .addSubcommand((s) => s.setName('voir').setDescription('Les primes en cours')),
    execute(i) {
      const gid = i.guild.id;
      if (i.options.getSubcommand() === 'voir') {
        const list = Object.entries(col.bounties(gid)).filter(([, b]) => b.total > 0).sort((a, b) => b[1].total - a[1].total).slice(0, 15);
        return i.reply({ embeds: [embed(
          (list.map(([id, b], k) => `${k === 0 ? '💀' : '🎯'} <@${id}> — ${money(b.total)}`).join('\n') || '*Aucune prime pour l\'instant.*') +
            '\n\nLa prime revient à celui qui réussit un `/vol` ou un `/volbande` sur la cible (partagée dans la bande).',
          cfg.COLOR_ERR
        ).setTitle('🎯 Avis de recherche')], allowedMentions: { users: [] } });
      }
      const t = i.options.getUser('cible');
      const n = i.options.getInteger('montant');
      if (t.bot || t.id === i.user.id) return i.reply({ embeds: [err('Choisis une vraie cible (pas toi).')], flags: MessageFlags.Ephemeral });
      const u = db.user(gid, i.user.id);
      if (u.coins < n) return i.reply({ embeds: [err(`Tu n'as que ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
      u.coins -= n;
      const total = col.addBounty(gid, t.id, i.user.id, n);
      i.reply({ content: `${t}`, embeds: [embed(`🎯 ${i.user} met **${fmt(n)}** ${cfg.CURRENCY} sur la tête de ${t} !\n💀 Prime totale : ${money(total)}\n\nLe premier qui réussit un \`/vol\` ou un \`/volbande\` sur lui l'empoche.`, cfg.COLOR_ERR).setTitle('🎯 AVIS DE RECHERCHE')], allowedMentions: { users: [t.id] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('cagnotte').setDescription(`🏺 Cagnotte du serveur : à ${fmt(col.POT.GOAL)}, tout le monde gagne double XP pendant 48 h`)
      .addSubcommand((s) => s.setName('donner').setDescription('Mettre des pièces dans la cagnotte')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(10)))
      .addSubcommand((s) => s.setName('voir').setDescription('Où en est la cagnotte')),
    async execute(i) {
      const gid = i.guild.id;
      const p = col.pot(gid);
      const until = col.doubleXpUntil(gid);
      const status = until > Date.now() ? `\n\n🔥 **DOUBLE XP ACTIF** jusqu'à <t:${Math.floor(until / 1000)}:f>` : '';
      const top = () => Object.entries(p.from).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([id, v], k) => `${['🥇', '🥈', '🥉', '4.', '5.'][k]} <@${id}> — ${fmt(v)}`).join('\n');
      if (i.options.getSubcommand() === 'voir') {
        return i.reply({ embeds: [embed(`${bar(p.total / col.POT.GOAL)}\n**${fmt(p.total)} / ${fmt(col.POT.GOAL)}** ${cfg.CURRENCY}\n\n🎁 Objectif atteint = **double XP pour tout le monde pendant ${col.POT.BONUS_HOURS} h**\n\n${top() || '*Personne n\'a encore donné.*'}${status}`, cfg.COLOR_GOLD).setTitle('🏺 Cagnotte du serveur')], allowedMentions: { users: [] } });
      }
      const n = i.options.getInteger('montant');
      const u = db.user(gid, i.user.id);
      if (u.coins < n) return i.reply({ embeds: [err(`Tu n'as que ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
      u.coins -= n;
      p.total += n;
      p.from[i.user.id] = (p.from[i.user.id] || 0) + n;
      if (p.total >= col.POT.GOAL) {
        const end = Math.max(Date.now(), until) + col.POT.BONUS_HOURS * 3600_000;
        db.guild(gid).config.doubleXpUntil = end;
        const donors = top();
        db.guild(gid).pot = { total: p.total - col.POT.GOAL, from: {} };
        db.save();
        await i.reply({ embeds: [ok(`🏺 ${i.user} donne ${money(n)} et **remplit la cagnotte** !`)], allowedMentions: { users: [] } });
        const ch = channelByKey(i.guild, 'announces') || i.channel;
        return ch.send({ content: '@everyone', embeds: [embed(`🎉 **La cagnotte est pleine !**\n\n🔥 **DOUBLE XP pour tout le monde** jusqu'à <t:${Math.floor(end / 1000)}:f> (${col.POT.BONUS_HOURS} h)\n\nMerci aux plus généreux :\n${donors}`, cfg.COLOR_GOLD).setTitle('🏺 Cagnotte remplie !')], allowedMentions: { parse: ['everyone'] } }).catch(() => {});
      }
      db.save();
      i.reply({ embeds: [ok(`🏺 ${i.user} donne ${money(n)} à la cagnotte → ${fmt(p.total)} / ${fmt(col.POT.GOAL)}\n${bar(p.total / col.POT.GOAL)}`)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('idee').setDescription('💡 Propose une idée pour le serveur ou le bot (les autres votent)')
      .addStringOption((o) => o.setName('idee').setDescription('Ton idée').setRequired(true).setMaxLength(1000)),
    async execute(i) {
      const ch = channelByKey(i.guild, 'ideas') || i.channel;
      const g = db.guild(i.guild.id);
      g.config.ideaCount = (g.config.ideaCount || 0) + 1;
      db.save();
      const msg = await ch.send({ embeds: [embed(i.options.getString('idee'), 0xf1c40f).setTitle(`💡 Idée n°${g.config.ideaCount}`).setFooter({ text: `Proposée par ${i.member.displayName} • votez avec 👍 / 👎` })] }).catch(() => null);
      if (msg) { await msg.react('👍').catch(() => {}); await msg.react('👎').catch(() => {}); }
      i.reply({ embeds: [ok(msg ? `Idée postée dans ${ch} 💡` : 'Impossible de poster l\'idée.')], flags: MessageFlags.Ephemeral });
    },
  },
];
