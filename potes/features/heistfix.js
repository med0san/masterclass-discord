// ⚖️ Correction unique (demandée le 22/12 à 19h22) : les braquages réussis du 22/12 à partir de 15h45,
// faits quand les chances étaient trop hautes (jusqu'à 95 %), rapportaient trop. On reprend 25 % de chaque gain
// (soit la moitié du bénéfice d'un braquage à ×2), d'abord sur le porte-monnaie puis sur la banque.
const db = require('../db');
const cfg = require('../config');
const { embed, money, channelByKey } = require('../utils');
const { homeGuilds } = require('../home');

const FROM = Date.UTC(2026, 11, 22, 14, 45); // 22/12 15h45 (Paris)
const TO = Date.UTC(2026, 11, 22, 18, 25); // 22/12 19h25 (Paris) : nouvelles chances en ligne
const SHARE = 0.25;

async function runOnce(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.heistClawV1) continue;
    g.config.heistClawV1 = true;
    db.save();
    const ch = channelByKey(guild, 'heists');
    if (!ch) { console.warn('⚖️ [potes] braquages : salon introuvable'); continue; }
    const gains = {};
    let heists = 0, before;
    for (let page = 0; page < 30; page++) {
      const batch = await ch.messages.fetch({ limit: 100, before }).catch(() => null);
      if (!batch?.size) break;
      let old = false;
      for (const m of batch.values()) {
        if (m.createdTimestamp < FROM) { old = true; continue; }
        if (m.createdTimestamp > TO || m.author.id !== client.user.id) continue;
        const d = m.embeds?.[0]?.description || '';
        if (!d.includes('BRAQUAGE RÉUSSI')) continue;
        heists++;
        for (const [, id, n] of d.matchAll(/<@!?(\d+)> \+\*\*([^*]+)\*\*/g)) gains[id] = (gains[id] || 0) + Number(n.replace(/\D/g, ''));
      }
      if (old) break;
      before = batch.last().id;
    }
    const lines = [];
    for (const [id, total] of Object.entries(gains)) {
      const u = db.user(guild.id, id);
      let take = Math.floor(total * SHARE);
      const fromCoins = Math.min(take, Math.max(0, u.coins || 0));
      u.coins -= fromCoins;
      const fromBank = Math.min(take - fromCoins, Math.max(0, u.bank || 0));
      u.bank = (u.bank || 0) - fromBank;
      take = fromCoins + fromBank;
      lines.push({ id, total, take });
    }
    db.save();
    console.log(`⚖️ [potes] braquages corrigés : ${heists} braquages réussis lus • ${lines.map((l) => `${l.id} gagné ${l.total} repris ${l.take}`).join(' • ') || 'rien à reprendre'}`);
    if (lines.length) {
      await ch.send({
        embeds: [embed(
          `Les braquages réussis cet après-midi, quand les chances montaient jusqu'à 95 %, rapportaient beaucoup trop. ` +
            `Pour rééquilibrer, **25 % de ces gains** sont repris (la moitié du bénéfice) :\n\n` +
            lines.sort((a, b) => b.take - a.take).map((l) => `<@${l.id}> : gagné ${money(l.total)} → repris ${money(l.take)}`).join('\n') +
            `\n\nLes nouveaux braquages : 29 % à 2 joueurs, jusqu'à 50 % à 5 (55 % avec deux alliés).`,
          cfg.COLOR_GOLD
        ).setTitle('⚖️ Rééquilibrage des braquages')],
        allowedMentions: { users: [] },
      }).catch(() => {});
    }
  }
}

module.exports = { runOnce };
