// 🧹 Anti-spam du classement des messages et de l'XP.
// 1) Règle permanente (utilisée par xp.js) : un message ne compte pas s'il arrive moins de 5 s après le précédent
//    du même membre, s'il répète exactement le précédent, ou s'il fait 1 ou 2 caractères sans pièce jointe.
// 2) Nettoyage unique (demandé le 22/12) : on relit les salons, on repère le spam d'Ippo et on retire du classement
//    les messages et l'XP qu'il lui a rapportés.
const { ChannelType, PermissionFlagsBits } = require('discord.js');
const db = require('../db');
const cfg = require('../config');
const { homeGuilds } = require('../home');

const SPAM_GAP_MS = 5000;
const clean = (s) => String(s || '').trim().toLowerCase();
const tooShort = (content, hasFiles) => !hasFiles && clean(content).replace(/\s/g, '').length <= 2;

// ---------- Règle permanente ----------
const last = new Map(); // `${gid}:${uid}` → { t, c }
function isSpam(message) {
  const k = `${message.guild.id}:${message.author.id}`;
  const prev = last.get(k);
  const c = clean(message.content);
  const files = message.attachments?.size > 0 || message.stickers?.size > 0;
  last.set(k, { t: message.createdTimestamp || Date.now(), c });
  if (tooShort(message.content, files)) return true;
  if (!prev) return false;
  if ((message.createdTimestamp || Date.now()) - prev.t < SPAM_GAP_MS) return true;
  if (c && c === prev.c && !files) return true;
  return false;
}

// ---------- Nettoyage unique ----------
const AVG_XP = Math.round((cfg.XP_PER_MSG_MIN + cfg.XP_PER_MSG_MAX) / 2);
const DAYS_BACK = 14;
const parisDate = (t) => new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(new Date(t));
const weekStart = () => Date.now() - 7 * 86_400_000;

async function collect(guild, userId) {
  const since = Date.now() - DAYS_BACK * 86_400_000;
  const me = guild.members.me;
  const out = [];
  for (const ch of guild.channels.cache.values()) {
    if (![ChannelType.GuildText, ChannelType.GuildAnnouncement, ChannelType.GuildVoice].includes(ch.type)) continue;
    const perms = ch.permissionsFor(me);
    if (!perms?.has(PermissionFlagsBits.ViewChannel) || !perms.has(PermissionFlagsBits.ReadMessageHistory)) continue;
    let before;
    for (let page = 0; page < 40; page++) {
      const batch = await ch.messages.fetch({ limit: 100, before }).catch(() => null);
      if (!batch?.size) break;
      let old = false;
      for (const m of batch.values()) {
        if (m.createdTimestamp < since) { old = true; continue; }
        if (m.author.id === userId) out.push({ t: m.createdTimestamp, c: m.content, files: m.attachments.size > 0 || m.stickers.size > 0, ch: ch.name });
      }
      if (old) break;
      before = batch.last().id;
    }
  }
  return out.sort((a, b) => a.t - b.t);
}

async function cleanupUser(guild, member) {
  const msgs = await collect(guild, member.id);
  let prev = null, lastAward = 0;
  let spam = 0, spamXp = 0, spamXpWeek = 0;
  const perDay = {};
  for (const m of msgs) {
    const isS = tooShort(m.c, m.files) || (prev && (m.t - prev.t < SPAM_GAP_MS || (clean(m.c) && clean(m.c) === clean(prev.c) && !m.files)));
    // Reproduit le calcul de l'XP : 1 message récompensé par minute au maximum
    const awarded = m.t - lastAward >= cfg.XP_MSG_COOLDOWN_MS;
    if (awarded) lastAward = m.t;
    if (isS) {
      spam++;
      if (awarded) {
        spamXp += AVG_XP;
        if (m.t >= weekStart()) spamXpWeek += AVG_XP;
        const d = parisDate(m.t);
        perDay[d] = (perDay[d] || 0) + AVG_XP;
      }
    }
    prev = m;
  }
  const u = db.user(guild.id, member.id);
  const before = { messages: u.messages, xp: u.xp };
  u.messages = Math.max(0, (u.messages || 0) - spam);
  u.xp = Math.max(0, (u.xp || 0) - spamXp);
  u.wXp = Math.max(0, (u.wXp || 0) - spamXpWeek);
  for (const [d, x] of Object.entries(perDay)) if (u.days?.[d]) u.days[d] = Math.max(0, u.days[d] - x);
  db.save();
  console.log(`🧹 [potes] spam de ${member.user.username} : ${msgs.length} messages lus sur ${DAYS_BACK} jours, ${spam} jugés spam → messages ${before.messages} → ${u.messages}, XP ${before.xp} → ${u.xp} (−${spamXp})`);
  return { read: msgs.length, spam, spamXp, before, after: { messages: u.messages, xp: u.xp } };
}

async function runOnce(client) {
  for (const guild of homeGuilds(client)) {
    const g = db.guild(guild.id);
    if (g.config.despamIppoV2) continue;
    g.config.despamIppoV2 = true;
    db.save();
    await guild.members.fetch().catch(() => null);
    const targets = guild.members.cache.filter((m) => !m.user.bot && /ippo/i.test(`${m.displayName} ${m.user.username} ${m.user.globalName || ''}`.normalize('NFKC'))) // « ♤𝑰𝑷𝑷𝑶♤ » : lettres stylisées ramenées à IPPO);
    if (!targets.size) { console.warn('🧹 [potes] spam : aucun membre « Ippo » trouvé parmi', guild.members.cache.size); continue; }
    console.log('🧹 [potes] spam : cible(s)', targets.map((m) => m.user.username).join(', '));
    for (const m of targets.values()) await cleanupUser(guild, m).catch((e) => console.error('[potes] nettoyage spam', e));
  }
}

module.exports = { isSpam, runOnce, cleanupUser, SPAM_GAP_MS };
