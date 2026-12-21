const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, parseDuration, fmt } = require('../utils');
const { scheduleReminder } = require('../features/timers');

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

module.exports = [
  {
    data: new SlashCommandBuilder().setName('aide').setDescription('📖 Toutes les commandes du bot'),
    execute(i) {
      const e = embed('Voici tout ce que je sais faire 👇\n📋 Dans chaque salon du bot, un **menu déroulant** en bas liste ses commandes : choisis, remplis, c\'est parti.').setTitle(`📖 Aide — ${i.client.user.username}`)
        .addFields(
          { name: '🔊 Vocaux perso', value: 'Rejoins **Crée ton vocal** → ton vocal est créé et tu es le 👑 **chef**. Un panneau de boutons apparaît dans le chat du vocal.\n`/voc nom` `/voc limite` `/voc verrouiller` `/voc ouvrir` `/voc cacher` `/voc afficher` `/voc inviter` `/voc expulser` `/voc bannir` `/voc chef` `/voc recuperer` `/voc panneau` `/voc info`\nSi le chef part, la couronne passe automatiquement à quelqu\'un d\'autre.' },
          { name: '🫂 Vocal & potes', value: '`/potes` avec qui tu passes le plus de temps • `/duos` les duos inséparables • `/classement` (temps en vocal)' },
          { name: '🆙 Niveaux', value: '`/rang` `/classement` (aussi « de la semaine » : top 3 récompensé le dimanche 20h) `/wrapped` — XP en vocal (même seul, pas en AFK) et en écrivant. Le bot rejoint le vocal le plus rempli pour savoir qui parle 👂 (il n\'enregistre rien)' },
          { name: '🎮 Jeux', value: '`/lfg` cherche des joueurs • `/equipes` équipes avec ceux du vocal • `/quoijouer`' },
          { name: '🪙 Économie & casino', value: '`/daily` `/travail` `/solde` `/donner` `/vol` • `/machine` `/pileouface` `/blackjack` `/duel`\n🎰 `/loterie` jackpot énorme, tirage le lundi 17h • 🛒 `/boutique` rôle perso, boost XP ×2' },
          { name: '💸 Gagner gros', value: '`/coffre` 1 chance sur 100 de ×50 • `/gratter` jusqu\'à 20 000 • `/roue` gratuite chaque jour • `/pari` contre un pote • `/braquage` en équipe (dès 2, 1 par heure) • `/volbande` vol en bande organisée • 🎯 `/prime` sur la tête d\'un pote • 🏺 `/cagnotte` du serveur (double XP 48 h) • `/alliance` à 2 avec banque commune… et trahison 🗡️ • `/bourse` actions de tes potes • `/investir` (plus tu attends, plus ça monte : jusqu\'à ×10) • 🚀 `/fusee` encaisse avant l\'explosion\n⚡ Événements surprise chaque jour : 💰 drops, 🌧️ pluie de pièces en vocal, 👹 boss (`/attaquer`), 🧠 questions éclair, 🎴 devine le perso, ⚡ heure folle (casino ×2)' },
          { name: '🎯 Progression', value: '`/quetes` 3 quêtes par jour (500 chacune + bonus) • `/succes` badges à débloquer (1 000 chacun) • 👑 `/titre` titres de prestige • 🛡️ `/assurance` anti-vol • 💸 `/preter` et `/dette` prêts entre potes • 📊 `/taux` les vraies chances' },
          { name: '🎴 Roll anime', value: '`/roll` tire un perso d\'anime (6 gratuits/heure) • 💖 claim-le avant les autres, dans les 2 min (1 claim / 2 h) • `/index` tous les persos • `/collection` • `/vendreperso` • `/echangeperso` • `/donnerperso` • ⚔️ `/combat` tes 3 meilleurs contre les siens • 📚 `/series` complète un anime = bonus chaque jour • 🔨 `/enchere`' },
          { name: '💡 Idées', value: '`/idee` propose une idée, tout le monde vote 👍 / 👎 • 🏦 `/banque` perso à l\'abri des vols (+1 %/jour), virements et historique • 🏛️ `/alliance bonus` `nom` `classement`' },
          { name: '😂 Fun', value: '`/tupreferes` `/8ball` `/pfc` `/de` `/choix` `/note` `/ship` `/blague` `/sondage`' },
          { name: '🛠️ Utile', value: '`/anniv` `/rappel` `/serveur` `/avatar`' },
          { name: '🛡️ Admin', value: '`/config` `/evenement` `/annulervol` `/installer` `/annonce` `/ajuster` `/clear` `/timeout` `/dire` `/donnerpieces`' }
        );
      i.reply({ embeds: [e], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder().setName('anniv').setDescription('🎂 Anniversaires')
      .addSubcommand((s) => s.setName('definir').setDescription('Enregistre ta date d\'anniversaire')
        .addIntegerOption((o) => o.setName('jour').setDescription('Jour').setRequired(true).setMinValue(1).setMaxValue(31))
        .addIntegerOption((o) => o.setName('mois').setDescription('Mois').setRequired(true).addChoices(...MONTHS.map((m, idx) => ({ name: m, value: idx + 1 }))))
        .addIntegerOption((o) => o.setName('annee').setDescription('Année (facultatif, pour afficher l\'âge)').setMinValue(1950).setMaxValue(2025)))
      .addSubcommand((s) => s.setName('liste').setDescription('Les prochains anniversaires'))
      .addSubcommand((s) => s.setName('supprimer').setDescription('Retire ton anniversaire')),
    execute(i) {
      const g = db.guild(i.guild.id);
      const sub = i.options.getSubcommand();
      if (sub === 'definir') {
        const day = i.options.getInteger('jour'), month = i.options.getInteger('mois'), year = i.options.getInteger('annee');
        if (day > new Date(2024, month, 0).getDate()) return i.reply({ embeds: [err('Cette date n\'existe pas 🤨')], flags: MessageFlags.Ephemeral });
        g.birthdays[i.user.id] = { day, month, year: year || null };
        db.save();
        return i.reply({ embeds: [ok(`Anniversaire enregistré : **${day} ${MONTHS[month - 1]}** 🎂 Le serveur te le souhaitera (avec un cadeau 🎁) !`)], flags: MessageFlags.Ephemeral });
      }
      if (sub === 'supprimer') { delete g.birthdays[i.user.id]; db.save(); return i.reply({ embeds: [ok('Anniversaire retiré.')], flags: MessageFlags.Ephemeral }); }
      const now = new Date();
      const list = Object.entries(g.birthdays).map(([id, b]) => {
        let next = new Date(now.getFullYear(), b.month - 1, b.day);
        if (next < new Date(now.getFullYear(), now.getMonth(), now.getDate())) next = new Date(now.getFullYear() + 1, b.month - 1, b.day);
        return { id, b, days: Math.round((next - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000) };
      }).sort((a, b) => a.days - b.days).slice(0, 15);
      if (!list.length) return i.reply({ embeds: [embed('Aucun anniversaire enregistré. Fais `/anniv definir` !')] });
      i.reply({ embeds: [embed(list.map((x) => `🎂 <@${x.id}> — **${x.b.day} ${MONTHS[x.b.month - 1]}** ${x.days === 0 ? '**(AUJOURD\'HUI 🎉)**' : `(dans ${x.days} j)`}`).join('\n')).setTitle('🎂 Prochains anniversaires')], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('rappel').setDescription('⏰ Le bot te rappelle un truc plus tard')
      .addStringOption((o) => o.setName('dans').setDescription('Ex : 10m, 2h, 1j, 30s').setRequired(true))
      .addStringOption((o) => o.setName('quoi').setDescription('De quoi te rappeler').setRequired(true).setMaxLength(300)),
    execute(i) {
      const ms = parseDuration(i.options.getString('dans'));
      if (!ms || ms < 10_000 || ms > 30 * 86_400_000) return i.reply({ embeds: [err('Durée invalide. Exemples : `30s`, `10m`, `2h`, `3j` (max 30 jours).')], flags: MessageFlags.Ephemeral });
      const g = db.guild(i.guild.id);
      g.reminders ??= [];
      const r = { id: `${Date.now()}${Math.random()}`, userId: i.user.id, channelId: i.channel.id, at: Date.now() + ms, text: i.options.getString('quoi') };
      g.reminders.push(r); db.save();
      scheduleReminder(i.client, i.guild.id, r);
      i.reply({ embeds: [ok(`Je te rappellerai <t:${Math.floor(r.at / 1000)}:R> : **${r.text}**`)], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder().setName('serveur').setDescription('📊 Les stats du serveur'),
    async execute(i) {
      const g = db.guild(i.guild.id);
      const users = Object.values(g.users);
      const total = (k) => users.reduce((s, u) => s + (u[k] || 0), 0);
      const e = embed().setTitle(`📊 ${i.guild.name}`).setThumbnail(i.guild.iconURL())
        .addFields(
          { name: '👥 Membres', value: fmt(i.guild.memberCount), inline: true },
          { name: '📅 Créé le', value: `<t:${Math.floor(i.guild.createdTimestamp / 1000)}:D>`, inline: true },
          { name: '💬 Messages comptés', value: fmt(total('messages')), inline: true },
          { name: '🎙️ Heures en vocal', value: fmt(total('voiceMinutes') / 60), inline: true },
          { name: '🪙 Pièces en circulation', value: fmt(total('coins')), inline: true },
          { name: '🔢 Record du compteur', value: fmt(g.counting.record), inline: true }
        );
      i.reply({ embeds: [e] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('avatar').setDescription('🖼️ Affiche l\'avatar en grand').addUserOption((o) => o.setName('membre').setDescription('De qui')),
    execute(i) {
      const u = i.options.getUser('membre') || i.user;
      i.reply({ embeds: [embed(`Avatar de ${u}`).setImage(u.displayAvatarURL({ size: 1024 }))], allowedMentions: { users: [] } });
    },
  },
  // ---------- Modération ----------
  {
    data: new SlashCommandBuilder().setName('clear').setDescription('🧹 (Modo) Supprime des messages')
      .addIntegerOption((o) => o.setName('nombre').setDescription('Combien (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(i) {
      const n = await i.channel.bulkDelete(i.options.getInteger('nombre'), true).catch(() => null);
      i.reply({ embeds: [n ? ok(`${n.size} messages supprimés 🧹`) : err('Impossible (les messages de plus de 14 jours ne peuvent pas être supprimés en masse).')], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder().setName('timeout').setDescription('🔇 (Modo) Rend quelqu\'un muet un moment')
      .addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true))
      .addStringOption((o) => o.setName('duree').setDescription('Ex : 5m, 1h').setRequired(true))
      .addStringOption((o) => o.setName('raison').setDescription('Pourquoi'))
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(i) {
      const m = i.options.getMember('membre');
      const ms = parseDuration(i.options.getString('duree'));
      if (!m || !ms || ms > 28 * 86_400_000) return i.reply({ embeds: [err('Membre ou durée invalide (max 28 j).')], flags: MessageFlags.Ephemeral });
      try {
        await m.timeout(ms, i.options.getString('raison') || undefined);
        i.reply({ embeds: [ok(`${m} est muet pour **${i.options.getString('duree')}** 🔇`)] });
      } catch {
        i.reply({ embeds: [err('Je ne peux pas (son rôle est peut-être au-dessus du mien).')], flags: MessageFlags.Ephemeral });
      }
    },
  },
  {
    data: new SlashCommandBuilder().setName('dire').setDescription('🗣️ (Admin) Fait parler le bot')
      .addStringOption((o) => o.setName('message').setDescription('Ce qu\'il doit dire').setRequired(true))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(i) {
      await i.channel.send({ content: i.options.getString('message'), allowedMentions: { parse: [] } });
      i.reply({ embeds: [ok('Envoyé.')], flags: MessageFlags.Ephemeral });
    },
  },
  {
    data: new SlashCommandBuilder().setName('donnerpieces').setDescription('💸 (Admin) Ajoute ou retire des pièces à quelqu\'un')
      .addUserOption((o) => o.setName('membre').setDescription('Qui').setRequired(true))
      .addIntegerOption((o) => o.setName('montant').setDescription('Montant (négatif pour retirer)').setRequired(true))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    execute(i) {
      const t = i.options.getUser('membre');
      const u = db.user(i.guild.id, t.id);
      u.coins = Math.max(0, u.coins + i.options.getInteger('montant'));
      db.save();
      i.reply({ embeds: [ok(`${t} a maintenant **${fmt(u.coins)}** ${cfg.CURRENCY}`)], allowedMentions: { users: [] } });
    },
  },
];
