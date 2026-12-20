// 🤝 /alliance : s'allier à UN pote, banque commune, et trahison possible
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, rand } = require('../utils');
const al = require('../features/alliance');

const R = al.RULES;
const ts = (ms) => `<t:${Math.floor(ms / 1000)}:R>`;
const eph = (i, e) => i.reply({ embeds: [e], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });

function canAlly(gid, userId) {
  if (al.of(gid, userId)) return 'est déjà dans une alliance';
  const t = al.traitorUntil(gid, userId);
  if (t > Date.now()) return `est un traître 🗡️ (personne ne peut s'allier avec lui avant ${ts(t)})`;
  return null;
}

function infoEmbed(gid, a, viewer) {
  const gained = al.accrue(a);
  if (gained) db.save();
  const p = al.partner(a, viewer);
  return embed(
    `🤝 Allié avec <@${p}> depuis ${ts(a.since)}\n\n` +
      `🏦 Banque commune : ${money(al.bank(a))}\n` +
      `• Ta part : ${money(a.shares[viewer])}\n• Sa part : ${money(a.shares[p])}\n\n` +
      `📈 Intérêts : +${R.INTEREST * 100} % par jour (max ${fmt(R.INTEREST_MAX)} par jour), répartis selon les parts\n` +
      `🏦 Bonus braquage : +10 % de réussite si vous braquez ensemble\n\n` +
      '`/alliance deposer` • `/alliance retirer` (ta part) • `/alliance quitter` (chacun reprend sa part) • `/alliance trahir` 🗡️',
    cfg.COLOR
  ).setTitle('🤝 Ton alliance');
}

module.exports = [
  {
    data: new SlashCommandBuilder()
      .setName('alliance')
      .setDescription('🤝 Alliance à 2 : banque commune qui rapporte… et trahison possible')
      .addSubcommand((s) => s.setName('proposer').setDescription('Proposer une alliance à un pote')
        .addUserOption((o) => o.setName('membre').setDescription('Ton futur allié').setRequired(true)))
      .addSubcommand((s) => s.setName('info').setDescription('Voir ton alliance et la banque commune'))
      .addSubcommand((s) => s.setName('deposer').setDescription('Mettre des pièces dans la banque commune')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(1)))
      .addSubcommand((s) => s.setName('retirer').setDescription('Reprendre des pièces (jusqu\'à ta part)')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(1)))
      .addSubcommand((s) => s.setName('quitter').setDescription('Rompre l\'alliance proprement : chacun reprend sa part'))
      .addSubcommand((s) => s.setName('trahir').setDescription('🗡️ Trahir ton allié : tu prends TOUTE la banque (et peut-être plus)')),
    async execute(i) {
      const gid = i.guild.id;
      const sub = i.options.getSubcommand();
      const me = i.user.id;
      const a = al.of(gid, me);

      if (sub === 'proposer') {
        const t = i.options.getUser('membre');
        if (t.bot || t.id === me) return eph(i, err('Choisis un vrai pote.'));
        const why = canAlly(gid, me);
        if (why) return eph(i, err(`Tu ${why.replace('est ', 'es ').replace('avec lui', 'avec toi')}.`));
        const why2 = canAlly(gid, t.id);
        if (why2) return eph(i, err(`${t} ${why2}.`));
        return i.reply({
          content: `${t}`,
          embeds: [embed(`🤝 ${i.user} te propose une **alliance** !\n\n🏦 Une banque commune qui rapporte **+${R.INTEREST * 100} % par jour**\n🏦 +10 % de réussite quand vous braquez ensemble\n🗡️ Mais attention : chacun peut **trahir** l'autre et tout rafler…`, cfg.COLOR).setTitle('🤝 Proposition d\'alliance')],
          components: [new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId(`ally:accept:${me}:${t.id}`).setLabel('J\'accepte').setEmoji('🤝').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId(`ally:refuse:${me}:${t.id}`).setLabel('Non merci').setStyle(ButtonStyle.Secondary))],
          allowedMentions: { users: [t.id] },
        });
      }

      if (!a) return eph(i, err('Tu n\'as pas d\'alliance. `/alliance proposer`'));
      const p = al.partner(a, me);
      if (al.accrue(a)) db.save();
      const u = db.user(gid, me);

      if (sub === 'info') return eph(i, infoEmbed(gid, a, me));

      if (sub === 'deposer') {
        const n = i.options.getInteger('montant');
        if (u.coins < n) return eph(i, err(`Tu n'as que ${money(u.coins)}.`));
        u.coins -= n;
        a.shares[me] += n;
        db.save();
        return i.reply({ embeds: [ok(`🏦 ${i.user} dépose ${money(n)} dans la banque de l'alliance (total ${money(al.bank(a))})`)], allowedMentions: { users: [] } });
      }

      if (sub === 'retirer') {
        const n = i.options.getInteger('montant');
        if (n > a.shares[me]) return eph(i, err(`Ta part n'est que de ${money(a.shares[me])}. Pour prendre plus… il faudrait trahir 🗡️`));
        a.shares[me] -= n;
        u.coins += n;
        db.save();
        return eph(i, ok(`Tu reprends ${money(n)}. Ta part : ${money(a.shares[me])}.`));
      }

      if (sub === 'quitter') {
        u.coins += a.shares[me];
        db.user(gid, p).coins += a.shares[p];
        al.remove(gid, a);
        return i.reply({ embeds: [embed(`💔 L'alliance entre ${i.user} et <@${p}> est rompue. Chacun reprend sa part (${money(a.shares[me])} / ${money(a.shares[p])}).`, 0x95a5a6)], allowedMentions: { users: [] } });
      }

      // trahir : confirmation en privé
      return i.reply({
        embeds: [embed(
          `🗡️ Tu es sur le point de **trahir** <@${p}>.\n\n` +
            `• Tu prends **toute la banque** : ${money(al.bank(a))} (dont ${money(a.shares[p])} à lui)\n` +
            `• ${R.BETRAY_WALLET_CHANCE * 100} % de chances de lui piquer aussi ${R.BETRAY_WALLET[0]} à ${R.BETRAY_WALLET[1]} % de son porte-monnaie\n` +
            `• Tout le serveur le saura, et personne ne pourra s'allier avec toi pendant ${R.TRAITOR_DAYS} jours`,
          cfg.COLOR_ERR
        ).setTitle('🗡️ Trahison')],
        components: [new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId(`ally:betray:${a.id}`).setLabel('Trahir').setEmoji('🗡️').setStyle(ButtonStyle.Danger))],
        flags: MessageFlags.Ephemeral,
        allowedMentions: { users: [] },
      });
    },
  },
];

module.exports.buttons = {
  async ally(i, [action, x, y]) {
    const gid = i.guild.id;
    if (action === 'accept' || action === 'refuse') {
      if (i.user.id !== y) return i.reply({ content: 'Cette proposition n\'est pas pour toi.', flags: MessageFlags.Ephemeral });
      if (action === 'refuse') return i.update({ content: '', embeds: [embed(`🙅 <@${y}> refuse l'alliance avec <@${x}>.`, 0x95a5a6)], components: [], allowedMentions: { users: [] } });
      const why = canAlly(gid, x) || canAlly(gid, y);
      if (why) return i.reply({ content: `Impossible : l'un de vous ${why}.`, flags: MessageFlags.Ephemeral });
      al.create(gid, x, y);
      return i.update({ content: '', embeds: [embed(`🤝 **Alliance scellée** entre <@${x}> et <@${y}> !\nBanque commune ouverte : \`/alliance deposer\`. Restez fidèles… ou pas 🗡️`, cfg.COLOR_OK)], components: [], allowedMentions: { users: [] } });
    }
    if (action === 'betray') {
      const a = al.of(gid, i.user.id);
      if (!a || a.id !== x) return i.update({ embeds: [err('Cette alliance n\'existe plus.')], components: [] });
      al.accrue(a);
      const me = i.user.id, p = al.partner(a, me);
      const loot = al.bank(a);
      const u = db.user(gid, me), v = db.user(gid, p);
      u.coins += loot;
      let extra = 0;
      if (Math.random() < al.RULES.BETRAY_WALLET_CHANCE && v.coins > 0) {
        extra = Math.floor((v.coins * rand(...al.RULES.BETRAY_WALLET)) / 100);
        v.coins -= extra;
        u.coins += extra;
      }
      u.traitorUntil = Date.now() + al.RULES.TRAITOR_DAYS * 86_400_000;
      al.remove(gid, a);
      await i.update({ embeds: [ok(`🗡️ Trahison réussie : +${money(loot + extra)}`)], components: [] });
      await i.channel.send({
        content: `<@${p}>`,
        embeds: [embed(
          `🗡️ **TRAHISON !** ${i.user} a trahi son allié <@${p}> !\n\n` +
            `🏦 Il part avec toute la banque : ${money(loot)}` +
            (extra ? `\n👛 Et il lui a même fait les poches : ${money(extra)}` : '') +
            `\n\nPersonne ne pourra s'allier avec ce traître avant ${ts(u.traitorUntil)}.`,
          cfg.COLOR_ERR
        )],
        allowedMentions: { users: [p] },
      }).catch(() => {});
    }
  },
};
