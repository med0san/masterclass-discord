// 💸 Jeux pour gagner gros : coffre, grattage, roue, paris, braquage, bourse, investissement, boss
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags, PermissionFlagsBits } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, ok, err, money, fmt, rand, isAdmin, cooldownLeft } = require('../utils');
const events = require('../features/events');
const alliance = require('../features/alliance');
const hooks = require('../hooks');
const { homeGuilds, isHome } = require('../home');

const MIN = 60_000, DAY = 86_400_000;
const id6 = () => Math.random().toString(36).slice(2, 8);
const broke = (i, need, have) => i.reply({ embeds: [err(`Il te faut ${money(need)}, tu as ${money(have)} sur toi.`)], flags: MessageFlags.Ephemeral });
// 🏦 Pour une mise de braquage : si le porte-monnaie ne suffit pas, on complète avec la banque perso (si elle suffit)
function payFromBank(gid, uid, need) {
  const u = db.user(gid, uid);
  if (u.coins >= need) return 0;
  const miss = need - u.coins;
  if ((u.bank || 0) < miss) return -1;
  u.bank -= miss; u.coins += miss;
  (u.bankLog ??= []).unshift({ t: Date.now(), type: 'retrait', n: miss, why: 'mise de braquage' });
  u.bankLog.length = Math.min(u.bankLog.length, 20);
  return miss;
}
const refuse = (i, why) => { console.log(`[potes] braquage : ${i.user.username} refusé (${why.replace(/\*\*/g, '')})`); return i.reply({ content: why, flags: MessageFlags.Ephemeral }); };
const weighted = (table) => { let r = Math.random() * table.reduce((s, t) => s + t[0], 0); for (const t of table) { r -= t[0]; if (r < 0) return t; } return table[table.length - 1]; };
// ⚡ Heure folle : tous les gains du casino sont doublés
const crazy = (gid) => events.crazyMult(gid);
const crazyTag = (gid) => (events.crazyOn(gid) ? `\n⚡ **HEURE FOLLE : gain ×${events.crazyMult(gid)} !**` : '');
const parisDay = () => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(new Date());

// ---------- 🧰 Coffre mystère ----------
const CHEST = { PRICE: 500, CD: 10 * MIN };
const CHEST_TABLE = [ // [poids, min, max, texte]
  // Réglé pour rendre ~95 % de la mise en moyenne (le casino ne crée plus d'argent sur la durée)
  [66, 25, 150, '🪨 Quelques cailloux et des pièces'],
  [25, 200, 500, '📦 Un petit butin'],
  [8, 600, 1400, '💰 Un beau magot !'],
  [1, CHEST.PRICE * 50, CHEST.PRICE * 50, '💎💎💎 **LE JACKPOT ×50 !!!**'],
];

// ---------- 🎟️ Grattage ----------
const SCRATCH = { PRICE: 200, CD: 3 * MIN };
const SYMBOLS = [ // [symbole, gain si 3 identiques, probabilité de gagner avec]
  ['💎', 20000, 0.002], ['7️⃣', 5000, 0.008], ['🍒', 1000, 0.04], ['🍋', 400, 0.1], ['⭐', 200, 0.15], // ~95 % rendu en moyenne
];
// Tickets en cours, gardés dans les données (survivent à un redémarrage), effacés au bout de 24 h
const scratchStore = (gid) => { const g = db.guild(gid); g.scratches ??= {}; for (const [k, s] of Object.entries(g.scratches)) if (Date.now() - (s.at || 0) > 86_400_000) delete g.scratches[k]; return g.scratches; };
function makeGrid() {
  let r = Math.random(), win = null;
  for (const s of SYMBOLS) { r -= s[2]; if (r < 0) { win = s; break; } }
  const grid = [];
  if (win) grid.push(win[0], win[0], win[0]);
  const fillers = SYMBOLS.map((s) => s[0]).concat(['🍀', '🔔']);
  const count = {};
  for (const g of grid) count[g] = (count[g] || 0) + 1;
  while (grid.length < 9) {
    const s = fillers[rand(0, fillers.length - 1)];
    if ((count[s] || 0) >= 2 && s !== win?.[0]) continue; // pas d'autre triple que le gagnant
    if (s === win?.[0]) continue;
    count[s] = (count[s] || 0) + 1;
    grid.push(s);
  }
  for (let k = grid.length - 1; k > 0; k--) { const j = rand(0, k); [grid[k], grid[j]] = [grid[j], grid[k]]; }
  return { grid, prize: win ? win[1] : 0, sym: win?.[0] };
}
function scratchRows(id, s) {
  const rows = [];
  for (let r = 0; r < 3; r++) {
    rows.push(new ActionRowBuilder().addComponents(...[0, 1, 2].map((c) => {
      const k = r * 3 + c, shown = s.revealed[k];
      return new ButtonBuilder().setCustomId(`grat:${id}:${k}`).setLabel(shown ? s.grid[k] : '❔').setStyle(shown ? (s.done && s.grid[k] === s.sym ? ButtonStyle.Success : ButtonStyle.Secondary) : ButtonStyle.Primary).setDisabled(!!(shown || s.done));
    })));
  }
  rows.push(new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId(`grat:${id}:all`).setLabel('Tout gratter').setEmoji('🪙').setStyle(ButtonStyle.Danger).setDisabled(!!(s.done))));
  return rows;
}
const scratchEmbed = (s, user) => embed(
  s.done
    ? (s.prize ? `🎉 ${user} trouve 3 × ${s.sym} et gagne ${money(s.prize)} !` : `😶 Pas de ligne gagnante pour ${user}… retente ta chance !`)
    : `Clique sur les **❔** pour gratter les cases une par une (ou **Tout gratter** d'un coup).\nSi tu trouves **3 fois le même symbole**, tu gagnes :\n💎 ${money(20000)} • 7️⃣ ${money(5000)} • 🍒 ${money(1000)} • 🍋 ${money(400)} • ⭐ ${money(200)}`,
  s.done && s.prize ? cfg.COLOR_OK : cfg.COLOR
).setTitle('🎟️ Ticket à gratter');

// ---------- 🎡 Roue ----------
const WHEEL = [[1, 10000, '🌟 **MÉGA !!!**'], [5, 2000, '🔥 Gros lot'], [20, 500, '😎 Pas mal'], [40, 200, '🙂 Correct'], [34, 50, '😅 Petit lot']];

// ---------- 🤝 Paris ----------
// g.bets[id] = { a, b, mise, sujet, accepted, votes: { userId: winnerId | 'cancel' }, channelId }
function betRow(id, bet, guild) {
  const na = guild.members.cache.get(bet.a)?.displayName || 'Joueur 1';
  const nb = guild.members.cache.get(bet.b)?.displayName || 'Joueur 2';
  if (!bet.accepted) return [new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId(`pari:accept:${id}`).setLabel('J\'accepte').setEmoji('🤝').setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId(`pari:refuse:${id}`).setLabel('Non merci').setStyle(ButtonStyle.Secondary))];
  return [new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId(`pari:win:${id}:a`).setLabel(`${na} a gagné`.slice(0, 80)).setEmoji('🏆').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId(`pari:win:${id}:b`).setLabel(`${nb} a gagné`.slice(0, 80)).setEmoji('🏆').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId(`pari:win:${id}:cancel`).setLabel('Annuler').setEmoji('❌').setStyle(ButtonStyle.Secondary))];
}
const betText = (bet) => `<@${bet.a}> parie ${money(bet.mise)} contre <@${bet.b}> :\n> ${bet.sujet}\n\n` +
  (bet.accepted ? `💰 Cagnotte : ${money(bet.mise * 2)}\nLes deux cliquent sur le gagnant (ou un admin tranche). Les deux cliquent « Annuler » pour rembourser.` : `<@${bet.b}>, tu relèves le défi ?`);

// ---------- 🏦 Braquage ----------
// Chances baissées le 22/12 (c'était trop facile) : 2 → 29 %, 3 → 36 %, 4 → 43 %, 5 → 50 % (+5 % avec deux alliés), 55 % max
const HEIST = { MIN_P: 2, MAX_P: 5, WAIT: 2 * MIN, BASE: 0.15, PER: 0.07, ALLY_BONUS: 0.05, CAP: 0.55, MULT: 2, FATIGUE: [2, 1.3, 1.1, 1] };
// 😮‍💨 Fatigue : tout le monde peut toujours rejoindre, mais enchaîner les braquages rapporte moins.
// 1er braquage de l'heure : ×2 • 2e : ×1,3 • 3e : ×1,1 • 4e et plus : ×1 (on récupère juste sa mise)
const recentHeists = (gid, uid) => { const u = db.user(gid, uid); u.heistTimes = (u.heistTimes || []).filter((t) => Date.now() - t < 3600_000); return u.heistTimes.length; };
const heistMult = (gid, uid) => HEIST.FATIGUE[Math.min(recentHeists(gid, uid), HEIST.FATIGUE.length - 1)];
const fmtMult = (m) => `×${String(m).replace('.', ',')}`;
// Braquages en cours, gardés dans les données (survivent à un redémarrage)
const heistStore = (gid) => { const g = db.guild(gid); g.heists ??= {}; return g.heists; };
// Deux alliés dans la même équipe = +5 % de réussite
const alliedPair = (gid, crew) => crew.some((u) => { const a = alliance.of(gid, u); return a && crew.includes(alliance.partner(a, u)); });
const heistChance = (n, allied) => Math.min(HEIST.CAP, HEIST.BASE + HEIST.PER * n + (allied ? HEIST.ALLY_BONUS : 0));
const heistRow = (id, done) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`braq:join:${id}`).setLabel('Je suis de la partie').setEmoji('🔫').setStyle(ButtonStyle.Danger).setDisabled(!!(done)),
  new ButtonBuilder().setCustomId(`braq:go:${id}`).setLabel('Lancer le braquage').setEmoji('🚨').setStyle(ButtonStyle.Success).setDisabled(!!(done)))];
const heistText = (h, gid) => `🏦 <@${h.boss}> monte un braquage ! Mise : ${money(h.mise)} chacun.\n` +
  `👥 Équipe (${h.crew.length}/${HEIST.MAX_P}) : ${h.crew.map((u) => { const m = heistMult(gid, u); return `<@${u}>${m < HEIST.MULT ? ` (😮‍💨 ${fmtMult(m)})` : ''}`; }).join(' ')}\n` +
  `🎯 Chance de réussite : **${Math.round(heistChance(h.crew.length, alliedPair(gid, h.crew)) * 100)} %** (plus on est, mieux c'est • 🤝 +5 % si deux alliés sont dans l'équipe)\n` +
  `💰 Si ça passe : chacun repart avec ${money(h.mise * HEIST.MULT)} (😮‍💨 moins si tu as déjà braqué dans l'heure). Sinon tout le monde perd sa mise.\n` +
  `Il faut au moins ${HEIST.MIN_P} braqueurs. Départ automatique <t:${Math.floor(h.until / 1000)}:R>.`;
async function runHeist(guild, id) {
  const store = heistStore(guild.id);
  const h = store[id];
  if (!h || h.done) return;
  h.done = true;
  delete store[id];
  db.save();
  const ch = guild.channels.cache.get(h.channelId);
  const msg = ch && (await ch.messages.fetch(h.messageId).catch(() => null));
  // Affiche le résultat sur le message du braquage, ou dans un nouveau message si on ne peut pas le modifier
  const show = async (payload) => { if (msg && (await msg.edit(payload).then(() => true).catch(() => false))) return; await ch?.send(payload).catch(() => {}); };
  // Ceux qui n'ont plus assez de pièces au départ sont virés de l'équipe
  const crew = h.crew.filter((u) => payFromBank(guild.id, u, h.mise) >= 0); // complété par la banque si besoin
  if (crew.length < HEIST.MIN_P) {
    await show({ embeds: [embed(`🚫 Braquage annulé : il faut au moins ${HEIST.MIN_P} braqueurs avec ${money(h.mise)} (${crew.length} seulement). Personne n'a rien payé.`, 0x95a5a6).setTitle('🏦 Braquage')], components: [] }).catch(() => {});
    return;
  }
  const chance = heistChance(crew.length, alliedPair(guild.id, crew));
  const win = Math.random() < chance;
  const paid = {};
  for (const u of crew) {
    const usr = db.user(guild.id, u);
    const mult = heistMult(guild.id, u);
    usr.coins -= h.mise;
    usr.lastHeist = Date.now();
    usr.heistTimes.push(Date.now());
    if (win) { paid[u] = Math.floor(h.mise * mult); usr.coins += paid[u]; hooks.emit('heistWin', guild.id, u); }
  }
  db.save();
  const text = win
    ? `💰💰💰 **BRAQUAGE RÉUSSI !** (${Math.round(chance * 100)} % de chances)\n${crew.map((u) => `<@${u}> +${money(paid[u])}`).join('\n')}`
    : `🚨 **LA POLICE ÉTAIT LÀ !** (${Math.round(chance * 100)} % de chances)\n${crew.map((u) => `<@${u}>`).join(' ')} perdent chacun ${money(h.mise)}.`;
  await show({ embeds: [embed(text, win ? cfg.COLOR_OK : cfg.COLOR_ERR).setTitle('🏦 Braquage')], components: [], allowedMentions: { users: [] } }).catch(() => {});
}

// ---------- 🥷 Vol en bande organisée ----------
// Plus la bande est grosse, plus ça passe et plus on vole. La cible est prévenue et peut se défendre.
const GANG = { MIN: 2, MAX: 6, WAIT: 2 * MIN, BASE: 0.3, PER: 0.08, CAP: 0.75, DEFENSE: 0.25, STEAL_BASE: 0.05, STEAL_PER: 0.04, STEAL_CAP: 0.3, MIN_TARGET: 500, TARGET_CD: 6 * 3600_000, MEMBER_CD: 3600_000, FINE: 0.1, FINE_MAX: 2000 };
const gangStore = (gid) => { const g = db.guild(gid); g.gangs ??= {}; return g.gangs; };
const gangChance = (n, defended) => Math.max(0.05, Math.min(GANG.CAP, GANG.BASE + GANG.PER * n) - (defended ? GANG.DEFENSE : 0));
const gangSteal = (n) => Math.min(GANG.STEAL_CAP, GANG.STEAL_BASE + GANG.STEAL_PER * n);
const gangRow = (id) => [new ActionRowBuilder().addComponents(
  new ButtonBuilder().setCustomId(`gang:join:${id}`).setLabel('Rejoindre la bande').setEmoji('🥷').setStyle(ButtonStyle.Danger),
  new ButtonBuilder().setCustomId(`gang:go:${id}`).setLabel('Passer à l\'attaque').setEmoji('🚨').setStyle(ButtonStyle.Primary),
  new ButtonBuilder().setCustomId(`gang:def:${id}`).setLabel('Se défendre').setEmoji('🛡️').setStyle(ButtonStyle.Success))];
function gangText(gid, h) {
  const n = h.crew.length, v = db.user(gid, h.target);
  return `🥷 <@${h.boss}> monte une **bande organisée** contre <@${h.target}> !\n\n` +
    `👥 Bande (${n}/${GANG.MAX}) : ${h.crew.map((u) => `<@${u}>`).join(' ')}\n` +
    `🎯 Chances : **${Math.round(gangChance(n, h.defended) * 100)} %**${h.defended ? ' 🛡️ (la cible se défend : −30 %)' : ''}\n` +
    `💰 Butin : **${Math.round(gangSteal(n) * 100)} %** de son porte-monnaie (≈ ${money(Math.floor(v.coins * gangSteal(n)))}), partagé entre la bande\n` +
    `🚓 Raté : chaque membre paie une amende à la cible\n\n` +
    `<@${h.target}>, tu as jusqu'à <t:${Math.floor(h.until / 1000)}:R> pour cliquer sur 🛡️ !`;
}
async function runGang(guild, id) {
  const store = gangStore(guild.id);
  const h = store[id];
  if (!h || h.done) return;
  h.done = true;
  delete store[id];
  const ch = guild.channels.cache.get(h.channelId);
  const msg = ch && h.messageId && (await ch.messages.fetch(h.messageId).catch(() => null));
  const v = db.user(guild.id, h.target);
  const n = h.crew.length;
  if (n < GANG.MIN) {
    db.save();
    return msg?.edit({ embeds: [embed(`🚫 Bande dissoute : il faut au moins ${GANG.MIN} membres. <@${h.target}> l'a échappé belle.`, 0x95a5a6).setTitle('🥷 Vol en bande')], components: [], allowedMentions: { users: [] } }).catch(() => {});
  }
  const chance = gangChance(n, h.defended);
  const now = Date.now();
  v.lastGangTarget = now;
  for (const m of h.crew) db.user(guild.id, m).lastGang = now;
  let text, color;
  if (Math.random() < chance) {
    const loot = Math.floor(v.coins * gangSteal(n));
    const part = Math.floor(loot / n);
    v.coins -= part * n;
    for (const m of h.crew) db.user(guild.id, m).coins += part;
    db.guild(guild.id).lastGangs ??= {};
    db.guild(guild.id).lastGangs[h.target] = { crew: [...h.crew], part, at: now };
    const refund = (v.insuredUntil || 0) > now ? Math.floor((part * n) / 2) : 0;
    v.coins += refund;
    for (const m of h.crew) hooks.emit('stealWin', guild.id, m);
    const prime = require('../features/collectif').claimBounty(guild.id, h.target, h.crew);
    text = `💰💰 **COUP RÉUSSI !** (${Math.round(chance * 100)} %)\nLa bande dépouille <@${h.target}> de ${money(part * n)} : ${money(part)} chacun pour ${h.crew.map((u) => `<@${u}>`).join(' ')} 😈${refund ? `\n🛡️ <@${h.target}> était assuré : l'assurance lui rembourse ${money(refund)}.` : ''}${prime ? `\n🎯 Et la prime sur sa tête (${money(prime)}) est partagée !` : ''}`;
    color = cfg.COLOR_OK;
  } else {
    let total = 0;
    for (const m of h.crew) {
      const u = db.user(guild.id, m);
      const fine = Math.min(GANG.FINE_MAX, Math.floor(u.coins * GANG.FINE));
      u.coins -= fine; total += fine;
    }
    v.coins += total;
    text = `🚓 **LA BANDE SE FAIT SERRER !** (${Math.round(chance * 100)} %)${h.defended ? ' 🛡️' : ''}\n${h.crew.map((u) => `<@${u}>`).join(' ')} paient ${money(total)} d'amendes à <@${h.target}> 😂`;
    color = cfg.COLOR_ERR;
  }
  db.save();
  await msg?.edit({ embeds: [embed(text, color).setTitle('🥷 Vol en bande')], components: [], allowedMentions: { users: [] } }).catch(() => {});
}

// ---------- 📈 Bourse des potes ----------
const STOCK = { FEE: 0.05, MAX: 1000 };
// Prix = 50 + XP des 7 derniers jours ÷ 20 (les vieux jours sont ignorés même si le pote ne revient pas : son action redescend)
const stockPrice = (u) => 50 + Math.floor(Object.entries(u.days || {}).filter(([d]) => Date.now() - Date.parse(d) <= 7 * 86_400_000).reduce((s, [, x]) => s + x, 0) / 20);

// ---------- 📊 Investissement ----------
// Plus on laisse longtemps, plus ça peut monter haut :
//   • dès 7 jours : on peut récupérer
//   • chaque jour en plus : +2 % sur le résultat (jusqu'à +60 %, atteint à 37 jours)
//   • dès 14 jours : ×5 devient possible • dès 30 jours : ×10 devient possible
const INVEST = { DAYS: 7, MIN: 100, MAX: 100000, BONUS_PER_DAY: 0.02, BONUS_MAX_DAYS: 30, NOTIFY: [7, 14, 30] };
const investDays = (inv) => Math.floor((Date.now() - (inv.at || inv.until - INVEST.DAYS * DAY)) / DAY);
const investBonus = (days) => 1 + INVEST.BONUS_PER_DAY * Math.min(INVEST.BONUS_MAX_DAYS, Math.max(0, days - INVEST.DAYS));
function investTable(days) {
  const t = [[30, 0.5, '📉 Krach…'], [35, 1, '😐 Ni gagné ni perdu'], [25, 1.5, '📈 Belle affaire'], [8, 2, '🚀 Gros coup'], [2, 3, '💎 Le coup du siècle']];
  if (days >= 14) { t[0][0] -= 3; t.push([3, 5, '🌋 Énorme !']); }
  if (days >= 30) { t[0][0] -= 2; t.push([2, 10, '🌌 LE JACKPOT ×10 !!!']); }
  return t;
}
const tableText = (days) => investTable(days).map(([w, m]) => `×${String(m).replace('.', ',')} (${w} %)`).join(' • ');
function investStatus(u) {
  const days = investDays(u.invest);
  const b = investBonus(days);
  const next = days < 7 ? `Récupérable <t:${Math.floor(u.invest.until / 1000)}:R>` : days < 14 ? `🌋 ×5 débloqué dans ${14 - days} jour(s)` : days < 30 ? `🌌 ×10 débloqué dans ${30 - days} jour(s)` : days < 37 ? `Bonus max dans ${37 - days} jour(s)` : 'Tout est au max 🔥';
  return `💰 Placé : ${money(u.invest.amount)} depuis **${days} jour(s)**\n` +
    `🎲 Tirage actuel : ${tableText(days)}\n` +
    `➕ Bonus de patience : **+${Math.round((b - 1) * 100)} %** sur le résultat\n` +
    `⏭️ ${next}`;
}

// ---------- 🚀 La fusée ----------
// Le multiplicateur monte (×1,00 → ×2 → ×10…) et la fusée explose à un moment au hasard.
// Encaisse avant l'explosion ! Option auto : encaisse tout seul à la valeur choisie.
// Fusée « juste milieu » : en moyenne on récupère 88 % de sa mise.
// ×2 atteint un peu moins d'1 fois sur 2, ×10 environ 1 fois sur 11, 12 % explosent tout de suite.
const ROCKET = { RATE: 0.08, EDGE: 0.12, MAX: 100, TICK: 1500 };
function rocketCrash() {
  return Math.min(ROCKET.MAX, Math.max(1, Math.floor((100 * (1 - ROCKET.EDGE)) / (1 - Math.random())) / 100));
}
const rocketStore = (gid) => { const g = db.guild(gid); g.rockets ??= {}; for (const [k, r] of Object.entries(g.rockets)) if (r.done && Date.now() - r.start > 3600_000) delete g.rockets[k]; return g.rockets; };
const multAt = (r, now) => Math.floor(100 * Math.exp((ROCKET.RATE * (now - r.start)) / 1000)) / 100;
const timeOf = (r, m) => r.start + (Math.log(m) / ROCKET.RATE) * 1000;
const x = (m) => `×${m.toFixed(2).replace('.', ',')}`;
function rocketView(r, now, end) {
  const m = end ? end.m : Math.min(multAt(r, now), r.crash);
  const lvl = Math.max(0, Math.min(12, Math.round((Math.log(m) / Math.log(20)) * 12)));
  const sky = '▫️'.repeat(12 - lvl) + (end?.type === 'crash' ? '💥' : '🚀') + '🔥'.repeat(Math.min(3, lvl ? 1 + Math.floor(lvl / 5) : 0));
  let text, color = 0x3498db;
  if (!end) {
    text = `## ${x(m)}\n${sky}\n\nMise : ${money(r.mise)} • Si tu encaisses maintenant : **${fmt(Math.floor(r.mise * m))}** ${cfg.CURRENCY}` + (r.auto ? `\n🤖 Encaissement auto à ${x(r.auto)}` : '');
  } else if (end.type === 'cash') {
    text = `## ✅ Encaissé à ${x(end.m)} !\n${sky}\n\n<@${r.user}> gagne ${money(Math.floor(r.mise * end.m))} (mise ${money(r.mise)})\n💥 La fusée a explosé à ${x(r.crash)}`;
    color = cfg.COLOR_OK;
  } else {
    text = `## 💥 BOOM à ${x(r.crash)}\n${sky}\n\n<@${r.user}> perd ${money(r.mise)}… fallait encaisser !`;
    color = cfg.COLOR_ERR;
  }
  return { embeds: [embed(text, color).setTitle('🚀 La fusée')], components: end ? [] : [new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId(`fusee:cash:${r.id}`).setLabel('ENCAISSER').setEmoji('💰').setStyle(ButtonStyle.Success))], allowedMentions: { users: [] } };
}
// Règle la partie si elle est finie (encaissement auto atteint, ou explosion). Renvoie la fin ou null.
function rocketSettle(gid, r, now, cashAt) {
  if (r.done) return null;
  const crashT = timeOf(r, r.crash);
  let end = null;
  if (r.auto && r.auto <= r.crash && now >= timeOf(r, r.auto)) end = { type: 'cash', m: r.auto };
  else if (cashAt && now < crashT) end = { type: 'cash', m: Math.min(multAt(r, now), r.crash) };
  else if (now >= crashT) end = { type: 'crash', m: r.crash };
  if (!end) return null;
  r.done = true;
  if (end.type === 'cash') db.user(gid, r.user).coins += Math.floor(r.mise * end.m);
  db.save();
  return end;
}
async function rocketEdit(guild, r, payload) {
  const ch = guild.channels.cache.get(r.channelId);
  const msg = ch && (await ch.messages.fetch(r.messageId).catch(() => null));
  if (msg) await msg.edit(payload).catch(() => {});
}
function rocketLoop(guild, r) {
  Object.defineProperty(r, 'looping', { value: true, enumerable: false }); // pas sauvegardé
  const timer = setInterval(async () => {
    if (r.done) return clearInterval(timer);
    const now = Date.now();
    const end = rocketSettle(guild.id, r, now);
    if (end) { clearInterval(timer); return rocketEdit(guild, r, rocketView(r, now, end)); }
    rocketEdit(guild, r, rocketView(r, now));
  }, ROCKET.TICK);
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('fusee').setDescription('🚀 La fusée : le gain monte… encaisse avant qu\'elle explose !')
      .addIntegerOption((o) => o.setName('mise').setDescription('Ta mise').setRequired(true).setMinValue(10))
      .addNumberOption((o) => o.setName('auto').setDescription('Encaisser tout seul à ce multiplicateur (ex. 2 = ×2)').setMinValue(1.01).setMaxValue(ROCKET.MAX)),
    async execute(i) {
      const mise = i.options.getInteger('mise');
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < mise) return broke(i, mise, u.coins);
      const store = rocketStore(i.guild.id);
      if (Object.values(store).some((r) => r.user === i.user.id && !r.done)) return i.reply({ embeds: [err('Tu as déjà une fusée en vol 🚀')], flags: MessageFlags.Ephemeral });
      u.coins -= mise;
      const crash = rocketCrash();
      const auto = i.options.getNumber('auto');
      const r = { id: id6(), user: i.user.id, mise, start: Date.now() + 1500, crash, auto: auto ? Math.floor(auto * 100) / 100 : null, channelId: i.channel.id, done: false };
      store[r.id] = r;
      db.save();
      await i.reply(rocketView(r, r.start));
      r.messageId = (await i.fetchReply()).id;
      db.save();
      rocketLoop(i.guild, r);
    },
  },
  {
    data: new SlashCommandBuilder().setName('coffre').setDescription(`🧰 Coffre mystère à ${CHEST.PRICE} pièces : 1 chance sur 100 de gagner ×50 !`),
    execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      const left = cooldownLeft(u.lastChest || 0, CHEST.CD);
      if (left) return i.reply({ embeds: [err(`Prochain coffre dans ${left}.`)], flags: MessageFlags.Ephemeral });
      if (u.coins < CHEST.PRICE) return broke(i, CHEST.PRICE, u.coins);
      u.lastChest = Date.now();
      const [, a, b, label] = weighted(CHEST_TABLE);
      const base = rand(a, b);
      const gain = base * crazy(i.guild.id);
      u.coins += gain - CHEST.PRICE;
      db.save();
      hooks.emit('chest', i.guild.id, i.user.id);
      if (base >= CHEST.PRICE * 50) hooks.emit('chestJackpot', i.guild.id, i.user.id);
      if (gain > CHEST.PRICE) hooks.emit('casinoWin', i.guild.id, i.user.id);
      i.site?.({ gain, base, prix: CHEST.PRICE, jackpot: base >= CHEST.PRICE * 50 }); // joué depuis le site (passione/jouer.js)
      i.reply({ embeds: [embed(`${label}\n\nTu ouvres le coffre… **+${fmt(gain)}** ${cfg.CURRENCY}${crazyTag(i.guild.id)}\nSolde : ${money(u.coins)}`, gain >= CHEST.PRICE * 50 ? cfg.COLOR_GOLD : gain > CHEST.PRICE ? cfg.COLOR_OK : cfg.COLOR).setTitle('🧰 Coffre mystère')] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('gratter').setDescription(`🎟️ Ticket à gratter à ${SCRATCH.PRICE} pièces (jusqu'à 20 000 à gagner)`),
    async execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      const left = cooldownLeft(u.lastScratch || 0, SCRATCH.CD);
      if (left) return i.reply({ embeds: [err(`Prochain ticket dans ${left}.`)], flags: MessageFlags.Ephemeral });
      if (u.coins < SCRATCH.PRICE) return broke(i, SCRATCH.PRICE, u.coins);
      u.lastScratch = Date.now();
      const s = { ...makeGrid(), revealed: Array(9).fill(false), user: i.user.id, done: false, at: Date.now() };
      s.prize *= crazy(i.guild.id);
      hooks.emit('scratch', i.guild.id, i.user.id);
      if (s.prize > SCRATCH.PRICE) hooks.emit('casinoWin', i.guild.id, i.user.id);
      if (s.prize >= 20000) hooks.emit('scratchJackpot', i.guild.id, i.user.id);
      u.coins += s.prize - SCRATCH.PRICE; // payé tout de suite (rien n'est perdu si le bot redémarre)
      db.save();
      if (i.site) return i.site({ grille: s.grid, gain: s.prize, sym: s.sym || null, prix: SCRATCH.PRICE }); // joué depuis le site : on gratte à l'écran
      const id = id6();
      scratchStore(i.guild.id)[id] = s;
      db.save();
      await i.reply({ embeds: [scratchEmbed(s, i.user)], components: scratchRows(id, s) });
    },
  },
  {
    data: new SlashCommandBuilder().setName('roue').setDescription('🎡 Roue de la fortune gratuite, une fois par jour (méga lot : 10 000 pièces)'),
    execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      const today = parisDay();
      if (u.lastWheel === today) return i.reply({ embeds: [err('Tu as déjà tourné la roue aujourd\'hui. Reviens demain 🎡')], flags: MessageFlags.Ephemeral });
      u.lastWheel = today;
      const [, base, label] = weighted(WHEEL);
      const gain = base * crazy(i.guild.id);
      u.coins += gain;
      db.save();
      hooks.emit('wheel', i.guild.id, i.user.id);
      if (base >= 10000) hooks.emit('wheelMega', i.guild.id, i.user.id);
      i.site?.({ gain, base });
      i.reply({ embeds: [embed(`🎡 La roue tourne… tourne… et s'arrête sur…\n\n${label} **+${fmt(gain)}** ${cfg.CURRENCY}${crazyTag(i.guild.id)}\nSolde : ${money(u.coins)}`, gain >= 2000 ? cfg.COLOR_GOLD : cfg.COLOR).setTitle('🎡 Roue de la fortune')] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('pari').setDescription('🤝 Parie des pièces contre un pote sur n\'importe quoi')
      .addUserOption((o) => o.setName('contre').setDescription('Ton adversaire').setRequired(true))
      .addIntegerOption((o) => o.setName('mise').setDescription('Combien chacun met').setRequired(true).setMinValue(10))
      .addStringOption((o) => o.setName('sujet').setDescription('Sur quoi ? ex. « Riri perd sa ranked »').setRequired(true).setMaxLength(200)),
    async execute(i) {
      const target = i.options.getMember('contre');
      const mise = i.options.getInteger('mise');
      if (!target || target.user.bot || target.id === i.user.id) return i.reply({ embeds: [err('Choisis un vrai pote (pas toi, pas un bot).')], flags: MessageFlags.Ephemeral });
      const u = db.user(i.guild.id, i.user.id);
      if (u.coins < mise) return broke(i, mise, u.coins);
      const g = db.guild(i.guild.id);
      g.bets ??= {};
      const id = id6();
      g.bets[id] = { a: i.user.id, b: target.id, mise, sujet: i.options.getString('sujet'), accepted: false, votes: {}, at: Date.now() };
      db.save();
      await i.reply({ content: `${target}`, embeds: [embed(betText(g.bets[id])).setTitle('🤝 Pari')], components: betRow(id, g.bets[id], i.guild), allowedMentions: { users: [target.id] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('braquage').setDescription('🏦 Braquage en équipe (2 à 5) : réussi = mise ×2 pour tous, raté = tout le monde perd')
      .addIntegerOption((o) => o.setName('mise').setDescription('Mise de chaque braqueur').setRequired(true).setMinValue(50)),
    async execute(i) {
      const mise = i.options.getInteger('mise');
      const u = db.user(i.guild.id, i.user.id);
      if (payFromBank(i.guild.id, i.user.id, mise) < 0) return i.reply({ embeds: [err(`Il te faut ${money(mise)} : tu as ${money(u.coins)} sur toi et ${money(u.bank || 0)} en banque.`)], flags: MessageFlags.Ephemeral });
      const id = id6();
      const h = { boss: i.user.id, mise, crew: [i.user.id], until: Date.now() + HEIST.WAIT, channelId: i.channel.id, done: false };
      heistStore(i.guild.id)[id] = h;
      await i.reply({ embeds: [embed(heistText(h, i.guild.id), 0x2c3e50).setTitle('🏦 Braquage')], components: heistRow(id), allowedMentions: { users: [] } });
      h.messageId = (await i.fetchReply()).id;
      db.save();
    },
  },
  {
    data: new SlashCommandBuilder().setName('volbande').setDescription('🥷 Vol en bande organisée : plus vous êtes nombreux, plus ça passe et plus vous volez')
      .addUserOption((o) => o.setName('cible').setDescription('La victime').setRequired(true)),
    async execute(i) {
      const t = i.options.getUser('cible');
      if (t.bot || t.id === i.user.id) return i.reply({ embeds: [err('Choisis une vraie cible.')], flags: MessageFlags.Ephemeral });
      const gid = i.guild.id, me = db.user(gid, i.user.id), v = db.user(gid, t.id);
      const myCd = cooldownLeft(me.lastGang || 0, GANG.MEMBER_CD);
      if (myCd) return i.reply({ embeds: [err(`Fais-toi oublier encore ${myCd} 🚓`)], flags: MessageFlags.Ephemeral });
      const tCd = cooldownLeft(v.lastGangTarget || 0, GANG.TARGET_CD);
      if (tCd) return i.reply({ embeds: [err(`${t} s'est déjà fait dépouiller récemment. Laisse-le respirer encore ${tCd}.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      if (v.coins < GANG.MIN_TARGET) return i.reply({ embeds: [err(`${t} a moins de ${fmt(GANG.MIN_TARGET)} pièces sur lui, ça ne vaut pas le coup.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      const store = gangStore(gid);
      if (Object.values(store).some((h) => h.target === t.id)) return i.reply({ embeds: [err('Une bande est déjà sur lui !')], flags: MessageFlags.Ephemeral });
      const id = id6();
      const h = { boss: i.user.id, target: t.id, crew: [i.user.id], until: Date.now() + GANG.WAIT, channelId: i.channel.id, defended: false, done: false };
      store[id] = h;
      await i.reply({ content: `${t}`, embeds: [embed(gangText(gid, h), 0x2c3e50).setTitle('🥷 Vol en bande organisée')], components: gangRow(id), allowedMentions: { users: [t.id] } });
      h.messageId = (await i.fetchReply()).id;
      db.save();
    },
  },
  {
    data: new SlashCommandBuilder().setName('annulervol').setDescription('↩️ (Admin) Annuler le dernier vol en bande subi par quelqu\'un : la bande rend l\'argent')
      .addUserOption((o) => o.setName('victime').setDescription('La victime').setRequired(true))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    execute(i) {
      if (!isAdmin(i.member)) return i.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const t = i.options.getUser('victime');
      const g = db.guild(i.guild.id);
      const last = g.lastGangs?.[t.id];
      if (!last) return i.reply({ embeds: [err(`Aucun vol en bande récent contre ${t}.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      let back = 0;
      for (const m of last.crew) {
        const u = db.user(i.guild.id, m);
        const take = Math.min(u.coins, last.part);
        u.coins -= take; back += take;
      }
      // si un voleur a déjà tout dépensé, le serveur complète
      const missing = last.part * last.crew.length - back;
      db.user(i.guild.id, t.id).coins += back + missing;
      delete g.lastGangs[t.id];
      db.save();
      i.reply({ embeds: [ok(`↩️ Vol annulé : ${t} récupère ${money(back + missing)}. ${last.crew.map((u) => `<@${u}>`).join(' ')} rendent ${money(last.part)} chacun${missing ? ` (le serveur complète ${money(missing)} déjà dépensés)` : ''}.`)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('bourse').setDescription('📈 La bourse des potes : achète l\'action d\'un pote, revends quand il est actif')
      .addSubcommand((s) => s.setName('voir').setDescription('Les cours des actions'))
      .addSubcommand((s) => s.setName('acheter').setDescription('Acheter des actions d\'un pote')
        .addUserOption((o) => o.setName('membre').setDescription('Le pote').setRequired(true))
        .addIntegerOption((o) => o.setName('nombre').setDescription('Combien d\'actions').setRequired(true).setMinValue(1).setMaxValue(STOCK.MAX)))
      .addSubcommand((s) => s.setName('vendre').setDescription(`Vendre des actions (frais ${STOCK.FEE * 100} %)`)
        .addUserOption((o) => o.setName('membre').setDescription('Le pote').setRequired(true))
        .addIntegerOption((o) => o.setName('nombre').setDescription('Combien d\'actions').setRequired(true).setMinValue(1)))
      .addSubcommand((s) => s.setName('portefeuille').setDescription('Tes actions et tes gains')),
    execute(i) {
      const sub = i.options.getSubcommand();
      const gid = i.guild.id;
      const me = db.user(gid, i.user.id);
      me.shares ??= {};
      if (sub === 'voir') {
        const list = Object.entries(db.guild(gid).users).filter(([, u]) => u.xp > 0).map(([id, u]) => [id, stockPrice(u)]).sort((a, b) => b[1] - a[1]).slice(0, 15);
        return i.reply({ embeds: [embed(
          `Le prix d'une action = 50 + l'XP du pote sur 7 jours ÷ 20. Plus il est actif, plus ça monte 📈\n\n` +
            (list.map(([id, p], k) => `${k + 1}. <@${id}> — ${money(p)}`).join('\n') || '*personne*'),
          cfg.COLOR
        ).setTitle('📈 Bourse des potes')], allowedMentions: { users: [] } });
      }
      if (sub === 'portefeuille') {
        const lines = Object.entries(me.shares).filter(([, s]) => s.n > 0).map(([id, s]) => {
          const p = stockPrice(db.user(gid, id));
          const val = p * s.n, pl = val - s.cost;
          return `<@${id}> : ${s.n} action(s) × ${fmt(p)} = ${money(val)} (${pl >= 0 ? '📈 +' : '📉 '}${fmt(pl)})`;
        });
        return i.reply({ embeds: [embed(lines.join('\n') || 'Tu n\'as aucune action. `/bourse acheter`', cfg.COLOR).setTitle('💼 Ton portefeuille')], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } });
      }
      const target = i.options.getUser('membre');
      const n = i.options.getInteger('nombre');
      if (target.bot || target.id === i.user.id) return i.reply({ embeds: [err('Tu ne peux pas acheter tes propres actions (ni celles d\'un bot) 😏')], flags: MessageFlags.Ephemeral });
      const price = stockPrice(db.user(gid, target.id));
      const s = (me.shares[target.id] ??= { n: 0, cost: 0 });
      if (sub === 'acheter') {
        if (s.n + n > STOCK.MAX) return i.reply({ embeds: [err(`Maximum ${STOCK.MAX} actions par pote.`)], flags: MessageFlags.Ephemeral });
        if (me.coins < price * n) return broke(i, price * n, me.coins);
        me.coins -= price * n;
        s.n += n;
        s.cost += price * n;
        db.save();
        return i.reply({ embeds: [ok(`📈 Tu achètes **${n}** action(s) de ${target} à ${money(price)} → ${money(price * n)}`)], allowedMentions: { users: [] } });
      }
      if (s.n < n) return i.reply({ embeds: [err(`Tu n'as que ${s.n} action(s) de ${target}.`)], flags: MessageFlags.Ephemeral });
      const gross = price * n, net = Math.floor(gross * (1 - STOCK.FEE));
      const costPart = Math.round((s.cost * n) / s.n);
      s.cost -= costPart;
      s.n -= n;
      me.coins += net;
      db.save();
      const pl = net - costPart;
      i.reply({ embeds: [ok(`💸 Tu vends **${n}** action(s) de ${target} à ${money(price)} → ${money(net)} après frais (${pl >= 0 ? '📈 +' : '📉 '}${fmt(pl)})`)], allowedMentions: { users: [] } });
    },
  },
  {
    data: new SlashCommandBuilder().setName('investir').setDescription('📊 Place des pièces au moins 7 jours : plus tu attends, plus ça peut monter (jusqu\'à ×10)')
      .addSubcommand((s) => s.setName('placer').setDescription('Placer des pièces')
        .addIntegerOption((o) => o.setName('montant').setDescription('Combien').setRequired(true).setMinValue(INVEST.MIN).setMaxValue(INVEST.MAX)))
      .addSubcommand((s) => s.setName('voir').setDescription('Où en est ton placement (plus tu attends, plus ça peut monter)'))
      .addSubcommand((s) => s.setName('recuperer').setDescription('Récupérer ton placement (dès 7 jours)')),
    execute(i) {
      const u = db.user(i.guild.id, i.user.id);
      if (i.options.getSubcommand() === 'placer') {
        if (u.invest) return i.reply({ embeds: [err(`Tu as déjà ${money(u.invest.amount)} placés, disponibles <t:${Math.floor(u.invest.until / 1000)}:R>.`)], flags: MessageFlags.Ephemeral });
        const amount = i.options.getInteger('montant');
        if (u.coins < amount) return broke(i, amount, u.coins);
        u.coins -= amount;
        u.invest = { amount, at: Date.now(), until: Date.now() + INVEST.DAYS * DAY, notified: [] };
        db.save();
        return i.reply({ embeds: [ok(`📊 ${money(amount)} placés ! Récupérables <t:${Math.floor(u.invest.until / 1000)}:R>.\n\n` +
          `⏳ **Plus tu attends, plus ça peut monter :**\n• dès 7 jours : ×0,5 à ×3\n• chaque jour en plus : **+2 %** sur le résultat (jusqu'à +60 %)\n• dès 14 jours : 🌋 **×5** possible\n• dès 30 jours : 🌌 **×10** possible\n\n📬 Je t'envoie un MP à 7, 14 et 30 jours.`)] });
      }
      if (!u.invest) return i.reply({ embeds: [err('Tu n\'as rien placé. `/investir placer`')], flags: MessageFlags.Ephemeral });
      if (i.options.getSubcommand() === 'voir') return i.reply({ embeds: [embed(investStatus(u), cfg.COLOR).setTitle('📊 Ton placement')], flags: MessageFlags.Ephemeral });
      if (Date.now() < u.invest.until) return i.reply({ embeds: [err(`Encore un peu de patience : disponible <t:${Math.floor(u.invest.until / 1000)}:R>.`)], flags: MessageFlags.Ephemeral });
      const days = investDays(u.invest);
      const [, mult, label] = weighted(investTable(days));
      const bonus = investBonus(days);
      const back = Math.floor(u.invest.amount * mult * bonus);
      const placed = u.invest.amount;
      u.coins += back;
      u.invest = null;
      db.save();
      const big = mult * bonus >= 3;
      i.reply({ embeds: [embed(`${label} **×${String(mult).replace('.', ',')}**${bonus > 1 ? ` + bonus de patience **+${Math.round((bonus - 1) * 100)} %** (${days} jours)` : ''}\nTu avais placé ${money(placed)}, tu récupères ${money(back)} !\nSolde : ${money(u.coins)}`, mult * bonus > 1 ? cfg.COLOR_GOLD : cfg.COLOR_ERR).setTitle(big ? '📊 Investissement 🔥' : '📊 Investissement')] });
    },
  },
  {
    data: new SlashCommandBuilder().setName('attaquer').setDescription('⚔️ Tape le boss du serveur (quand il y en a un)'),
    execute: (i) => events.attack(i),
  },
  {
    data: new SlashCommandBuilder().setName('evenement').setDescription('⚡ (Admin) Lancer un événement tout de suite')
      .addStringOption((o) => o.setName('type').setDescription('Lequel').setRequired(true).addChoices(
        { name: '💰 Drop de pièces', value: 'drop' }, { name: '🌧️ Pluie en vocal', value: 'pluie' },
        { name: '👹 Boss', value: 'boss' }, { name: '🧠 Question éclair', value: 'question' },
        { name: '🎴 Devine le perso', value: 'devine' }, { name: '⚡ Heure folle (casino ×2)', value: 'folle' }))
      .addIntegerOption((o) => o.setName('montant').setDescription('Combien (drop, question : le gain • boss : le butin total • pluie : par personne)').setMinValue(100).setMaxValue(10_000_000))
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
    async execute(i) {
      if (!isAdmin(i.member)) return i.reply({ embeds: [err('Réservé aux admins.')], flags: MessageFlags.Ephemeral });
      const type = i.options.getString('type');
      const run = { drop: events.startDrop, pluie: events.startRain, boss: events.startBoss, question: events.startQuestion, devine: events.startGuess, folle: (g, n) => events.startCrazy(g, n && n <= 600 ? n : undefined) }[type];
      await i.deferReply({ flags: MessageFlags.Ephemeral });
      const amount = i.options.getInteger('montant') ?? undefined;
      const res = await run(i.guild, amount);
      i.editReply({ embeds: [res ? ok('Lancé ! 🚀') : err(type === 'pluie' ? 'Personne en vocal.' : 'Impossible (déjà en cours, ou aucun salon trouvé : `/config salon`).')] });
    },
  },
];

// Toutes les 15 s : lance les braquages dont le temps d'attente est écoulé
module.exports._rocketCrash = rocketCrash;
module.exports.tick = async (client) => {
  for (const guild of homeGuilds(client)) {
    for (const [id, h] of Object.entries(heistStore(guild.id))) if (Date.now() >= h.until) await runHeist(guild, id).catch(() => {});
    for (const [id, h] of Object.entries(gangStore(guild.id))) if (Date.now() >= h.until) await runGang(guild, id).catch(() => {});
    // Fusées en vol après un redémarrage du bot (leur animation s'est arrêtée)
    for (const r of Object.values(rocketStore(guild.id))) {
      if (r.done || r.looping) continue;
      const end = rocketSettle(guild.id, r, Date.now());
      if (end) await rocketEdit(guild, r, rocketView(r, Date.now(), end));
    }
    // 📬 MP quand un placement atteint 7, 14 ou 30 jours
    for (const [uid, u] of Object.entries(db.guild(guild.id).users)) {
      if (!u.invest) continue;
      const days = investDays(u.invest);
      u.invest.notified ??= [];
      const step = INVEST.NOTIFY.filter((d) => days >= d && !u.invest.notified.includes(d)).pop();
      if (!step) continue;
      for (const d of INVEST.NOTIFY) if (d <= days && !u.invest.notified.includes(d)) u.invest.notified.push(d);
      db.save();
      const msg = step === 7 ? `📊 Ton placement de ${fmt(u.invest.amount)} pièces sur **${guild.name}** est prêt ! \`/investir recuperer\` maintenant… ou attends : chaque jour en plus = +2 %, et ×5 possible dès 14 jours 🌋`
        : step === 14 ? `🌋 Ton placement sur **${guild.name}** a 14 jours : le **×5** est débloqué ! Récupère-le, ou tiens jusqu'à 30 jours pour le ×10 🌌`
        : `🌌 Ton placement sur **${guild.name}** a 30 jours : le **×10** est débloqué ! \`/investir recuperer\``;
      client.users.fetch(uid).then((usr) => usr.send(msg)).catch(() => {});
    }
  }
};

module.exports.buttons = {
  ...events.buttons,
  async fusee(i, [, id]) {
    const r = rocketStore(i.guild.id)[id];
    if (!r) return i.reply({ content: 'Cette fusée n\'existe plus.', flags: MessageFlags.Ephemeral });
    if (i.user.id !== r.user) return i.reply({ content: 'Ce n\'est pas ta fusée 🚀', flags: MessageFlags.Ephemeral });
    const now = Date.now();
    if (r.done) return i.reply({ content: 'Trop tard, la partie est finie !', flags: MessageFlags.Ephemeral });
    if (now < r.start) return i.reply({ content: 'Attends le décollage 😅', flags: MessageFlags.Ephemeral });
    const end = rocketSettle(i.guild.id, r, now, true);
    await i.update(rocketView(r, now, end || { type: 'crash', m: r.crash }));
  },
  async grat(i, [id, k]) {
    const store = scratchStore(i.guild.id);
    const s = store[id];
    if (!s) return i.reply({ content: 'Ce ticket a expiré (plus de 24 h). Ton gain avait déjà été crédité à l\'achat.', flags: MessageFlags.Ephemeral });
    if (i.user.id !== s.user) return i.reply({ content: 'Ce n\'est pas ton ticket 😉', flags: MessageFlags.Ephemeral });
    if (k === 'all') s.revealed.fill(true); else s.revealed[+k] = true;
    if (s.revealed.every(Boolean)) { s.done = true; delete store[id]; }
    db.save();
    await i.update({ embeds: [scratchEmbed(s, i.user)], components: scratchRows(id, s), allowedMentions: { users: [] } });
  },
  async pari(i, [action, id, who]) {
    const g = db.guild(i.guild.id);
    const bet = g.bets?.[id];
    if (!bet) return i.reply({ content: 'Ce pari n\'existe plus.', flags: MessageFlags.Ephemeral });
    const done = async (text, color) => { delete g.bets[id]; db.save(); await i.update({ embeds: [embed(text, color).setTitle('🤝 Pari')], components: [], allowedMentions: { users: [] } }); };
    if (action === 'refuse') {
      if (i.user.id !== bet.b && i.user.id !== bet.a) return i.reply({ content: 'Ce pari ne te concerne pas.', flags: MessageFlags.Ephemeral });
      return done(`❌ Pari refusé ou retiré : « ${bet.sujet} »`, 0x95a5a6);
    }
    if (action === 'accept') {
      if (i.user.id !== bet.b) return i.reply({ content: 'Seul l\'adversaire peut accepter.', flags: MessageFlags.Ephemeral });
      const ua = db.user(i.guild.id, bet.a), ub = db.user(i.guild.id, bet.b);
      if (ub.coins < bet.mise) return broke(i, bet.mise, ub.coins);
      if (ua.coins < bet.mise) return i.reply({ content: `<@${bet.a}> n'a plus assez de pièces.`, flags: MessageFlags.Ephemeral });
      ua.coins -= bet.mise; ub.coins -= bet.mise; // les mises sont bloquées
      bet.accepted = true;
      db.save();
      return i.update({ content: '', embeds: [embed(betText(bet)).setTitle('🤝 Pari en cours')], components: betRow(id, bet, i.guild), allowedMentions: { users: [] } });
    }
    // Vote du gagnant
    const admin = isAdmin(i.member);
    if (i.user.id !== bet.a && i.user.id !== bet.b && !admin) return i.reply({ content: 'Seuls les deux parieurs (ou un admin) votent.', flags: MessageFlags.Ephemeral });
    const choice = who === 'cancel' ? 'cancel' : who === 'a' ? bet.a : bet.b;
    bet.votes[i.user.id] = choice;
    const agreed = bet.votes[bet.a] && bet.votes[bet.a] === bet.votes[bet.b];
    const adminCall = admin && i.user.id !== bet.a && i.user.id !== bet.b;
    if (agreed || adminCall) {
      if (choice === 'cancel') {
        db.user(i.guild.id, bet.a).coins += bet.mise; db.user(i.guild.id, bet.b).coins += bet.mise;
        return done(`↩️ Pari annulé, chacun récupère ${money(bet.mise)}.\n> ${bet.sujet}`, 0x95a5a6);
      }
      db.user(i.guild.id, choice).coins += bet.mise * 2;
      return done(`🏆 <@${choice}> gagne le pari et empoche ${money(bet.mise * 2)} !\n> ${bet.sujet}${adminCall ? `\n*(tranché par ${i.member.displayName})*` : ''}`, cfg.COLOR_GOLD);
    }
    db.save();
    i.reply({ content: `🗳️ Vote enregistré. ${bet.votes[bet.a] && bet.votes[bet.b] ? 'Vous n\'êtes pas d\'accord : un admin peut trancher.' : 'On attend l\'autre parieur.'}`, flags: MessageFlags.Ephemeral });
  },
  async gang(i, [action, id]) {
    const gid = i.guild.id;
    const h = gangStore(gid)[id];
    if (!h || h.done) return i.reply({ content: 'Ce coup est terminé.', flags: MessageFlags.Ephemeral });
    if (action === 'def') {
      if (i.user.id !== h.target) return i.reply({ content: 'Seule la cible peut se défendre 🛡️', flags: MessageFlags.Ephemeral });
      if (h.defended) return i.reply({ content: 'Tu te défends déjà !', flags: MessageFlags.Ephemeral });
      h.defended = true;
      db.save();
      return i.update({ embeds: [embed(gangText(gid, h), 0x2c3e50).setTitle('🥷 Vol en bande organisée')], components: gangRow(id), allowedMentions: { users: [] } });
    }
    if (i.user.id === h.target) return i.reply({ content: 'Tu ne vas pas te voler toi-même 😅 Clique sur 🛡️ !', flags: MessageFlags.Ephemeral });
    if (action === 'join') {
      if (h.crew.includes(i.user.id)) return i.reply({ content: 'Tu es déjà dans la bande 🥷', flags: MessageFlags.Ephemeral });
      if (h.crew.length >= GANG.MAX) return i.reply({ content: 'La bande est complète.', flags: MessageFlags.Ephemeral });
      const cd = cooldownLeft(db.user(gid, i.user.id).lastGang || 0, GANG.MEMBER_CD);
      if (cd) return i.reply({ content: `Fais-toi oublier encore ${cd} 🚓`, flags: MessageFlags.Ephemeral });
      h.crew.push(i.user.id);
      db.save();
      await i.deferUpdate();
      await i.message.edit({ embeds: [embed(gangText(gid, h), 0x2c3e50).setTitle('🥷 Vol en bande organisée')], components: gangRow(id), allowedMentions: { users: [] } }).catch(() => {});
      await i.followUp({ content: `🥷 Tu es dans la bande ! (${h.crew.length}/${GANG.MAX})`, flags: MessageFlags.Ephemeral }).catch(() => {});
      if (h.crew.length >= GANG.MAX) runGang(i.guild, id).catch(() => {});
      return;
    }
    if (i.user.id !== h.boss) return i.reply({ content: 'Seul le chef lance l\'attaque.', flags: MessageFlags.Ephemeral });
    if (h.crew.length < GANG.MIN) return i.reply({ content: `Il faut au moins ${GANG.MIN} membres.`, flags: MessageFlags.Ephemeral });
    await i.deferUpdate();
    runGang(i.guild, id).catch(() => {});
  },
  async braq(i, [action, id]) {
    const h = heistStore(i.guild.id)[id];
    if (!h || h.done) return i.reply({ content: 'Ce braquage est terminé (ou le bot a redémarré entre-temps). Relance-le avec `/braquage` 🙏', flags: MessageFlags.Ephemeral });
    if (action === 'join') {
      if (h.crew.includes(i.user.id)) return refuse(i, 'Tu es déjà dans l\'équipe 🔫 (c\'est le chef qui clique sur **Lancer le braquage**)');
      if (h.crew.length >= HEIST.MAX_P) return refuse(i, 'L\'équipe est complète (5 max).');
      const u = db.user(i.guild.id, i.user.id);
      const fromBank = payFromBank(i.guild.id, i.user.id, h.mise);
      if (fromBank < 0) return refuse(i, `Il te faut **${fmt(h.mise)}** pour suivre ce braquage : tu as ${fmt(u.coins)} sur toi et ${fmt(u.bank || 0)} en banque.`);
      h.crew.push(i.user.id);
      db.save();
      // On met à jour le message du braquage en répondant au clic (plus fiable qu'une modification séparée)
      const view = { embeds: [embed(heistText(h, i.guild.id), 0x2c3e50).setTitle('🏦 Braquage')], components: heistRow(id), allowedMentions: { users: [] } };
      await i.update(view).catch(async () => { await i.deferUpdate().catch(() => {}); await i.message?.edit(view).catch(() => {}); });
      if (fromBank) await i.followUp({ content: `🏦 Il te manquait ${money(fromBank)} sur toi : c'est pris dans ta banque.`, flags: MessageFlags.Ephemeral }).catch(() => {});
      const fm = heistMult(i.guild.id, i.user.id);
      await i.followUp({ content: `🔫 Tu es dans l'équipe ! (${h.crew.length}/${HEIST.MAX_P})${fm < HEIST.MULT ? `\n😮‍💨 Tu as déjà braqué dans l'heure : si ça passe, tu repars avec ta mise ${fmtMult(fm)}.` : ''}`, flags: MessageFlags.Ephemeral }).catch(() => {});
      if (h.crew.length >= HEIST.MAX_P) runHeist(i.guild, id).catch(() => {});
      return;
    }
    if (i.user.id !== h.boss) return i.reply({ content: 'Seul le chef du braquage lance l\'opération.', flags: MessageFlags.Ephemeral });
    if (h.crew.length < HEIST.MIN_P) return i.reply({ content: `Il faut au moins ${HEIST.MIN_P} braqueurs.`, flags: MessageFlags.Ephemeral });
    await i.deferUpdate();
    runHeist(i.guild, id).catch(() => {});
  },
};
// Pour /taux : les vrais réglages, pour que les taux affichés suivent toujours le code
module.exports._rates = { CHEST, CHEST_TABLE, stockPrice, SCRATCH, SYMBOLS, WHEEL, HEIST, GANG, ROCKET, heistChance, gangChance, gangSteal, investTable, INVEST };
