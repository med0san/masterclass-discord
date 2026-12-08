/* Prof IA (Claude, via l'API d'Anthropic) — partagé par le site et le bot.
   Inactif tant que la variable ANTHROPIC_API_KEY n'est pas réglée chez l'hébergeur.
   Chaque élève a un quota quotidien (AI_DAILY_LIMIT) ; le créateur du site n'a pas de limite. */
const { db, save } = require("./db");

const env = k => (process.env[k] || "").trim();
const CONF = {
  key: env("ANTHROPIC_API_KEY"),
  model: env("AI_MODEL") || "claude-haiku-5-5",
  base: (env("ANTHROPIC_BASE_URL") || "https://api.anthropic.com").replace(/\/+$/, ""),
  daily: +(env("AI_DAILY_LIMIT") || 25),
  owner: env("OWNER_DISCORD_ID") || "962758844734402650"
};

const parisDay = () => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
const isOwner = uid => !!uid && String(uid) === CONF.owner;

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

function systemPrompt({ context, daily, where }) {
  return [
    "Tu es le « Prof IA » de la Masterclass Maths 1re, un site de révision de spécialité mathématiques de Première (programme français).",
    "Tu parles à un élève de lycée, en français, en le tutoyant, avec bienveillance et précision.",
    "Méthode : comprends d'abord où il bloque, explique pas à pas, donne des exemples chiffrés, vérifie la compréhension par une petite question. Pour un exercice, guide-le avec des indices avant de donner la solution complète ; donne la solution rédigée s'il la demande explicitement ou après deux essais.",
    "Rigueur : vérifie chaque calcul. Si tu n'es pas sûr, dis-le. Reste dans le programme de Première (pas de notions de Terminale sauf si l'élève le demande).",
    where === "discord"
      ? "Format : tu écris sur Discord, qui n'affiche pas LaTeX. Écris les maths en Unicode lisible : x², √2, π, ≤, ≥, ≠, −, ×, fractions en a/b, indices uₙ. Réponse courte (moins de 1 500 caractères), markdown Discord simple."
      : "Format : écris les formules en LaTeX entre $…$ (en ligne) ou $$…$$ (centrées), par exemple $\\Delta=b^2-4ac$ ou $\\dfrac{-b}{2a}$. Utilise **gras** et des listes courtes. Pas de titres longs. Réponse concise : au plus 250 mots sauf si l'élève demande plus de détails.",
    "Si l'élève sort complètement du sujet scolaire, ramène-le gentiment aux révisions. N'invente jamais de contenu du site.",
    context ? `Page que l'élève regarde en ce moment : ${context}` : "",
    daily ? `Défi du jour en cours (concours entre élèves) : « ${daily} ». Ne donne NI la réponse NI la méthode complète de ce défi ; tu peux seulement rappeler la notion de cours concernée.` : ""
  ].filter(Boolean).join("\n");
}

// messages : [{ role: "user" | "assistant", content: string }]
function dailyText() {
  const D = db.daily; if (!D || !D.ex || D.date !== parisDay()) return "";
  const site = require("./site");
  return [D.ex.tex ? site.texToText(D.ex.tex) : "", site.richToDiscord(D.ex.ask || "")].filter(Boolean).join(" — ");
}
async function ask(uid, messages, opts = {}) {
  opts = { ...opts, daily: dailyText() };
  if (!CONF.key) { const e = new Error("off"); e.code = "off"; throw e; }
  const q = quota(uid);
  if (q.left <= 0) { const e = new Error("quota"); e.code = "quota"; throw e; }
  const clean = messages.filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-16).map(m => ({ role: m.role, content: m.content.slice(0, 3000) }));
  while (clean.length && clean[0].role !== "user") clean.shift();
  if (!clean.length || clean[clean.length - 1].role !== "user") { const e = new Error("vide"); e.code = "bad"; throw e; }
  const r = await fetch(CONF.base + "/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": CONF.key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: CONF.model, max_tokens: opts.maxTokens || 1200, system: systemPrompt(opts), messages: clean }),
    signal: AbortSignal.timeout(60e3)
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) { const e = new Error((data && data.error && data.error.message) || "HTTP " + r.status); e.code = "api"; e.status = r.status; throw e; }
  const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("").trim();
  spend(uid);
  return { text, left: quota(uid).left };
}

module.exports = { ask, quota, isOwner, enabled: () => !!CONF.key, CONF };
