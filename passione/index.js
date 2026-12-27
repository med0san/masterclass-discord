/* Le site du serveur Discord « Passione » : l'album de la bande.
   Il lit les données du bot des potes (potes/), qui tourne dans le même programme.
   Pour jouer (roue, coffre, roll…), il lance les vraies commandes du bot : voir jouer.js.

   Adresses : https://passione.cv (dès que le domaine est branché) et <site Masterclass>/passione en attendant.
   Qui voit quoi :
     - sans connexion : seulement des nombres (membres, monde en vocal, jackpot). Aucun pseudo, aucune photo.
     - connecté ET membre du serveur Discord : tout l'album.
   Deux façons d'entrer : « Se connecter avec Discord » sur le site, ou /site sur Discord (lien perso, 10 min, une seule fois). */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PUB = path.join(__dirname, 'public');
const GUIDES = path.join(__dirname, '..', 'potes', 'assets', 'strategies');
const DOMAIN = 'passione.cv';
const HOSTS = new Set([DOMAIN, 'www.' + DOMAIN]);
const SHARED = /^\/(soiree|cavale|appli-cavale)(\/|$)/; // les jeux des potes, servis aussi sur passione.cv
const COOKIE = 'pas_sid', NONCE = 'pas_n';
const SESSION_DAYS = 60, TICKET_MS = 10 * 60_000, DAY = 86_400_000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const CSP = "default-src 'self'; img-src 'self' data: blob: https://cdn.discordapp.com https://media.discordapp.net https://s4.anilist.co https://cdn.myanimelist.net; media-src https://cdn.discordapp.com https://media.discordapp.net; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";

let conf = null; // { getClient, publicUrl, clientId, clientSecret, botToken }
let domainOn = false; // passione.cv répond bien avec ce site
const pending = new Map(); // connexions Discord en cours : state → { retour, nonce, exp }
const tickets = new Map(); // billets d'entrée : jeton → { uid, nonce, exp }

// ---------- Outils ----------
const b64 = (buf) => Buffer.from(buf).toString('base64url');
// La clé vient du token du bot : les connexions survivent aux redéploiements (le conteneur, lui, repart de zéro)
const key = () => crypto.createHash('sha256').update('passione:session:' + conf.botToken).digest();
const sign = (v) => crypto.createHmac('sha256', key()).update(v).digest('base64url');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
function sweep(map) { const now = Date.now(); for (const [k, v] of map) if (v.exp < now) map.delete(k); if (map.size > 5000) map.clear(); }
function cookies(req) {
  const o = {};
  for (const p of (req.headers.cookie || '').split(';')) { const i = p.indexOf('='); if (i > 0) try { o[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); } catch { /* cookie illisible */ } }
  return o;
}
function setCookie(res, name, val, maxAge) {
  const secure = conf.publicUrl.startsWith('https://') ? '; Secure' : '';
  res.append('Set-Cookie', `${name}=${encodeURIComponent(val)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}
function sessionUser(req) {
  const [uid, exp, sig] = String(cookies(req)[COOKIE] || '').split('.');
  if (!uid || !exp || !sig || !same(sig, sign(`${uid}.${exp}`)) || +exp < Date.now()) return null;
  return uid;
}
function openSession(res, uid) {
  const v = `${uid}.${Date.now() + SESSION_DAYS * DAY}`;
  setCookie(res, COOKIE, `${v}.${sign(v)}`, SESSION_DAYS * 86400);
}
function sendJson(req, res, obj, status = 200) {
  const body = Buffer.from(JSON.stringify(obj));
  res.status(status).set({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store', Vary: 'Accept-Encoding, Cookie' });
  if (body.length > 1500 && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) return res.set('Content-Encoding', 'gzip').end(zlib.gzipSync(body));
  res.end(body);
}
const url = () => (process.env.PASSIONE_URL || (domainOn ? `https://${DOMAIN}` : `${conf.publicUrl}/passione`)).replace(/\/+$/, '');

// ---------- Heure de Paris ----------
const { parisNow, lottery, jackpot, lotPlayers, boosted, LOTTERY, LOTTERY_HOUR, DRAW_HOUR, WEEK_REWARDS } = require('../potes/features/weekly');
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function parisToUtc(y, m, d, h) { // une heure de Paris → horodatage (gère l'heure d'été)
  const guess = Date.UTC(y, m - 1, d, h);
  const p = parisNow(new Date(guess));
  return guess - (Date.UTC(p.y, p.m - 1, p.d, p.h) - guess);
}
function nextAt(weekday, hour) {
  const n = parisNow();
  let add = (WD.indexOf(weekday) - WD.indexOf(n.wd) + 7) % 7;
  if (add === 0 && n.h >= hour) add = 7;
  return parisToUtc(n.y, n.m, n.d + add, hour);
}

// ---------- Données du bot (lecture seule) ----------
const db = require('../potes/db');
const cfg = require('../potes/config');
const { levelInfo } = require('../potes/utils');
const { homeGuilds } = require('../potes/home');
const progress = require('../potes/features/progress');
const events = require('../potes/features/events');
const afk = require('../potes/features/afk');
const alts = require('../potes/features/alts');
const { pot, POT, doubleXpUntil } = require('../potes/features/collectif');
const gacha = require('../potes/commands/gacha');
const collectif = require('../potes/features/collectif');
const ally = require('../potes/features/alliance');
const journal = require('../potes/features/journal');
const { stockPrice, WHEEL, SYMBOLS, CHEST } = require('../potes/commands/fortune')._rates;
const { play } = require('./jouer');

function home() {
  const c = conf.getClient();
  if (!c?.isReady?.()) return null;
  const guild = homeGuilds(c)[0];
  if (!guild || !Object.keys(db.guild(guild.id).users).length) return null; // les données ne sont pas encore rechargées
  return guild;
}
let fetched = 0;
async function loadMembers(guild) { // la liste complète, une fois par heure ; le bot la tient à jour entre-temps
  if (Date.now() - fetched < 3600_000) return;
  fetched = Date.now();
  const all = guild.members.fetch({ time: 20_000 }).catch((e) => { fetched = Date.now() - 3_540_000; console.warn('[passione] membres :', e.message); });
  await Promise.race([all, new Promise((r) => setTimeout(r, 6000))]); // Discord traîne : on affiche ce qu'on a déjà
}
let counts = { at: 0, online: null };
async function online(guild) {
  if (Date.now() - counts.at > 60_000) {
    counts.at = Date.now();
    try { counts.online = (await guild.client.guilds.fetch({ guild: guild.id, withCounts: true, force: true })).approximatePresenceCount ?? null; } catch { /* on garde l'ancien nombre */ }
  }
  return counts.online;
}
const humans = (guild) => [...guild.members.cache.values()].filter((m) => !m.user.bot && !alts.mainOf(guild.id, m.id));
const voiceChannels = (guild) => [...guild.channels.cache.values()].filter((c) => c.isVoiceBased?.()).sort((a, b) => (a.rawPosition ?? 0) - (b.rawPosition ?? 0));
const afkChannel = (guild) => db.guild(guild.id).config.channels?.voiceAfk || guild.afkChannelId;
const inVoice = (guild) => voiceChannels(guild).filter((c) => c.id !== afkChannel(guild)).reduce((n, c) => n + [...c.members.values()].filter((m) => !m.user.bot).length, 0);
const peopleCount = (guild) => { const h = humans(guild).length; return h > 1 ? h : guild.memberCount; };

function liveInfo(guild) {
  const lot = lottery(guild.id), L = db.guild(guild.id).live || {}, boss = L.boss;
  return {
    loterie: { jackpot: jackpot(lot), joueurs: lotPlayers(lot), double: boosted(lot), minJoueurs: LOTTERY.MIN_PLAYERS, prix: LOTTERY.PRICE, max: LOTTERY.MAX_PER_WEEK, tirage: nextAt('Mon', LOTTERY_HOUR) },
    folle: events.crazyOn(guild.id) ? { fin: L.crazyUntil, mult: L.crazyMult || 2 } : null,
    boss: boss && boss.until > Date.now() ? { nom: boss.name, pv: boss.hp, max: boss.max, fin: boss.until, butin: boss.loot || null } : null,
  };
}
async function publicInfo() {
  const guild = home();
  if (!guild) return { pret: false };
  await loadMembers(guild);
  const g = db.guild(guild.id), sum = (f) => Object.values(g.users).reduce((s, u) => s + (u[f] || 0), 0);
  return { pret: true, membres: peopleCount(guild), enLigne: await online(guild), vocal: inVoice(guild), ...liveInfo(guild),
    total: { heures: Math.floor(sum('voiceMinutes') / 60), messages: sum('messages'), persos: Object.keys(gacha._api.gstore(guild.id).owners).length, succes: Object.values(g.users).reduce((s, u) => s + Object.keys(u.badges || {}).length, 0) },
    paliers: cfg.LEVEL_ROLES, roue: WHEEL.map(([poids, prix]) => [poids, prix]) };
}

const lastDays = () => [...Array(7)].map((_, k) => new Date(Date.now() - (6 - k) * DAY).toISOString().slice(0, 10));

function memberCard(m, u, n, days, persos) {
  const lv = levelInfo(u.xp || 0);
  return {
    id: m.id, n, nom: m.displayName, av: m.displayAvatarURL({ extension: 'webp', size: 256, forceStatic: true }),
    niv: lv.level, xpDans: lv.current, xpPour: lv.needed, xp: u.xp || 0, coins: u.coins || 0, voc: u.voiceMinutes || 0, msg: u.messages || 0,
    wXp: u.wXp || 0, wVoice: u.wVoice || 0, serie: u.streak || 0, titre: progress.titleOf(u),
    palier: cfg.LEVEL_ROLES.filter((r) => lv.level >= r.level).length,
    badges: Object.keys(u.badges || {}).filter((k) => progress.BADGES[k]), prix: stockPrice(u), jours: days.map((d) => u.days?.[d] || 0), persos,
  };
}
// Le fil d'actu : le journal du bot + ce qui était déjà daté dans les données (succès, alliances, loterie, arrivées)
function news(guild, here) {
  const g = db.guild(guild.id), out = [];
  for (const e of journal.store(guild.id)) {
    const last = out[out.length - 1];
    if (last && last.k === e.k && e.k === 'heistWin' && e.t - last.t < 3000) { if (here.has(e.u)) last.u.push(e.u); continue; } // toute l'équipe d'un braquage sur une ligne
    if (!here.has(e.u)) continue;
    const c = e.c && gacha._api.byId(e.c);
    out.push({ t: e.t, k: e.k, u: [e.u], n: e.n, ...(c ? { perso: c.name, img: c.image, rar: gacha._api.RARITY.indexOf(gacha._api.rarityOf(c.rank)) } : {}) });
  }
  for (const [id, u] of Object.entries(g.users)) if (here.has(id)) for (const [b, t] of Object.entries(u.badges || {})) if (progress.BADGES[b]) out.push({ t, k: 'badge', u: [id], b });
  for (const a of Object.values(ally.store(guild.id))) if (here.has(a.a) && here.has(a.b)) out.push({ t: a.since, k: 'alliance', u: [a.a, a.b], nom: a.name || null });
  const l = g.lottery?.last; if (l && here.has(l.winner)) out.push({ t: l.at, k: 'loterie', u: [l.winner], n: l.prize });
  for (const m of here.values()) if (Date.now() - (m.joinedTimestamp || 0) < 21 * DAY) out.push({ t: m.joinedTimestamp, k: 'arrivee', u: [m.id] });
  return out.sort((a, b) => b.t - a.t).slice(0, 40);
}
// Ce que tout le monde voit à l'identique, recalculé au plus toutes les 5 s
let shared = { at: 0, v: null };
function sharedInfo(guild) {
  if (shared.v && Date.now() - shared.at < 5000) return shared.v;
  const g = db.guild(guild.id), days = lastDays();
  const nb = {}; for (const o of Object.values(gacha._api.gstore(guild.id).owners)) nb[o] = (nb[o] || 0) + 1;
  const list = humans(guild).sort((a, b) => (a.joinedTimestamp || 0) - (b.joinedTimestamp || 0));
  const potes = list.map((m, k) => memberCard(m, g.users[m.id] || {}, k + 1, days, nb[m.id] || 0));
  const here = new Map(list.map((m) => [m.id, m]));
  const now = parisNow(), today = Date.UTC(now.y, now.m - 1, now.d);
  const anniversaires = Object.entries(g.birthdays).filter(([id]) => here.has(id)).map(([id, b]) => {
    let t = Date.UTC(now.y, b.month - 1, b.day); if (t < today) t = Date.UTC(now.y + 1, b.month - 1, b.day);
    return { id, jour: b.day, mois: b.month, dans: Math.round((t - today) / DAY) }; // jamais l'année de naissance
  }).sort((a, b) => a.dans - b.dans).slice(0, 5);
  const duos = Object.entries(g.pairs || {}).map(([k, min]) => [...k.split('-'), min]).filter(([a, b]) => here.has(a) && here.has(b)).sort((a, b) => b[2] - a[2]).slice(0, 300);
  const p = pot(guild.id);
  shared = { at: Date.now(), v: {
    serveur: { nom: guild.name, icone: guild.iconURL({ extension: 'webp', size: 128, forceStatic: true }), id: guild.id },
    potes, duos, anniversaires, ...liveInfo(guild), journal: news(guild, here),
    primes: Object.entries(collectif.bounties(guild.id)).filter(([id, b]) => b.total > 0 && here.has(id)).map(([id, b]) => ({ id, n: b.total })).sort((a, b) => b.n - a.n).slice(0, 6),
    alliances: Object.values(ally.store(guild.id)).filter((a) => here.has(a.a) && here.has(a.b)).map((a) => ({ a: a.a, b: a.b, nom: a.name || null, banque: ally.bank(a), palier: ally.tierOf(a).name, depuis: a.since })).sort((a, b) => b.banque - a.banque),
    jeux: { roue: WHEEL.map(([poids, prix]) => [poids, prix]), gratter: SYMBOLS.map(([s, prix]) => [s, prix]), coffre: { prix: CHEST.PRICE, jackpot: CHEST.PRICE * 50 }, roll: gacha._api.G.ROLL_PRICE },
    cagnotte: { total: p.total, but: POT.GOAL, doubleXp: doubleXpUntil(guild.id) > Date.now() ? doubleXpUntil(guild.id) : null },
    semaine: { fin: nextAt('Sun', DRAW_HOUR), prix: WEEK_REWARDS },
    paliers: cfg.LEVEL_ROLES, succes: Object.fromEntries(Object.entries(progress.BADGES).map(([k, [e, nom, comment]]) => [k, { e, nom, comment }])),
  } };
  return shared.v;
}
// Les vocaux que CE membre a le droit de voir sur Discord (les vocaux privés restent privés)
function voiceFor(guild, viewer) {
  const afkId = afkChannel(guild), hub = db.guild(guild.id).config.channels?.voiceHub;
  return voiceChannels(guild).filter((c) => c.id !== hub && c.permissionsFor(viewer)?.has('ViewChannel')).map((c) => ({
    id: c.id, nom: c.name, afk: c.id === afkId, max: c.userLimit || 0,
    gens: [...c.members.values()].filter((m) => !m.user.bot).map((m) => ({ id: m.id, muet: !!m.voice?.mute, sourd: afk.isDeaf(m.voice), stream: !!m.voice?.streaming, cam: !!m.voice?.selfVideo })),
  })).filter((c) => c.gens.length);
}
function mine(guild, uid) {
  const g = db.guild(guild.id), u = g.users[uid];
  if (!u) return { id: uid, nouveau: true };
  const today = parisNow().date, hour = Math.floor(Date.now() / 3600_000), { G } = gacha._api;
  const q = progress.quests(guild.id, uid); // les 3 quêtes du jour : toujours les mêmes que /quetes
  const at = (last, wait) => (last ? Math.max(0, last + wait) : 0);
  return {
    id: uid, banque: u.bank || 0,
    quetes: q.list.map((x) => ({ nom: progress.QUESTS[x.k].label, fait: x.have, sur: progress.QUESTS[x.k].n, ok: x.done })), quetesBonus: q.bonus, quetesPrix: progress.QUEST,
    daily: at(u.lastDaily, DAY - 3_600_000), travail: at(u.lastWork, 3_600_000), roue: u.lastWheel !== today,
    rolls: u.rollHour === hour ? Math.max(0, G.FREE_ROLLS - (u.rollsUsed || 0)) : G.FREE_ROLLS, rollsMax: G.FREE_ROLLS, claim: at(u.lastClaim, G.CLAIM_CD),
    coffre: at(u.lastChest, 10 * 60_000), gratter: at(u.lastScratch, 3 * 60_000),
    tickets: lottery(guild.id).tickets[uid] || 0,
    actions: Object.entries(u.shares || {}).filter(([, s]) => s.n > 0).map(([id, s]) => ({ id, n: s.n, cout: s.cost })),
  };
}
async function charas(guild) {
  await Promise.race([gacha._api.loadPool().catch(() => null), new Promise((r) => setTimeout(r, 8000))]);
  const owners = gacha._api.gstore(guild.id).owners;
  return { persos: (gacha._api.pool() || []).map((c) => ({ id: c.id, nom: c.name, img: c.image, rang: c.rank, serie: c.series || null, rar: gacha._api.RARITY.indexOf(gacha._api.rarityOf(c.rank)), a: owners[c.id] || null })), raretes: gacha._api.RARITY.map((r) => ({ nom: r.name, valeur: r.value })) };
}

// La galerie : les photos et vidéos du salon « media », lues dans Discord à la demande. Rien n'est copié sur le site :
// une photo supprimée sur Discord disparaît d'ici. Seuls ceux qui voient le salon sur Discord voient la galerie.
const galleryChannel = (guild) => [...guild.channels.cache.values()].find((c) => c.isTextBased?.() && !c.isVoiceBased?.() && !c.isThread?.() && c.messages && /media|photo|galerie|clips/i.test(c.name));
let gal = { at: 0, v: [] };
async function gallery(guild, viewer) {
  const ch = galleryChannel(guild), can = ch?.permissionsFor(viewer);
  if (!can?.has('ViewChannel') || !can.has('ReadMessageHistory')) return [];
  if (Date.now() - gal.at < 5 * 60_000) return gal.v;
  gal.at = Date.now();
  const items = [];
  let before;
  for (let n = 0; n < 3 && items.length < 90; n++) {
    const page = await ch.messages.fetch({ limit: 100, before, cache: false }).catch((e) => { console.warn('[passione] galerie :', e.message); return null; });
    if (!page?.size) break;
    for (const m of page.values()) {
      before = m.id;
      if (m.author?.bot) continue;
      for (const a of m.attachments.values()) {
        const type = /^image\/(png|jpe?g|webp|gif)/.test(a.contentType || '') ? 'image' : /^video\/(mp4|webm|quicktime)/.test(a.contentType || '') ? 'video' : null;
        if (!type || a.spoiler || /^SPOILER_/.test(a.name || '')) continue;
        items.push({ type, url: a.url, mini: type === 'image' && a.proxyURL ? a.proxyURL : null, l: a.width || 0, h: a.height || 0, u: m.author.id, t: m.createdTimestamp });
      }
    }
    if (page.size < 100) break;
  }
  gal.v = items;
  return items;
}

// ---------- Connexion ----------
function makeTicket(uid, nonce = null) {
  sweep(tickets);
  const t = b64(crypto.randomBytes(24));
  tickets.set(t, { uid, nonce, exp: Date.now() + TICKET_MS });
  return t;
}
/** Pour la commande /site : le lien personnel d'un membre (10 min, une seule utilisation). */
const lien = (uid) => (conf ? `${url()}/entrer?j=${makeTicket(uid)}` : null);

// Le retour de Discord passe par l'adresse déjà enregistrée dans le portail (<site>/auth/callback) :
// passione.cv n'a donc rien à y ajouter. /auth/passione démarre la connexion depuis cette adresse-là.
const allowedReturn = (r) => [`https://${DOMAIN}`, `${conf.publicUrl}/passione`, (process.env.PASSIONE_URL || '').replace(/\/+$/, '')].includes(r) && r;
function startLogin(req, res) {
  const retour = allowedReturn(String(req.query.retour || '')), nonce = String(req.query.n || '');
  if (!retour || !/^[\w-]{20,64}$/.test(nonce)) return res.status(400).send('Lien de connexion invalide.');
  sweep(pending);
  const state = 'p' + crypto.randomBytes(20).toString('hex');
  pending.set(state, { retour, nonce, exp: Date.now() + TICKET_MS });
  setCookie(res, 'pas_state', state, 600);
  res.redirect('https://discord.com/oauth2/authorize?' + new URLSearchParams({ client_id: conf.clientId, response_type: 'code', redirect_uri: conf.publicUrl + '/auth/callback', scope: 'identify', state, prompt: 'none' }));
}
async function callback(req, res, next) {
  const state = String(req.query.state || ''), p = pending.get(state);
  if (!p) return /^p[0-9a-f]{40}$/.test(state) ? res.redirect(url() + '/?souci=expire') : next(); // pas pour nous : c'est le site de maths
  pending.delete(state);
  const back = (why) => res.redirect(`${p.retour}/?souci=${why}`);
  if (p.exp < Date.now() || cookies(req).pas_state !== state) return back('expire');
  setCookie(res, 'pas_state', '', 0);
  if (req.query.error || !req.query.code) return back('annule');
  try {
    const tok = await fetch('https://discord.com/api/v10/oauth2/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ client_id: conf.clientId, client_secret: conf.clientSecret, grant_type: 'authorization_code', code: String(req.query.code), redirect_uri: conf.publicUrl + '/auth/callback' }) });
    if (!tok.ok) { console.warn('[passione] connexion refusée par Discord :', tok.status); return back('discord'); }
    const { access_token: a } = await tok.json();
    const me = await fetch('https://discord.com/api/v10/users/@me', { headers: { Authorization: 'Bearer ' + a } });
    if (!me.ok) return back('discord');
    res.redirect(`${p.retour}/entrer?j=${makeTicket((await me.json()).id, p.nonce)}`);
  } catch (e) { console.error('[passione] connexion :', e.message); back('discord'); }
}
// null = pas membre du serveur ; une panne de Discord, elle, remonte en erreur (on ne déconnecte personne pour ça)
async function memberOf(guild, uid) { return guild.members.cache.get(uid) || guild.members.fetch(uid).catch((e) => { if (e.code === 10007 || e.code === 10013) return null; throw e; }); }

function readBody(req) { // petit JSON (moins de 2 ko)
  return new Promise((ok) => { let s = ''; req.on('data', (d) => { s += d; if (s.length > 2000) { s = ''; req.destroy(); } }); req.on('end', () => { try { ok(JSON.parse(s) || {}); } catch { ok({}); } }); req.on('error', () => ok({})); });
}

// ---------- Pages ----------
const pageCache = new Map();
function page(base) { // index.html avec la bonne adresse de base (/passione ou /) et l'aperçu pour Discord
  const f = path.join(PUB, 'index.html'), k = `${base}|${url()}|${fs.statSync(f).mtimeMs}`;
  if (!pageCache.has(k)) { pageCache.clear(); pageCache.set(k, fs.readFileSync(f, 'utf8').replaceAll('%BASE%', base + '/').replaceAll('%URL%', url())); }
  return pageCache.get(k);
}
function sendFile(req, res, f) {
  const st = fs.statSync(f), ext = path.extname(f), tag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`;
  res.set({ 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': /woff2|png|jpg/.test(ext) ? 'public, max-age=604800' : 'no-cache', ETag: tag });
  if (req.headers['if-none-match'] === tag) return res.status(304).end();
  if (/\.(js|css|svg)$/.test(f) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) return res.set({ 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' }).end(zlib.gzipSync(fs.readFileSync(f)));
  fs.createReadStream(f).pipe(res);
}

async function handle(req, res, base) {
  let p; try { p = decodeURIComponent(req.path).slice(base.length) || '/'; } catch { return res.status(400).end(); }
  res.set({ 'Content-Security-Policy': CSP, 'X-Robots-Tag': 'noindex, nofollow' });
  if (req.method === 'POST' && p === '/quitter') { setCookie(res, COOKIE, '', 0); return sendJson(req, res, { ok: true }); }
  if (req.method === 'POST' && p.startsWith('/api/jouer/')) {
    if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return res.status(403).end(); // seulement depuis notre page
    const uid = sessionUser(req), guild = home();
    if (!uid) return sendJson(req, res, { souci: 'connexion' }, 401);
    if (!guild) return sendJson(req, res, { souci: 'bot' }, 503);
    const me = await memberOf(guild, uid);
    if (!me) return sendJson(req, res, { souci: 'membre' }, 403);
    const out = await play(guild, me, p.slice(11), await readBody(req));
    shared.at = 0;
    return sendJson(req, res, { ...out, moi: mine(guild, uid) });
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).end();

  if (p === '/api/sante') return sendJson(req, res, { site: 'passione' });
  if (p === '/api/public') return sendJson(req, res, await publicInfo());
  if (p === '/connexion') {
    const n = b64(crypto.randomBytes(24));
    setCookie(res, NONCE, n, 600);
    const retour = HOSTS.has(req.hostname) ? `https://${DOMAIN}` : `${conf.publicUrl}/passione`;
    return res.redirect(`${conf.publicUrl}/auth/passione?` + new URLSearchParams({ retour, n }));
  }
  if (p === '/entrer') {
    const j = String(req.query.j || ''), t = tickets.get(j);
    tickets.delete(j);
    if (!t || t.exp < Date.now() || (t.nonce && t.nonce !== cookies(req)[NONCE])) return res.redirect(base + '/?souci=expire');
    const guild = home();
    if (!guild) return res.redirect(base + '/?souci=bot');
    if (!(await memberOf(guild, t.uid))) return res.redirect(base + '/?souci=membre');
    if (t.nonce) setCookie(res, NONCE, '', 0);
    openSession(res, t.uid);
    return res.redirect(base + '/');
  }
  if (p.startsWith('/api/') || p.startsWith('/guides/')) {
    const uid = sessionUser(req);
    if (!uid) return sendJson(req, res, { souci: 'connexion' }, 401);
    const guild = home();
    if (!guild) return sendJson(req, res, { souci: 'bot' }, 503);
    const me = await memberOf(guild, uid);
    if (!me) { setCookie(res, COOKIE, '', 0); return sendJson(req, res, { souci: 'membre' }, 403); }
    if (p === '/api/album') { await loadMembers(guild); return sendJson(req, res, { ...sharedInfo(guild), vocaux: voiceFor(guild, me), moi: mine(guild, uid) }); }
    if (p === '/api/galerie') return sendJson(req, res, { photos: await gallery(guild, me) });
    if (p === '/api/persos') return sendJson(req, res, await charas(guild));
    const g = /^\/guides\/([a-z]+)\.pdf$/.exec(p), f = g && path.join(GUIDES, g[1] + '.pdf');
    if (f && fs.existsSync(f)) { res.set({ 'Content-Type': 'application/pdf', 'Content-Disposition': `inline; filename="passione-${g[1]}.pdf"`, 'Cache-Control': 'private, max-age=3600' }); return fs.createReadStream(f).pipe(res); }
    return sendJson(req, res, { souci: 'introuvable' }, 404);
  }
  if (p === '/' || p === '/index.html') return res.set({ 'Content-Type': TYPES['.html'], 'Cache-Control': 'no-cache' }).send(page(base));
  const f = path.normalize(path.join(PUB, p));
  if (f.startsWith(PUB + path.sep) && fs.existsSync(f) && fs.statSync(f).isFile()) return sendFile(req, res, f);
  return res.redirect(base + '/');
}

function middleware(req, res, next) {
  const go = (base) => handle(req, res, base).catch((e) => { console.error('[passione]', e); if (!res.headersSent) sendJson(req, res, { souci: 'erreur' }, 500); });
  if (HOSTS.has(req.hostname)) {
    if (SHARED.test(req.path)) return next();
    if (req.hostname !== DOMAIN) return res.redirect(301, `https://${DOMAIN}${req.originalUrl}`);
    return go('');
  }
  if (req.path === '/passione') return res.redirect('/passione/');
  if (!req.path.startsWith('/passione/')) return next();
  if (domainOn && /^\/passione\/(connexion)?$/.test(req.path)) return res.redirect(`https://${DOMAIN}${req.path.slice(9)}`); // l'adresse définitive a pris le relais
  return go('/passione');
}

// passione.cv est-il branché ? Dès que oui, /site et les redirections l'utilisent tout seuls.
async function probe() {
  try { const r = await fetch(`https://${DOMAIN}/api/sante`, { signal: AbortSignal.timeout(8000), redirect: 'error' }); const on = r.ok && (await r.json()).site === 'passione'; if (on !== domainOn) console.log(`🌐 [passione] ${DOMAIN} : ${on ? 'branché' : 'pas branché'}`); domainOn = on; } catch { domainOn = false; }
}

function setup(c) {
  conf = { ...c, publicUrl: c.publicUrl.replace(/\/+$/, '') };
  setTimeout(probe, 20_000).unref();
  setInterval(probe, 5 * 60_000).unref();
  return { middleware, startLogin, callback };
}
module.exports = { setup, lien, url: () => (conf ? url() : null), _test: { parisToUtc, nextAt } };
