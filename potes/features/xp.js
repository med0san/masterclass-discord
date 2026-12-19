const cfg = require('../config');
const db = require('../db');
const afk = require('./afk');
const { levelInfo, rand, embed, channelByKey, money } = require('../utils');

const LEVEL_UP_LINES = [
  '{u} vient de passer **niveau {l}** ! 🔥',
  'GG {u}, te voilà **niveau {l}** ! 🎉',
  '{u} monte en puissance : **niveau {l}** ⚡',
  'Attention, {u} est maintenant **niveau {l}** 😤',
  '{u} a level up ! **Niveau {l}** débloqué 🚀',
];

async function addXp(member, amount, fallbackChannel) {
  if (!member || member.user.bot) return;
  const u = db.user(member.guild.id, member.id);
  const before = levelInfo(u.xp).level;
  u.xp += amount;
  const after = levelInfo(u.xp).level;
  u.level = after;
  db.save();
  if (after <= before) return;

  // Récompense en pièces à chaque niveau
  const reward = after * 50;
  u.coins += reward;

  // Rôles de niveau
  let roleTxt = '';
  for (const lr of cfg.LEVEL_ROLES) {
    if (after >= lr.level) {
      const role = member.guild.roles.cache.find((r) => r.name === lr.name);
      if (role && !member.roles.cache.has(role.id)) {
        await member.roles.add(role).catch(() => {});
        if (lr.level > before) roleTxt = `\nNouveau rôle débloqué : ${role} !`;
      }
    }
  }

  const line = LEVEL_UP_LINES[rand(0, LEVEL_UP_LINES.length - 1)].replace('{u}', `${member}`).replace('{l}', after);
  const ch = channelByKey(member.guild, 'levels') || fallbackChannel;
  if (ch?.isTextBased()) {
    ch.send({ content: `${member}`, embeds: [embed(`${line}\n+${money(reward)} de bonus${roleTxt}`, cfg.COLOR_GOLD).setThumbnail(member.displayAvatarURL())] }).catch(() => {});
  }
}

async function onMessage(message) {
  const u = db.user(message.guild.id, message.author.id);
  u.messages++;
  if (Date.now() - u.lastMsgXp < cfg.XP_MSG_COOLDOWN_MS) return db.save();
  u.lastMsgXp = Date.now();
  await addXp(message.member, rand(cfg.XP_PER_MSG_MIN, cfg.XP_PER_MSG_MAX), message.channel);
}

// Toutes les minutes : XP aux gens en vocal qui ne sont pas AFK, s'ils sont au moins 2 présents
async function voiceTick(client) {
  const now = Date.now();
  for (const guild of client.guilds.cache.values()) {
    const afkId = db.guild(guild.id).config.channels?.voiceAfk || guild.afkChannelId;
    for (const ch of guild.channels.cache.values()) {
      if (!ch.isVoiceBased() || ch.id === afkId) continue;
      const humans = ch.members.filter((m) => !m.user.bot);
      if (humans.filter((m) => !afk.isAfk(m, now)).size < 2) continue;

      // Vérifie que les gens sont bien là (pose la question / passe en AFK sans réponse)
      for (const m of humans.values()) if (!afk.isAfk(m, now)) await afk.checkPresence(m, ch, now).catch(() => {});

      const present = humans.filter((m) => !afk.isAfk(m, now));
      if (present.size < 2) continue;

      // Temps passé ensemble en vocal (pour /potes), seulement entre gens présents
      const g = db.guild(guild.id);
      g.pairs ??= {};
      const ids = [...present.keys()].sort();
      for (let a = 0; a < ids.length; a++) for (let b = a + 1; b < ids.length; b++) {
        const k = `${ids[a]}-${ids[b]}`;
        g.pairs[k] = (g.pairs[k] || 0) + 1;
      }
      for (const m of present.values()) {
        db.user(guild.id, m.id).voiceMinutes++;
        addXp(m, cfg.XP_PER_VOICE_MIN, ch);
      }
    }
  }
}

function startVoiceTicker(client) {
  setInterval(() => voiceTick(client).catch((e) => console.error('[potes] xp vocal', e)), 60_000);
}

module.exports = { addXp, onMessage, startVoiceTicker, voiceTick };
