// 🔔 Petit bus d'événements du jeu : les quêtes et les succès écoutent ce qui se passe
// (braquage gagné, roll, coffre ouvert…) sans que chaque jeu ait à les connaître.
const { EventEmitter } = require('events');
const bus = new EventEmitter();
bus.setMaxListeners(50);
const emit = (name, gid, uid, n = 1, extra) => { try { bus.emit(name, gid, uid, n, extra); bus.emit('*', name, gid, uid, n, extra); } catch (e) { console.error('[potes] hook', name, e); } };
module.exports = { on: (n, f) => bus.on(n, f), emit };
