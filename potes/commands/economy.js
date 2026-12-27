const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { money, rand, pick, embed, ok, err, cooldownLeft } = require('../utils');

const hooks = require('../hooks');
const DAY = 86_400_000;
// ⚡ Heure folle (événement) : gains du casino doublés
const crazy = (gid) => require('../features/events').crazyMult(gid);
const crazyTag = (gid) => (crazy(gid) > 1 ? `\n⚡ **HEURE FOLLE : gain ×${crazy(gid)} !**` : '');
// 🛡️ Assurance anti-vol : la victime assurée récupère la moitié de ce qu'on lui vole
const insured = (u) => (u.insuredUntil || 0) > Date.now();
const JOBS = [
  ['as livré des pizzas en trottinette 🍕', 80, 160],
  ['as fait du coaching Fortnite à un enfant de 9 ans 🎮', 100, 200],
  ['as réparé le PC de ta tante 🖥️', 90, 170],
  ['as streamé devant 3 viewers (dont ta mère) 📺', 40, 120],
  ['as vendu des cartes Pokémon au marché 🃏', 70, 180],
  ['as servi des kebabs jusqu\'à 2h du mat 🥙', 110, 190],
  ['as fait le montage d\'une vidéo YouTube ✂️', 120, 220],
  ['as joué survivant pour un pote en tryhard sur DBD 🔪', 60, 150],
  ['as farmé des matériaux pendant 3 heures ⛏️', 80, 140],
  ['as gagné un tournoi de quartier 🏆', 150, 260],
];

const miseOpt = (o) => o.setName('mise').setDescription(`Combien de ${cfg.CURRENCY_NAME} tu mises`).setRequired(true).setMinValue(10);

// ⏱️ Machine, pile ou face, blackjack (délai commun aux trois) : une partie toutes les 5 s (2 min pendant l'heure folle),
// et pendant l'heure folle, mise limitée à 10 000 (sinon on double ou triple tout son argent en 2 minutes)
const CASINO = { CD_MS: 5000, CRAZY_CD_MS: 120_000, CRAZY_MAX_BET: 10_000 };
const lastPlay = new Map();
function casinoBet(interaction, bet, game) {
  const gid = interaction.guild.id;
  const isCrazy = crazy(gid) > 1;
  if (isCrazy && bet > CASINO.CRAZY_MAX_BET) {
    interaction.reply({ embeds: [err(`⚡ Pendant l'heure folle, la mise est limitée à ${money(CASINO.CRAZY_MAX_BET)} par partie.`)], flags: MessageFlags.Ephemeral });
    return null;
  }
  const k = `${gid}:${interaction.user.id}`; // même délai pour les trois jeux
  const wait = (isCrazy ? CASINO.CRAZY_CD_MS : CASINO.CD_MS) - (Date.now() - (lastPlay.get(k) || 0));
  if (wait > 0) {
    interaction.reply({ embeds: [err(`⏱️ Doucement ! Prochaine partie dans **${wait >= 60_000 ? `${Math.floor(wait / 60_000)} min ${Math.ceil((wait % 60_000) / 1000)} s` : `${Math.ceil(wait / 1000)} s`}**${isCrazy ? ' (2 min entre deux parties de casino pendant l\'heure folle)' : ''}.`)], flags: MessageFlags.Ephemeral });
    return null;
  }
  const u = checkBet(interaction, bet);
  if (u) lastPlay.set(k, Date.now());
  return u;
}

function checkBet(interaction, bet) {
  const u = db.user(interaction.guild.id, interaction.user.id);
  if (u.coins < bet) {
    interaction.reply({ embeds: [err(`T'as pas assez ! Tu as ${money(u.coins)}.`)], flags: MessageFlags.Ephemeral });
    return null;
  }
  return u;
}

// ---------- Blackjack ----------
const games = new Map();
const SUITS = ['♠️', '♥️', '♦️', '♣️'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const newDeck = () => SUITS.flatMap((s) => RANKS.map((r) => ({ r, s }))).sort(() => Math.random() - 0.5);
function handValue(hand) {
  let v = 0, aces = 0;
  for (const c of hand) { if (c.r === 'A') { aces++; v += 11; } else v += ['J', 'Q', 'K'].includes(c.r) ? 10 : parseInt(c.r, 10); }
  while (v > 21 && aces--) v -= 10;
  return v;
}
const show = (hand) => hand.map((c) => `\`${c.r}${c.s}\``).join(' ');
function bjEmbed(gm, reveal, result) {
  const dealer = reveal ? `${show(gm.dealer)} → **${handValue(gm.dealer)}**` : `\`${gm.dealer[0].r}${gm.dealer[0].s}\` \`??\``;
  return embed(`**Ta main :** ${show(gm.player)} → **${handValue(gm.player)}**\n**Croupier :** ${dealer}\n\nMise : ${money(gm.bet)}${result ? `\n\n${result}` : ''}`, result ? (result.includes('gagn') ? cfg.COLOR_OK : result.includes('Égalité') ? cfg.COLOR : cfg.COLOR_ERR) : cfg.COLOR).setTitle('🃏 Blackjack');
}
const bjButtons = (id, disabled = false) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`bj:hit:${id}`).setLabel('Carte').setEmoji('➕').setStyle(ButtonStyle.Primary).setDisabled(!!(disabled)),
  new ButtonBuilder().setCustomId(`bj:stand:${id}`).setLabel('Rester').setEmoji('✋').setStyle(ButtonStyle.Secondary).setDisabled(!!(disabled))
)];
function bjFinish(gm, u) {
  while (handValue(gm.dealer) < 17) gm.dealer.push(gm.deck.pop());
  const p = handValue(gm.player), d = handValue(gm.dealer);
  if (p > 21) return `💥 Tu dépasses 21, t'as perdu ${money(gm.bet)}.`;
  if (d > 21 || p > d) { const g = gm.bet * crazy(gm.guildId); u.coins += gm.bet + g; hooks.emit('casinoWin', gm.guildId, gm.userId); return `🎉 Tu as gagné ${money(g)} !${crazyTag(gm.guildId)}`; }
  if (p === d) { u.coins += gm.bet; return '🤝 Égalité, tu récupères ta mise.'; }
  return `😬 Le croupier gagne, t'as perdu ${money(gm.bet)}.`;
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('daily').setDescription('🎁 Récupère ta récompense quotidienne (bonus si tu reviens chaque jour)'),
    async execute(interaction) {
      const u = db.user(interaction.guild.id, interaction.user.id);
      const left = cooldownLeft(u.lastDaily, DAY - 3_600_000);
      if (left) return interaction.reply({ embeds: [err(`Déjà récupéré ! Reviens dans **${left}**.`)], flags: MessageFlags.Ephemeral });
      u.streak = Date.now() - u.lastDaily < 2 * DAY ? u.streak + 1 : 1;
      u.lastDaily = Date.now();
      const gain = 200 + Math.min(u.streak - 1, 10) * 30;
      const series = require('./gacha').seriesBonus(interaction.guild.id, interaction.user.id);
      u.coins += gain + series.total;
      db.save();
      hooks.emit('daily', interaction.guild.id, interaction.user.id);
      interaction.site?.({ gain: gain + series.total, serie: u.streak });
      const sTxt = series.total ? `\n📚 Bonus séries complètes (${series.done.length}) : +${money(series.total)}` : '';
      interaction.reply({ embeds: [embed(`🎁 Tu récupères ${money(gain)} !${sTxt}\n🔥 Série : **${u.streak} jour${u.streak > 1 ? 's' : ''}**${u.streak < 11 ? ' (le bonus augmente jusqu\'à 10 jours)' : ' (bonus max !)'}\n💰 Solde : ${money(u.coins)}`, cfg.COLOR_GOLD)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('travail').setDescription('💼 Bosse pour gagner des pièces (toutes les heures)'),
    async execute(interaction) {
      const u = db.user(interaction.guild.id, interaction.user.id);
      const left = cooldownLeft(u.lastWork, 3_600_000);
      if (left) return interaction.reply({ embeds: [err(`T'es crevé, repose-toi encore **${left}** 😴`)], flags: MessageFlags.Ephemeral });
      const [job, min, max] = pick(JOBS);
      const gain = rand(min, max);
      u.coins += gain; u.lastWork = Date.now(); db.save();
      hooks.emit('work', interaction.guild.id, interaction.user.id);
      interaction.site?.({ gain, job });
      interaction.reply({ embeds: [embed(`💼 Tu ${job} et tu gagnes ${money(gain)} !`, cfg.COLOR_OK)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('solde').setDescription('💰 Voir ton porte-monnaie (ou celui d\'un pote)').addUserOption((o) => o.setName('membre').setDescription('Le pote')),
    async execute(interaction) {
      const t = interaction.options.getUser('membre') || interaction.user;
      const u = db.user(interaction.guild.id, t.id);
      interaction.reply({ embeds: [embed(`💰 ${t} a ${money(u.coins)}`, cfg.COLOR_GOLD)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('donner').setDescription('🤝 Donner des pièces à un pote')
      .addUserOption((o) => o.setName('membre').setDescription('À qui').setRequired(true))
      .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(1)),
    async execute(interaction) {
      const t = interaction.options.getUser('membre');
      const n = interaction.options.getInteger('montant');
      if (t.bot || t.id === interaction.user.id) return interaction.reply({ embeds: [err('Choisis un vrai pote (pas toi, pas un bot).')], flags: MessageFlags.Ephemeral });
      const u = checkBet(interaction, n); if (!u) return;
      u.coins -= n; db.user(interaction.guild.id, t.id).coins += n; db.save();
      interaction.reply({ embeds: [ok(`${interaction.user} a donné ${money(n)} à ${t} 🤝`)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('machine').setDescription('🎰 Machine à sous').addIntegerOption(miseOpt),
    async execute(interaction) {
      const bet = interaction.options.getInteger('mise');
      const u = casinoBet(interaction, bet, 'machine'); if (!u) return;
      const sym = ['🍒', '🍋', '🍇', '🔔', '⭐', '💎', '7️⃣'];
      const weights = [30, 25, 20, 12, 8, 4, 1];
      const roll = () => { let r = Math.random() * 100; for (let i = 0; i < sym.length; i++) { if ((r -= weights[i]) < 0) return sym[i]; } return sym[0]; };
      const s = [roll(), roll(), roll()];
      const mult3 = { '🍒': 3, '🍋': 4, '🍇': 5, '🔔': 8, '⭐': 12, '💎': 25, '7️⃣': 77 };
      let mult = 0;
      if (s[0] === s[1] && s[1] === s[2]) mult = mult3[s[0]];
      else if (s[0] === s[1] || s[1] === s[2] || s[0] === s[2]) mult = 1.5;
      const win = Math.floor(bet * mult) * (mult ? crazy(interaction.guild.id) : 1);
      u.coins += win - bet; db.save();
      if (win > bet) hooks.emit('casinoWin', interaction.guild.id, interaction.user.id);
      if (mult >= 12) hooks.emit('slotJackpot', interaction.guild.id, interaction.user.id);
      const txt = (mult >= 12 ? `🚨 **JACKPOT !!!** Tu gagnes ${money(win)} 🤑` : mult > 0 ? `Gagné ! Tu récupères ${money(win)} (x${mult})` : `Perdu ${money(bet)} 💸`) + (mult ? crazyTag(interaction.guild.id) : '');
      interaction.reply({ embeds: [embed(`## ┃ ${s.join(' ┃ ')} ┃\n\n${txt}\nSolde : ${money(u.coins)}`, mult ? cfg.COLOR_OK : cfg.COLOR_ERR).setTitle('🎰 Machine à sous')] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('pileouface').setDescription('🪙 Double ou rien')
      .addStringOption((o) => o.setName('choix').setDescription('Pile ou face ?').setRequired(true).addChoices({ name: 'Pile', value: 'pile' }, { name: 'Face', value: 'face' }))
      .addIntegerOption(miseOpt),
    async execute(interaction) {
      const bet = interaction.options.getInteger('mise');
      const u = casinoBet(interaction, bet, 'pileouface'); if (!u) return;
      const res = Math.random() < 0.5 ? 'pile' : 'face';
      const won = res === interaction.options.getString('choix');
      const g = won ? bet * crazy(interaction.guild.id) : 0;
      u.coins += won ? g : -bet; db.save();
      if (won) hooks.emit('casinoWin', interaction.guild.id, interaction.user.id);
      interaction.reply({ embeds: [embed(`La pièce tombe sur… **${res.toUpperCase()}** !\n${won ? `🎉 Gagné ${money(g)}${crazyTag(interaction.guild.id)}` : `💸 Perdu ${money(bet)}`}\nSolde : ${money(u.coins)}`, won ? cfg.COLOR_OK : cfg.COLOR_ERR)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('blackjack').setDescription('🃏 Une partie de blackjack contre le croupier').addIntegerOption(miseOpt),
    async execute(interaction) {
      const bet = interaction.options.getInteger('mise');
      if (games.has(interaction.user.id)) return interaction.reply({ embeds: [err('Tu as déjà une partie en cours.')], flags: MessageFlags.Ephemeral });
      const u = casinoBet(interaction, bet, 'blackjack'); if (!u) return;
      u.coins -= bet; db.save();
      const deck = newDeck();
      const gm = { bet, deck, player: [deck.pop(), deck.pop()], dealer: [deck.pop(), deck.pop()], guildId: interaction.guild.id, userId: interaction.user.id };
      if (handValue(gm.player) === 21) {
        const gain = bet + Math.floor(bet * 1.5) * crazy(interaction.guild.id); u.coins += gain; db.save();
        hooks.emit('casinoWin', interaction.guild.id, interaction.user.id);
        return interaction.reply({ embeds: [bjEmbed(gm, true, `🃏 **BLACKJACK !** Tu as gagné ${money(gain - bet)} !`)] });
      }
      games.set(interaction.user.id, gm);
      setTimeout(() => games.delete(interaction.user.id), 5 * 60_000);
      interaction.reply({ embeds: [bjEmbed(gm, false)], components: bjButtons(interaction.user.id) });
    },
  },
  {
    data: new SlashCommandBuilder().setName('duel').setDescription('⚔️ Défie un pote : le gagnant rafle la mise')
      .addUserOption((o) => o.setName('adversaire').setDescription('Qui tu défies').setRequired(true))
      .addIntegerOption(miseOpt),
    async execute(interaction) {
      const t = interaction.options.getUser('adversaire');
      const bet = interaction.options.getInteger('mise');
      if (t.bot || t.id === interaction.user.id) return interaction.reply({ embeds: [err('Défie un vrai pote !')], flags: MessageFlags.Ephemeral });
      if (!checkBet(interaction, bet)) return;
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId(`duel:accept:${interaction.user.id}:${t.id}:${bet}`).setLabel('Accepter').setEmoji('⚔️').setStyle(ButtonStyle.Success),
        new ButtonBuilder().setCustomId(`duel:refuse:${interaction.user.id}:${t.id}:${bet}`).setLabel('Fuir').setEmoji('🏃').setStyle(ButtonStyle.Danger)
      );
      interaction.reply({ content: `${t}`, embeds: [embed(`⚔️ ${interaction.user} te défie en duel pour ${money(bet)} !\nTu acceptes ?`)], components: [row] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('vol').setDescription('🥷 Tente de voler des pièces à un pote (risqué !)').addUserOption((o) => o.setName('cible').setDescription('La victime').setRequired(true)),
    async execute(interaction) {
      const t = interaction.options.getUser('cible');
      if (t.bot || t.id === interaction.user.id) return interaction.reply({ embeds: [err('Choisis une vraie cible.')], flags: MessageFlags.Ephemeral });
      const u = db.user(interaction.guild.id, interaction.user.id);
      const v = db.user(interaction.guild.id, t.id);
      if ((u.jailUntil || 0) > Date.now()) return interaction.reply({ embeds: [err(`🚔 Tu es en prison encore <t:${Math.floor(u.jailUntil / 1000)}:R> (cambriolage raté).`)], flags: MessageFlags.Ephemeral });
      const left = cooldownLeft(u.lastSteal || 0, 30 * 60_000); // la police surveille 30 min
      if (left) return interaction.reply({ embeds: [err(`La police te surveille encore, attends **${left}** 🚓`)], flags: MessageFlags.Ephemeral });
      if (v.coins < 100) return interaction.reply({ embeds: [err(`${t} est trop pauvre, aie pitié 😢`)], flags: MessageFlags.Ephemeral });
      if (u.coins < 50) return interaction.reply({ embeds: [err('Il te faut au moins 50 pièces pour payer l\'amende si tu te fais choper.')], flags: MessageFlags.Ephemeral });
      u.lastSteal = Date.now();
      if (Math.random() < 0.4) {
        const n = Math.floor(v.coins * rand(10, 25) / 100);
        v.coins -= n; u.coins += n;
        const refund = insured(v) ? Math.floor(n / 2) : 0;
        v.coins += refund;
        const prime = require('../features/collectif').claimBounty(interaction.guild.id, t.id, [interaction.user.id]);
        db.save();
        hooks.emit('stealWin', interaction.guild.id, interaction.user.id);
        interaction.reply({ embeds: [embed(`🥷 Coup réussi ! ${interaction.user} a volé ${money(n)} à ${t} 😈${refund ? `\n🛡️ ${t} était assuré : l'assurance lui rembourse ${money(refund)}.` : ''}${prime ? `\n🎯 Et empoche la prime sur sa tête : ${money(prime)} !` : ''}`, cfg.COLOR_OK)] });
      } else {
        const fine = Math.min(u.coins, rand(50, 150));
        u.coins -= fine; v.coins += fine; db.save();
        interaction.reply({ embeds: [embed(`🚓 Raté ! ${interaction.user} s'est fait attraper et paie ${money(fine)} d'amende à ${t} 😂`, cfg.COLOR_ERR)] });
      }
    },
  },
];

module.exports.buttons = {
  bj: async (interaction, [action, owner]) => {
    if (interaction.user.id !== owner) return interaction.reply({ content: 'C\'est pas ta partie 😅', flags: MessageFlags.Ephemeral });
    const gm = games.get(owner);
    if (!gm) return interaction.update({ components: bjButtons(owner, true) });
    const u = db.user(gm.guildId, owner);
    if (action === 'hit') {
      gm.player.push(gm.deck.pop());
      if (handValue(gm.player) <= 21) return interaction.update({ embeds: [bjEmbed(gm, false)] });
    }
    games.delete(owner);
    const result = bjFinish(gm, u); db.save();
    interaction.update({ embeds: [bjEmbed(gm, true, result + `\nSolde : ${money(u.coins)}`)], components: bjButtons(owner, true) });
  },
  duel: async (interaction, [action, a, b, betStr]) => {
    if (interaction.user.id !== b) return interaction.reply({ content: 'Ce duel ne te concerne pas 👀', flags: MessageFlags.Ephemeral });
    if (action === 'refuse') return interaction.update({ content: null, embeds: [embed(`🏃 <@${b}> a fui le duel. Lâche ! 🐔`)], components: [] });
    const bet = parseInt(betStr, 10);
    const ua = db.user(interaction.guild.id, a), ub = db.user(interaction.guild.id, b);
    if (ua.coins < bet || ub.coins < bet) return interaction.update({ content: null, embeds: [err('Un des deux n\'a plus assez de pièces, duel annulé.')], components: [] });
    const winner = Math.random() < 0.5 ? a : b, loser = winner === a ? b : a;
    db.user(interaction.guild.id, winner).coins += bet;
    db.user(interaction.guild.id, loser).coins -= bet;
    db.save();
    const moves = ['un headshot propre 🎯', 'une box en 90s parfaite 🏗️', 'un pallet stun au bon moment 🪵', 'un 360 no-scope 🔄', 'une prise de catch 🤼', 'un coup de poêle 🍳'];
    interaction.update({ content: null, embeds: [embed(`⚔️ <@${a}> vs <@${b}>…\n\n🏆 <@${winner}> gagne avec ${pick(moves)} et rafle ${money(bet)} !`, cfg.COLOR_GOLD)], components: [] });
  },
};
