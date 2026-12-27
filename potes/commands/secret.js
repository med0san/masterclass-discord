// 🤫 /secret : un message que seules les personnes choisies peuvent lire, même face aux plugins qui gardent
// les messages supprimés (Vencord, BetterDiscord…).
// Le texte n'est JAMAIS dans le salon : on n'y poste qu'un bouton. Le bot l'envoie en message éphémère
// (« Toi seul peux voir celui-ci ») uniquement à ceux qui ont le droit, donc les autres ne le reçoivent pas du tout.
//   - il s'écrit dans une fenêtre, pas dans une option de la commande (Discord laisse voir les options aux autres) ;
//   - il reste en mémoire vive : ni data.json, ni salon de sauvegarde, ni logs. Un redémarrage du bot l'efface.
const { SlashCommandBuilder, MessageFlags, PermissionFlagsBits } = require('discord.js');
const { randomBytes } = require('crypto');
const cfg = require('../config');
const { embed, ok, err } = require('../utils');

const DUREES = [['5 minutes', 5], ['15 minutes', 15], ['1 heure', 60]];
const DUREE_DEFAUT = 15;
const LECTURE_MS = 2 * 60_000; // le secret ouvert s'efface de l'écran après 2 min (on peut le rouvrir tant qu'il existe)
const MAX_TEXTE = 1500;
const MAX_POTES = 10;
const MAX_ACTIFS = 5; // par personne

const secrets = new Map(); // id → { auteur, pour: Set, texte, fin, vus: Set, ouverts: Set, msg, minuteur }
const eph = (e, extra = {}) => ({ embeds: [e], flags: MessageFlags.Ephemeral, ...extra });
const mentions = (ids) => [...ids].map((id) => `<@${id}>`).join(', ');
const log = (quoi) => (e) => console.warn(`[potes] secret, ${quoi} :`, e?.message); // jamais l'erreur entière : elle peut contenir le texte

const fenetre = () => ({
  custom_id: 'secret:ecrire', title: '🤫 Message secret',
  components: [
    { type: 18, label: 'Qui peut le lire ?', component: { type: 5, custom_id: 'pour', min_values: 1, max_values: MAX_POTES, required: true, placeholder: 'Choisis un ou plusieurs potes' } },
    { type: 18, label: 'Ton message', component: { type: 4, custom_id: 'texte', style: 2, required: true, max_length: MAX_TEXTE, placeholder: 'Les autres verront juste un bouton, jamais le texte' } },
    { type: 18, label: 'Il disparaît après', component: { type: 3, custom_id: 'duree', required: true, min_values: 1, max_values: 1, options: DUREES.map(([label, m]) => ({ label, value: String(m), default: m === DUREE_DEFAUT })) } },
  ],
});

// Le message visible par tout le monde : qui, pour qui, jusqu'à quand. Rien d'autre.
const vuePublique = (id, s) => ({
  content: mentions(s.pour),
  embeds: [embed(`🤫 <@${s.auteur}> a un secret pour ${mentions(s.pour)}\n\n⏳ Disparaît <t:${Math.floor(s.fin / 1000)}:R> • 👁️ Lu : **${s.vus.size}/${s.pour.size}**`, cfg.COLOR)],
  components: [{ type: 1, components: [{ type: 2, style: 1, custom_id: `secret:voir:${id}`, label: 'Voir le secret', emoji: { name: '👀' } }] }],
  allowedMentions: { users: [...s.pour] },
});
const vueFinie = (s) => ({
  content: '',
  embeds: [embed(s ? `💨 Le secret de <@${s.auteur}> a disparu • 👁️ Lu : **${s.vus.size}/${s.pour.size}**` : '💨 Ce secret a disparu.', cfg.COLOR)],
  components: [], allowedMentions: { parse: [] },
});

// Efface tout : le texte en mémoire, les copies encore ouvertes à l'écran, et le bouton du salon
function terminer(id) {
  const s = secrets.get(id);
  if (!s) return false;
  secrets.delete(id);
  clearTimeout(s.minuteur);
  s.texte = null;
  for (const fermer of [...s.ouverts]) fermer();
  s.msg?.edit(vueFinie(s)).catch(log('fin'));
  return true;
}

async function ecrire(i) {
  const texte = i.fields.getTextInputValue('texte').trim();
  const refus = (pourquoi) => i.reply(eph(err(`${pourquoi}${texte ? `\n\nTon message, pour ne pas le retaper :\n${texte}` : ''}`)));
  const potes = [...i.fields.getSelectedUsers('pour').values()].filter((u) => !u.bot && u.id !== i.user.id);
  if (!texte) return refus('Ton message est vide.');
  if (!potes.length) return refus('Choisis au moins un pote (pas toi, pas un bot).');
  if ([...secrets.values()].filter((s) => s.auteur === i.user.id).length >= MAX_ACTIFS) return refus(`Tu as déjà ${MAX_ACTIFS} secrets en cours, attends qu'il y en ait un qui disparaisse.`);

  const minutes = Number(i.fields.getStringSelectValues('duree')?.[0]) || DUREE_DEFAUT;
  const id = randomBytes(6).toString('hex');
  const s = { auteur: i.user.id, pour: new Set(potes.map((u) => u.id)), texte, fin: Date.now() + minutes * 60_000, vus: new Set(), ouverts: new Set(), msg: null };
  await i.deferReply({ flags: MessageFlags.Ephemeral });
  secrets.set(id, s); // avant l'envoi : quelqu'un peut cliquer tout de suite
  try {
    s.msg = await i.channel.send(vuePublique(id, s));
  } catch (e) {
    secrets.delete(id);
    log('envoi')(e);
    return i.editReply({ embeds: [err(`Je n'ai pas le droit d'écrire dans ce salon.\n\nTon message, pour ne pas le retaper :\n${texte}`)] });
  }
  s.minuteur = setTimeout(() => terminer(id), s.fin - Date.now());

  const membres = i.fields.getSelectedMembers('pour');
  const aveugles = potes.filter((u) => { const m = membres?.get(u.id); return !m || !i.channel.permissionsFor(m)?.has?.(PermissionFlagsBits.ViewChannel); });
  return i.editReply({
    embeds: [ok(`Secret envoyé à ${mentions(s.pour)}. Les autres voient le bouton, mais pas le texte.${aveugles.length ? `\n\n⚠️ N'a pas accès à ce salon : ${mentions(aveugles.map((u) => u.id))}` : ''}`)],
    components: [{ type: 1, components: [{ type: 2, style: 4, custom_id: `secret:fin:${id}`, label: 'Supprimer maintenant', emoji: { name: '🗑️' } }] }],
  });
}

async function voir(i, id) {
  const s = secrets.get(id);
  if (!s) return i.update(vueFinie()); // expiré, ou le bot a redémarré entre-temps
  const destinataire = s.pour.has(i.user.id);
  if (!destinataire && i.user.id !== s.auteur) return i.reply(eph(err('Ce secret n\'est pas pour toi 👀')));
  const efface = Math.floor(Math.min(Date.now() + LECTURE_MS, s.fin) / 1000);
  try {
    await i.reply(eph(embed(s.texte, cfg.COLOR_GOLD).setTitle('🤫 Message secret').addFields({ name: '\u200b', value: `De <@${s.auteur}> • s'efface de ton écran <t:${efface}:R>` })));
  } catch (e) { return log('lecture')(e); }
  let minuteur;
  const fermer = () => { clearTimeout(minuteur); s.ouverts.delete(fermer); i.deleteReply().catch(() => {}); };
  s.ouverts.add(fermer);
  minuteur = setTimeout(fermer, LECTURE_MS);
  if (!secrets.has(id)) return fermer(); // supprimé pendant l'envoi
  if (destinataire && !s.vus.has(i.user.id)) {
    s.vus.add(i.user.id);
    await i.message.edit(vuePublique(id, s)).catch(log('compteur'));
  }
}

module.exports = [
  {
    data: new SlashCommandBuilder().setName('secret').setDescription('🤫 Un message que seuls les potes choisis peuvent lire, puis qui disparaît'),
    execute: (i) => i.showModal(fenetre()),
  },
];
module.exports.buttons = {
  async secret(i, [quoi, id]) {
    if (quoi === 'ecrire') return ecrire(i);
    if (quoi === 'voir') return voir(i, id);
    if (quoi === 'fin') {
      const s = secrets.get(id);
      if (s && s.auteur !== i.user.id) return i.reply(eph(err('Ce n\'est pas ton secret.')));
      return i.update({ embeds: [ok(terminer(id) ? 'Secret supprimé, même chez ceux qui l\'avaient encore à l\'écran.' : 'Ce secret avait déjà disparu.')], components: [] });
    }
  },
};
module.exports._test = { secrets, fenetre, LECTURE_MS };
