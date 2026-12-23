// Anniversaires (annonce chaque jour à 9h, heure de Paris) + rappels persistants
const cfg = require('../config');
const db = require('../db');
const { embed, channelByKey, money } = require('../utils');
const { homeGuilds, isHome } = require('../home');

function parisNow() {
  const parts = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hour12: false }).formatToParts(new Date());
  const get = (t) => parseInt(parts.find((p) => p.type === t).value, 10);
  return { y: get('year'), m: get('month'), d: get('day'), h: get('hour') };
}

async function checkBirthdays(client) {
  const now = parisNow();
  if (now.h < 9) return;
  const today = `${now.y}-${now.m}-${now.d}`;
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.lastBirthdayCheck === today) continue;
    g.config.lastBirthdayCheck = today;
    db.save();
    const ch = channelByKey(guild, 'birthdays') || channelByKey(guild, 'general') || guild.systemChannel;
    if (!ch) continue;
    for (const [uid, b] of Object.entries(g.birthdays)) {
      if (b.day !== now.d || b.month !== now.m) continue;
      const member = await guild.members.fetch(uid).catch(() => null);
      if (!member) continue;
      // 🎁 Cadeau seulement si la date a été enregistrée au moins 30 jours avant (anti-triche)
      const gift = b.setAt && Date.now() - b.setAt >= 30 * 86_400_000;
      if (gift) db.user(guild.id, uid).coins += 500;
      const age = b.year ? ` (${now.y - b.year} ans !)` : '';
      ch.send({
        content: `@everyone`,
        allowedMentions: { parse: ['everyone'], users: [uid] },
        embeds: [embed(`🎂 **Joyeux anniversaire ${member}**${age} ! 🎉🎈\n${gift ? `Le serveur t'offre ${money(500)} 🎁` : ''}`, cfg.COLOR_GOLD).setThumbnail(member.displayAvatarURL())],
      }).catch(() => {});
    }
    db.save();
  }
}

function scheduleReminder(client, guildId, r) {
  const delay = Math.max(0, r.at - Date.now());
  setTimeout(async () => {
    const g = db.guild(guildId);
    g.reminders = (g.reminders || []).filter((x) => x.id !== r.id);
    db.save();
    const ch = await client.channels.fetch(r.channelId).catch(() => null);
    const txt = `⏰ <@${r.userId}>, rappel : **${r.text}**`;
    if (ch?.isTextBased()) ch.send({ content: txt, allowedMentions: { users: [r.userId] } }).catch(() => {});
    else client.users.fetch(r.userId).then((u) => u.send(txt)).catch(() => {});
  }, Math.min(delay, 2_147_000_000));
}

function start(client) {
  for (const guild of homeGuilds(client)) {
    for (const r of db.guild(guild.id).reminders || []) scheduleReminder(client, guild.id, r);
  }
  checkBirthdays(client);
  setInterval(() => checkBirthdays(client), 10 * 60_000);
}

module.exports = { start, scheduleReminder };
