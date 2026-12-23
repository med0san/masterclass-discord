// 🎂 Correction unique (demandée le 23/12 à 1h40) : tous les anniversaires sont effacés et les cadeaux
// d'anniversaire (500) versés en décembre 2026 sont repris (porte-monnaie puis banque).
const db = require('../db');
const cfg = require('../config');
const { embed, money, channelByKey } = require('../utils');
const { homeGuilds } = require('../home');

const FROM = Date.UTC(2026, 10, 30, 23, 0); // 1er décembre 2026, minuit à Paris
const GIFT = 500;

async function runOnce(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.bdayResetV1) continue;
    g.config.bdayResetV1 = true;
    const removed = Object.keys(g.birthdays || {}).length;
    g.birthdays = {};
    db.save();
    // Cadeaux versés ce mois-ci : on relit les messages « Joyeux anniversaire » du bot
    const paid = {};
    const chans = [channelByKey(guild, 'birthdays'), channelByKey(guild, 'general'), guild.systemChannel].filter((c, k, a) => c && a.findIndex((x) => x?.id === c.id) === k);
    for (const ch of chans) {
      let before;
      for (let page = 0; page < 20; page++) {
        const batch = await ch.messages.fetch({ limit: 100, before }).catch(() => null);
        if (!batch?.size) break;
        let old = false;
        for (const m of batch.values()) {
          if (m.createdTimestamp < FROM) { old = true; continue; }
          if (m.author.id !== client.user.id) continue;
          const d = m.embeds?.[0]?.description || '';
          if (!/Joyeux anniversaire/.test(d) || !/t'offre/.test(d)) continue;
          const id = d.match(/<@!?(\d+)>/)?.[1];
          if (id) paid[id] = (paid[id] || 0) + GIFT;
        }
        if (old) break;
        before = batch.last().id;
      }
    }
    const lines = [];
    for (const [id, total] of Object.entries(paid)) {
      const u = db.user(guild.id, id);
      const fromCoins = Math.min(total, Math.max(0, u.coins || 0));
      u.coins -= fromCoins;
      const fromBank = Math.min(total - fromCoins, Math.max(0, u.bank || 0));
      u.bank = (u.bank || 0) - fromBank;
      lines.push(`<@${id}> : ${money(fromCoins + fromBank)} repris`);
    }
    db.save();
    console.log(`🎂 [potes] anniversaires remis à zéro (${removed} effacés) • cadeaux repris : ${lines.join(' • ') || 'aucun'}`);
    const ch = channelByKey(guild, 'birthdays');
    await ch?.send({
      embeds: [embed(
        `Tous les anniversaires ont été **effacés** et les cadeaux de décembre sont repris${lines.length ? ' :\n' + lines.join('\n') : ' (aucun versé).'}\n\n` +
          `📝 Réenregistre **ta vraie date** avec \`/anniv definir\`. Nouvelles règles :\n` +
          `• tu ne peux plus la changer ensuite (seul un admin peut) ;\n` +
          `• le cadeau de ${money(GIFT)} n'est offert que si la date a été enregistrée **au moins 30 jours avant**.`,
        cfg.COLOR_GOLD
      ).setTitle('🎂 Remise à zéro des anniversaires')],
      allowedMentions: { users: [] },
    }).catch(() => {});
  }
}
module.exports = { runOnce };
