/* Masterclass 1re — bot Discord.
   Commandes : /exercice, /defi, /profil, /classement, /site, /aide, /setup (admin)
   + rôles automatiques (élève lié, niveaux), structure du serveur (salons, forum d'entraide),
   défi publié chaque matin à 7 h, classement tenu à jour, annonces dans les bons salons. */
const {
  Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder,
  ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, PermissionFlagsBits, MessageFlags, ChannelType
} = require("discord.js");
const crypto = require("crypto");
const { db, save, onSave, onShutdown, restore, isFresh } = require("./lib/db");
const backup = require("./lib/backup");
const site = require("./lib/site");
const { profile, leaderboard, rankOf, displayName } = require("./lib/profile");
const { LAYOUT, SHORT, EXTRA_TAGS, NOTIF_ROLE } = require("./lib/layout");
const ai = require("./lib/ai");

const COL = { second: 0x2450c8, suitesgen: 0x0e7c86, suitesag: 0x0b8a5f, derloc: 0xc2410c, derglob: 0xb4235a, exp: 0x5b47c9, trigo: 0x0369a1, ps: 0x7a3fb8, georep: 0xa16207, proba: 0xbe123c, va: 0x4d7c0f };
const EMO = { second: "📈", suitesgen: "🔢", suitesag: "🪜", derloc: "📐", derglob: "📉", exp: "🚀", trigo: "🎯", ps: "🧲", georep: "🗺️", proba: "🎲", va: "📊" };
const LINKED_ROLE = "🎓 Élève Masterclass";
const P = PermissionFlagsBits;
// gérer les rôles / salons / fils / messages, inviter, voir, écrire (aussi dans les fils), liens, fichiers, historique, réactions
const PERMS = [P.ManageRoles, P.ManageChannels, P.ManageThreads, P.ManageMessages, P.CreateInstantInvite, P.ViewChannel,
  P.SendMessages, P.SendMessagesInThreads, P.EmbedLinks, P.AttachFiles, P.ReadMessageHistory, P.AddReactions].reduce((a, b) => a | b, 0n);
const XP_EX = 10, XP_DAILY = 40, XP_DAILY_PODIUM = [30, 20, 10];
const DAILY_HOUR = 7; // heure de Paris à laquelle le défi est publié

const bar = (f, n = 10) => { const k = Math.max(0, Math.min(n, Math.round(f * n))); return "█".repeat(k) + "░".repeat(n - k); };
const parisNow = (d = new Date()) => {
  const o = {}; for (const p of new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(d)) o[p.type] = p.value;
  return { date: `${o.year}-${o.month}-${o.day}`, hour: +o.hour };
};
const today = () => parisNow().date;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = s => String(s).toLowerCase().replace(/[\s_-]+/g, "-");
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

module.exports = function makeBot(CFG) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });
  const LIVE = new Map(); // exercices en cours : id → { ex, tried:Set, revealed:Set, t }
  let ready = false, warnedRoles = false;
  const siteUrl = CFG.publicUrl;
  const addBotUrl = () => `https://discord.com/oauth2/authorize?client_id=${CFG.clientId}&permissions=${PERMS}&scope=bot%20applications.commands` + (CFG.guildId ? `&guild_id=${CFG.guildId}&disable_guild_select=true` : "");
  setInterval(() => { const lim = Date.now() - 6 * 3600e3; for (const [k, v] of LIVE) if (v.t < lim) LIVE.delete(k); }, 600e3).unref();

  /* ---------------- commandes ---------------- */
  const chapterChoices = site.ORDER.map(c => ({ name: cut(site.CH[c].title, 100), value: c }));
  const commands = [
    new SlashCommandBuilder().setName("exercice").setDescription("Un exercice de maths corrigé, généré à l'instant")
      .addStringOption(o => o.setName("chapitre").setDescription("Le chapitre (au hasard si vide)").addChoices(...chapterChoices))
      .addStringOption(o => o.setName("theme").setDescription("Le type d'exercice").setAutocomplete(true)),
    new SlashCommandBuilder().setName("defi").setDescription("Le défi du jour : le même exercice pour tout le monde, gros bonus d'XP"),
    new SlashCommandBuilder().setName("profil").setDescription("Ta progression sur la Masterclass (ou celle d'un membre)")
      .addUserOption(o => o.setName("membre").setDescription("Voir le profil de quelqu'un d'autre")),
    new SlashCommandBuilder().setName("classement").setDescription("Le top des élèves de la Masterclass"),
    new SlashCommandBuilder().setName("site").setDescription("Le lien du site et pour lier ton compte"),
    new SlashCommandBuilder().setName("aide").setDescription("Comment fonctionne le bot"),
    new SlashCommandBuilder().setName("prof").setDescription("Pose une question de maths au Prof IA")
      .addStringOption(o => o.setName("question").setDescription("Ta question (énoncé, notion, étape que tu ne comprends pas…)").setRequired(true).setMaxLength(1500))
      .addAttachmentOption(o => o.setName("photo").setDescription("Une photo de l'énoncé ou de ton brouillon (facultatif)"))
      .addBooleanOption(o => o.setName("approfondi").setDescription("Réflexion approfondie : plus lent (jusqu'à 2 min) mais plus fiable sur les exercices difficiles")),
    new SlashCommandBuilder().setName("annonce").setDescription("(Créateur) Publie une annonce dans le salon des annonces")
      .addStringOption(o => o.setName("message").setDescription("Le texte de l'annonce (\\n pour aller à la ligne)").setRequired(true).setMaxLength(3500))
      .addStringOption(o => o.setName("titre").setDescription("Titre (facultatif)").setMaxLength(200))
      .addBooleanOption(o => o.setName("ping").setDescription("Mentionner @everyone ?")).setDMPermission(false),
    new SlashCommandBuilder().setName("setup").setDescription("(Admin) Crée ou complète les salons de la Masterclass et republie les messages du bot")
      .setDefaultMemberPermissions(PermissionFlagsBits.Administrator).setDMPermission(false)
  ].map(c => c.toJSON());

  async function registerCommands() {
    const rest = new REST({ version: "10" }).setToken(CFG.botToken);
    const guilds = [...client.guilds.cache.keys()];
    for (const g of guilds) await rest.put(Routes.applicationGuildCommands(CFG.clientId, g), { body: commands });
    console.log(`✔ Commandes du bot installées sur ${guilds.length} serveur(s).`);
  }

  /* ---------------- rôles ---------------- */
  async function guild() { if (!ready || !CFG.guildId) return null; return client.guilds.cache.get(CFG.guildId) || client.guilds.fetch(CFG.guildId).catch(() => null); }
  async function ensureRoles(g) {
    const want = [{ name: LINKED_ROLE, color: 0x2450c8 }, ...site.LEVELS.map(l => ({ name: `${l.emoji} ${l.name}`, color: l.color }))];
    await g.roles.fetch();
    const out = {};
    for (const w of want) {
      let r = g.roles.cache.find(x => x.name === w.name);
      if (!r) r = await g.roles.create({ name: w.name, color: w.color, hoist: w.name !== LINKED_ROLE, reason: "Rôles Masterclass" });
      out[w.name] = r;
    }
    return out;
  }
  async function syncRoles(uid) {
    const g = await guild(); if (!g) return;
    const p = profile(uid); if (!p) return;
    try {
      const roles = await ensureRoles(g);
      const m = await g.members.fetch(uid).catch(() => null); if (!m) return;
      const levelName = `${p.level.emoji} ${p.level.name}`;
      const add = [roles[LINKED_ROLE], roles[levelName]].filter(r => r && !m.roles.cache.has(r.id));
      const rem = site.LEVELS.map(l => roles[`${l.emoji} ${l.name}`]).filter(r => r && r.name !== levelName && m.roles.cache.has(r.id));
      if (add.length) await m.roles.add(add, "Progression Masterclass");
      if (rem.length) await m.roles.remove(rem, "Progression Masterclass");
    } catch (e) {
      if (!warnedRoles) { warnedRoles = true; console.warn("⚠ Le bot ne peut pas gérer les rôles (" + e.message + "). Dans Discord : Paramètres du serveur → Rôles, place le rôle du bot tout en haut."); }
    }
  }
  async function announceChannel() {
    const g = await guild(); if (!g) return null;
    const me = g.members.me;
    const can = ch => ch && ch.type === ChannelType.GuildText && ch.permissionsFor(me)?.has([PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.EmbedLinks]);
    if (CFG.announce) { const ch = await g.channels.fetch(CFG.announce).catch(() => null); if (can(ch)) return ch; }
    if (can(g.systemChannel)) return g.systemChannel;
    await g.channels.fetch();
    return g.channels.cache.find(can) || null;
  }

  /* ---------------- structure du serveur ---------------- */
  const S = () => db.setup || (db.setup = {});
  const TYPES = { category: ChannelType.GuildCategory, text: ChannelType.GuildText, forum: ChannelType.GuildForum, voice: ChannelType.GuildVoice };
  const missingPerms = g => {
    const need = { ManageChannels: "Gérer les salons", ManageRoles: "Gérer les rôles", SendMessagesInThreads: "Envoyer des messages dans les fils", ManageThreads: "Gérer les fils", ManageMessages: "Gérer les messages" };
    return Object.entries(need).filter(([k]) => !g.members.me.permissions.has(P[k])).map(([, v]) => v);
  };
  async function setupServer(g) {
    const miss = missingPerms(g);
    if (miss.includes("Gérer les salons")) {
      console.warn(`\n⚠ Le bot ne peut pas créer les salons (permissions manquantes : ${miss.join(", ")}).\n  Ré-autorise-le avec ce lien (ça met à jour ses permissions, rien n'est supprimé) :\n  ${addBotUrl()}\n`);
      return { ok: false, miss };
    }
    await g.channels.fetch();
    const ids = S(), created = [];
    const everyone = g.roles.everyone.id, me = g.members.me.id;
    const botAllow = [P.ViewChannel, P.SendMessages, P.SendMessagesInThreads, P.EmbedLinks, P.AttachFiles, P.ReadMessageHistory, P.AddReactions, P.ManageMessages, P.ManageThreads];
    const find = (key, type, name) => {
      const known = ids[key] && g.channels.cache.get(ids[key]);
      if (known && known.type === type) return known;
      return g.channels.cache.find(c => c.type === type && norm(c.name) === norm(name)) || null;
    };
    for (const cat of LAYOUT) {
      let parent = find(cat.key, TYPES.category, cat.name);
      if (!parent) { parent = await g.channels.create({ name: cat.name, type: TYPES.category, reason: "Structure Masterclass" }); created.push(cat.name); }
      ids[cat.key] = parent.id;
      for (const c of cat.children) {
        const type = TYPES[c.type];
        let ch = find(c.key, type, c.name);
        if (!ch) {
          const opts = { name: c.name, type, parent: parent.id, reason: "Structure Masterclass" };
          if (c.topic) opts.topic = c.topic;
          if (c.readOnly) opts.permissionOverwrites = [
            { id: everyone, deny: [P.SendMessages, P.SendMessagesInThreads, P.CreatePublicThreads, P.CreatePrivateThreads] },
            { id: me, allow: botAllow }];
          else opts.permissionOverwrites = [{ id: me, allow: botAllow }];
          if (c.type === "forum") {
            opts.availableTags = [...site.ORDER.map(k => ({ name: SHORT[k], emoji: { name: EMO[k] } })), ...EXTRA_TAGS.map(t => ({ name: t.name, emoji: { name: t.emoji }, moderated: !!t.moderated }))];
            opts.defaultReactionEmoji = { name: "👍" };
          }
          ch = await g.channels.create(opts);
          created.push(c.name);
        }
        ids[c.key] = ch.id;
      }
    }
    if (!(await backupChannel(g, false))) { await backupChannel(g, true); created.push(BACKUP_NAME); }
    save();
    await ensureNotifRole(g).catch(e => console.warn("⚠ Rôle de notification :", e.message));
    await postWelcome().catch(e => console.warn("⚠ Message d'accueil :", e.message));
    await refreshLeaderboard().catch(e => console.warn("⚠ Classement :", e.message));
    await dailyTick().catch(e => console.warn("⚠ Défi du jour :", e.message));
    console.log(created.length ? `✔ Serveur complété : ${created.join(", ")}` : "✔ Structure du serveur en place.");
    return { ok: true, created, miss };
  }
  async function chan(key) {
    const id = S()[key]; if (!id) return null;
    const g = await guild(); if (!g) return null;
    return g.channels.cache.get(id) || g.channels.fetch(id).catch(() => null);
  }
  async function post(key, payload) {
    const ch = (await chan(key)) || (await announceChannel());
    if (!ch) return null;
    return ch.send({ allowedMentions: { users: [] }, ...(typeof payload === "string" ? { content: payload } : payload) });
  }
  const mention = key => S()[key] ? `<#${S()[key]}>` : null;

  /* ---------------- sauvegarde de la base dans un salon privé (chiffrée) ---------------- */
  // L'hébergeur efface les fichiers à chaque redéploiement : la base est donc aussi gardée sur Discord.
  const BACKUP_NAME = "🔒・sauvegarde-bot";
  let dirty = false, backupBusy = false, restoreDone = false;
  onSave(() => { dirty = true; });
  async function backupChannel(g, create) {
    let ch = S().backup && g.channels.cache.get(S().backup);
    if (!ch) { await g.channels.fetch(); ch = g.channels.cache.find(c => c.type === ChannelType.GuildText && norm(c.name) === norm(BACKUP_NAME)); }
    if (!ch && create && g.members.me.permissions.has(P.ManageChannels)) {
      ch = await g.channels.create({ name: BACKUP_NAME, type: ChannelType.GuildText, parent: S().catAccueil || undefined, reason: "Sauvegarde Masterclass",
        topic: "Sauvegarde automatique et chiffrée de la progression des élèves. Ne pas supprimer ce salon, ne rien y écrire.",
        permissionOverwrites: [{ id: g.roles.everyone.id, deny: [P.ViewChannel] },
          { id: g.members.me.id, allow: [P.ViewChannel, P.SendMessages, P.AttachFiles, P.ReadMessageHistory, P.ManageMessages] }] });
    }
    if (ch && S().backup !== ch.id) { S().backup = ch.id; save(); }
    return ch || null;
  }
  async function restoreFromDiscord(g) {
    if (restoreDone) return;
    if (!isFresh()) { restoreDone = true; return; }
    const ch = await backupChannel(g, false);
    if (!ch) { restoreDone = true; return; } // aucune sauvegarde encore
    const msgs = await ch.messages.fetch({ limit: 20 });
    const m = [...msgs.values()].filter(x => x.author.id === client.user.id && x.attachments.size).sort((a, b) => b.createdTimestamp - a.createdTimestamp)[0];
    if (m) {
      const r = await fetch(m.attachments.first().url); if (!r.ok) throw new Error("téléchargement " + r.status);
      restore(backup.open(Buffer.from(await r.arrayBuffer()), CFG.clientSecret));
      console.log(`✔ Base restaurée depuis la sauvegarde Discord du ${new Date(m.createdTimestamp).toLocaleString("fr-FR", { timeZone: "Europe/Paris" })} (${Object.keys(db.users).length} élève(s)).`);
    }
    restoreDone = true;
  }
  async function backupNow() {
    if (!ready || backupBusy) return;
    const g = await guild(); if (!g) return;
    if (!restoreDone) { await restoreFromDiscord(g).catch(e => console.warn("⚠ Restauration impossible pour l'instant :", e.message)); if (!restoreDone) return; }
    if (!dirty) return;
    const ch = await backupChannel(g, true); if (!ch) return;
    backupBusy = true; dirty = false;
    try {
      const sent = await ch.send({ content: `Sauvegarde · ${Object.keys(db.users).length} élève(s)`, files: [{ attachment: backup.seal(db, CFG.clientSecret), name: "db.mcb" }] });
      const msgs = await ch.messages.fetch({ limit: 20 }).catch(() => null);
      if (msgs) for (const x of [...msgs.values()].filter(x => x.author.id === client.user.id && x.id !== sent.id).sort((a, b) => b.createdTimestamp - a.createdTimestamp).slice(2)) await x.delete().catch(() => {});
    } catch (e) { dirty = true; console.warn("Sauvegarde :", e.message); }
    finally { backupBusy = false; }
  }
  onShutdown(() => backupNow());
  // Retrouve un message du bot (par son id connu, sinon parmi les derniers messages du salon)
  async function findOwn(ch, idKey, test) {
    const known = S()[idKey] && await ch.messages.fetch(S()[idKey]).catch(() => null);
    if (known) return known;
    const recent = await ch.messages.fetch({ limit: 30 }).catch(() => null);
    const m = recent && [...recent.values()].find(x => x.author && x.author.id === client.user.id && test(x));
    if (m) { S()[idKey] = m.id; save(); }
    return m || null;
  }

  async function ensureNotifRole(g) {
    await g.roles.fetch();
    let r = g.roles.cache.find(x => x.name === NOTIF_ROLE);
    if (!r) r = await g.roles.create({ name: NOTIF_ROLE, color: 0xf59e0b, mentionable: false, reason: "Notification du défi du jour" });
    S().notifRole = r.id; save();
    return r;
  }

  async function postWelcome() {
    const ch = await chan("bienvenue"); if (!ch) return;
    const m = k => mention(k) || `#${k}`;
    const intro = new EmbedBuilder().setColor(0x2450c8).setTitle("👋 Bienvenue sur la Masterclass Maths 1re")
      .setDescription([
        "Tout le programme de spécialité maths de Première : cours en vidéo, QCM, exercices corrigés, labos interactifs et DS blancs — sur le site **et** ici avec le bot.",
        "",
        `**1. Lie ton compte** avec le bouton 🔗 ci-dessous : ta progression est sauvegardée, tu gagnes de l'XP et des rôles de niveau.`,
        `**2. Le défi du jour** tombe chaque matin à ${DAILY_HOUR} h dans ${m("defi")}. Réponds avec le bouton ✍️ : +40 XP, bonus pour les 3 premiers.`,
        `**3. Entraîne-toi** dans ${m("entrainement")} avec \`/exercice\` (un chapitre au choix, corrigé à chaque fois).`,
        `**4. Bloqué ?** Ouvre un post dans ${m("questions")} avec le tag du chapitre — quelqu'un t'aidera.`,
        `**5. Suis ta progression** avec \`/profil\`, dans ${m("progression")} et au ${m("classement")}.`,
        "",
        "Tape `/aide` à tout moment pour voir les commandes."
      ].join("\n"));
    const rules = new EmbedBuilder().setColor(0x0b8a5f).setTitle("📜 Les règles")
      .setDescription([
        "**1.** Respect et bienveillance : tout le monde est là pour progresser.",
        "**2.** Défi du jour : ne poste **jamais** la réponse, laisse chacun chercher.",
        "**3.** Pour une question, écris l'énoncé et ce que tu as essayé : on t'aide à comprendre, on ne fait pas l'exercice à ta place.",
        "**4.** Pas de spam, pas de pub, pas de contenu hors sujet dans les salons de travail.",
        "**5.** Le vocal 🤫 *Travail en silence* sert à bosser ensemble sans parler."
      ].join("\n"));
    const levels = new EmbedBuilder().setColor(0xf59e0b).setTitle("🏅 Les niveaux")
      .setDescription(site.LEVELS.map(l => `${l.emoji} **${l.name}** — dès ${l.xp} XP`).join("\n") + "\n\n-# Les rôles se mettent à jour tout seuls dès que ton compte est lié.");
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setLabel("Lier mon compte").setEmoji("🔗").setStyle(ButtonStyle.Link).setURL(siteUrl + "/auth/login"),
      new ButtonBuilder().setLabel("Ouvrir le site").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(siteUrl),
      new ButtonBuilder().setCustomId("notif").setLabel("Me prévenir du défi").setEmoji("🔔").setStyle(ButtonStyle.Secondary));
    const payload = { embeds: [intro, rules, levels], components: [row] };
    const old = await findOwn(ch, "welcomeMsg", x => x.embeds[0] && x.embeds[0].title === intro.data.title);
    if (old) await old.edit(payload);
    else { const msg = await ch.send(payload); S().welcomeMsg = msg.id; save(); }
  }

  let lbTimer = null;
  const refreshLeaderboardSoon = () => { if (!lbTimer) lbTimer = setTimeout(() => { lbTimer = null; refreshLeaderboard().catch(() => {}); }, 30e3); };
  async function refreshLeaderboard() {
    const ch = await chan("classement"); if (!ch) return;
    const e = leaderboardEmbed();
    e.setDescription(e.data.description + `\n\n-# Mis à jour <t:${Math.floor(Date.now() / 1000)}:R> · \`/profil\` pour voir ta progression`);
    const payload = { embeds: [e], components: [siteRow()] };
    const old = await findOwn(ch, "lbMsg", x => x.embeds[0] && x.embeds[0].title === e.data.title);
    if (old) await old.edit(payload);
    else { const msg = await ch.send(payload); S().lbMsg = msg.id; save(); }
  }

  async function dailyTick() {
    const now = parisNow();
    if (now.hour < DAILY_HOUR) return;
    const ch = await chan("defi"); if (!ch) return;
    const D = daily();
    if (db.dailyPosted === D.date) return;
    const already = await findOwn(ch, "dailyMsg", x => (x.content || "").includes("Nouveau défi du jour") && parisNow(x.createdAt).date === D.date);
    db.dailyPosted = D.date; save();
    if (already) return;
    const embeds = [];
    const prev = db.dailyPrev && db.dailyPrev.date !== D.date ? db.dailyPrev : null;
    if (prev && prev.ex) {
      const podium = (prev.solved || []).slice(0, 3).map((u, k) => `${["🥇", "🥈", "🥉"][k]} <@${u}>`).join("  ");
      embeds.push(new EmbedBuilder().setColor(0x64748b).setTitle(`📖 Correction du défi d'hier (${prev.date})`)
        .setDescription(cut(`**${(prev.solved || []).length}** élève(s) l'ont résolu.${podium ? "\n" + podium : ""}\n\n` + correctionText(prev.ex), 4000)));
    }
    embeds.push(exEmbed(D.ex, { daily: true }));
    const role = S().notifRole;
    const sentMsg = await ch.send({
      content: `☀️ **Nouveau défi du jour !**${role ? ` <@&${role}>` : ""}`,
      embeds, components: exRows("daily-" + D.date, D.ex, true),
      allowedMentions: { users: [], roles: role ? [role] : [] }
    });
    S().dailyMsg = sentMsg.id; save();
  }

  // Où une commande doit-elle répondre en public ?
  function scope(i, homes) {
    const ids = S(), ch = i.channel;
    if (!ids.entrainement) return { eph: false, hint: "" }; // serveur pas encore structuré : comportement d'origine
    const inThread = ch && ch.isThread && ch.isThread() && ch.parentId === ids.questions;
    const home = homes.some(k => k === "thread" ? inThread : i.channelId === ids[k]);
    if (home) return { eph: false, hint: "" };
    const quiet = ["bienvenue", "annonces", "progression", "classement", "defi"].some(k => i.channelId === ids[k]);
    const target = homes.find(k => k !== "thread" && ids[k]);
    return { eph: quiet || homes.length > 0, hint: target ? `\n-# 💡 Pour faire ça avec les autres, va dans <#${ids[target]}>.` : "" };
  }

  /* ---------------- exercices ---------------- */
  function exEmbed(ex, opts = {}) {
    let d = "";
    if (ex.tex) { const ft = site.texToText(ex.tex); d += ft.includes("```") ? ft + "\n" : "**" + ft + "**\n\n"; }
    d += site.richToDiscord(ex.ask);
    if (ex.qcm) d += "\n\n" + ex.perm.map((oi, j) => `**${"ABCD"[j]}.** ${site.richToDiscord(ex.qcm[oi])}`).join("\n");
    else d += "\n\n-# Réponds avec le bouton ✍️ — tu peux écrire 3/4, sqrt(2), 2pi/3, 1,5… et séparer plusieurs réponses par « ; »." + (ex.none !== undefined ? " Écris « aucune » s'il n'y a pas de solution." : "");
    return new EmbedBuilder().setColor(COL[ex.chapter] || 0x2450c8)
      .setAuthor({ name: opts.daily ? `🏆 Défi du jour · ${today()}` : `${EMO[ex.chapter] || "📝"} ${ex.chapterTitle}` })
      .setTitle(cut(ex.themeLabel, 250)).setDescription(cut(d, 4000))
      .setFooter({ text: opts.daily ? `+${XP_DAILY} XP si juste du premier coup · podium : +30/+20/+10` : `+${XP_EX} XP si juste du premier coup (compte lié au site)` });
  }
  function exRows(id, ex, daily) {
    const rows = [];
    if (ex.qcm) rows.push(new ActionRowBuilder().addComponents(ex.perm.map((oi, j) => new ButtonBuilder().setCustomId(`q:${id}:${oi}`).setLabel("ABCD"[j]).setStyle(ButtonStyle.Primary))));
    const r = new ActionRowBuilder();
    if (!ex.qcm) r.addComponents(new ButtonBuilder().setCustomId(`a:${id}`).setLabel("Répondre").setEmoji("✍️").setStyle(ButtonStyle.Success));
    r.addComponents(new ButtonBuilder().setCustomId(`s:${id}`).setLabel("Correction").setEmoji("💡").setStyle(ButtonStyle.Secondary));
    if (!daily) r.addComponents(new ButtonBuilder().setCustomId(`n:${id}`).setLabel("Un autre").setEmoji("🔁").setStyle(ButtonStyle.Secondary));
    r.addComponents(new ButtonBuilder().setLabel("Le cours").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(`${siteUrl}/#c-${ex.chapter}`));
    rows.push(r);
    return rows;
  }
  function newExercise(chapter, theme) {
    const c = chapter && site.CH[chapter] ? chapter : site.ORDER[Math.floor(Math.random() * site.ORDER.length)];
    const ex = site.exercise(c, theme); if (!ex) return null;
    if (ex.qcm) ex.perm = shuffle([...ex.qcm.keys()]);
    const id = crypto.randomBytes(5).toString("hex");
    LIVE.set(id, { ex, tried: new Set(), revealed: new Set(), t: Date.now() });
    return { id, ex };
  }
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function daily() {
    const d = today();
    if (!db.daily || db.daily.date !== d) {
      let ex = null; for (let k = 0; k < 10 && !ex; k++) { const c = site.ORDER[(hash(d) + k) % site.ORDER.length]; ex = site.exercise(c); }
      if (ex.qcm) ex.perm = shuffle([...ex.qcm.keys()]);
      if (db.daily && db.daily.date && db.daily.ex) db.dailyPrev = db.daily;
      db.daily = { date: d, ex, tried: [], solved: [], revealed: [] }; save();
    }
    return db.daily;
  }
  const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const getLive = id => id.startsWith("daily-") ? (() => { const D = daily(); return id === "daily-" + D.date ? { daily: D, ex: D.ex } : null; })() : LIVE.get(id);

  function correctionText(ex) {
    return "**Réponse attendue :** " + site.richToDiscord(site.expected(ex)) + "\n\n" + ex.s.map(x => "› " + site.richToDiscord(x)).join("\n");
  }
  function award(uid, xp, kind) {
    if (!db.users[uid]) return false;
    const before = profile(uid);
    const d = db.discordXp[uid] || (db.discordXp[uid] = { xp: 0, ok: 0, n: 0, defis: 0 });
    d.xp += xp; if (kind === "ok") d.ok++; if (kind === "defi") { d.ok++; d.defis++; }
    save();
    const after = profile(uid);
    if (after.level.i > before.level.i) onLevelUp(uid, after).catch(() => {});
    refreshLeaderboardSoon();
    return true;
  }
  function countTry(uid) { if (!db.users[uid]) return; const d = db.discordXp[uid] || (db.discordXp[uid] = { xp: 0, ok: 0, n: 0, defis: 0 }); d.n++; save(); }

  async function judge(i, id, answerText, optIndex) {
    const L = getLive(id);
    if (!L) return i.reply({ content: "⏰ Cet exercice a expiré. Lance `/exercice` pour en avoir un nouveau !", flags: MessageFlags.Ephemeral });
    const ex = L.ex, uid = i.user.id;
    let ok;
    if (ex.qcm) ok = optIndex === 0;
    else { const r = site.check(ex, answerText); if (r.error) return i.reply({ content: `🤔 Je n'ai pas compris « ${cut(String(r.error), 80)} ». Essaie par exemple : \`3/4\`, \`-2 ; 5\`, \`sqrt(3)/2\`, \`2pi/3\`, \`aucune\`.`, flags: MessageFlags.Ephemeral }); ok = r.ok; }

    let msg = ok ? "✅ **Juste !**" : "❌ **Faux.**";
    if (answerText) msg += ` Ta réponse : \`${cut(answerText, 100)}\``;
    const linked = !!db.users[uid];
    if (L.daily) {
      const D = L.daily, first = !D.tried.includes(uid), revealed = D.revealed.includes(uid);
      if (first) { D.tried.push(uid); countTry(uid); }
      if (ok && first && !revealed) {
        D.solved.push(uid); const pos = D.solved.length; const bonus = XP_DAILY_PODIUM[pos - 1] || 0;
        if (award(uid, XP_DAILY + bonus, "defi")) msg += `\n🏆 Défi réussi ! **+${XP_DAILY + bonus} XP**` + (bonus ? ` (tu es **${pos}${pos === 1 ? "er" : "e"}** aujourd'hui !)` : "");
        else msg += `\n🔗 Lie ton compte sur ${siteUrl} pour gagner l'XP du défi.`;
        save();
        if (pos <= 3) post(S().defi ? "defi" : "progression", `${["🥇", "🥈", "🥉"][pos - 1]} <@${uid}> a résolu le **défi du jour** en position **${pos}** ! À ton tour : bouton ✍️ ci-dessus ou \`/defi\`.`).catch(() => {});
      } else if (!first) msg += "\n-# (seul ton premier essai compte pour l'XP du défi)";
      else if (revealed) msg += "\n-# (tu avais regardé la correction : pas d'XP cette fois)";
      save();
    } else {
      const first = !L.tried.has(uid), revealed = L.revealed.has(uid);
      if (first) { L.tried.add(uid); countTry(uid); }
      if (ok && first && !revealed) { if (award(uid, XP_EX, "ok")) msg += `\n**+${XP_EX} XP** 🎉`; else msg += `\n🔗 Lie ton compte sur ${siteUrl} pour gagner de l'XP.`; }
      else if (ok && !first) msg += "\n-# (l'XP ne compte qu'au premier essai)";
    }
    if (!linked && !msg.includes("🔗")) msg += `\n🔗 Lie ton compte sur ${siteUrl} pour garder ta progression.`;
    msg += "\n\n" + correctionText(ex);
    return i.reply({ content: cut(msg, 2000), flags: MessageFlags.Ephemeral });
  }

  /* ---------------- profils & classement ---------------- */
  function profileEmbed(uid, discordUser) {
    const p = profile(uid);
    if (!p) return new EmbedBuilder().setColor(0x5865f2).setTitle("Compte pas encore lié")
      .setDescription(`${discordUser ? `**${discordUser.globalName || discordUser.username}** n'a` : "Tu n'as"} pas encore lié son compte à la Masterclass.\n\n👉 Connecte-toi avec Discord sur **${siteUrl}** : ta progression sera sauvegardée et tu gagneras de l'XP ici.`);
    const s = p.stats, L = p.level, r = rankOf(uid);
    const chap = s.chapters.map(c => `${EMO[c.id]} \`${bar(c.pct / 100, 8)}\` ${String(c.pct).padStart(3)} % · ${cut(c.title, 32)}`).join("\n");
    return new EmbedBuilder().setColor(L.color)
      .setAuthor({ name: displayName(p.user) + (ai.isOwner(uid) ? " · 👑 Créateur de la Masterclass" : ""), iconURL: discordUser ? discordUser.displayAvatarURL() : undefined })
      .setTitle(`${L.emoji} Niveau ${L.i + 1} · ${L.name}`)
      .setDescription(`**${p.total} XP**` + (L.next ? ` — encore **${L.toNext} XP** pour ${L.next.emoji} ${L.next.name}\n\`${bar(L.frac, 16)}\`` : " — niveau maximum atteint 👑"))
      .addFields(
        { name: "📚 Progression", value: `**${s.pct} %** du programme\n${s.done}/${s.n} leçons maîtrisées\n${s.stars} ⭐`, inline: true },
        { name: "🔥 Régularité", value: `Série : **${s.streak} j**\n${s.days} jour(s) de travail`, inline: true },
        { name: "🏅 Classement", value: r ? `**#${r.rank}** sur ${r.of}` : "—", inline: true },
        { name: "🎮 Sur Discord", value: `${p.discord.ok}/${p.discord.n} exos justes\n${p.discord.defis} défi(s) · ${p.discord.xp} XP`, inline: true },
        { name: "📝 Examen blanc", value: s.examBest != null ? `**${s.examBest}/20**` : "pas encore fait", inline: true },
        { name: "💻 XP du site", value: `${s.xp} XP`, inline: true },
        { name: "Chapitres", value: cut(chap, 1024) }
      )
      .setFooter({ text: siteUrl.replace(/^https?:\/\//, "") });
  }
  function leaderboardEmbed() {
    const rows = leaderboard(10);
    const medal = i => ["🥇", "🥈", "🥉"][i] || `**${i + 1}.**`;
    return new EmbedBuilder().setColor(0xf59e0b).setTitle("🏆 Classement de la Masterclass")
      .setDescription(rows.length ? rows.map((p, i) => `${medal(i)} <@${p.user.id}> — **${p.total} XP** · ${p.level.emoji} ${p.level.name} · ${p.stats.pct} %`).join("\n") : `Personne pour l'instant… sois le premier : ${siteUrl}`)
      .setFooter({ text: "XP = leçons, QCM, problèmes et entraînements du site + exercices et défis Discord" });
  }
  const siteRow = () => new ActionRowBuilder().addComponents(
    new ButtonBuilder().setLabel("Ouvrir le site").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(siteUrl),
    new ButtonBuilder().setLabel("Lier mon compte").setEmoji("🔗").setStyle(ButtonStyle.Link).setURL(siteUrl + "/auth/login"));

  /* ---------------- interactions ---------------- */
  client.on(Events.InteractionCreate, async i => {
    try {
      if (i.isAutocomplete()) {
        const c = i.options.getString("chapitre"); const q = (i.options.getFocused() || "").toLowerCase();
        const list = (c ? site.themes(c).map(t => ({ name: t.label, value: t.key })) : site.ORDER.flatMap(ch => site.themes(ch).map(t => ({ name: cut(`${site.CH[ch].title} — ${t.label}`, 100), value: ch + ":" + t.key }))))
          .filter(o => o.name.toLowerCase().includes(q)).slice(0, 25);
        return i.respond(list);
      }
      if (i.isChatInputCommand()) {
        const n = i.commandName;
        if (n === "exercice") {
          let c = i.options.getString("chapitre"), th = i.options.getString("theme");
          if (th && th.includes(":")) { const [a, b] = th.split(":"); c = c || a; th = b; }
          if (th && c && !site.themes(c).some(t => t.key === th)) th = null;
          const r = newExercise(c, th); if (!r) return i.reply({ content: "Impossible de créer un exercice, réessaie.", flags: MessageFlags.Ephemeral });
          const sc = scope(i, ["entrainement", "thread"]);
          return i.reply({ content: sc.hint.trim() || undefined, embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex), flags: sc.eph ? MessageFlags.Ephemeral : undefined });
        }
        if (n === "defi") {
          const D = daily(), sc = scope(i, ["defi"]);
          return i.reply({ content: `**${D.solved.length}** élève(s) l'ont déjà résolu aujourd'hui.` + sc.hint, embeds: [exEmbed(D.ex, { daily: true })], components: exRows("daily-" + D.date, D.ex, true), flags: sc.eph ? MessageFlags.Ephemeral : undefined });
        }
        if (n === "profil") { const u = i.options.getUser("membre") || i.user; const sc = scope(i, []); return i.reply({ embeds: [profileEmbed(u.id, u)], components: db.users[u.id] ? [] : [siteRow()], flags: sc.eph ? MessageFlags.Ephemeral : undefined }); }
        if (n === "classement") { const sc = scope(i, []); return i.reply({ content: (sc.eph && mention("classement") ? `-# Le classement est aussi affiché en permanence dans ${mention("classement")}.` : undefined), embeds: [leaderboardEmbed()], components: [siteRow()], flags: sc.eph ? MessageFlags.Ephemeral : undefined }); }
        if (n === "prof") {
          const q = i.options.getString("question", true), att = i.options.getAttachment("photo"), sc = scope(i, ["entrainement", "thread"]);
          if (!ai.enabled()) return i.reply({ content: "😴 Le Prof IA dort en ce moment (l'ordinateur qui le fait tourner est éteint). Réessaie un peu plus tard, ou relis le cours sur " + siteUrl, flags: MessageFlags.Ephemeral });
          if (att && !/^image\/(png|jpe?g|webp)/.test(att.contentType || "")) return i.reply({ content: "La photo doit être une image (JPG, PNG ou WebP).", flags: MessageFlags.Ephemeral });
          if (att && att.size > 8e6) return i.reply({ content: "Photo trop lourde (8 Mo maximum).", flags: MessageFlags.Ephemeral });
          await i.deferReply({ flags: sc.eph ? MessageFlags.Ephemeral : undefined });
          try {
            let images;
            if (att) { const r = await fetch(att.url); if (!r.ok) throw new Error("photo " + r.status); images = [Buffer.from(await r.arrayBuffer()).toString("base64")]; }
            const r = await ai.ask(i.user.id, [{ role: "user", content: q, images }], { where: "discord", maxTokens: 700, deep: !!i.options.getBoolean("approfondi") });
            const answer = site.richToDiscord(r.text.replace(/```graphe[\s\S]*?```/g, `📈 *Graphique : ouvre le Prof IA sur ${siteUrl} pour le voir tracé.*`));
            const e = new EmbedBuilder().setColor(0x7c5cff).setAuthor({ name: "Prof IA · " + (i.member && i.member.displayName || i.user.username) + " demande :" })
              .setDescription(cut(`> ${cut(q, 300).replace(/\n/g, "\n> ")}\n\n${answer}`, 4000))
              .setFooter({ text: (r.left === Infinity ? "Questions illimitées" : `Il te reste ${r.left} question(s) aujourd'hui`) + " · l'IA peut se tromper, vérifie avec le cours" });
            if (att) e.setThumbnail(att.url);
            return i.editReply({ content: sc.hint.trim() || undefined, embeds: [e], components: [siteRow()] });
          } catch (e) {
            if (e.code === "quota") return i.editReply(`⏳ Tu as utilisé tes ${ai.CONF.daily} questions du jour. Reviens demain, ou relis le cours sur ${siteUrl} !`);
            if (e.code === "off") return i.editReply("😴 Le Prof IA vient de s'endormir (ordinateur éteint). Réessaie plus tard !");
            if (e.code === "timeout") return i.editReply("⌛ Le Prof IA a mis trop de temps (beaucoup de questions en même temps ?). Réessaie dans quelques minutes.");
            console.warn("Prof IA :", e.message);
            return i.editReply("😕 Le Prof IA n'a pas pu répondre. Réessaie dans un instant.");
          }
        }
        if (n === "annonce") {
          if (!ai.isOwner(i.user.id)) return i.reply({ content: "Cette commande est réservée au créateur de la Masterclass.", flags: MessageFlags.Ephemeral });
          const text = i.options.getString("message", true).replace(/\\n/g, "\n"), title = i.options.getString("titre"), ping = i.options.getBoolean("ping");
          const e = new EmbedBuilder().setColor(0x2450c8).setDescription(text).setTimestamp().setFooter({ text: "Annonce de la Masterclass Maths 1re" });
          if (title) e.setTitle("📢 " + title);
          const m = await post("annonces", { content: ping ? "@everyone" : undefined, embeds: [e], allowedMentions: { parse: ping ? ["everyone"] : [] } });
          return i.reply({ content: m ? `✅ Annonce publiée${mention("annonces") ? " dans " + mention("annonces") : ""}.` : "⚠️ Impossible de publier (salon introuvable).", flags: MessageFlags.Ephemeral });
        }
        if (n === "setup") {
          await i.deferReply({ flags: MessageFlags.Ephemeral });
          const g = await guild();
          if (!g || g.id !== i.guildId) return i.editReply("Cette commande marche seulement sur le serveur de la Masterclass.");
          if (!ai.isOwner(i.user.id) && !(i.memberPermissions && i.memberPermissions.has(P.Administrator))) return i.editReply("Réservé aux administrateurs.");
          const r = await setupServer(g);
          if (!r.ok) return i.editReply(`⚠️ Il me manque des permissions : **${r.miss.join(", ")}**.\nRé-autorise le bot avec ce lien (rien n'est supprimé, ça met juste à jour ses droits) :\n${addBotUrl()}`);
          return i.editReply(`✅ Serveur prêt.${r.created.length ? "\nCréé : " + r.created.join(", ") : "\nTout existait déjà : messages d'accueil, classement et défi remis à jour."}` + (r.miss.length ? `\n⚠️ Permissions encore manquantes : ${r.miss.join(", ")}` : ""));
        }
        if (n === "site") return i.reply({ flags: scope(i, []).eph ? MessageFlags.Ephemeral : undefined, embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("📚 Masterclass Maths 1re").setDescription(`Tout le programme de spécialité maths de Première : 164 leçons en vidéo, QCM, problèmes corrigés, labos interactifs, entraînement infini, DS blancs.\n\n🔗 **Lie ton compte Discord** sur le site pour sauvegarder ta progression, gagner des rôles de niveau et apparaître au \`/classement\`.`)], components: [siteRow()] });
        if (n === "aide") return i.reply({ flags: MessageFlags.Ephemeral, embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("🤖 Comment ça marche").setDescription([
          "`/exercice` — un exercice corrigé, nouveau à chaque fois (choisis un chapitre et un thème si tu veux).",
          "`/defi` — le défi du jour, le même pour tout le monde : +40 XP, et bonus pour les 3 premiers.",
          "`/profil` — ton niveau, ton XP, ta progression par chapitre.",
          "`/classement` — le top 10 du serveur.",
          "`/site` — le lien du cours et pour lier ton compte.",
          "`/prof` — pose une question au Prof IA, avec une photo si tu veux (explications pas à pas, jamais la réponse du défi du jour).",
          "",
          ...(S().entrainement ? [
            `**Les salons :** défi chaque matin à ${DAILY_HOUR} h dans <#${S().defi}> · exercices dans <#${S().entrainement}> · questions dans <#${S().questions}> · top dans <#${S().classement}>.`,
            ""] : []),
          "**Répondre :** `3/4`, `-2 ; 5`, `sqrt(3)/2`, `2pi/3`, `1,5`, `e^2`, `aucune`…",
          "**Rôles :** ils montent tout seuls avec ton XP : " + site.LEVELS.map(l => `${l.emoji} ${l.name}`).join(" → ")
        ].join("\n"))] });
      }
      if (i.isButton()) {
        const [k, id, o] = i.customId.split(":");
        if (k === "q") return judge(i, id, null, +o);
        if (k === "a") {
          if (!getLive(id)) return i.reply({ content: "⏰ Cet exercice a expiré. Lance `/exercice` !", flags: MessageFlags.Ephemeral });
          const m = new ModalBuilder().setCustomId(`m:${id}`).setTitle("Ta réponse").addComponents(new ActionRowBuilder().addComponents(
            new TextInputBuilder().setCustomId("rep").setLabel("Réponse (ex : 3/4 ; sqrt(2) ; 2pi/3 ; aucune)").setStyle(TextInputStyle.Short).setRequired(true).setMaxLength(120)));
          return i.showModal(m);
        }
        if (k === "s") {
          const L = getLive(id); if (!L) return i.reply({ content: "⏰ Cet exercice a expiré.", flags: MessageFlags.Ephemeral });
          if (L.daily) { if (!L.daily.revealed.includes(i.user.id)) { L.daily.revealed.push(i.user.id); save(); } } else L.revealed.add(i.user.id);
          return i.reply({ content: cut("💡 **Correction**\n\n" + correctionText(L.ex), 2000), flags: MessageFlags.Ephemeral });
        }
        if (k === "n") {
          const L = getLive(id); const r = newExercise(L ? L.ex.chapter : null, L ? L.ex.theme : null);
          const sc = scope(i, ["entrainement", "thread"]);
          return i.reply({ embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex), flags: sc.eph ? MessageFlags.Ephemeral : undefined });
        }
        if (k === "notif") {
          const g = await guild(); if (!g || g.id !== i.guildId) return i.reply({ content: "Indisponible ici.", flags: MessageFlags.Ephemeral });
          const role = await ensureNotifRole(g); const m = await g.members.fetch(i.user.id);
          if (m.roles.cache.has(role.id)) { await m.roles.remove(role, "Notification défi : désactivée"); return i.reply({ content: "🔕 Tu ne seras plus prévenu du défi du jour.", flags: MessageFlags.Ephemeral }); }
          await m.roles.add(role, "Notification défi : activée");
          return i.reply({ content: `🔔 C'est noté ! Tu seras prévenu chaque matin à ${DAILY_HOUR} h quand le défi sort${mention("defi") ? ` dans ${mention("defi")}` : ""}. (Reclique sur le bouton pour arrêter.)`, flags: MessageFlags.Ephemeral });
        }
        if (k === "r") {
          const th = i.channel;
          if (!th || !th.isThread() || th.parentId !== S().questions) return i.reply({ content: "Ce bouton marche dans un post du forum d'entraide.", flags: MessageFlags.Ephemeral });
          const mod = i.memberPermissions && i.memberPermissions.has(P.ManageThreads);
          if (i.user.id !== th.ownerId && !mod) return i.reply({ content: "Seule la personne qui a posé la question peut la marquer comme résolue.", flags: MessageFlags.Ephemeral });
          const tag = th.parent && th.parent.availableTags.find(t => t.name === "Résolu");
          if (tag && !th.appliedTags.includes(tag.id)) await th.setAppliedTags([...th.appliedTags.filter(t => t !== tag.id).slice(0, 4), tag.id]).catch(() => {});
          return i.reply({ content: `✅ <@${i.user.id}> a marqué cette question comme **résolue**. Merci à tous ceux qui ont aidé ! 🙌`, allowedMentions: { users: [] } });
        }
      }
      if (i.isModalSubmit() && i.customId.startsWith("m:")) return judge(i, i.customId.slice(2), i.fields.getTextInputValue("rep"));
    } catch (e) {
      console.error("Erreur d'interaction :", e);
      if (i.isRepliable() && !i.replied && !i.deferred) i.reply({ content: "Oups, une erreur est survenue.", flags: MessageFlags.Ephemeral }).catch(() => {});
    }
  });

  client.on(Events.GuildCreate, () => registerCommands().catch(e => console.warn("Commandes :", e.message)));

  // Forum d'entraide : réponse automatique à chaque nouvelle question
  client.on(Events.ThreadCreate, async (th, isNew) => {
    try {
      if (!isNew || !S().questions || th.parentId !== S().questions) return;
      const forum = th.parent;
      const tagName = id => (forum && forum.availableTags.find(t => t.id === id) || {}).name;
      const chapters = th.appliedTags.map(tagName).map(nm => site.ORDER.find(k => SHORT[k] === nm)).filter(Boolean);
      const lines = ["Merci pour ta question ! Quelqu'un va venir t'aider. En attendant :", ""];
      if (chapters.length) for (const c of chapters) lines.push(`${EMO[c]} **${site.CH[c].title}** — [revoir le cours](${siteUrl}/#c-${c}) · entraîne-toi avec \`/exercice chapitre:${cut(site.CH[c].title, 100)}\``);
      else lines.push(`📚 Le cours complet est sur ${siteUrl} — ajoute le **tag du chapitre** à ton post, ça aide les autres à te répondre.`);
      lines.push("", "✍️ Pense à écrire **l'énoncé** et **ce que tu as déjà essayé** (une photo de ton brouillon, c'est parfait).", "Quand c'est réglé, clique sur le bouton ci-dessous.");
      const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("r:" + th.id).setLabel("C'est résolu").setEmoji("✅").setStyle(ButtonStyle.Success));
      for (let k = 0; k < 4; k++) { // le premier message du post doit exister avant qu'on puisse répondre
        await sleep(1500 + k * 1500);
        try { await th.send({ embeds: [new EmbedBuilder().setColor(0x2450c8).setDescription(cut(lines.join("\n"), 4000))], components: [row] }); return; }
        catch (e) { if (e.code !== 40058 && k > 0) throw e; }
      }
    } catch (e) { console.warn("Forum :", e.message); }
  });

  client.once(Events.ClientReady, async c => {
    ready = true;
    console.log(`✔ Bot connecté : ${c.user.tag}`);
    await registerCommands().catch(e => console.warn("⚠ Commandes non installées :", e.message));
    if (CFG.guildId && !c.guilds.cache.has(CFG.guildId)) {
      console.log("\n⚠ Le bot n'est PAS encore sur ton serveur Discord. Ouvre ce lien pour l'ajouter :\n  " + addBotUrl() + "\n");
    } else if (CFG.guildId) {
      const g = await guild();
      if (g) {
        await restoreFromDiscord(g).catch(e => console.warn("⚠ Restauration de la base :", e.message));
        await ensureRoles(g).catch(e => console.warn("⚠ Rôles non créés :", e.message, "→ place le rôle du bot en haut de la liste des rôles."));
        await setupServer(g).catch(e => console.warn("⚠ Structure du serveur :", e.message));
      }
    }
    setInterval(() => dailyTick().catch(e => console.warn("Défi du jour :", e.message)), 60e3).unref();
    setInterval(() => refreshLeaderboard().catch(() => {}), 15 * 60e3).unref();
    setInterval(() => backupNow().catch(() => {}), 60e3).unref();
  });

  /* ---------------- appelé par le serveur ---------------- */
  async function announce(text, embed) { const ch = await announceChannel(); if (ch) await ch.send({ content: text, embeds: embed ? [embed] : [], allowedMentions: { users: [] } }); }
  async function onLinked(uid, { isNew, joined }) {
    if (!ready) return;
    setTimeout(() => syncRoles(uid), joined === "new" ? 2500 : 300);
    if (isNew) {
      const where = S().entrainement ? ` Le défi sort chaque matin dans <#${S().defi}>, et \`/exercice\` marche dans <#${S().entrainement}>.` : " Tape `/aide` pour découvrir le bot, ou `/defi` pour le défi du jour.";
      await post("progression", `🎉 Bienvenue <@${uid}> ! Ton compte est lié à la **Masterclass Maths 1re**.${where}`);
      refreshLeaderboardSoon();
    }
  }
  async function onLevelUp(uid, p) {
    if (!ready) return;
    await syncRoles(uid);
    await post("progression", `⬆️ <@${uid}> passe au niveau **${p.level.emoji} ${p.level.name}** avec **${p.total} XP** ! Bravo 👏`);
    refreshLeaderboardSoon();
  }
  async function start() { if (!CFG.botToken) return; await client.login(CFG.botToken); }
  const info = () => ({ ready, name: ready ? client.user.username : null, inGuild: ready && CFG.guildId ? client.guilds.cache.has(CFG.guildId) : null });

  return { start, onLinked, onLevelUp, syncRoles, info, addBotUrl, client };
};
