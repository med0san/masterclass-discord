const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const { pick, rand, embed, err } = require('../utils');

const BALL = [
  'Oui, clairement ✅', 'Sans aucun doute 💯', 'Compte là-dessus 👍', 'Probablement 🤔', 'Les signes disent oui ✨',
  'Redemande plus tard ⏳', 'Mieux vaut ne pas te le dire maintenant 🤐', 'Concentre-toi et redemande 🧘',
  'N\'y compte pas ❌', 'Ma réponse est non 🙅', 'Mes sources disent non 📉', 'Franchement ? Non 💀', 'Même pas en rêve 😂',
];

const WYR = [
  ['Ne plus jamais pouvoir construire sur Fortnite', 'Ne plus jamais pouvoir viser sur Valorant'],
  ['Être le tueur pour toujours sur DBD', 'Être survivant pour toujours sur DBD'],
  ['Avoir 1 ping mais un écran 30 Hz', 'Avoir 240 Hz mais 150 de ping'],
  ['Jouer toute ta vie avec une manette cassée', 'Jouer toute ta vie avec une souris sans clic droit'],
  ['Ne manger que des pâtes toute ta vie', 'Ne manger que des burgers toute ta vie'],
  ['Pouvoir voler', 'Pouvoir te téléporter'],
  ['Avoir un micro qui grésille', 'Avoir un pote qui mange dans le micro'],
  ['Perdre toute ta progression Minecraft', 'Perdre tous tes skins Fortnite'],
  ['Ne plus jamais avoir de Wi-Fi', 'Ne plus jamais avoir de musique'],
  ['Être super fort mais très lent', 'Être super rapide mais très faible'],
  ['Revivre la même journée pour toujours', 'Avancer de 10 ans d\'un coup'],
  ['Connaître la date de ta mort', 'Connaître la cause de ta mort'],
  ['Être célèbre sur TikTok', 'Être riche mais inconnu'],
  ['Toujours spawn au même endroit', 'Toujours spawn au hasard en pleine zone'],
  ['Parler toutes les langues', 'Parler aux animaux'],
  ['Te faire camper toute la partie', 'Te faire tunnel toute la partie'],
  ['Jouer sans son', 'Jouer sans HUD'],
  ['Avoir des chaussettes mouillées pour toujours', 'Avoir un caillou dans la chaussure pour toujours'],
];

const JOKES = [
  'Pourquoi les plongeurs plongent-ils toujours en arrière ? Parce que sinon ils tombent dans le bateau. 🤿',
  'Qu\'est-ce qu\'un canif ? Un petit fien. 🐕',
  'Que dit une imprimante dans l\'eau ? J\'ai papier ! 🖨️',
  'Pourquoi le livre de maths est triste ? Parce qu\'il a trop de problèmes. 📘',
  'Comment appelle-t-on un chat tombé dans un pot de peinture le jour de Noël ? Un chat-peint de Noël. 🎄',
  'Que fait un geek quand il a peur ? Il se met en mode sans échec. 💻',
  'Pourquoi les gamers n\'ont pas froid ? Parce qu\'ils sont toujours près des fans. 🌀',
  'Quel est le comble pour un joueur de Fortnite ? Ne pas avoir de matériaux pour construire sa vie. 🏗️',
  'Qu\'est-ce qui est jaune et qui attend ? Jonathan. 🟡',
  'Pourquoi le survivant ne joue jamais aux cartes ? Il a peur de se faire hooker. 🪝',
  'Que dit un zéro à un huit ? Jolie ceinture ! 0️⃣',
  'C\'est l\'histoire d\'un pingouin qui respire par les fesses. Un jour il s\'assoit et il meurt. 🐧',
];

const wyrVotes = new Map();
const wyrRow = (a, b, disabled) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId('wyr:a').setLabel(`🅰️ ${a}`).setStyle(ButtonStyle.Primary).setDisabled(!!disabled),
  new ButtonBuilder().setCustomId('wyr:b').setLabel(`🅱️ ${b}`).setStyle(ButtonStyle.Danger).setDisabled(!!disabled)
)];
function wyrEmbed(q, votes) {
  const a = [...votes.values()].filter((v) => v === 'a').length, b = votes.size - a;
  const pct = (n) => (votes.size ? Math.round((n / votes.size) * 100) : 0);
  return embed(`🅰️ **${q[0]}**\n${'🟦'.repeat(Math.round(pct(a) / 10))}${'⬛'.repeat(10 - Math.round(pct(a) / 10))} ${pct(a)}% (${a})\n\n🅱️ **${q[1]}**\n${'🟥'.repeat(Math.round(pct(b) / 10))}${'⬛'.repeat(10 - Math.round(pct(b) / 10))} ${pct(b)}% (${b})`).setTitle('🤔 Tu préfères…');
}

const PFC = { pierre: '🪨', feuille: '📄', ciseaux: '✂️' };
const BEATS = { pierre: 'ciseaux', feuille: 'pierre', ciseaux: 'feuille' };

module.exports = [
  {
    data: new SlashCommandBuilder().setName('8ball').setDescription('🎱 Pose une question, la boule magique répond')
      .addStringOption((o) => o.setName('question').setDescription('Ta question').setRequired(true)),
    execute: (i) => i.reply({ embeds: [embed(`❓ *${i.options.getString('question')}*\n\n🎱 **${pick(BALL)}**`)] }),
  },
  {
    data: new SlashCommandBuilder().setName('de').setDescription('🎲 Lance un dé')
      .addIntegerOption((o) => o.setName('faces').setDescription('Nombre de faces (6 par défaut)').setMinValue(2).setMaxValue(1000)),
    execute: (i) => { const f = i.options.getInteger('faces') || 6; i.reply({ embeds: [embed(`🎲 Dé à ${f} faces → **${rand(1, f)}**`)] }); },
  },
  {
    data: new SlashCommandBuilder().setName('choix').setDescription('🤷 Le bot choisit pour toi')
      .addStringOption((o) => o.setName('options').setDescription('Sépare par des virgules : pizza, kebab, sushi').setRequired(true)),
    execute: (i) => {
      const opts = i.options.getString('options').split(/[,;|]/).map((s) => s.trim()).filter(Boolean);
      if (opts.length < 2) return i.reply({ embeds: [err('Donne au moins 2 options séparées par des virgules.')], flags: MessageFlags.Ephemeral });
      i.reply({ embeds: [embed(`Entre ${opts.map((o) => `\`${o}\``).join(', ')}…\n\n👉 Je choisis **${pick(opts)}** !`)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('sondage').setDescription('📊 Crée un sondage (vrai sondage Discord)')
      .addStringOption((o) => o.setName('question').setDescription('La question').setRequired(true).setMaxLength(300))
      .addStringOption((o) => o.setName('reponses').setDescription('Réponses séparées par des virgules (max 10)').setRequired(true))
      .addIntegerOption((o) => o.setName('duree').setDescription('Durée en heures (24 par défaut)').setMinValue(1).setMaxValue(168))
      .addBooleanOption((o) => o.setName('plusieurs').setDescription('Autoriser plusieurs choix ?')),
    async execute(i) {
      const answers = i.options.getString('reponses').split(/[,;|]/).map((s) => s.trim()).filter(Boolean).slice(0, 10);
      if (answers.length < 2) return i.reply({ embeds: [err('Il faut au moins 2 réponses séparées par des virgules.')], flags: MessageFlags.Ephemeral });
      await i.reply({ poll: { question: { text: i.options.getString('question') }, answers: answers.map((t) => ({ text: t.slice(0, 55) })), duration: i.options.getInteger('duree') || 24, allowMultiselect: !!i.options.getBoolean('plusieurs') } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('tupreferes').setDescription('🤔 Un dilemme « Tu préfères… » à voter'),
    async execute(i) {
      const q = pick(WYR);
      const votes = new Map();
      const msg = await i.reply({ embeds: [wyrEmbed(q, votes)], components: wyrRow(q[0].slice(0, 75), q[1].slice(0, 75)), withResponse: true });
      const id = msg.resource?.message?.id;
      if (id) { wyrVotes.set(id, { q, votes }); setTimeout(() => wyrVotes.delete(id), 3_600_000); }
    },
  },
  {
    data: new SlashCommandBuilder().setName('pfc').setDescription('✂️ Pierre-feuille-ciseaux contre le bot'),
    execute: (i) => i.reply({
      embeds: [embed('Choisis ton coup ! 👇')],
      components: [new ActionRowBuilder().addComponents(...Object.entries(PFC).map(([k, e]) => new ButtonBuilder().setCustomId(`pfc:${k}:${i.user.id}`).setLabel(k[0].toUpperCase() + k.slice(1)).setEmoji(e).setStyle(ButtonStyle.Secondary)))],
    }),
  },
  {
    data: new SlashCommandBuilder().setName('note').setDescription('📝 Le bot note n\'importe quoi sur 10')
      .addStringOption((o) => o.setName('truc').setDescription('Ce qu\'il faut noter').setRequired(true)),
    execute: (i) => {
      const t = i.options.getString('truc');
      // Note stable : même truc = même note
      let h = 0; for (const c of t.toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      const n = h % 11;
      const com = n >= 9 ? 'Exceptionnel 🔥' : n >= 7 ? 'Très solide 👌' : n >= 5 ? 'Ça passe 🤷' : n >= 3 ? 'Bof bof 😬' : 'Catastrophique 💀';
      i.reply({ embeds: [embed(`📝 **${t}** → **${n}/10**\n${com}`)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('ship').setDescription('💘 Compatibilité entre deux potes')
      .addUserOption((o) => o.setName('a').setDescription('Premier').setRequired(true))
      .addUserOption((o) => o.setName('b').setDescription('Deuxième (toi par défaut)')),
    execute: (i) => {
      const a = i.options.getUser('a'), b = i.options.getUser('b') || i.user;
      const ids = [a.id, b.id].sort().join('');
      let h = 7; for (const c of ids) h = (h * 33 + c.charCodeAt(0)) >>> 0;
      const p = h % 101;
      const txt = p > 85 ? 'Duo légendaire, inséparables 💞' : p > 60 ? 'Très bonne équipe 🤝' : p > 35 ? 'Ça peut marcher… en duo sur Fortnite 🎮' : p > 15 ? 'Hmm, compliqué 😬' : 'Ennemis jurés ⚔️';
      i.reply({ embeds: [embed(`💘 **${a.username}** × **${b.username}**\n${'❤️'.repeat(Math.round(p / 10))}${'🖤'.repeat(10 - Math.round(p / 10))} **${p}%**\n${txt}`, 0xff6b9d)] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('blague').setDescription('😂 Une blague (nulle, promis)'),
    execute: (i) => i.reply({ embeds: [embed(pick(JOKES))] }),
  },
];

module.exports.buttons = {
  wyr: async (i, [choice]) => {
    const st = wyrVotes.get(i.message.id);
    if (!st) return i.reply({ content: 'Ce vote est terminé ⏱️', flags: MessageFlags.Ephemeral });
    st.votes.set(i.user.id, choice);
    i.update({ embeds: [wyrEmbed(st.q, st.votes)] });
  },
  pfc: async (i, [choice, owner]) => {
    if (i.user.id !== owner) return i.reply({ content: 'Lance ta propre partie avec /pfc 😉', flags: MessageFlags.Ephemeral });
    const bot = pick(Object.keys(PFC));
    const res = choice === bot ? '🤝 Égalité !' : BEATS[choice] === bot ? '🎉 Tu gagnes !' : '😈 J\'ai gagné !';
    i.update({ embeds: [embed(`Toi : ${PFC[choice]}  vs  Moi : ${PFC[bot]}\n\n**${res}**`, cfg.COLOR)], components: [] });
  },
};
