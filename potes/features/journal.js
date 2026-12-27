// 📰 Le journal de la bande : les moments marquants, pour le fil d'actu du site (passione/).
// Il écoute le même bus que les quêtes et les succès, et garde les 120 derniers dans les données du serveur.
const db = require('../db');
const hooks = require('../hooks');

const KEEP = 120;
const KINDS = new Set(['levelUp', 'claim', 'heistWin', 'stealWin', 'chestJackpot', 'scratchJackpot', 'slotJackpot', 'combatWin', 'betray', 'quizWin', 'guessWin', 'dropWin', 'auctionSold', 'wheelMega']);
const store = (gid) => { const g = db.guild(gid); g.journal ??= []; return g.journal; };

hooks.on('*', (name, gid, uid, n, extra) => {
  if (!uid || !KINDS.has(name)) return;
  const j = store(gid);
  j.push({ t: Date.now(), k: name, u: uid, ...(n > 1 ? { n } : {}), ...(extra?.id ? { c: extra.id } : {}) });
  if (j.length > KEEP) j.splice(0, j.length - KEEP);
  db.save();
});

module.exports = { store };
