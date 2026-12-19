// ⚙️ Tout ce qui se personnalise facilement est ici.
module.exports = {
  // Ton ID Discord : tu es reconnu comme créateur du bot (accès à toutes les commandes admin)
  OWNER_ID: process.env.OWNER_ID || '962758844734402650',

  COLOR: 0x7c5cff,
  COLOR_OK: 0x2ecc71,
  COLOR_ERR: 0xe74c3c,
  COLOR_GOLD: 0xf1c40f,

  CURRENCY: '🪙',
  CURRENCY_NAME: 'pièces',

  // Jeux du serveur → rôles, boutons de choix et /lfg
  GAMES: [
    { key: 'fortnite', name: 'Fortnite', emoji: '🔫', color: 0x9d4dbb },
    { key: 'dbd', name: 'Dead by Daylight', emoji: '🔪', color: 0xb71c1c },
    { key: 'valorant', name: 'Valorant', emoji: '🎯', color: 0xff4655 },
    { key: 'cs', name: 'Counter-Strike', emoji: '💣', color: 0xf0a500 },
    { key: 'minecraft', name: 'Minecraft', emoji: '⛏️', color: 0x55a630 },
    { key: 'autres', name: 'Autres jeux', emoji: '🕹️', color: 0x607d8b },
  ],

  // Rôles débloqués en montant de niveau
  LEVEL_ROLES: [
    { level: 5, name: '🥉 Habitué' },
    { level: 10, name: '🥈 Pilier' },
    { level: 20, name: '🥇 Légende' },
    { level: 35, name: '💎 Mythique' },
    { level: 50, name: '👑 Dieu du serveur' },
  ],

  // Rôle donné automatiquement à l'arrivée
  MEMBER_ROLE: '🫂 Pote',

  // Structure créée par /setup (seul ce qui manque est créé, rien n'est supprimé)
  SERVER_TEMPLATE: [
    {
      category: '📌-infos-📌',
      channels: [
        { name: '👋｜・bienvenue', key: 'welcome', readonly: true },
        { name: '📜｜・règles', key: 'rules', readonly: true },
        { name: '🎭｜・choisis-tes-jeux', key: 'roles', readonly: true },
        { name: '📢｜・annonces', key: 'announces', readonly: true },
      ],
    },
    {
      category: '💬-discussion-💬',
      channels: [
        { name: '💬｜・général', key: 'general' },
        { name: '😂｜・memes', key: 'memes' },
        { name: '📸｜・clips-et-photos', key: 'clips' },
        { name: '🔢｜・compteur', key: 'counting', topic: 'Comptez de 1 en 1, chacun son tour. Une erreur et on recommence à 0 !' },
        { name: '🤖｜・commandes-bot', key: 'botcmds' },
        { name: '🆙｜・niveaux', key: 'levels', readonly: true },
        { name: '🎂｜・anniversaires', key: 'birthdays', readonly: true },
      ],
    },
    {
      category: '🎮-jeux-🎮',
      channels: [
        { name: '🔎｜・cherche-un-mate', key: 'lfg', topic: 'Utilise /lfg pour trouver des joueurs !' },
        { name: '🔫｜・fortnite', key: 'game_fortnite' },
        { name: '🔪｜・dead-by-daylight', key: 'game_dbd' },
        { name: '🎯｜・valorant-cs', key: 'game_fps' },
        { name: '⛏️｜・minecraft-et-autres', key: 'game_other' },
      ],
    },
    {
      category: '🔊-vocaux-bot-🔊',
      channels: [
        { name: 'Crée ton vocal', key: 'voiceHub', voice: true },
        { name: 'Chill', key: 'voiceChill', voice: true },
        { name: 'AFK', key: 'voiceAfk', voice: true },
      ],
    },
  ],

  RULES: [
    '🤝 Respect entre potes : on se chambre, on ne se blesse pas.',
    '🚫 Pas de spam ni de pub non demandée.',
    '🔞 Pas de contenu choquant ou NSFW.',
    '🎮 Utilise les bons salons pour chaque jeu.',
    '🔊 En vocal : pas de bruit de fond insupportable, push-to-talk si besoin.',
    '🤖 Les commandes du bot vont dans #commandes-bot.',
    '❤️ Amusez-vous !',
  ],

  // XP
  XP_PER_MSG_MIN: 15,
  XP_PER_MSG_MAX: 25,
  XP_MSG_COOLDOWN_MS: 60_000,
  XP_PER_VOICE_MIN: 8,

  // AFK en vocal (en minutes) : pas d'XP vocal ni de temps /potes pour les absents
  AFK_MUTE_MIN: 20, // micro coupé depuis ce temps sans rien faire → AFK
  AFK_CHECK_MIN: 45, // aucune activité depuis ce temps → le bot demande « t'es là ? »
  AFK_CHECK_ANSWER_MIN: 10, // temps pour cliquer « Je suis là ! » avant d'être compté AFK
};
