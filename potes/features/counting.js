// Salon #compteur : on compte 1, 2, 3… chacun son tour. Une erreur = retour à 0.
const db = require('../db');
const { addXp } = require('./xp');
const { channelByKey } = require('../utils');

async function onMessage(message) {
  const g = db.guild(message.guild.id);
  if (message.channel.id !== channelByKey(message.guild, 'counting')?.id) return false;
  const c = g.counting;
  const n = parseInt(message.content.trim().split(/\s/)[0], 10);
  if (Number.isNaN(n)) return true; // on ignore les messages qui ne sont pas des nombres

  if (n === c.current + 1 && message.author.id !== c.lastUser) {
    c.current = n;
    c.lastUser = message.author.id;
    const record = n > c.record;
    if (record) c.record = n;
    db.save();
    await message.react(n % 100 === 0 ? '💯' : record && n > 10 ? '🏆' : '✅').catch(() => {});
    if (n % 50 === 0) addXp(message.member, 50, message.channel);
  } else {
    const reason = message.author.id === c.lastUser ? 'tu ne peux pas compter deux fois de suite' : `il fallait écrire **${c.current + 1}**`;
    const was = c.current;
    c.current = 0;
    c.lastUser = null;
    db.save();
    await message.react('💥').catch(() => {});
    message.channel.send(`💥 ${message.author} a tout cassé à **${was}** (${reason}) ! On repart de **1**. Record : **${c.record}**`).catch(() => {});
  }
  return true;
}

module.exports = { onMessage };
