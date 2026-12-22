const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const { embed, err, pick } = require('../utils');
const { gameRoleName } = require('./setup');

// Le LFG ne garde rien en mémoire : tout est lu dans le message lui-même (survit aux redémarrages)
function parseLfg(message) {
  const e = message.embeds[0];
  const meta = Object.fromEntries((e.footer?.text.split('•').pop() || '').trim().split(' ').map((kv) => kv.split(':')));
  const field = e.fields.find((f) => f.name.startsWith('👥'));
  const players = [...(field?.value.matchAll(/<@(\d+)>/g) || [])].map((m) => m[1]);
  return { e, max: parseInt(meta.places, 10), host: meta.host, players };
}
function lfgEmbed(game, desc, host, players, max, closed) {
  const full = players.length >= max;
  return embed(desc, closed ? 0x95a5a6 : full ? cfg.COLOR_OK : game.color)
    .setTitle(`${game.emoji} ${closed ? '[FERMÉ] ' : full ? '[COMPLET] ' : ''}On cherche du monde sur ${game.name} !`)
    .addFields({ name: `👥 Joueurs (${players.length}/${max})`, value: players.map((p, idx) => `${idx === 0 ? '👑' : '🎮'} <@${p}>`).join('\n') })
    .setFooter({ text: `Clique pour rejoindre • places:${max} host:${host} game:${game.key}` });
}
const lfgButtons = (closed) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId('lfg:join').setLabel('Je viens').setEmoji('✅').setStyle(ButtonStyle.Success).setDisabled(!!(closed)),
  new ButtonBuilder().setCustomId('lfg:leave').setLabel('Je me retire').setEmoji('🚪').setStyle(ButtonStyle.Secondary).setDisabled(!!(closed)),
  new ButtonBuilder().setCustomId('lfg:close').setLabel('Fermer').setEmoji('🔒').setStyle(ButtonStyle.Danger).setDisabled(!!(closed))
)];

module.exports = [
  {
    data: new SlashCommandBuilder().setName('lfg').setDescription('🔎 Cherche des potes pour jouer (ping le rôle du jeu)')
      .addStringOption((o) => o.setName('jeu').setDescription('Quel jeu ?').setRequired(true).addChoices(...cfg.GAMES.map((g) => ({ name: g.name, value: g.key }))))
      .addIntegerOption((o) => o.setName('places').setDescription('Nombre de joueurs au total (toi inclus)').setMinValue(2).setMaxValue(20))
      .addStringOption((o) => o.setName('infos').setDescription('Ex : « ranked ce soir 21h », « chill en duo »…').setMaxLength(200)),
    async execute(i) {
      const game = cfg.GAMES.find((g) => g.key === i.options.getString('jeu'));
      const max = i.options.getInteger('places') || 4;
      const infos = i.options.getString('infos');
      const role = i.guild.roles.cache.find((r) => r.name === gameRoleName(game));
      const voice = i.member.voice.channel;
      const desc = `${i.member} lance une partie !${infos ? `\n📝 ${infos}` : ''}${voice ? `\n🔊 Rejoins-le dans ${voice}` : ''}`;
      i.reply({ content: role ? `${role}` : undefined, allowedMentions: { roles: role ? [role.id] : [] }, embeds: [lfgEmbed(game, desc, i.user.id, [i.user.id], max)], components: lfgButtons(false) });
    },
  },
  {
    data: new SlashCommandBuilder().setName('equipes').setDescription('⚖️ Fait des équipes au hasard avec les gens de ton vocal')
      .addIntegerOption((o) => o.setName('nombre').setDescription('Nombre d\'équipes (2 par défaut)').setMinValue(2).setMaxValue(6)),
    execute(i) {
      const ch = i.member.voice.channel;
      if (!ch) return i.reply({ embeds: [err('Rejoins un salon vocal avec tes potes d\'abord.')], flags: MessageFlags.Ephemeral });
      const n = i.options.getInteger('nombre') || 2;
      const people = [...ch.members.filter((m) => !m.user.bot).values()].sort(() => Math.random() - 0.5);
      if (people.length < n) return i.reply({ embeds: [err(`Il faut au moins ${n} personnes dans le vocal.`)], flags: MessageFlags.Ephemeral });
      const teams = Array.from({ length: n }, () => []);
      people.forEach((m, idx) => teams[idx % n].push(m));
      const colors = ['🔴', '🔵', '🟢', '🟡', '🟣', '🟠'];
      const e = embed().setTitle(`⚖️ Équipes tirées au sort (${ch.name})`);
      teams.forEach((t, idx) => e.addFields({ name: `${colors[idx]} Équipe ${idx + 1}`, value: t.map((m) => `${m}`).join('\n'), inline: true }));
      i.reply({ embeds: [e], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('quoijouer').setDescription('🎡 Vous savez pas à quoi jouer ? Le bot décide'),
    execute(i) {
      const g = pick(cfg.GAMES.filter((x) => x.key !== 'autres'));
      const why = pick(['parce que c\'est écrit dans les étoiles ✨', 'et pas de discussion 😤', 'ce soir c\'est le grand retour 🔥', 'le perdant paie sa tournée de skins 💸', 'et le dernier connecté est nul 😂']);
      i.reply({ embeds: [embed(`🎡 La roue tourne… ce soir c'est **${g.emoji} ${g.name}**, ${why}`, g.color)] });
    },
  },
];

module.exports.buttons = {
  lfg: async (i, [action]) => {
    const { e, max, host, players } = parseLfg(i.message);
    const game = cfg.GAMES.find((g) => e.footer.text.includes(`game:${g.key}`)) || cfg.GAMES[0];
    const desc = e.description;
    if (action === 'close') {
      if (i.user.id !== host) return i.reply({ content: 'Seul celui qui a lancé la recherche peut la fermer.', flags: MessageFlags.Ephemeral });
      return i.update({ embeds: [lfgEmbed(game, desc, host, players, max, true)], components: lfgButtons(true) });
    }
    if (action === 'join') {
      if (players.includes(i.user.id)) return i.reply({ content: 'Tu es déjà dans le groupe 👍', flags: MessageFlags.Ephemeral });
      if (players.length >= max) return i.reply({ content: 'Le groupe est complet 😢', flags: MessageFlags.Ephemeral });
      players.push(i.user.id);
      await i.update({ embeds: [lfgEmbed(game, desc, host, players, max)] });
      if (players.length >= max) i.followUp({ content: `✅ Groupe complet ! ${players.map((p) => `<@${p}>`).join(' ')} c'est parti 🎮` });
      return;
    }
    if (action === 'leave') {
      if (i.user.id === host) return i.reply({ content: 'Tu es le chef du groupe, utilise « Fermer » 🔒', flags: MessageFlags.Ephemeral });
      if (!players.includes(i.user.id)) return i.reply({ content: 'Tu n\'es pas dans le groupe.', flags: MessageFlags.Ephemeral });
      return i.update({ embeds: [lfgEmbed(game, desc, host, players.filter((p) => p !== i.user.id), max)] });
    }
  },
};
