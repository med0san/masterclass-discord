// 🏠 Le bot des potes ne tourne QUE sur le serveur des potes (Passione Prime).
// Le bot est aussi présent sur le serveur Masterclass Maths : là-bas, il ne fait rien.
// Choix du serveur : variable POTES_GUILD_ID si elle existe, sinon le serveur dont le nom contient « Passione »,
// sinon (si aucun ne correspond) tous les serveurs sauf celui du site (DISCORD_GUILD_ID).
const byName = (g) => /passione/i.test(g?.name || '');
function isHome(guild) {
  if (!guild) return false;
  const id = process.env.POTES_GUILD_ID;
  if (id) return guild.id === id;
  const all = guild.client?.guilds?.cache;
  if (all && [...all.values()].some(byName)) return byName(guild);
  return guild.id !== process.env.DISCORD_GUILD_ID;
}
const homeGuilds = (client) => [...client.guilds.cache.values()].filter(isHome);
module.exports = { isHome, homeGuilds };
