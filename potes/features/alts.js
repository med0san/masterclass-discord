// 👥 Anti double compte.
// Discord ne donne JAMAIS l'adresse IP des membres aux bots : impossible de faire « un compte par IP ».
// À la place :
//   1) Un admin peut déclarer un double compte (/doublecompte lier) : ce compte ne peut plus jouer du tout
//      (aucune commande, aucun bouton, pas d'XP), donc il ne sert plus à rien pour tricher.
//   2) Garde-fou automatique contre les comptes tout neufs : un compte Discord créé il y a moins de 30 jours,
//      ou arrivé sur le serveur il y a moins de 3 jours, ne peut ni voler, ni cambrioler, ni donner / virer / prêter.
const { MessageFlags } = require('discord.js');
const db = require('../db');
const { err } = require('../utils');

const NEW_ACCOUNT_DAYS = 30;
const NEW_MEMBER_DAYS = 3;
const SENSITIVE = new Set(['vol', 'volbande', 'cambrioler', 'donner', 'preter', 'braquage', 'combat', 'duel', 'pari', 'echangeperso', 'donnerperso', 'enchere', 'prime']);
const SENSITIVE_SUBS = { banque: ['virement'], alliance: ['proposer'] };

const store = (gid) => { const g = db.guild(gid); g.alts ??= {}; return g.alts; };
const mainOf = (gid, uid) => store(gid)[uid] || null;

function tooNew(member) {
  if (!member) return null;
  const now = Date.now();
  const accDays = (now - (member.user?.createdTimestamp || now)) / 86_400_000;
  const joinDays = (now - (member.joinedTimestamp || now)) / 86_400_000;
  if (accDays < NEW_ACCOUNT_DAYS) return `ton compte Discord a moins de ${NEW_ACCOUNT_DAYS} jours`;
  if (joinDays < NEW_MEMBER_DAYS) return `tu es arrivé sur le serveur il y a moins de ${NEW_MEMBER_DAYS} jours`;
  return null;
}

// À appeler avant toute commande / tout bouton. Renvoie true si l'action est refusée (et répond déjà).
async function gate(i, commandName, sub) {
  if (!i.guild || commandName === 'doublecompte' || commandName === 'aide') return false;
  const main = mainOf(i.guild.id, i.user.id);
  if (main) {
    await i.reply({ embeds: [err(`👥 Ce compte est déclaré comme **double compte** de <@${main}> : il ne peut pas jouer avec le bot.`)], flags: MessageFlags.Ephemeral, allowedMentions: { users: [] } }).catch(() => {});
    return true;
  }
  if (commandName && (SENSITIVE.has(commandName) || (SENSITIVE_SUBS[commandName] || []).includes(sub))) {
    const why = tooNew(i.member);
    if (why) {
      await i.reply({ embeds: [err(`🛡️ Anti double compte : ${why}, cette commande n'est pas encore disponible pour toi.`)], flags: MessageFlags.Ephemeral }).catch(() => {});
      return true;
    }
  }
  return false;
}

module.exports = { gate, mainOf, store, tooNew, NEW_ACCOUNT_DAYS, NEW_MEMBER_DAYS };
