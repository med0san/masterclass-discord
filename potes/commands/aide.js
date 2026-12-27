// 📖 /aide (guide interactif par thème) et 📘 /strategie (le PDF de stratégie de chaque salon)
const { SlashCommandBuilder, MessageFlags } = require('discord.js');
const path = require('path');
const fs = require('fs');
const cfg = require('../config');
const { embed, err, channelByKey } = require('../utils');

// ---------- 📘 Stratégies ----------
const STRAT = {
  casino: '🎰 Casino', economy: '💰 Économie', bank: '🏛️ Banque', lottery: '🎟️ Loterie', market: '📈 Bourse',
  heists: '🏦 Braquages', gacha: '🎴 Roll anime', ranks: '🏆 Classements', events: '⚡ Événements',
  fun: '😂 Fun', gaming: '🎮 Gaming', birthdays: '🎂 Anniversaires', ideas: '💡 Idées',
};
const FILE_NAMES = {
  casino: 'Strategie Casino', economy: 'Strategie Economie', bank: 'Strategie Banque', lottery: 'Strategie Loterie', market: 'Strategie Bourse',
  heists: 'Strategie Braquages', gacha: 'Strategie Roll anime', ranks: 'Strategie Classements', events: 'Strategie Evenements',
  fun: 'Guide Fun', gaming: 'Guide Gaming', birthdays: 'Guide Anniversaires', ideas: 'Guide Idees',
};
const DIR = path.join(__dirname, '..', 'assets', 'strategies');
const keyOfChannel = (guild, chId) => Object.keys(STRAT).find((k) => channelByKey(guild, k)?.id === chId);

// ---------- 📖 Pages de l'aide ----------
const PAGES = {
  home: ['📖 Bienvenue', () =>
    '**Comment ça marche**\n' +
    '📋 Chaque salon de la catégorie 🤖 BOT a un **menu déroulant tout en bas** avec ses commandes : choisis, remplis la petite fenêtre si besoin, c\'est parti. Les commandes en `/` marchent aussi.\n' +
    '📘 `/strategie` t\'envoie le **PDF de stratégie** du salon où tu es.\n' +
    '📊 `/taux` donne les vraies chances de chaque jeu.\n' +
    '🌐 `/site` ouvre l\'album de Passione : ta vignette, les classements, les persos.\n\n' +
    '**Par où commencer ?**\n' +
    '1️⃣ `/daily` chaque jour, `/quetes` pour tes 3 quêtes (500 chacune)\n' +
    '2️⃣ `/roue` gratuite tous les jours au casino\n' +
    '3️⃣ `/roll` 6 fois par heure pour tes persos d\'anime\n' +
    '4️⃣ Range ton argent à la `/banque` : personne ne peut le voler\n' +
    '5️⃣ Passe du temps en vocal : XP, niveaux et pluies de pièces\n\n' +
    'Choisis un thème dans le menu ci-dessous 👇'],
  eco: ['💰 Économie et banque', () =>
    '**Gagner tous les jours** (salon 💰 economie)\n`/daily` 200 à 500 selon ta série • `/travail` toutes les heures • `/quetes` 3 quêtes par jour (500 + 1 000 de bonus) • `/solde` • `/donner`\n\n' +
    '**Dépenser** : `/boutique` (rôle perso, boost XP ×2) • 👑 `/titre` titres de prestige • 🏺 `/cagnotte` (à 100 000 : double XP pour tous pendant 48 h)\n\n' +
    '**Protéger et faire grossir** (salon 🏛️ banque)\n`/banque` +1 % par jour, à l\'abri des vols jusqu\'à 100 000 (au-delà : `/cambrioler`), virements • `/investir` placements (en moyenne ×2 après 30 jours) • `/alliance` banque à deux… et trahison 🗡️ • 🛡️ `/assurance` • 💸 `/preter` et `/dette`\n\n' +
    '**Bourse** (salon 📈 bourse) : `/bourse` achète les actions de tes potes, elles montent quand ils sont actifs'],
  casino: ['🎰 Casino et loterie', () =>
    '**Casino** (salon 🎰 casino)\n🧰 `/coffre` 500, 1 chance sur 100 de ×50 • 🎟️ `/gratter` jusqu\'à 20 000 • 🎡 `/roue` **gratuite** chaque jour • 🚀 `/fusee` encaisse avant l\'explosion • 🎰 `/machine` • 🃏 `/blackjack` • 🪙 `/pileouface`\n\n' +
    '⚡ **Heure folle** : une fois par jour, 1 h où tous les gains du casino sont **doublés**. C\'est LE moment pour jouer.\n\n' +
    '**Loterie** (salon 🎟️ loterie) : `/loterie` 100 le ticket, 50 max • tirage **le lundi à 17h** • dès 3 joueurs, le serveur double les mises et ajoute 5 000'],
  crime: ['🏦 Braquages et vols', () =>
    '(salon 🏦 braquages)\n🏦 `/braquage` en équipe de 2 à 5 : réussi = mise ×2 pour tous (moins si tu enchaînes dans l\'heure) • à 5 : 50 % de réussite (55 % avec deux alliés)\n🥷 `/volbande` vol en bande organisée • 🚓 `/vol` en solo (40 %)\n🏚️ `/cambrioler` casse en solo dans la **banque** d\'un pote (seulement ce qui dépasse 100 000) : 3 choix stratégiques\n⚔️ `/duel` • 🤝 `/pari` • 🎯 `/prime` sur la tête d\'un pote\n\n🛡️ Pour te protéger : `/banque`, `/assurance`, et le bouton **Se défendre** quand une bande t\'attaque'],
  anime: ['🎴 Roll anime', () =>
    '(salon 🎴 roll-anime)\n🎲 `/roll` 6 gratuits par heure • 💖 claim en 2 min (1 claim toutes les 2 h)\n📖 `/index` tous les persos • 🎴 `/collection` • 📚 `/series` complète un anime = bonus chaque jour\n⚔️ `/combat` tes 3 meilleurs persos contre les siens • 🔨 `/enchere` • 💰 `/vendreperso` • 🔄 `/echangeperso` • 🎁 `/donnerperso`'],
  levels: ['🆙 Niveaux, classements et succès', () =>
    '(salon 🏆 classements)\n🆙 `/rang` niveau, titre, succès • 🏆 `/classement` (XP, pièces, vocal, messages, semaine) • 🏅 `/succes` 19 badges à 1 000 pièces • 🫂 `/potes` • 💞 `/duos` • 🎁 `/wrapped`\n\n**XP** : 15 à 25 par message (1 par minute), 8 par minute en vocal (pas AFK, même seul) • boost ×2 et cagnotte ×2\n**Chaque dimanche à 20h** : top 3 de la semaine (XP et vocal) = 1 500 / 800 / 400'],
  events: ['⚡ Événements', () =>
    '(salon ⚡ evenements, chaque jour entre 11h et 23h)\n💰 2 drops : le premier qui clique • 🧠 2 questions éclair • 🎴 1 devine le perso • 🌧️ 1 pluie de pièces en vocal • 👹 1 boss (bouton Attaquer, butin 20 000) • ⚡ 1 heure folle au casino\n\nActive les notifications du salon pour ne rien rater !'],
  fun: ['😂 Fun, gaming et le reste', () =>
    '😂 **Fun** : `/tupreferes` `/8ball` `/pfc` `/de` `/choix` `/note` `/ship` `/blague` `/sondage`\n🎮 **Gaming** : `/lfg` trouve des joueurs • `/equipes` avec ton vocal • `/quoijouer`\n🎂 **Anniversaires** : `/anniv definir` (500 pièces offertes le jour J) • `/anniv liste`\n💡 **Idées** : `/idee`, tout le monde vote\n🛠️ **Utile** : `/rappel` `/serveur` `/avatar`\n🤫 **Secret** : `/secret` un message que seuls les potes choisis peuvent lire, puis qui disparaît\n🔊 **Vocaux perso** : rejoins **Crée ton vocal**, tu deviens chef 👑 (`/voc` pour tout régler)'],
  admin: ['🛡️ Admin', () => '`/config` `/evenement` `/annulervol` `/installer` `/annonce` `/ajuster` `/clear` `/timeout` `/dire` `/donnerpieces`'],
};
const aideView = (page) => ({
  embeds: [embed(PAGES[page][1](), cfg.COLOR).setTitle(`📖 Aide — ${PAGES[page][0]}`)],
  components: [{ type: 1, components: [{ type: 3, custom_id: 'aide:page', placeholder: 'Choisis un thème…', options: Object.entries(PAGES).map(([k, [label]]) => ({ label: label.replace(/^\S+\s/, ''), emoji: { name: label.split(' ')[0] }, value: k, default: k === page })) }] }],
});

module.exports = [
  {
    data: new SlashCommandBuilder().setName('aide').setDescription('📖 Le guide du bot, thème par thème'),
    execute(i) { return i.reply({ ...aideView('home'), flags: MessageFlags.Ephemeral }); },
  },
  {
    data: new SlashCommandBuilder().setName('strategie').setDescription('📘 Le PDF de stratégie d\'un salon (par défaut : celui où tu es)')
      .addStringOption((o) => o.setName('salon').setDescription('Quel salon').addChoices(...Object.entries(STRAT).map(([value, name]) => ({ name, value })))),
    async execute(i) {
      const key = i.options.getString('salon') || keyOfChannel(i.guild, i.channelId);
      if (!key) return i.reply({ embeds: [err('Choisis un salon dans l\'option `salon` (ou tape la commande dans un salon du bot).')], flags: MessageFlags.Ephemeral });
      const file = path.join(DIR, `${key}.pdf`);
      if (!fs.existsSync(file)) return i.reply({ embeds: [err('Ce guide n\'existe pas encore.')], flags: MessageFlags.Ephemeral });
      return i.reply({
        embeds: [embed(`Voici le guide **${STRAT[key]}** en PDF 👇\nOuvre-le pour tous les chiffres et les meilleures stratégies.`, cfg.COLOR_GOLD).setTitle('📘 Stratégie')],
        files: [{ attachment: file, name: `${FILE_NAMES[key]}.pdf` }],
      });
    },
  },
];
module.exports.buttons = {
  aide: (i) => i.update(aideView(PAGES[i.values?.[0]] ? i.values[0] : 'home')),
};
module.exports.STRAT = STRAT;
