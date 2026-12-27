// 🏚️ /cambrioler : un casse en solo dans la BANQUE d'un pote, en 3 choix stratégiques.
// Seule la partie de sa banque au-dessus de 100 000 est exposée : les petits comptes sont à l'abri.
//   1) L'entrée : porte, fenêtre (plus sûr, moins de butin) ou égouts (plus risqué, plus de butin).
//      En repérant, tu obtiens un indice sur la sécurité… qui dit vrai 7 fois sur 10.
//   2) La sécurité : caméra, garde ou alarme. Le bon outil = +15 %, le mauvais = −15 %.
//   3) Le sac : petit (5 % de la partie exposée, +10 %), moyen (10 %), gros (20 %, −15 %).
// Cible en vocal (pas AFK) : −10 % (elle surveille). Raté : amende versée à la cible + 2 h de prison.
const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, err, money, fmt, channelByKey, cooldownLeft } = require('../utils');
const afk = require('../features/afk');
const hooks = require('../hooks');

const B = {
  SAFE: 100_000, // en dessous, la banque est intouchable
  BASE: 0.45, MIN: 0.1, MAX: 0.8,
  CAP: 50_000, // butin maximum par casse
  THIEF_CD: 6 * 3600_000, // un cambriolage toutes les 6 h
  TARGET_SHIELD: 24 * 3600_000, // une victime ne peut être recambriolée qu'après 24 h
  FINE: 3000, JAIL: 2 * 3600_000, BRIBE: 2000, STEP_MS: 2 * 60_000, CLUE_TRUTH: 0.7, VOICE_MALUS: 0.1,
};
const ENTRIES = {
  porte: ['🚪', 'Porte de service', 0, 1, 'Rien de spécial'],
  fenetre: ['🪟', 'Fenêtre', 0.1, 0.7, '+10 % de réussite, butin ×0,7'],
  egout: ['🕳️', 'Égouts', -0.1, 1.4, '−10 % de réussite, butin ×1,4'],
};
const OBSTACLES = {
  camera: ['📹', 'des caméras', 'courant', 'Tu vois une petite lumière rouge qui clignote au plafond…'],
  garde: ['💂', 'un garde', 'soudoyer', 'Tu entends des pas et quelqu\'un qui siffle…'],
  alarme: ['🚨', 'une alarme', 'foncer', 'Il y a des capteurs sur toutes les portes…'],
};
const TOOLS = {
  courant: ['🔌', 'Couper le courant', 'Parfait contre les caméras'],
  soudoyer: ['💵', `Soudoyer (${fmt(B.BRIBE)})`, 'Parfait contre un garde'],
  foncer: ['🏃', 'Foncer', 'Parfait contre une alarme'],
};
const BAGS = {
  petit: ['💼', 'Petit sac', 0.05, 0.1],
  moyen: ['🎒', 'Sac moyen', 0.1, 0],
  gros: ['🧳', 'Gros sac', 0.2, -0.15],
};

const store = (gid) => { const g = db.guild(gid); g.burglaries ??= {}; return g.burglaries; };
const exposed = (gid, uid) => Math.max(0, Math.floor((db.user(gid, uid).bank || 0) - B.SAFE));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const pct = (x) => `${Math.round(x * 100)} %`;
const id6 = () => Math.random().toString(36).slice(2, 8);
const row = (id, step, opts) => [new ActionRowBuilder().addComponents(...Object.entries(opts).map(([k, [e, label]]) => new ButtonBuilder().setCustomId(`camb:${id}:${step}:${k}`).setLabel(label).setEmoji(e).setStyle(ButtonStyle.Secondary)))];
const targetWatching = (guild, uid) => { const m = guild.members.cache.get(uid); return !!(m?.voice?.channelId && !afk.isAfk(m)); };

function chanceOf(guild, b) {
  let c = B.BASE + (ENTRIES[b.entry]?.[2] || 0);
  if (b.tool) c += TOOLS[b.tool] && OBSTACLES[b.obstacle][2] === b.tool ? 0.15 : -0.15;
  if (b.bag) c += BAGS[b.bag][3];
  if (targetWatching(guild, b.target)) c -= B.VOICE_MALUS;
  return Math.max(B.MIN, Math.min(B.MAX, c));
}
const head = (b, extra = '') => `🎯 Cible : <@${b.target}> • partie exposée de sa banque : ${money(b.exposed)}\n${extra}`;

module.exports = [
  {
    data: new SlashCommandBuilder().setName('cambrioler').setDescription('🏚️ Casse en solo dans la banque d\'un pote (seulement ce qui dépasse 100 000)')
      .addUserOption((o) => o.setName('cible').setDescription('La banque à cambrioler').setRequired(true)),
    async execute(i) {
      const t = i.options.getUser('cible');
      const gid = i.guild.id;
      const ephem = (text) => i.reply({ embeds: [err(text)], flags: MessageFlags.Ephemeral });
      if (!t || t.bot || t.id === i.user.id) return ephem('Choisis un vrai pote.');
      const u = db.user(gid, i.user.id);
      if ((u.jailUntil || 0) > Date.now()) return ephem(`🚔 Tu es en prison encore <t:${Math.floor(u.jailUntil / 1000)}:R>.`);
      const wait = cooldownLeft(u.lastBurglary || 0, B.THIEF_CD);
      if (wait) return ephem(`🕶️ Tu te fais oublier après ton dernier casse. Prochain dans **${wait}**.`);
      const v = db.user(gid, t.id);
      const shield = cooldownLeft(v.burgledAt || 0, B.TARGET_SHIELD);
      if (shield) return ephem(`🚓 La banque de ${t} est sous surveillance après un cambriolage. Réessaie dans **${shield}**.`);
      const exp = exposed(gid, t.id);
      if (exp < 1000) return ephem(`🏦 La banque de ${t} n'a rien d'exposé : seule la partie au-dessus de ${money(B.SAFE)} peut être cambriolée.`);
      if (u.coins < B.FINE) return ephem(`Il te faut au moins ${money(B.FINE)} sur toi pour payer l'amende si tu te fais prendre.`);
      // Un seul casse en préparation à la fois
      for (const [k, x] of Object.entries(store(gid))) if (x.thief === i.user.id || Date.now() > x.until) delete store(gid)[k];
      const obstacle = pick(Object.keys(OBSTACLES));
      const clueOf = Math.random() < B.CLUE_TRUTH ? obstacle : pick(Object.keys(OBSTACLES).filter((k) => k !== obstacle));
      const id = id6();
      const b = { thief: i.user.id, target: t.id, exposed: exp, obstacle, clue: clueOf, until: Date.now() + B.STEP_MS * 3 };
      store(gid)[id] = b;
      u.lastBurglary = Date.now(); // le délai compte dès qu'on prépare le casse
      db.save();
      return i.reply({
        embeds: [embed(head(b, `\n**Étape 1/3 — Par où tu entres ?**\n${Object.values(ENTRIES).map(([e, n, , , d]) => `${e} **${n}** : ${d}`).join('\n')}\n\n${targetWatching(i.guild, t.id) ? '👀 Ta cible est en vocal en ce moment : −10 % de réussite.' : '😴 Ta cible n\'est pas en vocal : bon moment.'}`), 0x2c3e50).setTitle('🏚️ Cambriolage — préparation')],
        components: row(id, 'entry', ENTRIES),
        flags: MessageFlags.Ephemeral,
      });
    },
  },
];

module.exports.buttons = {
  async camb(i, [id, step, choice]) {
    const gid = i.guild.id;
    const b = store(gid)[id];
    if (!b || b.thief !== i.user.id) return i.reply({ content: 'Ce cambriolage n\'existe plus.', flags: MessageFlags.Ephemeral });
    if (Date.now() > b.until) { delete store(gid)[id]; db.save(); return i.update({ embeds: [embed('⌛ Trop lent : le casse est annulé.', 0x95a5a6)], components: [] }); }
    if (step === 'entry' && ENTRIES[choice]) {
      b.entry = choice;
      db.save();
      return i.update({
        embeds: [embed(head(b, `${ENTRIES[choice][0]} Entrée : **${ENTRIES[choice][1]}**\n\n🔦 Tu repères les lieux… *${OBSTACLES[b.clue][3]}*\n*(ton repérage est juste 7 fois sur 10)*\n\n**Étape 2/3 — Comment tu passes la sécurité ?**\n${Object.values(TOOLS).map(([e, n, d]) => `${e} **${n}** : ${d}`).join('\n')}\nBon outil : +15 % • mauvais outil : −15 %\n\n🎲 Chances pour l'instant : **${pct(chanceOf(i.guild, b))}**`), 0x2c3e50).setTitle('🏚️ Cambriolage — la sécurité')],
        components: row(id, 'tool', TOOLS),
      });
    }
    if (step === 'tool' && TOOLS[choice]) {
      const u = db.user(gid, i.user.id);
      if (choice === 'soudoyer') {
        if (u.coins < B.BRIBE + B.FINE) return i.reply({ content: `Il te faut ${money(B.BRIBE)} pour soudoyer (et de quoi payer l'amende).`, flags: MessageFlags.Ephemeral });
        u.coins -= B.BRIBE;
      }
      b.tool = choice;
      db.save();
      return i.update({
        embeds: [embed(head(b, `${TOOLS[choice][0]} Tu choisis : **${TOOLS[choice][1]}**\n\n**Étape 3/3 — Combien tu prends ?** (partie exposée : ${money(b.exposed)}, ${money(B.CAP)} max)\n${Object.values(BAGS).map(([e, n, share, bonus]) => `${e} **${n}** : ${pct(share)} → ${money(Math.min(B.CAP, b.exposed * share * ENTRIES[b.entry][3]))}${bonus ? ` (${bonus > 0 ? '+' : '−'}${pct(Math.abs(bonus))} de réussite)` : ''}`).join('\n')}\n\n🎲 Chances avant le sac : **${pct(chanceOf(i.guild, b))}**`), 0x2c3e50).setTitle('🏚️ Cambriolage — le butin')],
        components: row(id, 'bag', BAGS),
      });
    }
    if (step === 'bag' && BAGS[choice]) {
      b.bag = choice;
      delete store(gid)[id];
      const chance = chanceOf(i.guild, b);
      const win = Math.random() < chance;
      const u = db.user(gid, i.user.id);
      const v = db.user(gid, b.target);
      const realExposed = exposed(gid, b.target); // sa banque a pu bouger pendant la préparation
      const loot = Math.floor(Math.min(B.CAP, realExposed * BAGS[choice][2] * ENTRIES[b.entry][3]));
      const right = OBSTACLES[b.obstacle][2] === b.tool;
      const story = `${ENTRIES[b.entry][0]} ${ENTRIES[b.entry][1]} • ${OBSTACLES[b.obstacle][0]} il y avait ${OBSTACLES[b.obstacle][1]} → ${TOOLS[b.tool][0]} ${TOOLS[b.tool][1]} ${right ? '✅' : '❌'} • ${BAGS[choice][0]} ${BAGS[choice][1]}`;
      let text;
      if (win && loot > 0) {
        v.bank -= loot;
        u.coins += loot;
        v.burgledAt = Date.now();
        (v.bankLog ??= []).unshift({ at: Date.now(), line: `🏚️ Cambriolé : −${fmt(loot)}` });
        v.bankLog.length = Math.min(v.bankLog.length, 20);
        hooks.emit('stealWin', gid, i.user.id);
        text = `💰 **CASSE RÉUSSI !** (${pct(chance)} de chances)\n<@${b.thief}> vide la banque de <@${b.target}> : ${money(loot)} 😈\n${story}`;
      } else {
        const fine = Math.min(B.FINE, u.coins);
        u.coins -= fine;
        v.coins += fine;
        u.jailUntil = Date.now() + B.JAIL;
        text = `🚔 **CASSE RATÉ !** (${pct(chance)} de chances)\n<@${b.thief}> s'est fait prendre en essayant de cambrioler <@${b.target}> : ${money(fine)} d'amende versés à la victime et **2 h de prison** (plus de vol ni de cambriolage).\n${story}`;
      }
      db.save();
      await i.update({ embeds: [embed(text, win ? cfg.COLOR_OK : 0xe74c3c).setTitle('🏚️ Cambriolage')], components: [] });
      const ch = channelByKey(i.guild, 'heists') || i.channel;
      await ch?.send({ embeds: [embed(text, win ? cfg.COLOR_OK : 0xe74c3c).setTitle('🏚️ Cambriolage')], allowedMentions: { users: [b.target] } }).catch(() => {});
      return;
    }
    return i.reply({ content: 'Choix invalide.', flags: MessageFlags.Ephemeral });
  },
};
module.exports.B = B;
module.exports._test = { chanceOf, exposed };
