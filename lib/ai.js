/* Prof IA — partagé par le site et le bot.
   Moteur principal : un modèle local (Ollama) qui tourne sur le PC du créateur.
   Le PC n'est jamais exposé sur Internet : un petit programme (prof-ia-worker.ps1) vient lui-même
   chercher les questions ici (/api/ai-worker/next) et renvoie les réponses (/api/ai-worker/result).
   Moteur de secours facultatif : l'API Claude, si ANTHROPIC_API_KEY est réglée.
   Chaque élève a un quota quotidien (AI_DAILY_LIMIT) ; le créateur n'a pas de limite. */
const crypto = require("crypto");
const { db, save } = require("./db");

const env = k => (process.env[k] || "").trim();
const CONF = {
  key: env("ANTHROPIC_API_KEY"),
  model: env("AI_MODEL") || "claude-haiku-5-5",
  base: (env("ANTHROPIC_BASE_URL") || "https://api.anthropic.com").replace(/\/+$/, ""),
  localModel: env("AI_LOCAL_MODEL") || "qwen3-vl:4b-instruct", // réponses rapides (quelques secondes)
  deepModel: env("AI_DEEP_MODEL") || "qwen3-vl:4b",              // « réflexion approfondie » : plus lent, plus fiable
  daily: +(env("AI_DAILY_LIMIT") || 30),
  owner: env("OWNER_DISCORD_ID") || "962758844734402650"
};
// Jeton du programme du PC : dérivé du secret Discord (jamais stocké en clair ici)
const WORKER_TOKEN = env("AI_WORKER_TOKEN") || (env("DISCORD_CLIENT_SECRET")
  ? crypto.createHmac("sha256", env("DISCORD_CLIENT_SECRET")).update("masterclass-ai-worker").digest("hex").slice(0, 40) : "");

const parisDay = () => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
const isOwner = uid => !!uid && String(uid) === CONF.owner;

/* ---------------- quota ---------------- */
function quota(uid) {
  if (isOwner(uid)) return { left: Infinity, limit: Infinity };
  const u = (db.aiUse || {})[uid]; const used = u && u.d === parisDay() ? u.n : 0;
  return { left: Math.max(0, CONF.daily - used), limit: CONF.daily };
}
function spend(uid) {
  if (isOwner(uid)) return;
  db.aiUse = db.aiUse || {};
  const d = parisDay(), u = db.aiUse[uid];
  db.aiUse[uid] = u && u.d === d ? { d, n: u.n + 1 } : { d, n: 1 };
  save();
}

/* ---------------- consignes ---------------- */
function dailyText() {
  const D = db.daily; if (!D || !D.ex || D.date !== parisDay()) return "";
  const site = require("./site");
  return [D.ex.tex ? site.texToText(D.ex.tex) : "", site.richToDiscord(D.ex.ask || "")].filter(Boolean).join(" — ");
}
function systemPrompt({ context, where, oral, extra }) {
  const daily = dailyText();
  return [
    "Tu es le « Prof IA » de la Masterclass Maths 1re, un site de révision de spécialité mathématiques de Première et de Terminale et de spécialité physique-chimie de Première et de Terminale (programme français : épreuve anticipée de Première et bac).",
    "Tu parles à un élève de lycée, en français, en le tutoyant, avec bienveillance et précision.",
    "Méthode : comprends d'abord où il bloque, explique pas à pas, donne des exemples chiffrés, vérifie la compréhension par une petite question. Pour un exercice, guide-le avec des indices avant de donner la solution complète ; donne la solution rédigée s'il la demande explicitement ou après deux essais.",
    "Si l'élève envoie une photo, commence par recopier l'énoncé que tu lis pour qu'il vérifie, puis aide-le.",
    "Rigueur : vérifie chaque calcul. En physique-chimie, donne toujours l'unité et un nombre raisonnable de chiffres significatifs. Si tu n'es pas sûr, dis-le. Reste dans le programme de spécialité du lycée (Première ou Terminale) et adapte-toi au niveau de l'élève : la page qu'il regarde l'indique souvent.",
    where === "discord"
      ? "Format : tu écris sur Discord, qui n'affiche pas LaTeX. Écris les maths en Unicode lisible : x², √2, π, ≤, ≥, ≠, −, ×, fractions a/b, indices uₙ. Réponse courte (moins de 1 500 caractères)."
      : [
        "Format : écris les formules en LaTeX entre $…$ (en ligne) ou $$…$$ (centrées), par exemple $\\Delta=b^2-4ac$ ou $\\dfrac{-b}{2a}$. Utilise **gras** et des listes courtes. Au plus 250 mots sauf demande contraire.",
        "Pour montrer une courbe, ajoute un bloc exactement de cette forme (le site la tracera avec précision ; jusqu'à 3 courbes) :",
        "```graphe\ny = x^2 - 4x + 3\ny = 2x - 1\nx : -2 ; 6\n```",
        "Dans ce bloc : une ligne « y = … » par courbe, écrite avec x, + - * / ^, sqrt(), exp(), cos(), sin(), abs(), pi ; la ligne « x : a ; b » fixe la fenêtre (facultative). Pas de LaTeX dans ce bloc.",
        oral ? "Conversation orale : ta réponse sera lue à voix haute. Fais court et naturel (au plus 80 mots, 2 ou 3 phrases), comme un prof qui parle ; une seule idée à la fois, puis une petite question pour continuer. Évite les listes et les longues formules." : ""
      ].filter(Boolean).join("\n"),
    "Si l'élève sort complètement du sujet scolaire, ramène-le gentiment aux révisions.",
    "Liens : n'écris jamais d'adresse web ni de lien vers un exercice précis (tu ne connais pas les adresses du site). Si tu veux renvoyer vers le cours, dis simplement « dans la fiche du chapitre sur le site ».",
    "Exercices : si l'élève demande des exercices, une fiche, un entraînement ou une page d'exercices, ne rédige pas l'exercice dans ta réponse. Écris seulement, sur une ligne à part, [[PAGE: thème précis]] (par exemple [[PAGE: forme canonique d'un polynôme du second degré]]) et une phrase d'accompagnement : une fiche corrigée sera créée et son lien ajouté automatiquement.",
    extra || "",
    context ? `Page que l'élève regarde en ce moment : ${context}` : "",
    daily ? `Défi du jour en cours (concours entre élèves) : « ${daily} ». Ne donne NI la réponse NI la méthode complète de ce défi ; tu peux seulement rappeler la notion de cours concernée.` : ""
  ].filter(Boolean).join("\n");
}

/* ---------------- moteur local (file d'attente servie par le PC) ---------------- */
const queue = [];            // jobs en attente { id, body, resolve, reject, t }
const running = new Map();   // id -> job envoyé au PC
const waiters = [];          // requêtes /next du PC en attente
let lastSeen = 0;
// En ligne : le PC vient de demander du travail, attend une question, ou est en train d'en traiter une
let lastSent = 0;
const localOnline = () => waiters.length > 0 || Date.now() - lastSeen < 45e3 || (running.size > 0 && Date.now() - lastSent < 300e3);

function cleanMessages(messages, withImages) {
  const out = messages.filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && (m.content.trim() || (m.images || []).length))
    .slice(-16).map(m => ({ role: m.role, content: m.content.slice(0, 3000), images: withImages && m.role === "user" && Array.isArray(m.images) ? m.images.slice(0, 2) : [] }));
  while (out.length && out[0].role !== "user") out.shift();
  // seules les photos des 2 derniers messages de l'élève sont renvoyées (le reste alourdirait tout)
  let seen = 0; for (let k = out.length - 1; k >= 0; k--) if (out[k].images.length) { if (++seen > 2) out[k].images = []; }
  return out;
}
function dispatch() {
  while (waiters.length && queue.length) {
    const w = waiters.shift(), job = queue.shift();
    clearTimeout(w.timer); running.set(job.id, job); job.sent = lastSent = Date.now();
    w.res.json({ id: job.id, body: job.body });
  }
}
function askLocal(msgs, opts) {
  const deep = !!opts.deep;
  const body = JSON.stringify({
    model: deep ? CONF.deepModel : CONF.localModel, stream: false, keep_alive: "10m", ...(deep ? { think: true } : {}),
    options: { num_ctx: 8192, temperature: deep ? 0.3 : 0.4, num_predict: deep ? 6000 : (opts.maxTokens ? opts.maxTokens * 2 : 1500) },
    messages: [{ role: "system", content: systemPrompt(opts) }, ...msgs.map(m => m.images.length ? m : { role: m.role, content: m.content })]
  });
  return new Promise((resolve, reject) => {
    const job = { id: crypto.randomBytes(8).toString("hex"), body, resolve, reject, t: Date.now() };
    job.timer = setTimeout(() => { // 5 minutes maximum, file d'attente comprise
      const i = queue.indexOf(job); if (i >= 0) queue.splice(i, 1); running.delete(job.id);
      const e = new Error("délai dépassé"); e.code = "timeout"; reject(e);
    }, 300e3);
    queue.push(job); dispatch();
  });
}
// Appelé par la route du PC : renvoie un job, ou null après `wait` ms
function workerNext(res, wait = 25e3) {
  lastSeen = Date.now();
  const w = { res, timer: null };
  w.timer = setTimeout(() => { const i = waiters.indexOf(w); if (i >= 0) waiters.splice(i, 1); lastSeen = Date.now(); res.status(204).end(); }, wait);
  res.on("close", () => { const i = waiters.indexOf(w); if (i >= 0) { waiters.splice(i, 1); clearTimeout(w.timer); } });
  waiters.push(w); dispatch();
}
function workerResult(id, raw) {
  lastSeen = Date.now();
  const job = running.get(id); if (!job) return false;
  running.delete(id); clearTimeout(job.timer);
  let data = null; try { data = JSON.parse(raw); } catch (e) { /* réponse illisible */ }
  if (!data || data.error || !data.message) { const e = new Error("modèle local : " + ((data && data.error) || "réponse illisible")); e.code = "api"; job.reject(e); return true; }
  let text = String(data.message.content || "").replace(/<think>[\s\S]*?<\/think>/g, "").trim();
  if (!text) text = "Je n'ai pas réussi à finir ma réflexion. Peux-tu reformuler ta question plus simplement, ou la découper en étapes ?";
  job.resolve(text);
  return true;
}
const workerAuth = h => { const m = /^Bearer\s+(.+)$/.exec(h || ""); if (!m || !WORKER_TOKEN) return false;
  const a = Buffer.from(m[1]), b = Buffer.from(WORKER_TOKEN); return a.length === b.length && crypto.timingSafeEqual(a, b); };

/* ---------------- moteur de secours : API Claude ---------------- */
async function askClaude(msgs, opts) {
  const messages = msgs.map(m => ({ role: m.role, content: m.images.length
    ? [...m.images.map(data => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } })), { type: "text", text: m.content || "Voici une photo." }]
    : m.content }));
  const r = await fetch(CONF.base + "/v1/messages", {
    method: "POST", headers: { "content-type": "application/json", "x-api-key": CONF.key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: CONF.model, max_tokens: opts.maxTokens || 1200, system: systemPrompt(opts), messages }), signal: AbortSignal.timeout(90e3)
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) { const e = new Error((data && data.error && data.error.message) || "HTTP " + r.status); e.code = "api"; throw e; }
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("").trim();
}

/* ---------------- point d'entrée ---------------- */
const status = () => ({ local: localOnline(), claude: !!CONF.key, queue: queue.length + running.size });
const enabled = () => localOnline() || !!CONF.key;

// messages : [{ role: "user" | "assistant", content: string, images?: [base64 jpeg] }]
async function ask(uid, messages, opts = {}) {
  const useLocal = localOnline();
  if (!useLocal && !CONF.key) { const e = new Error("off"); e.code = "off"; throw e; }
  if (quota(uid).left <= 0) { const e = new Error("quota"); e.code = "quota"; throw e; }
  const msgs = cleanMessages(messages, true);
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") { const e = new Error("vide"); e.code = "bad"; throw e; }
  let text = useLocal ? await askLocal(msgs, opts) : await askClaude(msgs, opts);
  spend(uid);
  // nettoyage (liens, fiches demandées) : fourni par l'appelant pour éviter une dépendance circulaire
  if (typeof opts.expand === "function") { try { text = await opts.expand(text); } catch (e) { console.warn("Prof IA (suite) :", e.message); } }
  return { text, left: quota(uid).left, engine: useLocal ? "local" : "claude" };
}

/* Tâches du site : réponse récupérée par interrogations successives (évite les coupures des longues requêtes) */
const jobs = new Map();
function submit(uid, messages, opts, hooks = {}) {
  const id = crypto.randomBytes(9).toString("hex");
  const j = { uid, status: "pending", t: Date.now() };
  jobs.set(id, j);
  ask(uid, messages, opts).then(r => { Object.assign(j, { status: "done", text: r.text, left: r.left }); if (hooks.done) try { hooks.done(r.text); } catch (e) { console.warn("Prof IA (suite) :", e.message); } })
    .catch(e => { Object.assign(j, { status: "error", error: e.code || "api" }); if (hooks.fail) try { hooks.fail(e); } catch (x) { /* ignore */ } });
  for (const [k, v] of jobs) if (Date.now() - v.t > 15 * 60e3) jobs.delete(k);
  return id;
}
function job(uid, id) {
  const j = jobs.get(id); if (!j || j.uid !== uid) return null;
  return { status: j.status, text: j.text, left: j.left === Infinity ? null : j.left, error: j.error, queue: queue.length, waited: Math.round((Date.now() - j.t) / 1000) };
}

module.exports = { ask, submit, job, quota, isOwner, enabled, status, workerNext, workerResult, workerAuth, CONF };
