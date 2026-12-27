// ↩️ Correction unique (demandée le 27/12 à 19h24) : le cambriolage de Kairo sur saad (41 683) est annulé.
// L'argent est repris à Kairo (porte-monnaie puis banque) et rendu dans la banque de saad, qui retrouve aussi sa protection normale.
const db = require('../db');
const cfg = require('../config');
const { embed, money, channelByKey } = require('../utils');
const { homeGuilds } = require('../home');

const AMOUNT = 41_683;
const SAAD = '1507712102935167126';
const norm = (m) => `${m.displayName} ${m.user.username} ${m.user.globalName || ''}`.normalize('NFKC');

async function runOnce(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.refundKairoV1) continue;
    g.config.refundKairoV1 = true;
    db.save();
    await guild.members.fetch().catch(() => null);
    const kairo = guild.members.cache.find((m) => !m.user.bot && /kairo/i.test(norm(m)));
    if (!kairo) { console.warn('↩️ [potes] remboursement : Kairo introuvable'); continue; }
    const k = db.user(guild.id, kairo.id), s = db.user(guild.id, SAAD);
    const fromCoins = Math.min(AMOUNT, Math.max(0, k.coins || 0));
    k.coins -= fromCoins;
    const fromBank = Math.min(AMOUNT - fromCoins, Math.max(0, k.bank || 0));
    k.bank = (k.bank || 0) - fromBank;
    const back = fromCoins + fromBank;
    s.bank = (s.bank || 0) + back;
    s.burgledAt = 0;
    (s.bankLog ??= []).unshift({ at: Date.now(), line: `↩️ Cambriolage annulé : +${back}` });
    db.save();
    console.log(`↩️ [potes] cambriolage annulé : ${back} repris à ${kairo.user.username} (${kairo.id}) et rendus à saad`);
    const ch = channelByKey(guild, 'heists');
    await ch?.send({ embeds: [embed(`Le cambriolage de <@${kairo.id}> sur <@${SAAD}> est **annulé** : ${money(back)} sont rendus à la banque de saad.\n\n👥 Rappel : les doubles comptes sont interdits. Un admin peut maintenant déclarer un double compte avec \`/doublecompte\`, et il ne peut alors plus jouer du tout.`, cfg.COLOR_GOLD).setTitle('↩️ Cambriolage annulé')], allowedMentions: { users: [] } }).catch(() => {});
  }
}
module.exports = { runOnce };
