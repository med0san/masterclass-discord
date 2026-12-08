/* Petite base de données dans un fichier JSON (data/db.json).
   Écriture sûre : on écrit dans un fichier temporaire puis on le renomme. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const FILE = path.join(DIR, "db.json");
fs.mkdirSync(DIR, { recursive: true });

let db = { users: {}, progress: {}, sessions: {}, discordXp: {}, daily: {}, solved: {}, roles: {}, secret: null };
let fresh = true; // vrai si aucune base n'existait sur le disque au démarrage (ex. après un redéploiement)
try { db = Object.assign(db, JSON.parse(fs.readFileSync(FILE, "utf8"))); fresh = false; } catch (e) { /* première fois */ }
if (!db.secret) db.secret = crypto.randomBytes(32).toString("hex");

let timer = null;
function writeNow() {
  timer = null;
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, FILE);
}
const listeners = [], shutdownHooks = [];
function save() { if (!timer) timer = setTimeout(writeNow, 400); for (const f of listeners) try { f(); } catch (e) { /* ignore */ } }
function flush() { if (timer) { clearTimeout(timer); writeNow(); } }
const onSave = f => listeners.push(f);
const onShutdown = f => shutdownHooks.push(f);
// Remplace le contenu de la base (restauration d'une sauvegarde) en gardant le même objet partagé.
// Les entrées créées localement depuis le démarrage sont conservées par-dessus.
function restore(data) {
  const local = JSON.parse(JSON.stringify(db));
  for (const k of Object.keys(db)) delete db[k];
  Object.assign(db, data);
  for (const k of ["users", "progress", "sessions", "discordXp", "solved", "roles", "convs", "exams", "pages", "dmOptIn"]) db[k] = Object.assign({}, data[k] || {}, local[k] || {});
  if (!db.secret) db.secret = local.secret;
  fresh = false; save();
}
process.on("exit", flush);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => {
  flush();
  Promise.race([Promise.allSettled(shutdownHooks.map(f => f())), new Promise(r => setTimeout(r, 8000))]).finally(() => process.exit(0));
});

// nettoyage des sessions expirées
setInterval(() => { const now = Date.now(); let ch = false; for (const [k, s] of Object.entries(db.sessions)) if (s.exp < now) { delete db.sessions[k]; ch = true; } if (ch) save(); }, 3600e3).unref();

module.exports = { db, save, flush, FILE, onSave, onShutdown, restore, isFresh: () => fresh };
