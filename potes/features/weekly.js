// 🎰 Le lundi à 17h (heure de Paris) : tirage de la loterie.
// 📅 Le dimanche à 20h : résultats de la semaine (avec pièces à gagner).
// 🎁 Le 31 décembre à 20h : le Wrapped de l'année du serveur.
const cfg = require('../config');
const db = require('../db');
const { embed, channelByKey, money, fmt } = require('../utils');
const { homeGuilds, isHome } = require('../home');

const DRAW_HOUR = 20; // résultats de la semaine (dimanche)
const LOTTERY_DAY = 'Mon'; // tirage de la loterie : lundi…
const LOTTERY_HOUR = 17; // … à 17h
const WEEK_REWARDS = [1500, 800, 400];
const LOTTERY = { PRICE: 100, MAX_PER_WEEK: 50, BONUS: 5000, MULT: 2, MIN_PLAYERS: 3 }; // jackpot = mises × 2 + 5000

function parisNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t).value;
  return { y: +get('year'), m: +get('month'), d: +get('day'), h: +get('hour') % 24, min: +get('minute'), wd: get('weekday'), date: `${get('year')}-${get('month')}-${get('day')}` };
}

const hm = (min) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
const announceChannel = (guild) => channelByKey(guild, 'announces') || channelByKey(guild, 'levels') || channelByKey(guild, 'general') || guild.systemChannel;
const top = (users, field, n = 3) => Object.entries(users).filter(([, u]) => (u[field] || 0) > 0).sort((a, b) => b[1][field] - a[1][field]).slice(0, n);
const MEDALS = ['🥇', '🥈', '🥉'];

// ---------- Loterie ----------
function lottery(guildId) {
  const g = db.guild(guildId);
  g.lottery ??= { tickets: {}, pot: 0 };
  return g.lottery;
}
// Le jackpot n'est boosté (mises ×2 + 5 000) qu'à partir de 3 joueurs : sinon le gagnant récupère juste les mises
const lotPlayers = (lot) => Object.values(lot.tickets || {}).filter((n) => n > 0).length;
const boosted = (lot) => lotPlayers(lot) >= LOTTERY.MIN_PLAYERS;
const jackpot = (lot) => (lot.pot > 0 ? (boosted(lot) ? lot.pot * LOTTERY.MULT + LOTTERY.BONUS : lot.pot) : 0);

async function drawLottery(guild) {
  const lot = lottery(guild.id);
  const entries = Object.entries(lot.tickets).filter(([, n]) => n > 0);
  if (!entries.length) return null;
  const total = entries.reduce((s, [, n]) => s + n, 0);
  let r = Math.random() * total, winner = entries[0][0];
  for (const [id, n] of entries) { r -= n; if (r < 0) { winner = id; break; } }
  const prize = jackpot(lot);
  db.user(guild.id, winner).coins += prize;
  const res = { winner, prize, tickets: lot.tickets[winner], total, players: entries.length };
  db.guild(guild.id).lottery = { tickets: {}, pot: 0, last: { ...res, at: Date.now() } };
  db.save();
  return res;
}

// ---------- Résultats de la semaine ----------
async function weeklyResults(guild) {
  const g = db.guild(guild.id);
  const sections = [];
  for (const [field, title, show] of [['wVoice', '🎙️ Les plus présents en vocal', (v) => hm(v)], ['wXp', '✨ Les plus actifs (XP)', (v) => `${fmt(v)} XP`]]) {
    const t = top(g.users, field);
    if (!t.length) continue;
    const lines = t.map(([id, u], i) => {
      db.user(guild.id, id).coins += WEEK_REWARDS[i];
      return `${MEDALS[i]} <@${id}> — **${show(u[field])}** → +${money(WEEK_REWARDS[i])}`;
    });
    sections.push(`**${title}**\n${lines.join('\n')}`);
  }
  for (const u of Object.values(g.users)) { u.wVoice = 0; u.wXp = 0; }
  db.save();
  return sections;
}

// ---------- Wrapped ----------
function pairsTop(g, n = 3) {
  return Object.entries(g.pairs || {}).sort((a, b) => b[1] - a[1]).slice(0, n);
}
function wrappedServer(guild, year) {
  const g = db.guild(guild.id);
  const users = g.users;
  const sum = (f) => Object.values(users).reduce((s, u) => s + (u[f] || 0), 0);
  const line = (field, show) => top(users, field).map(([id, u], i) => `${MEDALS[i]} <@${id}> — ${show(u[field])}`).join('\n') || '*personne*';
  const duos = pairsTop(g).map(([k, min], i) => { const [a, b] = k.split('-'); return `${MEDALS[i]} <@${a}> & <@${b}> — ${hm(min)}`; }).join('\n') || '*pas encore de duo*';
  return embed(
    `L'année de **${guild.name}** en chiffres 👇\n\n` +
      `🎙️ **${fmt(sum('voiceMinutes') / 60)} heures** passées en vocal\n` +
      `💬 **${fmt(sum('messages'))} messages** envoyés\n` +
      `🪙 **${fmt(sum('coins'))} pièces** en circulation\n` +
      `👥 **${Object.values(users).filter((u) => u.xp > 0).length} membres** actifs`,
    cfg.COLOR_GOLD
  )
    .setTitle(`🎁 Wrapped ${year} — ${guild.name}`)
    .addFields(
      { name: '🎙️ Accros au vocal', value: line('voiceMinutes', hm), inline: true },
      { name: '✨ Plus hauts niveaux', value: line('xp', (v) => `${fmt(v)} XP`), inline: true },
      { name: '💬 Les plus bavards', value: line('messages', (v) => `${fmt(v)} msg`), inline: true },
      { name: '💞 Duos inséparables', value: duos, inline: true },
      { name: '🤑 Les plus riches', value: line('coins', (v) => money(v)), inline: true }
    )
    .setFooter({ text: 'Compté depuis la remise à zéro du 19/12 (le classement d\'avant a été récupéré au mieux)' });
}
function wrappedMember(guild, member, year) {
  const g = db.guild(guild.id);
  const u = db.user(guild.id, member.id);
  const rank = (f) => ((u[f] || 0) > 0 ? ` — #${Object.values(g.users).filter((x) => (x[f] || 0) > (u[f] || 0)).length + 1}` : '');
  const best = Object.entries(g.pairs || {}).filter(([k]) => k.split('-').includes(member.id)).sort((a, b) => b[1] - a[1])[0];
  const pote = best && best[0].split('-').find((id) => id !== member.id);
  return embed(
    `🎙️ **${hm(u.voiceMinutes)}** en vocal${rank('voiceMinutes')}\n` +
      `✨ **${fmt(u.xp)} XP**${rank('xp')}\n` +
      `💬 **${fmt(u.messages)} messages**${rank('messages')}\n` +
      `🪙 **${fmt(u.coins)} pièces**${rank('coins')}\n` +
      (pote ? `💞 Ton pote de vocal n°1 : <@${pote}> (${hm(best[1])} ensemble)\n` : '') +
      `🔥 Meilleure série de daily en cours : **${u.streak || 0} j**`,
    0xff6b9d
  ).setTitle(`🎁 Ton Wrapped ${year}, ${member.displayName}`).setThumbnail(member.displayAvatarURL({ size: 256 }));
}

// ---------- Horloge ----------
async function tick(client) {
  const now = parisNow();
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    const ch = announceChannel(guild);

    if (now.wd === LOTTERY_DAY && now.h >= LOTTERY_HOUR && g.config.lastLottery !== now.date) {
      g.config.lastLottery = now.date;
      db.save();
      const lot = await drawLottery(guild);
      const lch = channelByKey(guild, 'lottery') || ch;
      if (lot && lch) {
          await lch.send({
            content: `<@${lot.winner}>`,
            embeds: [embed(`🎉 <@${lot.winner}> remporte le jackpot de ${money(lot.prize)} !\nAvec ${lot.tickets} ticket(s) sur ${lot.total} (${lot.players} joueur${lot.players > 1 ? 's' : ''}).\n\nNouvelle loterie ouverte : \`/loterie tickets\``, cfg.COLOR_GOLD).setTitle('🎰 Tirage de la loterie')],
            allowedMentions: { users: [lot.winner] },
          }).catch(() => {});
      }
    }

    if (now.wd === 'Sun' && now.h >= DRAW_HOUR && g.config.lastWeekly !== now.date) {
      g.config.lastWeekly = now.date;
      db.save();
      const sections = await weeklyResults(guild);
      if (ch) {
        if (sections.length) {
          await ch.send({ embeds: [embed(`${sections.join('\n\n')}\n\nLes compteurs repartent à zéro, à vous de jouer ! 💪`, cfg.COLOR_GOLD).setTitle('📅 Les champions de la semaine')], allowedMentions: { users: [] } }).catch(() => {});
        }
      }
    }

    if (now.m === 12 && now.d === 31 && now.h >= DRAW_HOUR && !g.config[`wrapped${now.y}`]) {
      g.config[`wrapped${now.y}`] = true;
      db.save();
      if (ch) await ch.send({ content: '@everyone', embeds: [wrappedServer(guild, now.y)], allowedMentions: { parse: ['everyone'] } }).catch(() => {});
    }
  }
}

function start(client) {
  tick(client).catch((e) => console.error('[potes] hebdo', e));
  setInterval(() => tick(client).catch((e) => console.error('[potes] hebdo', e)), 60_000);
}

module.exports = { start, tick, lottery, jackpot, drawLottery, weeklyResults, wrappedServer, wrappedMember, parisNow, LOTTERY, WEEK_REWARDS, DRAW_HOUR, LOTTERY_DAY, LOTTERY_HOUR , boosted, lotPlayers };
