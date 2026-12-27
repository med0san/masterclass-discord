/* Masterclass 1re — serveur : site, connexion avec Discord, sauvegarde de la progression, bot. */
require("./lib/env");
const express = require("express");
const crypto = require("crypto");
const path = require("path");
const { db, save } = require("./lib/db");
const site = require("./lib/site");
const { profile, leaderboard, rankOf, displayName, avatarUrl } = require("./lib/profile");
const ai = require("./lib/ai");
const tts = require("./lib/tts");
const convs = require("./lib/convs");
const pages = require("./lib/pages");

const env = k => (process.env[k] || "").trim();
const CFG = {
  clientId: env("DISCORD_CLIENT_ID"),
  clientSecret: env("DISCORD_CLIENT_SECRET"),
  botToken: env("DISCORD_BOT_TOKEN"),
  guildId: env("DISCORD_GUILD_ID"),
  invite: env("DISCORD_INVITE") || "",
  publicUrl: (env("PUBLIC_URL") || `http://localhost:${env("PORT") || 3000}`).replace(/\/+$/, ""),
  port: +(env("PORT") || 3000),
  announce: env("ANNOUNCE_CHANNEL_ID")
};
const missing = ["clientId", "clientSecret", "botToken"].filter(k => !CFG[k]);
if (missing.length) { console.error("\n❌ Il manque des infos dans le fichier .env : " + missing.join(", ") + "\n"); process.exit(1); }
const REDIRECT = CFG.publicUrl + "/auth/callback";
const SECURE = CFG.publicUrl.startsWith("https://");
pages.setBase(CFG.publicUrl);
const API = "https://discord.com/api/v10";

async function discord(pathname, opts = {}) {
  const r = await fetch(API + pathname, { ...opts, headers: { "User-Agent": "MasterclassBot (https://discord.com, 1.0)", ...(opts.headers || {}) } });
  const text = await r.text(); let data = null; try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  return { status: r.status, ok: r.ok, data };
}
async function resolveGuild() {
  if (CFG.guildId) return CFG.guildId;
  const code = (CFG.invite.match(/(?:discord\.gg|discord(?:app)?\.com\/invite)\/([\w-]+)/) || [])[1] || CFG.invite;
  if (!code) return null;
  const r = await discord(`/invites/${code}`);
  if (r.ok && r.data && r.data.guild) { CFG.guildId = r.data.guild.id; console.log(`✔ Serveur Discord trouvé grâce à l'invitation : ${r.data.guild.name} (${CFG.guildId})`); }
  else console.warn("⚠ Impossible de lire l'invitation Discord " + code + " : vérifie DISCORD_INVITE.");
  return CFG.guildId;
}

const bot = require("./potes/adapter")(CFG); // bot des potes (ancien bot : require("./bot")(CFG))

/* ---------------- sessions (cookie signé) ---------------- */
const COOKIE = "mc_sid";
const sign = v => v + "." + crypto.createHmac("sha256", db.secret).update(v).digest("base64url");
const unsign = s => { if (!s) return null; const i = s.lastIndexOf("."); if (i < 0) return null; const v = s.slice(0, i); const good = sign(v); return good.length === s.length && crypto.timingSafeEqual(Buffer.from(good), Buffer.from(s)) ? v : null; };
function cookies(req) { const o = {}; (req.headers.cookie || "").split(";").forEach(p => { const i = p.indexOf("="); if (i > 0) o[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); }); return o; }
function setCookie(res, name, val, maxAge) {
  const parts = [`${name}=${encodeURIComponent(val)}`, "Path=/", "HttpOnly", "SameSite=Lax", `Max-Age=${maxAge}`]; if (SECURE) parts.push("Secure");
  const prev = res.getHeader("Set-Cookie"); res.setHeader("Set-Cookie", [...(Array.isArray(prev) ? prev : prev ? [prev] : []), parts.join("; ")]);
}
function currentUser(req) {
  const sid = unsign(cookies(req)[COOKIE]); if (!sid) return null;
  const s = db.sessions[sid]; if (!s || s.exp < Date.now()) return null;
  return db.users[s.uid] ? { sid, uid: s.uid } : null;
}
const needAuth = (req, res, next) => { const u = currentUser(req); if (!u) return res.status(401).json({ error: "non connecté" }); req.uid = u.uid; req.sid = u.sid; next(); };

/* ---------------- application web ---------------- */
const app = express();
const soiree = require("./soiree"); // Raclette Royale, le jeu de soirée : /soiree/tv sur la télé, /soiree sur les téléphones
const cavale = require("./cavale"); // Cavale, la chasse à l'homme GPS : /cavale sur les téléphones
const passione = require("./passione").setup({ getClient: () => bot.client, publicUrl: CFG.publicUrl, clientId: CFG.clientId, clientSecret: CFG.clientSecret, botToken: CFG.botToken }); // le site du serveur des potes : passione.cv et /passione
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use((req, res, next) => { res.setHeader("X-Content-Type-Options", "nosniff"); res.setHeader("Referrer-Policy", "same-origin"); next(); });
app.use(passione.middleware); // avant tout le reste : sur passione.cv, on ne sert que le site des potes et leurs jeux
app.use(soiree.middleware("/soiree"));
app.use(cavale.middleware("/cavale"));
app.get("/appli-cavale", (req, res) => res.redirect("/cavale/Cavale.apk")); // hors de /cavale : l'appli Android l'ouvre dans le navigateur, qui sait télécharger
app.use("/api/ai", express.json({ limit: "8mb" }));                         // les photos envoyées au Prof IA
app.use("/api/ai-worker/result", express.text({ type: "*/*", limit: "4mb" })); // réponse brute du modèle local
app.use(express.json({ limit: "2mb" }));

// Connexion au site Passione : même adresse de retour que le site de maths, triée grâce au « state »
app.get("/auth/passione", passione.startLogin);
app.get("/auth/callback", passione.callback);

// 1) bouton « Se connecter avec Discord »
app.get("/auth/login", (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  setCookie(res, "mc_state", state, 600);
  const q = new URLSearchParams({ client_id: CFG.clientId, response_type: "code", redirect_uri: REDIRECT, scope: "identify guilds.join", state, prompt: "none" });
  res.redirect("https://discord.com/oauth2/authorize?" + q);
});

// 2) Discord renvoie l'élève ici
app.get("/auth/callback", async (req, res) => {
  const fail = (msg) => res.redirect("/#compte?erreur=" + encodeURIComponent(msg));
  try {
    if (req.query.error) return fail("Connexion annulée.");
    const st = cookies(req).mc_state;
    if (!req.query.code || !st || st !== req.query.state) return fail("La connexion a expiré, réessaie.");
    setCookie(res, "mc_state", "", 0);
    const tok = await discord("/oauth2/token", {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: CFG.clientId, client_secret: CFG.clientSecret, grant_type: "authorization_code", code: String(req.query.code), redirect_uri: REDIRECT })
    });
    if (!tok.ok) { console.warn("Échange du code refusé :", tok.status, tok.data); return fail("Discord a refusé la connexion (vérifie l'adresse de redirection dans le portail Discord)."); }
    const me = await discord("/users/@me", { headers: { Authorization: "Bearer " + tok.data.access_token } });
    if (!me.ok) return fail("Impossible de lire ton profil Discord.");
    const u = me.data, isNew = !db.users[u.id];
    db.users[u.id] = { ...(db.users[u.id] || { created: Date.now() }), id: u.id, username: u.username, global_name: u.global_name || null, avatar: u.avatar || null, lastLogin: Date.now() };

    // 3) on le fait rejoindre le serveur Discord automatiquement
    let joined = "already";
    const gid = await resolveGuild();
    if (gid) {
      const j = await discord(`/guilds/${gid}/members/${u.id}`, { method: "PUT", headers: { Authorization: "Bot " + CFG.botToken, "Content-Type": "application/json" }, body: JSON.stringify({ access_token: tok.data.access_token }) });
      if (j.status === 201) joined = "new"; else if (j.status === 204) joined = "already";
      else { joined = "fail"; console.warn("⚠ Ajout au serveur refusé (" + j.status + ") :", JSON.stringify(j.data), "→ le bot est-il bien sur le serveur ?"); }
    }
    db.users[u.id].inGuild = joined !== "fail";

    const sid = crypto.randomBytes(24).toString("hex");
    db.sessions[sid] = { uid: u.id, exp: Date.now() + 30 * 864e5 };
    save();
    setCookie(res, COOKIE, sign(sid), 30 * 86400);
    bot.onLinked(u.id, { isNew, joined }).catch(e => console.warn("bot.onLinked :", e.message));
    res.redirect("/#compte?" + (joined === "new" ? "bienvenue" : "ok"));
  } catch (e) { console.error(e); fail("Erreur inattendue pendant la connexion."); }
});

app.post("/auth/logout", (req, res) => { const u = currentUser(req); if (u) { delete db.sessions[u.sid]; save(); } setCookie(res, COOKIE, "", 0); res.json({ ok: true }); });

/* ---------------- API utilisée par le site ---------------- */
app.get("/api/config", (req, res) => res.json({ discord: true, invite: CFG.invite || null, bot: bot.info(), ai: { ...ai.status(), voice: tts.status().enabled } }));

/* Prof IA : réservé aux élèves connectés (évite les abus), quota quotidien par élève */
const isB64 = x => typeof x === "string" && x.length < 2.2e6 && /^[A-Za-z0-9+/=]+$/.test(x);
app.post("/api/ai", needAuth, (req, res) => {
  const b = req.body || {};
  const opts = { context: String(b.context || "").slice(0, 300), where: "site", deep: !!b.deep, oral: !!b.oral };
  // Panneau actuel : la conversation est gardée sur le serveur (et partagée avec Discord)
  if (typeof b.text === "string") {
    const text = b.text.trim().slice(0, 6000), images = b.images || [];
    if (!Array.isArray(images) || images.length > 2 || !images.every(isB64) || (!text && !images.length)) return res.status(400).json({ error: "bad" });
    if (!ai.enabled()) return res.status(503).json({ error: "off" });
    if (ai.quota(req.uid).left <= 0) return res.status(429).json({ error: "quota", limit: ai.CONF.daily });
    const c = (b.conv && convs.get(req.uid, b.conv)) || convs.create(req.uid, { from: "site", title: typeof b.title === "string" && b.title.trim() ? convs.titleFrom(b.title) : "" });
    const q = text || "Peux-tu m'aider avec cet exercice ? (photo jointe)";
    const i0 = convs.append(c, "user", q, "site"); if (images.length) c.msgs[i0].img = images.length;
    opts.expand = t => pages.expand(req.uid, t);
    const job = ai.submit(req.uid, convs.forAI(c, images), opts, {
      done: answer => { convs.append(c, "assistant", answer, "site"); bot.mirror(c, q, answer).catch(() => {}); },
      fail: () => convs.dropLastUser(c)
    });
    return res.json({ job, conv: c.id });
  }
  if (!Array.isArray(b.messages) || b.messages.length > 40) return res.status(400).json({ error: "bad" });
  let imgs = 0;
  for (const m of b.messages) {
    if (!m || typeof m.content !== "string" || m.content.length > 6000) return res.status(400).json({ error: "bad" });
    if (m.images !== undefined && (!Array.isArray(m.images) || m.images.length > 2 || !m.images.every(isB64))) return res.status(400).json({ error: "bad" });
    imgs += (m.images || []).length;
  }
  if (imgs > 6) return res.status(400).json({ error: "bad" });
  if (!ai.enabled()) return res.status(503).json({ error: "off" });
  if (ai.quota(req.uid).left <= 0) return res.status(429).json({ error: "quota", limit: ai.CONF.daily });
  if (b.async) return res.json({ job: ai.submit(req.uid, b.messages, opts) });
  // ancienne version du panneau encore en cache chez l'élève : réponse en une fois
  ai.ask(req.uid, b.messages, opts).then(r => res.json({ text: r.text, left: r.left === Infinity ? null : r.left }))
    .catch(e => res.status(e.code === "quota" ? 429 : e.code === "off" ? 503 : 502).json({ error: e.code || "api", limit: ai.CONF.daily }));
});
app.get("/api/ai/job/:id", needAuth, (req, res) => { const j = ai.job(req.uid, req.params.id); if (!j) return res.status(404).json({ error: "inconnu" }); res.json(j); });
/* Conversations du Prof IA (les mêmes que sur Discord) */
const convOut = c => ({ id: c.id, title: c.title || "Conversation", from: c.from, discord: !!c.thread, dm: !!c.dm, u: c.u, msgs: c.msgs.map(m => ({ role: m.role, content: m.content, src: m.src, img: m.img || 0 })) });
app.get("/api/convs", needAuth, (req, res) => res.json({ convs: convs.list(req.uid), discord: !!bot.info().ready }));
app.get("/api/convs/:id", needAuth, (req, res) => { const c = convs.get(req.uid, req.params.id); if (!c) return res.status(404).json({ error: "inconnu" }); res.json(convOut(c)); });
app.delete("/api/convs/:id", needAuth, (req, res) => res.json({ ok: convs.remove(req.uid, req.params.id) }));
app.post("/api/convs/:id/discord", needAuth, async (req, res) => {
  const c = convs.get(req.uid, req.params.id); if (!c) return res.status(404).json({ error: "inconnu" });
  try { const o = await bot.openConversation(req.uid, c); res.json({ url: o.url, dm: !!c.dm }); }
  catch (e) { res.status(503).json({ error: e.code === 50007 ? "dm" : "discord", invite: CFG.invite || null }); }
});
/* Voix du Prof IA (ElevenLabs) : si indisponible, le navigateur lit lui-même la réponse */
app.post("/api/tts", needAuth, async (req, res) => {
  try {
    const audio = await tts.speak(req.uid, (req.body || {}).text, ai.isOwner(req.uid));
    res.setHeader("Content-Type", "audio/mpeg"); res.setHeader("Cache-Control", "private, max-age=3600"); res.end(audio);
  } catch (e) { res.status(e.code === "bad" ? 400 : 503).json({ error: e.code || "api", fallback: true }); }
});
app.get("/api/ai/quota", needAuth, (req, res) => { const q = ai.quota(req.uid); res.json({ ...ai.status(), voice: tts.status().enabled, left: q.left === Infinity ? null : q.left, limit: q.limit === Infinity ? null : q.limit }); });

/* Programme du PC qui fait tourner le modèle local (voir pc/prof-ia-worker.ps1) */
app.get("/api/ai-worker/next", (req, res) => { if (!ai.workerAuth(req.headers.authorization)) return res.status(401).end(); ai.workerNext(res); });
app.post("/api/ai-worker/result", (req, res) => {
  if (!ai.workerAuth(req.headers.authorization)) return res.status(401).end();
  const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  res.json({ ok: ai.workerResult(String(req.query.id || ""), raw) });
});

/* page de cours personnelle, visible seulement par le propriétaire du site */
app.get("/moi/second-degre", (req, res) => {
  const cu = currentUser(req);
  if (!cu) return res.redirect("/auth/login");
  if (!ai.isOwner(cu.uid)) return res.status(404).send("Page introuvable");
  res.setHeader("Cache-Control", "private, no-store");
  res.sendFile(path.join(__dirname, "perso", "second-degre.html"));
});

app.get("/api/me", (req, res) => {
  const cu = currentUser(req); if (!cu) return res.json({ user: null });
  req.uid = cu.uid;
  const p = profile(req.uid);
  res.json({ user: { id: p.user.id, name: displayName(p.user), username: p.user.username, avatar: avatarUrl(p.user), inGuild: !!p.user.inGuild, owner: ai.isOwner(p.user.id) },
    total: p.total, siteXp: p.stats.xp, discord: p.discord, level: p.level, stats: p.stats, rank: rankOf(req.uid), levels: site.LEVELS });
});

app.get("/api/progress", needAuth, (req, res) => { const p = db.progress[req.uid]; res.json({ state: p ? p.state : null, updated: p ? p.updated : null }); });

app.post("/api/progress", needAuth, (req, res) => {
  const inc = req.body && req.body.state;
  if (!inc || typeof inc !== "object" || Array.isArray(inc)) return res.status(400).json({ error: "progression invalide" });
  const before = profile(req.uid);
  const prev = db.progress[req.uid];
  const merged = site.merge(inc, prev && prev.state, !!req.body.first);
  db.progress[req.uid] = { state: merged, updated: Date.now() };
  save();
  const after = profile(req.uid);
  if (after.level.i > before.level.i) bot.onLevelUp(req.uid, after).catch(() => {});
  res.json({ state: merged, total: after.total, level: after.level });
});

app.get("/api/leaderboard", (req, res) => {
  const me = currentUser(req);
  res.json({ me: me ? me.uid : null, rows: leaderboard(50).map(p => ({ id: p.user.id, name: displayName(p.user), avatar: avatarUrl(p.user), total: p.total, pct: p.stats.pct, done: p.stats.done, streak: p.stats.streak, level: { name: p.level.name, emoji: p.level.emoji } })) });
});

/* ---------------- fichiers du site ---------------- */
// Pages et scripts : le navigateur revérifie à chaque visite (sinon une mise à jour peut rester invisible jusqu'à 1 h).
// Polices et images de KaTeX : gardées 7 jours.
/* Fiches d'exercices créées par le Prof IA (publiques, avec un identifiant difficile à deviner) */
app.get("/p/:id", (req, res) => {
  const p = pages.get(req.params.id);
  if (!p) return res.status(404).type("html").send("<!doctype html><meta charset=utf-8><p style='font-family:sans-serif;padding:24px'>Cette fiche n'existe pas (ou plus).</p>");
  res.type("html").send(pages.pageHtml(p));
});
app.get("/favicon.ico", (req, res) => res.redirect(301, "/icon-32.png"));
app.use(express.static(path.join(__dirname, "public"), { extensions: ["html"], setHeaders: (res, f) => {
  res.setHeader("Cache-Control", /\.(html|js|css)$/.test(f) && !/[\\/]vendor[\\/]/.test(f) ? "no-cache" : "public, max-age=604800");
} }));
app.use((req, res) => res.status(404).send("Page introuvable"));

const httpServer = app.listen(CFG.port, async () => {
  console.log(`\n✔ Site lancé : ${CFG.publicUrl}`);
  console.log(`  Adresse de redirection à mettre dans le portail Discord (OAuth2 → Redirects) :\n  ${REDIRECT}\n`);
  await resolveGuild().catch(() => {});
  bot.start().catch(e => console.error("❌ Le bot n'a pas pu démarrer :", e.message));
});
soiree.attach(httpServer, "/soiree");
cavale.attach(httpServer, "/cavale");
httpServer.on("upgrade", (req, socket) => { if (!/^\/(soiree|cavale)\/ws(\?|$)/.test(req.url || "")) socket.destroy(); });
