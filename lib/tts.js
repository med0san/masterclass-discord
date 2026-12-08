/* Voix du Prof IA avec ElevenLabs (facultatif : variable ELEVENLABS_API_KEY).
   - voix « Joseph » (française, calme, pédagogique) par défaut ;
   - le budget suit le vrai solde du compte ElevenLabs (avec une petite réserve) ;
   - mise en cache des phrases déjà lues, plafond par élève et par jour ;
   - en cas de refus (crédits épuisés, clé invalide…), le site repasse sur la voix du navigateur. */
const crypto = require("crypto");
const { db, save } = require("./db");

const env = k => (process.env[k] || "").trim();
const CONF = {
  key: env("ELEVENLABS_API_KEY"),
  base: env("ELEVENLABS_BASE") || "https://api.elevenlabs.io",
  voice: env("ELEVENLABS_VOICE_ID") || "TdzWtzL6Oq0fq2kndSSV",   // Joseph — voix française, calme et pédagogique
  model: env("ELEVENLABS_MODEL") || "eleven_multilingual_v2",   // le plus naturel ; eleven_flash_v2_5 = plus rapide et 2 fois moins cher
  fallbackMonthly: +(env("ELEVENLABS_MONTHLY_CHARS") || 200000), // si le solde du compte n'est pas lisible avec cette clé
  daily: +(env("ELEVENLABS_DAILY_CHARS") || 15000),             // par élève (le créateur n'a pas de limite quotidienne)
  maxChars: 1500
};
const FALLBACK = ["AaOhDHYJ1XLZk74lXhdE", "OZ0L6eISlOejga3XjDFt", "JBFqnCBsd6RMkjVDRZzb", "EXAVITQu4vr4xnAl3gD3"];
const fast = m => /flash|turbo/.test(m);
const cost = (n, m) => fast(m) ? Math.ceil(n / 2) : n; // crédits consommés
const parisDay = () => new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Paris" }).format(new Date());
const month = () => parisDay().slice(0, 7);

const cache = new Map(); // hash -> Buffer (les 60 dernières lectures)
let pausedUntil = 0, voices = null, voicesAt = 0, working = null;
let account = null, accountAt = 0; // { left, limit } d'après ElevenLabs

function usage() {
  const u = db.tts && db.tts.m === month() ? db.tts : { m: month(), chars: 0, users: {} };
  db.tts = u; return u;
}
async function refreshAccount(force) {
  if (!CONF.key || (!force && Date.now() - accountAt < 10 * 60e3)) return account;
  accountAt = Date.now();
  try {
    const r = await fetch(`${CONF.base}/v1/user/subscription`, { headers: { "xi-api-key": CONF.key }, signal: AbortSignal.timeout(10e3) });
    if (r.ok) { const j = await r.json(); if (typeof j.character_limit === "number") account = { left: j.character_limit - (j.character_count || 0), limit: j.character_limit, tier: j.tier }; }
  } catch (e) { /* on garde la dernière valeur connue */ }
  return account;
}
const reserve = () => account ? Math.max(500, Math.round(account.limit * 0.01)) : 0;
function budgetOk(n) {
  if (account) return account.left - cost(n, CONF.model) > reserve();
  return usage().chars + n <= CONF.fallbackMonthly;
}
function status() { return { enabled: !!CONF.key && Date.now() > pausedUntil && budgetOk(1), credits: account ? Math.max(0, account.left) : null }; }

const isFrench = v => {
  const l = v.labels || {};
  return l.language === "fr" || /fran|french/i.test((l.accent || "") + " " + (l.language || "")) ||
    (v.verified_languages || []).some(x => x.language === "fr" || /^fr/i.test(x.locale || "")) ||
    (v.fine_tuning && v.fine_tuning.language === "fr");
};
// Voix à essayer dans l'ordre : Joseph (ou celle imposée), les voix françaises du compte, puis celles de secours
async function candidates() {
  if (!voices || Date.now() - voicesAt > 30 * 60e3) {
    voicesAt = Date.now();
    let list = [];
    try {
      const r = await fetch(`${CONF.base}/v1/voices`, { headers: { "xi-api-key": CONF.key }, signal: AbortSignal.timeout(10e3) });
      const j = r.ok ? await r.json() : null; list = (j && j.voices) || [];
    } catch (e) { /* liste indisponible */ }
    const fr = list.filter(isFrench).sort((a, b) => (a.category === "premade") - (b.category === "premade"));
    voices = [...new Set([CONF.voice, ...fr.map(v => v.voice_id), ...FALLBACK.filter(id => list.some(v => v.voice_id === id)), ...FALLBACK])];
  }
  return working && voices.includes(working) ? [working, ...voices.filter(v => v !== working)] : voices;
}

function fail(code, msg) { const e = new Error(msg || code); e.code = code; return e; }

async function speak(uid, text, isOwner) {
  text = String(text || "").replace(/\s+/g, " ").trim();
  if (!text) throw fail("bad", "vide");
  if (!CONF.key) throw fail("off");
  if (text.length > CONF.maxChars) throw fail("long", "trop long");
  const h = crypto.createHash("sha1").update(CONF.model + "|" + text).digest("hex");
  if (cache.has(h)) { const b = cache.get(h); cache.delete(h); cache.set(h, b); return b; }
  if (Date.now() < pausedUntil) throw fail("quota", "pause");
  await refreshAccount();
  if (!budgetOk(text.length)) throw fail("quota", "crédits épuisés");
  const u = usage(), day = parisDay();
  const mine = u.users[uid] && u.users[uid].d === day ? u.users[uid].n : 0;
  if (!isOwner && mine + text.length > CONF.daily) throw fail("quota", "quota du jour");

  const list = (await candidates()).slice(0, 4);
  let lastStatus = 0;
  for (const voice of list) {
    const model = CONF.model;
    const r = await fetch(`${CONF.base}/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": CONF.key, "content-type": "application/json", accept: "audio/mpeg" },
      body: JSON.stringify({ text, model_id: model, ...(fast(model) ? { language_code: "fr" } : {}), voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1.0 } }),
      signal: AbortSignal.timeout(45e3)
    });
    if (r.ok) {
      const buf = Buffer.from(await r.arrayBuffer());
      if (working !== voice) console.log("Voix ElevenLabs utilisée :", voice, "· modèle", model);
      working = voice;
      u.chars += text.length; u.users[uid] = { d: day, n: mine + text.length };
      if (account) account.left -= cost(text.length, model);
      save();
      cache.set(h, buf); while (cache.size > 60) cache.delete(cache.keys().next().value);
      return buf;
    }
    lastStatus = r.status;
    const msg = (await r.text().catch(() => "")).slice(0, 300).replace(/sk_[A-Za-z0-9]+/g, "sk_…");
    console.warn("ElevenLabs :", r.status, voice, msg);
    if (r.status === 401 && /invalid|api.key|unusual/i.test(msg) || r.status === 429 || /unusual|quota_exceeded|insufficient|not enough credits/i.test(msg)) {
      pausedUntil = Date.now() + (r.status === 429 ? 60e3 : 3600e3); if (/credits|quota/i.test(msg)) refreshAccount(true); break;
    }
    // modèle refusé pour cette voix : on passe au modèle rapide
    if (r.status === 400 && /model/i.test(msg) && !fast(CONF.model)) { CONF.model = "eleven_flash_v2_5"; return speak(uid, text, isOwner); }
    // voix introuvable ou réservée (offre, bibliothèque…) : voix suivante, aucun crédit dépensé
    voices = (voices || []).filter(v => v !== voice);
  }
  throw fail("api", "api " + lastStatus);
}

// Texte long : découpé en morceaux de phrases, lus puis recollés en un seul fichier MP3
function pieces(text, max = 1400) {
  const parts = String(text).match(/[^.!?…]+[.!?…]+["»)]?\s*|[^.!?…]+$/g) || [text];
  const out = []; let cur = "";
  for (const p of parts) {
    if (cur && (cur + p).length > max) { out.push(cur.trim()); cur = ""; }
    cur += p;
    while (cur.length > max) { out.push(cur.slice(0, max)); cur = cur.slice(max); }
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
async function speakLong(uid, text, isOwner) {
  const bufs = [];
  for (const p of pieces(text).slice(0, 6)) bufs.push(await speak(uid, p, isOwner));
  return Buffer.concat(bufs);
}

refreshAccount().then(a => { if (a) console.log(`✔ ElevenLabs : ${a.left} crédits disponibles.`); }).catch(() => {});

module.exports = { speak, speakLong, status, refreshAccount, CONF };
