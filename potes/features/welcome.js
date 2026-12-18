const cfg = require('../config');
const db = require('../db');
const { embed, channelByKey, pick } = require('../utils');

const HELLO = [
  'Un sauvage {u} apparaît ! 🌿',
  '{u} vient d\'atterrir sur le serveur 🪂',
  'Bienvenue {u}, installe-toi, on t\'attendait 😎',
  '{u} a rejoint l\'équipe. Le lobby est complet ? 🎮',
  'Tout le monde dit bonjour à {u} ! 👋',
];
const BYE = ['{u} a quitté le navire 🚢', '{u} est parti… on se reverra 👋', '{u} s\'est déconnecté du serveur 📴'];

async function onJoin(member) {
  if (member.user.bot) return;
  db.user(member.guild.id, member.id); // crée son profil (100 pièces de départ)
  db.save();

  const role = member.guild.roles.cache.find((r) => r.name === cfg.MEMBER_ROLE);
  if (role) await member.roles.add(role).catch(() => {});

  const ch = channelByKey(member.guild, 'welcome') || member.guild.systemChannel;
  if (!ch) return;
  const rolesCh = channelByKey(member.guild, 'roles');
  const e = embed(
    `${pick(HELLO).replace('{u}', `**${member.displayName}**`)}\n\n` +
      (rolesCh ? `🎭 Choisis tes jeux dans ${rolesCh}\n` : '') +
      `🤖 Tape \`/aide\` pour voir tout ce que je sais faire\n🪙 Tu commences avec **100 pièces**, fais \`/daily\` chaque jour !`
  )
    .setTitle(`Bienvenue sur ${member.guild.name} !`)
    .setThumbnail(member.displayAvatarURL({ size: 256 }))
    .setFooter({ text: `Tu es le membre n°${member.guild.memberCount}` });
  ch.send({ content: `${member}`, embeds: [e] }).catch(() => {});
}

async function onLeave(member) {
  if (member.user.bot) return;
  const ch = channelByKey(member.guild, 'welcome') || member.guild.systemChannel;
  if (ch) ch.send({ embeds: [embed(pick(BYE).replace('{u}', `**${member.user.username}**`), 0x95a5a6)] }).catch(() => {});
}

module.exports = { onJoin, onLeave };
