/* Petite base de données dans un fichier JSON (data/db.json).
   Écriture sûre : on écrit dans un fichier temporaire puis on le renomme. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");

const DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const FILE = path.join(DIR, "db.json");
fs.mkdirSync(DIR, { recursive: true });

let db = { users: {}, progress: {}, sessions: {}, discordXp: {}, daily: {}, solved: {}, roles: {}, secret: null };
try { db = Object.assign(db, JSON.parse(fs.readFileSync(FILE, "utf8"))); } catch (e) { /* première fois */ }
if (!db.secret) db.secret = crypto.randomBytes(32).toString("hex");

let timer = null;
function writeNow() {
  timer = null;
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, FILE);
}
function save() { if (!timer) timer = setTimeout(writeNow, 400); }
function flush() { if (timer) { clearTimeout(timer); writeNow(); } }
process.on("exit", flush);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { flush(); process.exit(0); });

// nettoyage des sessions expirées
setInterval(() => { const now = Date.now(); let ch = false; for (const [k, s] of Object.entries(db.sessions)) if (s.exp < now) { delete db.sessions[k]; ch = true; } if (ch) save(); }, 3600e3).unref();

module.exports = { db, save, flush, FILE };
