// Petite base de données en JSON : pas besoin d'installer quoi que ce soit.
// Tout est stocké dans DATA_DIR/data.json (par défaut ./data).
const fs = require('fs');
const path = require('path');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
const FILE = path.join(DATA_DIR, 'data.json');

let data = { guilds: {} };
let saveTimer = null;

function load() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(FILE)) data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  } catch (e) {
    console.error('[db] Lecture impossible, on repart de zéro :', e.message);
    data = { guilds: {} };
  }
  if (!data.guilds) data.guilds = {};
}

function saveNow() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(data));
    fs.renameSync(tmp, FILE);
  } catch (e) {
    console.error('[db] Sauvegarde impossible :', e.message);
  }
}

function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; saveNow(); }, 2000);
}

function guild(id) {
  if (!data.guilds[id]) {
    data.guilds[id] = { config: {}, users: {}, birthdays: {}, counting: { current: 0, lastUser: null, record: 0 }, tempVoices: {} };
  }
  const g = data.guilds[id];
  g.config ??= {}; g.users ??= {}; g.birthdays ??= {}; g.tempVoices ??= {};
  g.counting ??= { current: 0, lastUser: null, record: 0 };
  return g;
}

function user(guildId, userId) {
  const g = guild(guildId);
  if (!g.users[userId]) {
    g.users[userId] = { xp: 0, level: 0, coins: 100, lastMsgXp: 0, lastDaily: 0, streak: 0, lastWork: 0, lastSteal: 0, messages: 0, voiceMinutes: 0 };
  }
  return g.users[userId];
}

// Remplace toutes les données d'un serveur (rechargement d'une sauvegarde)
function replaceGuild(id, g) {
  data.guilds[id] = g;
  return guild(id);
}

load();
// Sauvegarde finale à l'arrêt (fonctionne aussi quand le bot tourne à côté du site)
process.on('exit', saveNow);

module.exports = { guild, user, save, saveNow, replaceGuild };
