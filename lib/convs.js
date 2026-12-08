/* Conversations avec le Prof IA, partagées entre le site et Discord.
   Une conversation = une « instance » du Prof IA avec sa propre mémoire.
   Sur Discord, elle vit dans un fil privé (ou en message privé) ; sur le site, dans le panneau du Prof IA. */
const crypto = require("crypto");
const { db, save } = require("./db");

const MAX_PER_USER = 15, MAX_MSGS = 40, MAX_LEN = 6000, MAX_TOTAL = 3000, MAX_AGE = 60 * 86400e3;
const all = () => db.convs || (db.convs = {});

function create(uid, { title, from = "site", msgs = [] } = {}) {
  const id = crypto.randomBytes(6).toString("hex");
  const c = { id, uid: String(uid), title: title ? String(title).slice(0, 80) : "", from, msgs: [], t: Date.now(), u: Date.now(), thread: null, dm: false };
  all()[id] = c;
  for (const m of msgs) append(c, m.role, m.content, m.src || from, true);
  prune(uid); save();
  return c;
}
const get = (uid, id) => { const c = id && all()[id]; return c && c.uid === String(uid) ? c : null; };
const byId = id => (id && all()[id]) || null;
const byThread = chId => Object.values(all()).find(c => c.thread === chId && !c.dm) || null;

function titleFrom(text) {
  const t = String(text || "").replace(/\$+/g, "").replace(/[\\{}]/g, "").replace(/\s+/g, " ").trim();
  return t.length > 60 ? t.slice(0, 59) + "…" : t || "Nouvelle conversation";
}
function append(c, role, content, src, quiet) {
  content = String(content || "").slice(0, MAX_LEN);
  c.msgs.push({ role, content, src: src || "site", t: Date.now() });
  if (c.msgs.length > MAX_MSGS) c.msgs.splice(0, c.msgs.length - MAX_MSGS);
  if (!c.title && role === "user") c.title = titleFrom(content);
  c.u = Date.now();
  if (!quiet) save();
  return c.msgs.length - 1;
}
// retire le dernier message de l'élève si l'IA n'a pas pu répondre
function dropLastUser(c) { const m = c.msgs[c.msgs.length - 1]; if (m && m.role === "user") { c.msgs.pop(); save(); } }
function remove(uid, id) { const c = get(uid, id); if (!c) return false; delete all()[id]; save(); return true; }
function list(uid) {
  return Object.values(all()).filter(c => c.uid === String(uid) && c.msgs.length).sort((a, b) => b.u - a.u)
    .map(c => ({ id: c.id, title: c.title || "Conversation", from: c.from, n: c.msgs.length, u: c.u, discord: !!c.thread }));
}
// Messages prêts pour l'IA (texte seul ; les photos ne sont jointes qu'au dernier message)
function forAI(c, images) {
  const out = c.msgs.map(m => ({ role: m.role, content: m.content }));
  if (images && images.length && out.length) out[out.length - 1].images = images;
  return out;
}
function prune(uid) {
  const now = Date.now(), A = all();
  for (const [k, c] of Object.entries(A)) if (now - c.u > MAX_AGE) delete A[k];
  const mine = Object.values(A).filter(c => c.uid === String(uid)).sort((a, b) => b.u - a.u);
  for (const c of mine.slice(MAX_PER_USER)) delete A[c.id];
  const every = Object.values(A);
  if (every.length > MAX_TOTAL) for (const c of every.sort((a, b) => a.u - b.u).slice(0, every.length - MAX_TOTAL)) delete A[c.id];
}

module.exports = { create, get, byId, byThread, append, dropLastUser, remove, list, forAI, titleFrom };
