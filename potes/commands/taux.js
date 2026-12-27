// 📊 /taux : les vraies chances de chaque jeu, calculées à partir des réglages du bot
const { SlashCommandBuilder, ActionRowBuilder, StringSelectMenuBuilder, MessageFlags } = require('discord.js');
const cfg = require('../config');
const { embed, money } = require('../utils');
const weekly = require('../features/weekly');

const pct = (x) => {
  const v = x * 100;
  if (x > 0 && v < 0.01) return `1 chance sur ${Math.round(1 / x).toLocaleString('fr-FR')}`;
  const s = v >= 10 ? v.toFixed(0) : v >= 1 ? v.toFixed(1) : v.toFixed(2);
  return `${s.replace('.', ',')} %`;
};
const avg = (x) => `×${x.toFixed(2).replace('.', ',')}`;

function casino() {
  const F = require('./fortune')._rates;
  const totW = F.CHEST_TABLE.reduce((s, r) => s + r[0], 0);
  const chestAvg = F.CHEST_TABLE.reduce((s, [w, a, b]) => s + (w / totW) * ((a + b) / 2), 0);
  const chest = F.CHEST_TABLE.map(([w, a, b]) => `${a === b ? money(a) : `${a}–${b}`} → **${pct(w / totW)}**`).join('\n');

  const lose = 1 - F.SYMBOLS.reduce((s, x) => s + x[2], 0);
  const scratchAvg = F.SYMBOLS.reduce((s, x) => s + x[1] * x[2], 0);
  const scratch = F.SYMBOLS.map(([sym, gain, p]) => `${sym}${sym}${sym} ${money(gain)} → **${pct(p)}**`).join('\n') + `\nRien → ${pct(lose)}`;

  const wTot = F.WHEEL.reduce((s, r) => s + r[0], 0);
  const wheelAvg = F.WHEEL.reduce((s, [w, g]) => s + (w / wTot) * g, 0);
  const wheel = F.WHEEL.map(([w, g]) => `${money(g)} → **${pct(w / wTot)}**`).join(' • ');

  const k = 1 - F.ROCKET.EDGE;
  const boomNow = 1 - k / 1.01;
  const rocket = [1.5, 2, 3, 5, 10, 100].map((m) => `×${String(m).replace('.', ',')} → **${pct(Math.min(1, k / m))}**`).join(' • ');

  const sym = ['🍒', '🍋', '🍇', '🔔', '⭐', '💎', '7️⃣'], w = [30, 25, 20, 12, 8, 4, 1], m3 = [3, 4, 5, 8, 12, 25, 77];
  let triple = 0, pair = 0, ev = 0;
  const lines = sym.map((s, i) => { const p = (w[i] / 100) ** 3; triple += p; ev += p * m3[i]; return `${s} ×${m3[i]} → ${pct(p)}`; });
  for (let i = 0; i < 7; i++) { const p = w[i] / 100; pair += 3 * p * p * (1 - p); }
  ev += pair * 1.5;

  return embed(
    `**🧰 Coffre** (${money(F.CHEST.PRICE)}) — tu récupères ${avg(chestAvg / F.CHEST.PRICE)} en moyenne\n${chest}\n\n` +
    `**🎟️ Grattage** (${money(F.SCRATCH.PRICE)}) — ${avg(scratchAvg / F.SCRATCH.PRICE)} en moyenne\n${scratch}\n\n` +
    `**🎡 Roue** (gratuite, 1×/jour) — ${money(Math.round(wheelAvg))} en moyenne\n${wheel}\n\n` +
    `**🚀 Fusée** — ${avg(k)} en moyenne • explose tout de suite : ${pct(boomNow)}\nChances d'atteindre : ${rocket}\n\n` +
    `**🎰 Machine** — ${avg(ev)} en moyenne\nPaire ×1,5 → **${pct(pair)}** • Triple → **${pct(triple)}** • Rien → ${pct(1 - pair - triple)}\n${lines.join(' • ')}\n\n` +
    `**🪙 Pile ou face** 50 % (×2) • **⚔️ Duel** 50 % • **🃏 Blackjack** gagné ×2, blackjack d'entrée ×2,5`,
    cfg.COLOR_GOLD
  ).setTitle('📊 Taux — Casino');
}

function vols() {
  const F = require('./fortune')._rates;
  const H = F.HEIST, B = F.GANG;
  const heist = [];
  for (let n = H.MIN_P; n <= H.MAX_P; n++) heist.push(`${n} joueurs → **${pct(F.heistChance(n, false))}** (avec alliés ${pct(F.heistChance(n, true))})`);
  const gang = [];
  for (let n = B.MIN; n <= B.MAX; n++) gang.push(`${n} → **${pct(F.gangChance(n, false))}** (défendu ${pct(F.gangChance(n, true))}) • vole ${pct(F.gangSteal(n))}`);
  return embed(
    `**🏦 Braquage** — si ça passe, mise ×${H.MULT}\n${heist.join('\n')}\n\n` +
    `**🥷 Vol en bande** — part des pièces de la cible\n${gang.join('\n')}\nRaté : amende de ${pct(B.FINE)} (max ${money(B.FINE_MAX)}) chacun\n\n` +
    `**🚓 /vol** — **40 %** de réussite, vole 10 à 25 % des pièces sur soi • raté : amende 50 à 150\n\n` +
    `**🏚️ /cambrioler** — 45 % de base • entrée fenêtre +10 % (butin ×0,7) ou égouts −10 % (butin ×1,4) • bon outil +15 %, mauvais −15 % • petit sac +10 %, gros sac −15 % • cible en vocal −10 % • entre 10 et 80 %\nButin : 5, 10 ou 20 % de ce qui dépasse 100 000 en banque (50 000 max) • raté : 3 000 d'amende + 2 h de prison\n\n🏛️ En dessous de 100 000, l'argent en banque ne peut jamais être volé.`,
    cfg.COLOR_GOLD
  ).setTitle('📊 Taux — Braquages & vols');
}

function placements() {
  const F = require('./fortune')._rates;
  const cols = [7, 14, 30].map((d) => {
    const t = F.investTable(d);
    const ev = t.reduce((s, [w, m]) => s + (w / 100) * m, 0);
    return `**À ${d} jours** (${avg(ev)} en moyenne)\n` + t.map(([w, m, txt]) => `×${String(m).replace('.', ',')} → **${w} %** ${txt}`).join('\n');
  });
  return embed(
    cols.join('\n\n') +
    `\n\n➕ Chaque jour après ${F.INVEST.DAYS} : **+${Math.round(F.INVEST.BONUS_PER_DAY * 100)} %** sur le résultat (max +${Math.round(F.INVEST.BONUS_PER_DAY * F.INVEST.BONUS_MAX_DAYS * 100)} %)`,
    cfg.COLOR_GOLD
  ).setTitle('📊 Taux — Placements (/investir)');
}

function roll() {
  const R = require('./gacha')._rates;
  const pool = R.pool() || [];
  const weight = (c) => (c.rank <= 25 ? 1 : c.rank <= 100 ? 3 : c.rank <= 250 ? 6 : 10);
  const tot = pool.reduce((s, c) => s + weight(c), 0);
  const lines = R.RARITY.map((r, i) => {
    const min = i ? R.RARITY[i - 1].max : 0;
    const inR = pool.filter((c) => c.rank > min && c.rank <= r.max);
    const p = tot ? inR.reduce((s, c) => s + weight(c), 0) / tot : 0;
    return `${r.emoji} **${r.name}** → **${pct(p)}** (${inR.length} persos, revente ${money(r.value)})`;
  });
  return embed(
    (pool.length ? lines.join('\n') : 'Les persos ne sont pas encore chargés : fais un `/roll` puis réessaie.') +
    `\n\n🎲 ${R.G.FREE_ROLLS} rolls gratuits par heure, puis ${money(R.G.ROLL_PRICE)} le roll\n💍 1 claim toutes les ${R.G.CLAIM_CD / 3600_000} h, ${R.G.CLAIM_WINDOW / 60_000} min pour claim\n📚 ${pool.length} persos au total`,
    cfg.COLOR_GOLD
  ).setTitle('📊 Taux — Roll anime');
}

function events() {
  const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  const wd = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[weekly.LOTTERY_DAY];
  return embed(
    `**Chaque jour entre 11h et 23h, à des heures au hasard :**\n` +
    `💰 **2 drops** : 1 000, 1 500, 2 000, 3 000 ou 5 000 (3 000 sort 2× plus souvent)\n` +
    `🧠 **2 questions éclair** : 1 000, 1 500, 2 000, 3 000 ou 5 000\n` +
    `🌧️ **1 pluie** : 300 à 800 pour chaque personne en vocal\n` +
    `👹 **1 boss** : 20 000 partagés selon les dégâts + 2 000 pour le coup final\n` +
    `  ↳ 60 à 220 dégâts par coup • **10 %** de critique ×3 • +25 % en vocal\n\n` +
    `**🎟️ Loterie** — tirage le **${days[wd].toLowerCase()}. à ${weekly.LOTTERY_HOUR}h**\nTes chances = tes tickets ÷ tous les tickets • jackpot = mises ×${weekly.LOTTERY.MULT} + ${money(weekly.LOTTERY.BONUS)} dès ${weekly.LOTTERY.MIN_PLAYERS} joueurs (sinon juste les mises)\n\n` +
    `**💰 Gains fixes**\n/daily 200 + 30 par jour de série (max 500) • /travail 40 à 260 • niveau suivant : niveau × 50 • anniversaire 500`,
    cfg.COLOR_GOLD
  ).setTitle('📊 Taux — Événements, loterie & gains fixes');
}

const PAGES = {
  casino: ['🎰 Casino', 'Coffre, grattage, roue, fusée, machine…', casino],
  vols: ['🏦 Braquages & vols', 'Braquage, vol en bande, /vol', vols],
  placements: ['📈 Placements', '/investir à 7, 14 et 30 jours', placements],
  roll: ['🎴 Roll anime', 'Chances de chaque rareté', roll],
  events: ['⚡ Événements & loterie', 'Drops, boss, questions, loterie, gains fixes', events],
};
const menu = (cur) => new ActionRowBuilder().addComponents(
  new StringSelectMenuBuilder().setCustomId('taux:page').setPlaceholder('Choisis un jeu')
    .addOptions(Object.entries(PAGES).map(([k, [label, description]]) => ({ label, description, value: k, default: k === cur })))
);
const view = (k) => ({ embeds: [PAGES[k][2]()], components: [menu(k)] });

module.exports = [
  {
    data: new SlashCommandBuilder().setName('taux').setDescription('📊 Les vraies chances de gagner à chaque jeu')
      .addStringOption((o) => o.setName('jeu').setDescription('Quel jeu').addChoices(...Object.entries(PAGES).map(([value, [name]]) => ({ name, value })))),
    async execute(i) {
      const k = i.options.getString('jeu') || 'casino';
      return i.reply({ ...view(k), flags: MessageFlags.Ephemeral });
    },
  },
];
module.exports.buttons = {
  taux: async (i) => {
    const k = i.values?.[0];
    if (!PAGES[k]) return;
    return i.update(view(k));
  },
};
