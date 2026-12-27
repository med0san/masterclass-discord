// ⚡ Événements surprise (heures tirées au hasard chaque jour, heure de Paris) :
//   💰 Drop de pièces : un coffre avec un bouton, le premier qui clique gagne.
//   🌧️ Pluie de pièces : tous ceux qui sont en vocal (et pas AFK) reçoivent des pièces.
//   👹 Boss du serveur : tout le monde tape avec /attaquer, le butin est partagé selon les dégâts.
//   🧠 Question éclair : le premier qui répond juste dans le salon gagne.
//   🎴 Devine le perso : une image de perso d'anime, le premier qui donne son nom gagne.
//   ⚡ Heure folle : pendant 1 h, tous les gains du casino sont doublés.
const { ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, channelByKey, money, fmt, rand, pick } = require('../utils');
const afk = require('./afk');
const { homeGuilds, isHome } = require('../home');
const hooks = require('../hooks');

const PLAN = { drop: 2, pluie: 1, boss: 1, question: 2, devine: 1, folle: 1 }; // combien par jour
const GUESS_MINUTES = 3;
const CRAZY_MINUTES = 60;
const HOURS = [11, 23]; // entre 11h et 23h
// PV adaptés au nombre de joueurs : 1 500 de base + 700 par joueur (au moins 2 comptés).
// Les joueurs présents au départ (vocal, pas AFK) sont comptés ; chaque nouvel attaquant en plus ajoute 700 PV.
const BOSS = { MINUTES: 60, LOOT: 20000, LAST_HIT: 2000, BASE_HP: 1500, HP_PER_PLAYER: 700, MIN_PLAYERS: 2, COOLDOWN_S: 20 };
const bossMax = (players) => BOSS.BASE_HP + BOSS.HP_PER_PLAYER * Math.max(BOSS.MIN_PLAYERS, players);
const bossRow = () => [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId('ev:attack').setLabel('Attaquer').setEmoji('⚔️').setStyle(ButtonStyle.Danger))];
function presentPlayers(guild) {
  let n = 0;
  for (const ch of guild.channels.cache.values()) {
    if (!ch.isVoiceBased?.() || ch.id === guild.afkChannelId) continue;
    for (const m of ch.members.values()) if (!m.user.bot && !afk.isAfk(m)) n++;
  }
  return n;
}
const QUESTION_MINUTES = 3;

// État en cours (drop, boss, question) gardé dans les données : il survit à un redémarrage du bot
const L = (gid) => { const g = db.guild(gid); g.live ??= {}; return g.live; };
const live = { get: (gid) => L(gid) };
const eventChannel = (guild) => channelByKey(guild, 'events') || channelByKey(guild, 'general') || channelByKey(guild, 'announces') || guild.systemChannel;

function parisNow() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, min: (+get('hour') % 24) * 60 + +get('minute') };
}

// ---------- 💰 Drop ----------
async function startDrop(guild, amount = pick([1000, 1500, 2000, 3000, 3000, 5000])) {
  const ch = eventChannel(guild);
  if (!ch) return null;
  const msg = await ch.send({
    content: amount >= 20000 ? '@everyone 🔥🔥🔥' : undefined,
    allowedMentions: amount >= 20000 ? { parse: ['everyone'] } : undefined,
    embeds: [embed(`💰 Un coffre de ${money(amount)} vient de tomber !\nLe premier qui clique le garde.`, cfg.COLOR_GOLD).setTitle(amount >= 20000 ? '🔥 MÉGA DROP 🔥' : '🎁 Drop de pièces')],
    components: [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId('ev:drop').setLabel('Attraper !').setEmoji('🫳').setStyle(ButtonStyle.Success))],
  }).catch(() => null);
  if (msg) { L(guild.id).drop = { messageId: msg.id, amount, taken: false }; db.save(); }
  return msg;
}

// ---------- 🎴 Devine le perso ----------
async function startGuess(guild, prize = pick([1000, 1500, 2000, 3000])) {
  if (L(guild.id).guess) return null;
  const ch = eventChannel(guild);
  if (!ch) return null;
  const gacha = require('../commands/gacha');
  const pool = await gacha._test.loadPool().catch(() => null);
  const list = (pool || []).filter((c) => c.image && c.rank <= 400);
  if (!list.length) return null;
  const c = pick(list);
  const series = c.series || '';
  const msg = await ch.send({ embeds: [embed(`Qui est ce perso ?${series ? `\n📺 Indice : il vient de **${series}**` : ''}\n\nPremier qui écrit son nom dans ce salon gagne ${money(prize)} ! (le prénom ou le nom suffit) ⏰ ${GUESS_MINUTES} min`, 0x9b59b6).setTitle('🎴 Devine le perso').setImage(c.image)] }).catch(() => null);
  if (!msg) return null;
  // Réponses acceptées : le nom complet, ou un morceau du nom d'au moins 3 lettres (« Gojo », « Satoru »)
  const full = norm(c.name);
  const parts = full.split(' ').filter((w) => w.length >= 3);
  L(guild.id).guess = { channelId: ch.id, answers: [full, ...parts], shown: c.name, prize, until: Date.now() + GUESS_MINUTES * 60_000 };
  db.save();
  return true;
}

// ---------- ⚡ Heure folle ----------
const crazyOn = (gid) => (L(gid).crazyUntil || 0) > Date.now();
// Multiplicateur des gains du casino pendant l'heure folle (×2 d'habitude, ×3 pour les événements spéciaux)
const crazyMult = (gid) => (crazyOn(gid) ? L(gid).crazyMult || 2 : 1);
async function startCrazy(guild, minutes = CRAZY_MINUTES, mult = 2) {
  L(guild.id).crazyUntil = Date.now() + minutes * 60_000;
  L(guild.id).crazyMult = mult;
  db.save();
  const ch = channelByKey(guild, 'casino') || eventChannel(guild);
  const word = mult === 2 ? 'doublés' : mult === 3 ? 'TRIPLÉS' : `multipliés par ${mult}`;
  await ch?.send({ content: '@here', allowedMentions: { parse: ['everyone'] }, embeds: [embed(`Pendant **${minutes} min**, **tous les gains du casino sont ${word}** : coffre, grattage, roue, machine, blackjack, pile ou face !\nFin <t:${Math.floor(L(guild.id).crazyUntil / 1000)}:R>. Foncez 🏃`, cfg.COLOR_GOLD).setTitle(mult === 2 ? '⚡ HEURE FOLLE ⚡' : `⚡ CASINO ×${mult} ⚡`)] }).catch(() => {});
  return true;
}

// ---------- 🌧️ Pluie en vocal ----------
async function startRain(guild, amount = rand(300, 800)) {
  const lucky = [];
  for (const ch of guild.channels.cache.values()) {
    if (!ch.isVoiceBased?.() || ch.id === guild.afkChannelId) continue;
    for (const m of ch.members.values()) if (!m.user.bot && !afk.isAfk(m)) lucky.push(m);
  }
  if (!lucky.length) return null;
  for (const m of lucky) db.user(guild.id, m.id).coins += amount;
  db.save();
  const ch = eventChannel(guild);
  await ch?.send({
    embeds: [embed(`🌧️ **Pluie de pièces en vocal !** Chacun reçoit ${money(amount)} :\n${lucky.map((m) => `${m}`).join(' ')}\n\nPas en vocal ? Dommage, la prochaine fois 😏`, cfg.COLOR_GOLD)],
    allowedMentions: { users: [] },
  }).catch(() => {});
  return lucky.length;
}

// ---------- 👹 Boss ----------
const BOSSES = [
  ['👹 Le Démon du Lag', 'Il fait ramer tout le serveur.'],
  ['🐉 Le Dragon des Rankeds', 'Il a mangé ton dernier rang.'],
  ['🤖 Le Bot Rebelle', 'Il veut prendre ma place.'],
  ['🧟 Le Zombie AFK', 'Il dort en vocal depuis 3 jours.'],
  ['👾 Le Boss Final du Wi-Fi', 'Il coupe la connexion au pire moment.'],
];
const refreshing = new Set();
const hpBar = (hp, max) => { const n = Math.round((hp / max) * 15); return '🟥'.repeat(n) + '⬛'.repeat(15 - n); };
function bossEmbed(b, end) {
  const topDmg = Object.entries(b.dmg).sort((a, c) => c[1] - a[1]).slice(0, 5).map(([id, d], i) => `${['🥇', '🥈', '🥉', '4.', '5.'][i]} <@${id}> — ${fmt(d)}`).join('\n') || '*personne n\'a encore tapé*';
  return embed(
    `${b.desc}\n\n${hpBar(b.hp, b.max)}\n**${fmt(b.hp)} / ${fmt(b.max)} PV**\n\n` +
      (end || `⚔️ Cliquez sur **Attaquer** (ou \`/attaquer\`), un coup toutes les ${BOSS.COOLDOWN_S} s ! Bonus +25 % en vocal\n💰 Butin : ${money(b.loot || BOSS.LOOT)} partagé selon les dégâts + ${money(BOSS.LAST_HIT)} pour le coup final\n⏰ Il s'enfuit <t:${Math.floor(b.until / 1000)}:R>`) +
      `\n\n**Meilleurs dégâts**\n${topDmg}`,
    end ? cfg.COLOR_GOLD : 0xc0392b
  ).setTitle(b.name);
}
async function startBoss(guild, loot = BOSS.LOOT) {
  if (L(guild.id).boss) return null;
  const ch = eventChannel(guild);
  if (!ch) return null;
  const players = presentPlayers(guild);
  const max = bossMax(players);
  const [name, desc] = pick(BOSSES);
  const b = { name, desc, hp: max, max, players: Math.max(BOSS.MIN_PLAYERS, players), dmg: {}, last: {}, until: Date.now() + BOSS.MINUTES * 60_000, channelId: ch.id, loot, v: 2 };
  const msg = await ch.send({ content: '⚔️ **UN BOSS APPARAÎT !**', embeds: [bossEmbed(b)], components: bossRow() }).catch(() => null);
  if (!msg) return null;
  b.messageId = msg.id;
  L(guild.id).boss = b;
  db.save();
  return b;
}
async function refreshBoss(guild, end) {
  const b = L(guild.id).boss;
  if (!b) return;
  const ch = guild.channels.cache.get(b.channelId);
  const msg = ch && (await ch.messages.fetch(b.messageId).catch(() => null));
  if (msg) await msg.edit({ embeds: [bossEmbed(b, end)], components: end ? [] : bossRow() }).catch(() => {});
}
async function endBoss(guild, killerId) {
  const b = L(guild.id).boss;
  if (!b) return;
  L(guild.id).boss = null;
  const ch = guild.channels.cache.get(b.channelId);
  if (!killerId) {
    await refreshBoss(guild, '💨 **Il s\'est enfui !** Pas assez de dégâts… personne ne gagne rien.');
    L(guild.id).boss = null;
    ch?.send({ embeds: [embed(`💨 ${b.name} s'est enfui avec ${fmt(b.hp)} PV restants. La prochaine fois, appelez du renfort !`, 0x95a5a6)] }).catch(() => {});
    return;
  }
  const total = Object.values(b.dmg).reduce((s, d) => s + d, 0) || 1;
  const gains = Object.entries(b.dmg).map(([id, d]) => {
    const g = Math.floor(((b.loot || BOSS.LOOT) * d) / total) + (id === killerId ? BOSS.LAST_HIT : 0);
    db.user(guild.id, id).coins += g;
    return [id, g];
  }).sort((a, c) => c[1] - a[1]);
  db.save();
  L(guild.id).boss = b; // pour l'affichage final
  await refreshBoss(guild, `💀 **VAINCU !** Coup final de <@${killerId}> (+${money(BOSS.LAST_HIT)})`);
  L(guild.id).boss = null;
  ch?.send({
    embeds: [embed(`💀 **${b.name} est vaincu !**\n\n${gains.map(([id, g]) => `<@${id}> +${money(g)}`).join('\n')}`, cfg.COLOR_GOLD).setTitle('🏆 Butin partagé')],
    allowedMentions: { users: [] },
  }).catch(() => {});
}
// /attaquer
async function attack(i) {
  const b = L(i.guild.id).boss;
  if (!b) return i.reply({ embeds: [embed('Aucun boss en ce moment. Restez à l\'affût, il peut apparaître à tout moment 👀', 0x95a5a6)], flags: MessageFlags.Ephemeral });
  const wait = (b.last[i.user.id] || 0) + BOSS.COOLDOWN_S * 1000 - Date.now();
  if (wait > 0) return i.reply({ content: `⏳ Reprends ton souffle encore ${Math.ceil(wait / 1000)} s.`, flags: MessageFlags.Ephemeral });
  b.last[i.user.id] = Date.now();
  // Un joueur de plus que prévu rejoint le combat : le boss gagne un peu de PV
  if (!b.dmg[i.user.id] && Object.keys(b.dmg).length + 1 > (b.players || 0)) {
    b.players = Object.keys(b.dmg).length + 1;
    const nm = bossMax(b.players);
    b.hp += nm - b.max;
    b.max = nm;
  }
  const crit = Math.random() < 0.1;
  const inVoice = !!i.member.voice?.channelId;
  let dmg = rand(60, 220) * (crit ? 3 : 1);
  if (inVoice) dmg = Math.round(dmg * 1.25); // bonus si tu es en vocal
  dmg = Math.min(dmg, b.hp);
  b.hp -= dmg;
  b.dmg[i.user.id] = (b.dmg[i.user.id] || 0) + dmg;
  hooks.emit('bossHit', i.guild.id, i.user.id);
  await i.reply({ content: `${crit ? '💥 **CRITIQUE !** ' : '⚔️ '}Tu infliges **${fmt(dmg)}** dégâts${inVoice ? ' (bonus vocal +25 %)' : ''} • Total : ${fmt(b.dmg[i.user.id])}`, flags: MessageFlags.Ephemeral });
  if (b.hp <= 0) return endBoss(i.guild, i.user.id);
  db.save();
  if (!refreshing.has(i.guild.id)) { refreshing.add(i.guild.id); setTimeout(() => { refreshing.delete(i.guild.id); refreshBoss(i.guild); }, 3000); }
}

// ---------- 🧠 Question éclair ----------
const CULTURE = [
  ['Quelle est la capitale de l\'Australie ?', ['canberra']],
  ['Combien de joueurs dans une équipe de foot sur le terrain ?', ['11', 'onze']],
  ['Quel est le plus grand océan du monde ?', ['pacifique', 'ocean pacifique']],
  ['En quelle année est sorti Fortnite Battle Royale ?', ['2017']],
  ['Combien de côtés a un hexagone ?', ['6', 'six']],
  ['Quel est le symbole chimique de l\'or ?', ['au']],
  ['Qui a peint la Joconde ?', ['leonard de vinci', 'de vinci', 'vinci', 'leonard']],
  ['Quelle planète est surnommée la planète rouge ?', ['mars']],
  ['Combien de minutes dans une journée ?', ['1440']],
  ['Quel pays a gagné la Coupe du monde de foot 2018 ?', ['france', 'la france']],
  ['Combien de pattes a une araignée ?', ['8', 'huit']],
  ['Quel est le plus long fleuve de France ?', ['loire', 'la loire']],
  ['Dans Minecraft, quel minerai permet de fabriquer une table d\'enchantement (avec obsidienne et livre) ?', ['diamant', 'diamants']],
  ['Combien de cases sur un échiquier ?', ['64']],
  ['Quelle est la racine carrée de 144 ?', ['12', 'douze']],
  ['Quel animal est le plus rapide sur terre ?', ['guepard', 'le guepard']],
  ['Quelle est la monnaie du Japon ?', ['yen', 'le yen']],
  ['Quel est le nom du plombier moustachu de Nintendo ?', ['mario']],
];
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, '').trim();
function makeQuestion() {
  if (Math.random() < 0.5) {
    const a = rand(12, 49), b = rand(3, 19), c = rand(10, Math.min(199, a * b - 1)); // résultat toujours positif
    const op = pick(['+', '-']);
    return { q: `Combien font **${a} × ${b} ${op} ${c}** ?`, answers: [String(op === '+' ? a * b + c : a * b - c)] };
  }
  const [q, answers] = pick(CULTURE);
  return { q, answers };
}
async function startQuestion(guild, prize = pick([1000, 1500, 2000, 3000, 5000])) {
  if (L(guild.id).question) return null;
  const ch = eventChannel(guild);
  if (!ch) return null;
  const { q, answers } = makeQuestion();
  const msg = await ch.send({ embeds: [embed(`${q}\n\nPremier qui répond juste dans ce salon gagne ${money(prize)} ! ⏰ ${QUESTION_MINUTES} min`, 0x3498db).setTitle('🧠 Question éclair')] }).catch(() => null);
  if (!msg) return null;
  const qu = { channelId: ch.id, answers: answers.map(norm), shown: answers[0], prize, q, until: Date.now() + QUESTION_MINUTES * 60_000 };
  L(guild.id).question = qu;
  db.save();
  return qu;
}
// Appelé pour chaque message : true si c'était la bonne réponse
async function onMessage(message) {
  const gu = L(message.guild.id).guess;
  if (gu && message.channel.id === gu.channelId && gu.answers.includes(norm(message.content))) {
    L(message.guild.id).guess = null;
    db.user(message.guild.id, message.author.id).coins += gu.prize;
    db.save();
    hooks.emit('guessWin', message.guild.id, message.author.id);
    await message.react('✅').catch(() => {});
    await message.reply({ embeds: [embed(`🎴 C'était **${gu.shown}** ! Bien vu ${message.author}, tu gagnes ${money(gu.prize)} !`, cfg.COLOR_OK)], allowedMentions: { users: [] } }).catch(() => {});
    return true;
  }
  const qu = L(message.guild.id).question;
  if (!qu || message.channel.id !== qu.channelId) return false;
  if (!qu.answers.includes(norm(message.content))) return false;
  L(message.guild.id).question = null;
  db.user(message.guild.id, message.author.id).coins += qu.prize;
  db.save();
  hooks.emit('quizWin', message.guild.id, message.author.id);
  await message.react('✅').catch(() => {});
  await message.reply({ embeds: [embed(`🧠 Bien joué ${message.author}, tu gagnes ${money(qu.prize)} !`, cfg.COLOR_OK)], allowedMentions: { users: [] } }).catch(() => {});
  return true;
}

// ---------- Boutons ----------
const buttons = {
  async ev(i, [what]) {
    if (what === 'attack') return attack(i);
    if (what !== 'drop') return;
    const d = L(i.guild.id).drop;
    if (!d || d.messageId !== i.message.id || d.taken) {
      return i.reply({ content: '😬 Trop tard, quelqu\'un l\'a déjà pris !', flags: MessageFlags.Ephemeral });
    }
    d.taken = true;
    db.user(i.guild.id, i.user.id).coins += d.amount;
    db.save();
    hooks.emit('dropWin', i.guild.id, i.user.id);
    await i.update({
      embeds: [embed(`💰 ${i.user} a attrapé le coffre de ${money(d.amount)} ! ⚡`, cfg.COLOR_OK).setTitle('🎁 Drop de pièces')],
      components: [],
      allowedMentions: { users: [] },
    }).catch(() => {});
  },
};

// ---------- Planning du jour ----------
function planDay(g, date) {
  const evs = [];
  for (const [type, n] of Object.entries(PLAN)) for (let k = 0; k < n; k++) evs.push({ type, at: rand(HOURS[0] * 60, HOURS[1] * 60 - 1), done: false });
  g.events = { date, list: evs.sort((a, b) => a.at - b.at) };
  db.save();
}
const RUN = { drop: startDrop, pluie: startRain, boss: startBoss, question: startQuestion, devine: startGuess, folle: startCrazy };
async function tick(client) {
  const now = parisNow();
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.events?.date !== now.date) planDay(g, now.date);
    // Jour déjà planifié avant l'arrivée des nouveaux événements : on les ajoute pour ce soir
    if (!g.events.list.some((e) => e.type === 'devine') && now.min < HOURS[1] * 60 - 30) {
      for (const type of ['devine', 'folle']) g.events.list.push({ type, at: rand(Math.max(now.min + 10, HOURS[0] * 60), HOURS[1] * 60 - 1), done: false });
      g.events.list.sort((a, b) => a.at - b.at);
      db.save();
    }
    for (const ev of g.events.list) {
      if (ev.done || ev.at > now.min) continue;
      ev.done = true;
      db.save();
      if (now.min - ev.at > 30) continue; // raté (bot éteint) : on ne rattrape pas
      await RUN[ev.type](guild).catch((e) => console.warn(`[potes] événement ${ev.type} :`, e.message));
    }
    const b = L(guild.id).boss;
    if (b && !b.v) {
      const dealt = b.max - b.hp;
      b.players = Math.max(BOSS.MIN_PLAYERS, Object.keys(b.dmg).length);
      b.max = bossMax(b.players);
      b.hp = Math.max(Math.round(b.max * 0.2), b.max - dealt);
      b.v = 2;
      db.save();
      await refreshBoss(guild);
      eventChannel(guild)?.send({ embeds: [embed(`🩹 ${b.name} était beaucoup trop fort : il n'a plus que **${fmt(b.hp)} PV** ! Cliquez sur **Attaquer** sous son message.`, 0xc0392b)] }).catch(() => {});
    }
    if (b && Date.now() > b.until) await endBoss(guild, null);
    const qu = L(guild.id).question;
    if (qu && Date.now() > qu.until) {
      L(guild.id).question = null;
      db.save();
      guild.channels.cache.get(qu.channelId)?.send({ embeds: [embed(`⏰ Temps écoulé ! La réponse était **${qu.shown}**.`, 0x95a5a6)] }).catch(() => {});
    }
    const gu = L(guild.id).guess;
    if (gu && Date.now() > gu.until) {
      L(guild.id).guess = null;
      db.save();
      guild.channels.cache.get(gu.channelId)?.send({ embeds: [embed(`⏰ Personne n'a trouvé ! C'était **${gu.shown}**.`, 0x95a5a6)] }).catch(() => {});
    }
  }
}
function start(client) {
  setInterval(() => tick(client).catch((e) => console.error('[potes] événements', e)), 30_000);
  // 🔥 Méga drop unique demandé (une seule fois par serveur), 1 min après le démarrage
  setTimeout(() => {
    for (const guild of homeGuilds(client)) {
      const g = db.guild(guild.id);
      if (!g.config.bossNowV1) { // 👹 boss demandé le 21/12 (une seule fois)
        g.config.bossNowV1 = true;
        db.save();
        startBoss(guild).catch((e) => console.warn('[potes] boss :', e.message));
      }
      if (!g.config.rainCasinoV6) { // 🌧️ grosse pluie en vocal + casino ×3 pendant 10 min, demandés le 27/12 à 17h55 (une seule fois)
        g.config.rainCasinoV6 = true;
        db.save();
        startRain(guild, 25_000).catch((e) => console.warn('[potes] pluie :', e.message));
        startCrazy(guild, 10, 3).catch((e) => console.warn('[potes] casino ×3 :', e.message));
      }
      if (!g.config.drop200kV5) { // 💰 méga drop de 200 000 demandé le 27/12 à 17h50 (une seule fois)
        g.config.drop200kV5 = true;
        db.save();
        startDrop(guild, 200_000).catch((e) => console.warn('[potes] méga drop :', e.message));
      }
      if (!g.config.drop100kV4) { // 💰 méga drop de 100 000 demandé le 23/12 à 2h16 (une seule fois)
        g.config.drop100kV4 = true;
        db.save();
        startDrop(guild, 100_000).catch((e) => console.warn('[potes] méga drop :', e.message));
      }
      if (!g.config.drop50kV3) { // 💰 méga drop de 50 000 demandé le 22/12 à 21h56 (une seule fois)
        g.config.drop50kV3 = true;
        db.save();
        startDrop(guild, 50_000).catch((e) => console.warn('[potes] méga drop :', e.message));
      }
      if (!g.config.bigEventV2) { // 🎉 « gros event » demandé le 21/12 à 15h38 (une seule fois)
        g.config.bigEventV2 = true;
        db.save();
        bigEvent(guild).catch((e) => console.warn('[potes] gros event :', e.message));
      }
      if (g.config.megaDropV1) continue;
      g.config.megaDropV1 = true;
      db.save();
      startDrop(guild, 100_000).catch((e) => console.warn('[potes] méga drop :', e.message));
    }
  }, 60_000);
}

// 🎉 Soirée de folie : heure folle (casino ×2) + méga drop + pluie de pièces + méga boss, à la suite
async function bigEvent(guild) {
  const ann = channelByKey(guild, 'announces') || eventChannel(guild);
  await ann?.send({
    content: '@everyone',
    allowedMentions: { parse: ['everyone'] },
    embeds: [embed(
      '**C\'est parti, et ça va pleuvoir des pièces :**\n\n' +
        '⚡ **Maintenant** : HEURE FOLLE, tous les gains du casino doublés pendant **1 h**\n' +
        '💰 **Maintenant** : MÉGA DROP de **50 000** dans ⚡ evenements, le premier qui clique\n' +
        '🌧️ **Dans 2 min** : pluie de pièces pour tous ceux qui sont en vocal\n' +
        '👹 **Dans 4 min** : MÉGA BOSS, butin de **50 000** partagé selon les dégâts\n\n' +
        'Rejoignez le vocal et foncez !',
      cfg.COLOR_GOLD
    ).setTitle('🎉 SOIRÉE DE FOLIE 🎉')],
  }).catch(() => {});
  await startCrazy(guild, 60).catch(() => {});
  await startDrop(guild, 50_000).catch(() => {});
  setTimeout(() => startRain(guild).catch(() => {}), 2 * 60_000);
  setTimeout(() => startBoss(guild, 50_000).catch(() => {}), 4 * 60_000);
}

module.exports = { start, bigEvent, tick, onMessage, attack, startDrop, startRain, startBoss, startQuestion, startGuess, startCrazy, crazyOn, crazyMult, buttons, _live: live, norm };
