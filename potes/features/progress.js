// 🎯 Quêtes du jour, 🏅 succès, 👑 titres de prestige, 🛡️ assurance anti-vol, 💸 prêts entre potes.
// Les quêtes et les succès écoutent le bus hooks.js : chaque jeu y signale ce qui se passe.
const db = require('../db');
const cfg = require('../config');
const hooks = require('../hooks');
const { embed, money, fmt, channelByKey, levelInfo } = require('../utils');
const { homeGuilds } = require('../home');

let client = null;
const parisDay = () => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(new Date());
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// ---------- 🎯 Quêtes du jour ----------
// 3 quêtes par jour et par personne (toujours faisables), tirées au hasard mais fixes pour la journée.
const QUEST = { REWARD: 500, ALL_BONUS: 1000 };
const QUESTS = {
  message: { n: 20, label: 'Envoyer 20 messages' },
  voiceMin: { n: 60, label: 'Passer 1 h en vocal' },
  roll: { n: 5, label: 'Faire 5 rolls' },
  claim: { n: 1, label: 'Claim un perso' },
  chest: { n: 2, label: 'Ouvrir 2 coffres' },
  scratch: { n: 3, label: 'Gratter 3 tickets' },
  casinoWin: { n: 3, label: 'Gagner 3 fois au casino' },
  heistWin: { n: 1, label: 'Réussir un braquage' },
  work: { n: 2, label: 'Travailler 2 fois' },
  daily: { n: 1, label: 'Récupérer ton /daily' },
  wheel: { n: 1, label: 'Tourner la roue' },
  combatWin: { n: 1, label: 'Gagner un combat de persos' },
};
function quests(gid, uid) {
  const u = db.user(gid, uid);
  const day = parisDay();
  if (u.quests?.date !== day) {
    const keys = Object.keys(QUESTS);
    const picked = [];
    let h = hash(`${day}:${uid}`);
    while (picked.length < 3) { const k = keys[h % keys.length]; if (!picked.includes(k)) picked.push(k); h = hash(String(h)); }
    u.quests = { date: day, list: picked.map((k) => ({ k, have: 0, done: false })), bonus: false };
  }
  return u.quests;
}
function questProgress(name, gid, uid, n = 1) {
  if (!QUESTS[name]) return;
  const q = quests(gid, uid);
  const it = q.list.find((x) => x.k === name && !x.done);
  if (!it) return;
  it.have = Math.min(QUESTS[name].n, it.have + n);
  const u = db.user(gid, uid);
  if (it.have >= QUESTS[name].n) {
    it.done = true;
    u.coins += QUEST.REWARD;
    let txt = `🎯 Quête du jour terminée : **${QUESTS[name].label}** → +${money(QUEST.REWARD)}`;
    if (!q.bonus && q.list.every((x) => x.done)) {
      q.bonus = true;
      u.coins += QUEST.ALL_BONUS;
      u.stats ??= {};
      u.stats.questDays = (u.stats.questDays || 0) + 1;
      txt += `\n🔥 Les 3 quêtes du jour sont finies : bonus ${money(QUEST.ALL_BONUS)} !`;
      checkStats(gid, uid);
    }
    announce(gid, uid, txt);
  }
  db.save();
}
const questText = (gid, uid) => {
  const q = quests(gid, uid);
  return q.list.map((x) => `${x.done ? '✅' : '⬜'} ${QUESTS[x.k].label} — **${x.have}/${QUESTS[x.k].n}** → ${money(QUEST.REWARD)}`).join('\n') +
    `\n\n${q.bonus ? '🔥 Bonus des 3 quêtes récupéré !' : `🎁 Les 3 finies = bonus de ${money(QUEST.ALL_BONUS)}`}\n🔄 Nouvelles quêtes chaque jour à minuit`;
};

// ---------- 🏅 Succès ----------
const BADGE_REWARD = 1000;
const BADGES = {
  firstRoll: ['🎲', 'Premier roll', 'Faire ton premier /roll'],
  legend: ['💎', 'Légende vivante', 'Claim un perso Légendaire'],
  collector: ['📚', 'Collectionneur', 'Avoir 10 persos'],
  series: ['📺', 'Série complète', 'Compléter une série d\'anime'],
  chestJackpot: ['🧰', 'Coffre en or', 'Toucher le jackpot ×50 du coffre'],
  scratchJackpot: ['🎟️', 'Ticket en or', 'Gratter 💎💎💎'],
  slotJackpot: ['🎰', 'Machine en feu', 'Faire un jackpot (×12 ou plus) à la machine'],
  heist5: ['🏦', 'Cerveau du crime', 'Réussir 5 braquages'],
  thief10: ['🥷', 'Pickpocket', 'Réussir 10 vols'],
  boss: ['👹', 'Chasseur de boss', 'Frapper un boss'],
  brain: ['🧠', 'Cerveau', 'Gagner une question éclair ou un « devine le perso »'],
  drop: ['🫳', 'Réflexes', 'Attraper un drop'],
  combat5: ['⚔️', 'Gladiateur', 'Gagner 5 combats de persos'],
  traitor: ['🗡️', 'Traître', 'Trahir ton allié'],
  betrayed: ['💔', 'Poignardé', 'Te faire trahir par ton allié'],
  quests7: ['🎯', 'Assidu', 'Finir toutes tes quêtes 7 jours'],
  rich: ['🤑', 'Millionnaire en herbe', 'Avoir 100 000 pièces (sur toi + banque)'],
  level20: ['🆙', 'Vétéran', 'Atteindre le niveau 20'],
  voice100: ['🎙️', 'Pilier du vocal', 'Passer 100 h en vocal'],
};
const COUNTED = { heistWin: ['heist5', 5], stealWin: ['thief10', 10], combatWin: ['combat5', 5] };
const DIRECT = { roll: 'firstRoll', chestJackpot: 'chestJackpot', scratchJackpot: 'scratchJackpot', slotJackpot: 'slotJackpot', bossHit: 'boss', quizWin: 'brain', guessWin: 'brain', dropWin: 'drop', betray: 'traitor', betrayed: 'betrayed' };
function unlock(gid, uid, key) {
  const u = db.user(gid, uid);
  u.badges ??= {};
  if (u.badges[key] || !BADGES[key]) return false;
  u.badges[key] = Date.now();
  u.coins += BADGE_REWARD;
  db.save();
  const [e, name, how] = BADGES[key];
  announce(gid, uid, `🏅 <@${uid}> débloque le succès **${e} ${name}** (${how}) → +${money(BADGE_REWARD)}`, true);
  return true;
}
function checkStats(gid, uid) {
  const u = db.user(gid, uid);
  if ((u.coins || 0) + (u.bank || 0) >= 100_000) unlock(gid, uid, 'rich');
  if (levelInfo(u.xp || 0).level >= 20) unlock(gid, uid, 'level20');
  if ((u.voiceMinutes || 0) >= 6000) unlock(gid, uid, 'voice100');
  if ((u.stats?.questDays || 0) >= 7) unlock(gid, uid, 'quests7');
  try {
    const gacha = require('../commands/gacha');
    if (gacha._api.ownedBy(gid, uid).length >= 10) unlock(gid, uid, 'collector');
    if (gacha.seriesBonus(gid, uid).done.length) unlock(gid, uid, 'series');
  } catch { /* liste des persos pas encore chargée */ }
}
const badgeLine = (u) => Object.keys(u.badges || {}).filter((k) => BADGES[k]).map((k) => BADGES[k][0]).join(' ');

// Message public (succès) ou discret (quêtes) dans le salon des niveaux
function announce(gid, uid, text, pub = false) {
  const guild = client?.guilds.cache.get(gid);
  if (!guild) return;
  const ch = channelByKey(guild, 'levels') || channelByKey(guild, 'general');
  ch?.send({ content: pub ? undefined : `<@${uid}>`, embeds: [embed(text, cfg.COLOR_GOLD)], allowedMentions: { users: pub ? [] : [uid] } }).catch(() => {});
}

hooks.on('*', (name, gid, uid, n, extra) => {
  if (!uid) return;
  try {
    questProgress(name, gid, uid, n);
    if (DIRECT[name]) unlock(gid, uid, DIRECT[name]);
    if (name === 'claim' && extra?.rank && extra.rank <= 25) unlock(gid, uid, 'legend');
    if (COUNTED[name]) {
      const u = db.user(gid, uid);
      u.stats ??= {};
      u.stats[name] = (u.stats[name] || 0) + 1;
      if (u.stats[name] >= COUNTED[name][1]) unlock(gid, uid, COUNTED[name][0]);
    }
    if (name !== 'voiceMin' && name !== 'message') checkStats(gid, uid);
  } catch (e) { console.error('[potes] progression', e); }
});

// ---------- 👑 Titres de prestige ----------
const TITLES = [
  ['baron', '🎩 Baron', 10_000], ['comte', '🗝️ Comte', 25_000], ['duc', '⚜️ Duc', 50_000],
  ['parrain', '🕴️ Parrain', 100_000], ['roi', '👑 Roi', 250_000], ['empereur', '🏛️ Empereur', 500_000],
];
const titleOf = (u) => TITLES.find((t) => t[0] === u?.title)?.[1] || null;

// ---------- 🛡️ Assurance ----------
const INSURANCE = { PRICE: 2000, HOURS: 24 };

// ---------- 💸 Prêts ----------
// Le prêteur avance l'argent ; l'emprunteur rembourse automatiquement 50 % de chaque pièce qu'il gagne, jusqu'à la somme due.
const LOAN = { MAX_RATE: 50, AUTO: 0.5 };
const loans = (gid) => { const g = db.guild(gid); g.loans ??= {}; return g.loans; };
function loanTick() {
  if (!client) return;
  for (const guild of homeGuilds(client)) {
    const all = loans(guild.id);
    for (const [id, l] of Object.entries(all)) {
      if (!l.active) { if (Date.now() - l.at > 3600_000) delete all[id]; continue; }
      const b = db.user(guild.id, l.borrower);
      if (b.coins > l.seen) {
        const pay = Math.min(l.left, Math.floor((b.coins - l.seen) * LOAN.AUTO));
        if (pay > 0) { b.coins -= pay; db.user(guild.id, l.lender).coins += pay; l.left -= pay; }
      }
      l.seen = b.coins;
      if (l.left <= 0) {
        delete all[id];
        announce(guild.id, l.borrower, `💸 <@${l.borrower}> a fini de rembourser son prêt à <@${l.lender}> (${money(l.total)} au total). 🤝`, true);
      }
    }
  }
  db.save();
}

function start(c) {
  client = c;
  setInterval(() => { try { loanTick(); } catch (e) { console.error('[potes] prêts', e); } }, 15_000);
}

module.exports = { start, quests, questText, QUESTS, QUEST, BADGES, BADGE_REWARD, unlock, checkStats, badgeLine, TITLES, titleOf, INSURANCE, LOAN, loans, loanTick, _setClient: (c) => { client = c; } };
