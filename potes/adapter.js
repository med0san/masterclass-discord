/* Branche le « bot des potes » à la place de l'ancien bot Masterclass.
   Le site continue de tourner normalement ; les fonctions Discord propres à
   Masterclass (annonces de niveau, conversations Prof IA sur Discord) sont désactivées.
   Pour revenir à l'ancien bot : dans server.js, remets  require("./bot")(CFG)  */
const potes = require("./bot");

module.exports = function makeAdapter(CFG) {
  return {
    start: () => potes.start(CFG.botToken),
    info: () => ({ ready: false, name: potes.info().name, inGuild: null, profia: null, guild: CFG.guildId || null }),
    onLinked: async () => {},
    onLevelUp: async () => {},
    syncRoles: async () => {},
    mirror: async () => {},
    openConversation: async () => { throw new Error("Discord n'est plus relié au Prof IA"); },
    addBotUrl: () => null,
    get client() { return potes.getClient(); },
  };
};
