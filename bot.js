/* Masterclass 1re — bot Discord.
   Commandes : /exercice, /page, /notifs, /defi, /profil, /classement, /site, /aide, /prof, /conversation, /controle, /setup (admin)
   + Prof IA : conversations privées (fils ou messages privés) partagées avec le site, réponses lues à voix haute,
     réponse quand on le mentionne, premier coup de pouce dans le forum d'entraide
   + rôles automatiques (élève lié, niveaux), structure du serveur (salons, forum d'entraide),
   défi publié chaque matin à 7 h, classement tenu à jour, annonces dans les bons salons. */
const {
  Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder,
  ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, PermissionFlagsBits, MessageFlags, ChannelType,
  Partials, IntentsBitField, StringSelectMenuBuilder, AttachmentBuilder, ActivityType
} = require("discord.js");
const crypto = require("crypto"), fs = require("fs"), path = require("path");
const { db, save, onSave, onShutdown, restore, isFresh } = require("./lib/db");
const backup = require("./lib/backup");
const site = require("./lib/site");
const { profile, leaderboard, rankOf, displayName } = require("./lib/profile");
const { LAYOUT, SHORT, EXTRA_TAGS, NOTIF_ROLE, MEMBER_ROLE } = require("./lib/layout");
const ai = require("./lib/ai");
const convs = require("./lib/convs");
const pages = require("./lib/pages");
const tts = require("./lib/tts");
const { speakable } = require("./lib/speak");

const COL = { second: 0x2450c8, suitesgen: 0x0e7c86, suitesag: 0x0b8a5f, derloc: 0xc2410c, derglob: 0xb4235a, exp: 0x5b47c9, trigo: 0x0369a1, ps: 0x7a3fb8, georep: 0xa16207, proba: 0xbe123c, va: 0x4d7c0f };
const EMO = { second: "📈", suitesgen: "🔢", suitesag: "🪜", derloc: "📐", derglob: "📉", exp: "🚀", trigo: "🎯", ps: "🧲", georep: "🗺️", proba: "🎲", va: "📊",
  trec: "🧱", tsuites: "♾️", tdenom: "🔣", tvect: "🧊", tps: "📏", tparam: "✈️", tlim: "🎢", tcont: "〰️", tconv: "🌀", tln: "🪵", tprim: "🔙", tint: "🟦", tdiff: "🌡️", ttrig: "🌊", tbinom: "🎰", tlgn: "📊", pacide: "🧪", ptitr: "⚗️", pcin: "⏱️", pnuc: "☢️", peq: "🔋", psyn: "🧬", pmvt: "🏃", pnewt: "🍎", pgrav: "🛰️", pflu: "💧", pthermo: "🔥", pondes: "🔊", popt: "🔭", prc: "⚡",
  qmat: "⚖️", qavan: "📋", qredox: "🔄", qdos: "🧫", qlewis: "🔗", qcohe: "🧲", qorga: "🌿", qcomb: "🔥", qchamp: "🌐", qflu: "🌊", qmvt: "🚀", qelec: "🔌", qener: "🎢", qondes: "〰️", qlent: "🔍", qcoul: "🎨", qphot: "💡" };
const LINKED_ROLE = "🎓 Élève Masterclass";
const P = PermissionFlagsBits;
// gérer les rôles / salons / fils / messages, inviter, voir, écrire (aussi dans les fils), liens, fichiers, historique, réactions
const PERMS = [P.ManageRoles, P.ManageChannels, P.ManageThreads, P.ManageMessages, P.CreateInstantInvite, P.ViewChannel,
  P.SendMessages, P.SendMessagesInThreads, P.EmbedLinks, P.AttachFiles, P.ReadMessageHistory, P.AddReactions,
  P.CreatePublicThreads, P.CreatePrivateThreads, P.UseExternalEmojis].reduce((a, b) => a | b, 0n);
const IA_COLOR = 0x7c5cff;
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
  // Les intentions définitives sont choisies au démarrage (voir decideIntents) : la lecture des messages
  // n'est demandée que si elle est activée pour l'application, sinon Discord refuserait la connexion.
  const client = new Client({ intents: [GatewayIntentBits.Guilds], partials: [Partials.Channel, Partials.GuildMember, Partials.User] });
  let contentIntent = false, membersIntent = false;
  const LIVE = new Map(); // exercices en cours : id → { ex, tried:Set, revealed:Set, t }
  let ready = false, warnedRoles = false;
  const siteUrl = CFG.publicUrl;
  const addBotUrl = () => `https://discord.com/oauth2/authorize?client_id=${CFG.clientId}&permissions=${PERMS}&scope=bot%20applications.commands` + (CFG.guildId ? `&guild_id=${CFG.guildId}&disable_guild_select=true` : "");
  setInterval(() => { const lim = Date.now() - 6 * 3600e3; for (const [k, v] of LIVE) if (v.t < lim) LIVE.delete(k); }, 600e3).unref();

  /* ---------------- commandes ---------------- */
  // 27 chapitres (Première + Terminale) : plus que les 25 choix fixes autorisés par Discord → autocomplétion
  // valeur tapée à la main (sans choisir dans la liste) : on cherche le chapitre par son titre
  const nrm = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const resolveChapter = v => { if (!v) return null; if (site.CH[v]) return v; const w = nrm(v).replace(/^(pc\s*)?(1re|tle)\s*·\s*/, ""); return site.ORDER.find(c => nrm(site.CH[c].title) === w) || site.ORDER.find(c => nrm(site.CH[c].title).includes(w)) || null; };
  const chapName = c => cut(({ phy: "PC Tle · ", phy1: "PC 1re · ", tle: "Tle · ", "1re": "1re · " })[site.LV(c)] + site.CH[c].title, 100);
  const commands = [
    new SlashCommandBuilder().setName("exercice").setDescription("Un exercice de maths corrigé, généré à l'instant")
      .addStringOption(o => o.setName("chapitre").setDescription("Le chapitre, 1re ou Terminale (au hasard si vide)").setAutocomplete(true))
      .addStringOption(o => o.setName("theme").setDescription("Le type d'exercice").setAutocomplete(true)),
    new SlashCommandBuilder().setName("page").setDescription("Une fiche d'exercices corrigés sur le thème de ton choix, créée par le Prof IA")
      .addStringOption(o => o.setName("sujet").setDescription("Le thème, par ex. « dérivée d'une fonction en un point »").setRequired(true).setMaxLength(200)),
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
    new SlashCommandBuilder().setName("conversation").setDescription("Ouvre une conversation privée avec le Prof IA (elle garde la mémoire de tout ce que vous vous dites)")
      .addStringOption(o => o.setName("question").setDescription("Ta première question (facultatif)").setMaxLength(1500)),
    new SlashCommandBuilder().setName("controle").setDescription("Un contrôle bientôt ? Plan de révision + rappels chaque soir en message privé")
      .addStringOption(o => o.setName("chapitre").setDescription("Le chapitre du contrôle (1re ou Terminale)").setAutocomplete(true))
      .addIntegerOption(o => o.setName("dans").setDescription("Dans combien de jours (0 = annuler ce rappel)").setMinValue(0).setMaxValue(60)),
    new SlashCommandBuilder().setName("annonce").setDescription("(Créateur) Publie une annonce dans le salon des annonces")
      .addStringOption(o => o.setName("message").setDescription("Le texte de l'annonce (\\n pour aller à la ligne)").setRequired(true).setMaxLength(3500))
      .addStringOption(o => o.setName("titre").setDescription("Titre (facultatif)").setMaxLength(200))
      .addBooleanOption(o => o.setName("ping").setDescription("Mentionner @everyone ?"))
      .addBooleanOption(o => o.setName("mp").setDescription("L'envoyer aussi en message privé aux membres abonnés aux annonces")).setDMPermission(false),
    new SlashCommandBuilder().setName("notifs").setDescription("Recevoir (ou ne plus recevoir) les annonces de la Masterclass en message privé"),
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
    const want = [{ name: MEMBER_ROLE, color: 0x64748b }, { name: LINKED_ROLE, color: 0x2450c8 }, ...site.LEVELS.map(l => ({ name: `${l.emoji} ${l.name}`, color: l.color }))];
    await g.roles.fetch();
    const out = {};
    for (const w of want) {
      let r = g.roles.cache.find(x => x.name === w.name);
      if (!r) r = await g.roles.create({ name: w.name, color: w.color, hoist: w.name !== LINKED_ROLE && w.name !== MEMBER_ROLE, reason: "Rôles Masterclass" });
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
    const need = { ManageChannels: "Gérer les salons", ManageRoles: "Gérer les rôles", SendMessagesInThreads: "Envoyer des messages dans les fils", ManageThreads: "Gérer les fils", ManageMessages: "Gérer les messages", CreatePrivateThreads: "Créer des fils privés" };
    return Object.entries(need).filter(([k]) => !g.members.me.permissions.has(P[k])).map(([, v]) => v);
  };
  const forumTags = () => [...site.ORDER1.filter(k => SHORT[k]).map(k => ({ name: SHORT[k], emoji: { name: EMO[k] } })), ...EXTRA_TAGS.map(t => ({ name: t.name, emoji: { name: t.emoji }, moderated: !!t.moderated }))];
  async function setupServer(g) {
    const miss = missingPerms(g);
    if (miss.includes("Gérer les salons")) {
      console.warn(`\n⚠ Le bot ne peut pas créer les salons (permissions manquantes : ${miss.join(", ")}).\n  Ré-autorise-le avec ce lien (ça met à jour ses permissions, rien n'est supprimé) :\n  ${addBotUrl()}\n`);
      return { ok: false, miss };
    }
    await g.channels.fetch();
    const ids = S(), created = [];
    const everyone = g.roles.everyone.id, me = g.members.me.id;
    // le bot ne peut accorder dans un salon que les droits qu'il possède déjà sur le serveur
    const botAllow = [P.ViewChannel, P.SendMessages, P.SendMessagesInThreads, P.EmbedLinks, P.AttachFiles, P.ReadMessageHistory, P.AddReactions, P.ManageMessages, P.ManageThreads, P.CreatePrivateThreads, P.CreatePublicThreads]
      .filter(x => g.members.me.permissions.has(x));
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
          else if (c.threadsOnly) opts.permissionOverwrites = [
            { id: everyone, deny: [P.SendMessages, P.CreatePublicThreads, P.CreatePrivateThreads], allow: [P.SendMessagesInThreads, P.ReadMessageHistory, P.AttachFiles] },
            { id: me, allow: botAllow }];
          else opts.permissionOverwrites = [{ id: me, allow: botAllow }];
          if (c.type === "forum") {
            opts.availableTags = forumTags();
            opts.defaultReactionEmoji = { name: "👍" };
          }
          ch = await g.channels.create(opts);
          created.push(c.name);
        }
        ids[c.key] = ch.id;
        // forum déjà créé : on ajoute les étiquettes qui manquent (ex. « Terminale »), sans dépasser 20
        if (c.type === "forum" && Array.isArray(ch.availableTags) && typeof ch.setAvailableTags === "function") {
          const have = new Set(ch.availableTags.map(t => t.name)), add = forumTags().filter(t => !have.has(t.name));
          if (add.length && ch.availableTags.length + add.length <= 20) await ch.setAvailableTags([...ch.availableTags, ...add], "Étiquettes Masterclass").catch(e => console.warn("⚠ Étiquettes du forum :", e.message));
        }
      }
    }
    if (!(await backupChannel(g, false))) { await backupChannel(g, true); created.push(BACKUP_NAME); }
    save();
    await ensureNotifRole(g).catch(e => console.warn("⚠ Rôle de notification :", e.message));
    await postWelcome().catch(e => console.warn("⚠ Message d'accueil :", e.message));
    await postIAPanel().catch(e => console.warn("⚠ Salon du Prof IA :", e.message));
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
  /* Annonces en message privé : seulement pour les membres qui l'ont demandé (sinon Discord considère ça comme du spam) */
  function toggleOptIn(uid) {
    const m = db.dmOptIn || (db.dmOptIn = {});
    if (m[uid]) delete m[uid]; else m[uid] = Date.now();
    save(); return !!m[uid];
  }
  const optinRow = () => new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("optin").setLabel("Recevoir les annonces en MP").setEmoji("🔔").setStyle(ButtonStyle.Secondary));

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
        "Tout le programme de spécialité maths de **Première et de Terminale** : cours en vidéo, QCM, exercices corrigés, labos interactifs et DS blancs — sur le site **et** ici avec le bot.",
        "",
        `**1. Lie ton compte** avec le bouton 🔗 ci-dessous : ta progression est sauvegardée, tu gagnes de l'XP et des rôles de niveau.`,
        `**2. Le défi du jour** tombe chaque matin à ${DAILY_HOUR} h dans ${m("defi")}. Réponds avec le bouton ✍️ : +40 XP, bonus pour les 3 premiers.`,
        `**3. Entraîne-toi** dans ${m("entrainement")} avec \`/exercice\` (un chapitre au choix, corrigé à chaque fois).`,
        `**4. Bloqué ?** Ouvre un post dans ${m("questions")} avec le tag du chapitre — quelqu'un t'aidera (et le Prof IA te donne un premier indice).`,
        `**🤖 Le Prof IA** t'explique tout, en privé, dans ${m("profia")} : clique sur 💬 *Nouvelle conversation*. Il lit les photos et te répond à voix haute 🔊.`,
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
      const pools = [site.ORDER1, site.ORDERT, site.ORDERQ, site.ORDERP].filter(p => p && p.length);
      const pool = pools[hash(d) % pools.length]; // maths 1re, maths Tle, physique-chimie 1re et Tle à tour de rôle
      let ex = null; for (let k = 0; k < 10 && !ex; k++) { const c = pool[(hash(d) + k) % pool.length]; ex = site.exercise(c); }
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
    return i.reply({ content: cut(msg, 2000), components: L.daily ? [] : [askRow(id)], flags: MessageFlags.Ephemeral });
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

  /* ---------------- Prof IA sur Discord : conversations privées partagées avec le site ---------------- */
  const iaUrl = id => `${siteUrl}/#ia-${id}`;
  const ERR_IA = {
    quota: () => `⏳ Tu as utilisé tes ${ai.CONF.daily} questions du jour. Reviens demain, ou relis le cours sur ${siteUrl} !`,
    off: () => "😴 Le Prof IA dort en ce moment (l'ordinateur qui le fait tourner est éteint). Réessaie un peu plus tard !",
    timeout: () => "⌛ Le Prof IA a mis trop de temps (beaucoup de questions en même temps ?). Réessaie dans quelques minutes.",
    bad: () => "🤔 Je n'ai rien reçu à lire : écris ta question (ou joins une photo)."
  };
  const errText = e => (ERR_IA[e && e.code] || (() => "😕 Le Prof IA n'a pas pu répondre. Réessaie dans un instant."))();

  async function postIAPanel() {
    const ch = await chan("profia"); if (!ch) return;
    const e = new EmbedBuilder().setColor(IA_COLOR).setTitle("🤖 Le Prof IA de la Masterclass")
      .setDescription([
        "Un prof particulier, dispo quand tu révises. Il explique pas à pas, vérifie tes calculs et te pose des petites questions pour voir si tu as compris.",
        "",
        "**💬 Nouvelle conversation** — le prof t'ouvre un **fil privé** (personne d'autre ne le voit). Écris-lui comme à un prof : une notion, un exercice, une étape bloquante. Tu peux envoyer une **photo** de ton énoncé ou de ton brouillon.",
        "**🧠 Une conversation = une mémoire.** Ouvre-en une par exercice ou par chapitre ; retrouve-les avec **📂 Mes conversations**.",
        `**🌐 Les mêmes sur le site** : panneau 🤖 Prof IA → 📂. Commence sur ton téléphone, continue sur l'ordi (et inversement).`,
        "**🔊 Écouter** sous chaque réponse : le prof te la lit à voix haute.",
        `**⚡ Question rapide ?** Mentionne <@${client.user.id}> dans n'importe quel salon, ou écris-lui en message privé.`,
        "",
        "-# Il ne donne jamais la réponse du défi du jour. L'IA peut se tromper : vérifie avec le cours. Le prof tourne sur l'ordinateur du créateur : s'il est éteint, il dort 😴"
      ].join("\n"));
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setCustomId("cv:new").setLabel("Nouvelle conversation").setEmoji("💬").setStyle(ButtonStyle.Primary),
      new ButtonBuilder().setCustomId("cv:list").setLabel("Mes conversations").setEmoji("📂").setStyle(ButtonStyle.Secondary),
      new ButtonBuilder().setLabel("Sur le site").setEmoji("🌐").setStyle(ButtonStyle.Link).setURL(siteUrl + "/#ia"));
    const payload = { embeds: [e], components: [row] };
    const old = await findOwn(ch, "iaMsg", x => x.embeds[0] && x.embeds[0].title === e.data.title);
    if (old) await old.edit(payload);
    else { const msg = await ch.send(payload); S().iaMsg = msg.id; save(); msg.pin().catch(() => {}); }
  }

  // Photos jointes à un message (2 maximum) → base64
  async function grabImages(msg) {
    const out = [];
    for (const a of (msg.attachments ? [...msg.attachments.values()] : [])) {
      if (out.length >= 2) break;
      if (!/^image\/(png|jpe?g|webp)/.test(a.contentType || "") || a.size > 8e6) continue;
      try { const r = await fetch(a.url); if (r.ok) out.push(Buffer.from(await r.arrayBuffer()).toString("base64")); } catch (e) { /* photo ignorée */ }
    }
    return out;
  }
  const quote = (m, n = 280) => (m.role === "user" ? "🧑‍🎓 " : "🤖 ") + cut(site.richToDiscord(m.content.replace(/```graphe?[\s\S]*?```/g, "📈 (graphique)")).replace(/\n+/g, " "), n);

  // Ouvre (ou rouvre) une conversation sur Discord : fil privé dans #prof-ia, sinon message privé
  async function openConversation(uid, c) {
    if (!ready) { const e = new Error("bot"); e.code = "bot"; throw e; }
    if (c.thread && !c.dm) {
      const th = await client.channels.fetch(c.thread).catch(() => null);
      if (th && th.isThread()) {
        if (th.archived) await th.setArchived(false).catch(() => {});
        await th.members.add(uid).catch(() => {});
        return { channel: th, url: th.url, fresh: false };
      }
    }
    const intro = () => {
      const lines = ["Écris ta question ici, comme à un prof particulier. Tu peux joindre une **photo** 📷 de l'énoncé ou de ton brouillon."];
      if (c.msgs.length) lines.push("", "**Où on en était :**", ...c.msgs.slice(-4).map(m => quote(m)));
      return { embeds: [new EmbedBuilder().setColor(IA_COLOR).setTitle("💬 " + cut(c.title || "Conversation avec le Prof IA", 240)).setDescription(cut(lines.join("\n"), 4000))
        .setFooter({ text: "Cette conversation est aussi sur le site, dans 🤖 Prof IA → 📂 Mes conversations." })],
        components: [new ActionRowBuilder().addComponents(
          new ButtonBuilder().setLabel("Continuer sur le site").setEmoji("🌐").setStyle(ButtonStyle.Link).setURL(iaUrl(c.id)),
          new ButtonBuilder().setCustomId("cv:end:" + c.id).setLabel("Terminer").setEmoji("✅").setStyle(ButtonStyle.Secondary))] };
    };
    const g = await guild();
    const base = g && await chan("profia");
    const member = g && await g.members.fetch(uid).catch(() => null);
    // droits du bot dans le salon (s'il a été ré-autorisé après la création du salon)
    if (base && g.members.me.permissions.has(P.CreatePrivateThreads) && !base.permissionsFor(g.members.me).has(P.CreatePrivateThreads))
      await base.permissionOverwrites.edit(g.members.me.id, { CreatePrivateThreads: true, SendMessagesInThreads: true, ManageThreads: true, ViewChannel: true }, { reason: "Fils privés du Prof IA" }).catch(e => console.warn("Droits du salon Prof IA :", e.message));
    if (base && member && base.permissionsFor(g.members.me).has([P.CreatePrivateThreads, P.SendMessagesInThreads])) {
      try {
        const th = await base.threads.create({ name: cut("💬 " + (c.title || "Conversation") + " · " + (member.displayName || member.user.username), 95), type: ChannelType.PrivateThread, invitable: false, autoArchiveDuration: 10080, reason: "Conversation Prof IA" });
        await th.members.add(uid);
        c.thread = th.id; c.dm = false; save();
        await th.send({ content: `<@${uid}>`, ...intro(), allowedMentions: { users: [uid] } });
        return { channel: th, url: th.url, fresh: true };
      } catch (e) { console.warn("Fil privé impossible :", e.message); }
    }
    // message privé (un seul fil de discussion par élève : la conversation active)
    const user = await client.users.fetch(uid);
    const dm = await user.createDM();
    await dm.send(intro());
    (db.dmActive || (db.dmActive = {}))[uid] = c.id;
    c.thread = dm.id; c.dm = true; save();
    return { channel: dm, url: `https://discord.com/channels/@me/${dm.id}`, fresh: true };
  }

  function answerRow(c, idx, { oneShot } = {}) {
    const row = new ActionRowBuilder();
    if (tts.CONF.key) row.addComponents(new ButtonBuilder().setCustomId(`tts:${c.id}:${idx}`).setLabel("Écouter").setEmoji("🔊").setStyle(ButtonStyle.Secondary));
    if (oneShot) row.addComponents(new ButtonBuilder().setCustomId("cv:open:" + c.id).setLabel("Continuer en privé").setEmoji("💬").setStyle(ButtonStyle.Primary));
    else row.addComponents(new ButtonBuilder().setCustomId("deep:" + c.id).setLabel("Revérifier en profondeur").setEmoji("🧠").setStyle(ButtonStyle.Secondary));
    row.addComponents(new ButtonBuilder().setLabel("Sur le site").setEmoji("🌐").setStyle(ButtonStyle.Link).setURL(iaUrl(c.id)));
    return row;
  }
  // découpe une réponse en messages de 1 900 caractères maximum, sans casser les blocs de code
  function splitDiscord(text, max = 1900) {
    const out = []; let cur = "";
    for (const block of text.split(/\n{2,}/)) {
      const add = (cur ? cur + "\n\n" : "") + block;
      if (add.length <= max) { cur = add; continue; }
      if (cur) out.push(cur);
      cur = block;
      while (cur.length > max) { const cutAt = cur.lastIndexOf("\n", max) > max / 2 ? cur.lastIndexOf("\n", max) : max; out.push(cur.slice(0, cutAt)); cur = cur.slice(cutAt).replace(/^\n/, ""); }
    }
    if (cur) out.push(cur);
    return out.length ? out : ["…"];
  }
  async function sendAnswer(channel, c, idx, r, replyTo, opts = {}) {
    const body = site.richToDiscord(r.text.replace(/```graphe?[\s\S]*?```/gi, `📈 *Graphique tracé : [ouvre-le sur le site](${iaUrl(c.id)})*`));
    const foot = `\n-# ${r.left === Infinity ? "👑 Questions illimitées" : `${r.left} question${r.left > 1 ? "s" : ""} restante${r.left > 1 ? "s" : ""} aujourd'hui`} · l'IA peut se tromper, vérifie avec le cours`;
    const parts = splitDiscord((opts.header ? opts.header + "\n" : "") + body);
    parts[parts.length - 1] += foot;
    let first = null;
    for (let k = 0; k < parts.length; k++) {
      const last = k === parts.length - 1;
      const payload = { content: parts[k], allowedMentions: { parse: [], repliedUser: false }, components: last ? [answerRow(c, idx, opts)] : [] };
      if (k === 0 && replyTo) payload.reply = { messageReference: replyTo.id, failIfNotExists: false };
      const m = await channel.send(payload); if (!first) first = m;
    }
    return first;
  }
  // Un tour de conversation : la question est ajoutée à la mémoire, l'IA répond, la réponse est enregistrée
  const locks = new Map();
  function turn(c, channel, uid, text, images, replyTo, opts = {}) {
    const prev = locks.get(c.id) || Promise.resolve();
    const p = prev.then(() => doTurn(c, channel, uid, text, images, replyTo, opts)).catch(e => console.warn("Prof IA (Discord) :", e.message))
      .finally(() => { if (locks.get(c.id) === p) locks.delete(c.id); });
    locks.set(c.id, p);
    return p;
  }
  async function doTurn(c, channel, uid, text, images, replyTo, opts) {
    if (!ai.enabled()) return channel.send({ content: errText({ code: "off" }), reply: replyTo ? { messageReference: replyTo.id, failIfNotExists: false } : undefined, allowedMentions: { repliedUser: false } });
    const i0 = convs.append(c, "user", text || "Peux-tu m'aider avec cette photo ?", "discord");
    if (images && images.length) c.msgs[i0].img = images.length;
    channel.sendTyping().catch(() => {});
    const typing = setInterval(() => channel.sendTyping().catch(() => {}), 8000);
    try {
      const r = await ai.ask(uid, convs.forAI(c, images), { where: "discord", maxTokens: 900, deep: !!opts.deep, extra: opts.extra, expand: t => pages.expand(uid, t) });
      const idx = convs.append(c, "assistant", r.text, "discord");
      await sendAnswer(channel, c, idx, r, replyTo, opts);
    } catch (e) {
      convs.dropLastUser(c);
      if (!["quota", "off", "timeout", "bad"].includes(e.code)) console.warn("Prof IA :", e.message);
      if (!opts.silentErrors) await channel.send({ content: errText(e), reply: replyTo ? { messageReference: replyTo.id, failIfNotExists: false } : undefined, allowedMentions: { repliedUser: false } }).catch(() => {});
    } finally { clearInterval(typing); }
  }
  // Une question posée sur le site dans une conversation ouverte aussi sur Discord : on la recopie dans le fil
  async function mirror(c, q, a) {
    if (!ready || !c.thread) return;
    const ch = await client.channels.fetch(c.thread).catch(() => null); if (!ch) return;
    if (c.dm && (db.dmActive || {})[c.uid] !== c.id) return; // en privé, seulement la conversation active
    const e = new EmbedBuilder().setColor(0x2450c8).setAuthor({ name: "🌐 Depuis le site" })
      .setDescription(cut(`> ${cut(site.richToDiscord(q), 400).replace(/\n/g, "\n> ")}\n\n${site.richToDiscord(a.replace(/```graphe?[\s\S]*?```/gi, `📈 *[Graphique sur le site](${iaUrl(c.id)})*`))}`, 4000));
    await ch.send({ embeds: [e], components: [answerRow(c, c.msgs.length - 1)] }).catch(() => {});
  }
  function convMenu(uid) {
    const list = convs.list(uid).slice(0, 25);
    if (!list.length) return null;
    const ago = t => { const m = Math.round((Date.now() - t) / 60e3); return m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} j`; };
    return new ActionRowBuilder().addComponents(new StringSelectMenuBuilder().setCustomId("cv:pick").setPlaceholder("Choisis une conversation à reprendre")
      .addOptions(list.map(c => ({ label: cut(c.title, 100), value: c.id, emoji: c.from === "discord" ? "💬" : "🌐", description: cut(`${c.n} message${c.n > 1 ? "s" : ""} · ${ago(c.u)}${c.from === "site" ? " · commencée sur le site" : ""}`, 100) }))));
  }
  // Donne le lien de la conversation (et envoie la première question si besoin)
  async function startConversation(i, c, firstText, firstOpts) {
    if (!i.deferred && !i.replied) await i.deferReply({ flags: MessageFlags.Ephemeral });
    try {
      const o = await openConversation(i.user.id, c);
      await i.editReply(`✅ ${o.fresh ? "Ta conversation est prête" : "Je t'ai rouvert la conversation"} : ${o.url}${c.dm ? "\n-# (en message privé : je ne peux pas ouvrir de fil privé ici)" : ""}`);
      if (firstText) turn(c, o.channel, i.user.id, firstText, [], null, firstOpts || {});
    } catch (e) {
      console.warn("Conversation :", e.message);
      await i.editReply(e.code === 50007 ? "😕 Je n'arrive ni à t'ouvrir un fil privé ni à t'écrire en message privé. Active « Messages privés » dans les paramètres de confidentialité du serveur, puis réessaie." : "😕 Impossible d'ouvrir la conversation pour l'instant. Réessaie dans un moment.");
    }
  }
  function exText(ex) {
    return [`Exercice (${ex.chapterTitle} — ${ex.themeLabel}) :`, ex.tex ? `$${ex.tex}$` : "", ex.ask,
      ...(ex.qcm ? ex.perm.map((oi, j) => `${"ABCD"[j]}. ${ex.qcm[oi]}`) : []),
      "", `Réponse attendue : ${site.expected(ex)}`, "Correction :", ...ex.s].filter(x => x !== "").join("\n");
  }
  const askRow = id => new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("xia:" + id).setLabel("Je ne comprends pas : demander au Prof IA").setEmoji("🤖").setStyle(ButtonStyle.Primary));

  /* ---------------- contrôles : plan de révision et rappels ---------------- */
  const dayAdd = (d, n) => { const t = new Date(d + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
  const dayDiff = (a, b) => Math.round((Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400e3);
  const frDate = d => new Date(d + "T12:00:00Z").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
  const EX = () => db.exams || (db.exams = {});
  // Leçons du chapitre réparties sur les jours qui restent (la veille : révision générale)
  function examPlan(c, days) {
    const L = site.CH[c].lessons.map((l, k) => ({ n: k + 1, t: l.t }));
    const slots = Math.max(1, days - (days > 1 ? 1 : 0));
    const per = Math.ceil(L.length / slots);
    const plan = [];
    for (let d = 0; d < slots; d++) { const part = L.slice(d * per, (d + 1) * per); if (part.length) plan.push(part); }
    return plan;
  }
  function planText(c, date) {
    const days = Math.max(1, dayDiff(today(), date));
    const plan = examPlan(c, days);
    const lines = plan.map((part, d) => `**${d === 0 ? "Aujourd'hui" : frDate(dayAdd(today(), d)).replace(/^\w/, x => x.toUpperCase())}** — ${part.map(l => `[${l.n}. ${cut(l.t, 34)}](${siteUrl}/#c-${c}-${l.n})`).join(" · ")}`);
    if (days > 1) lines.push(`**La veille** — la [fiche du chapitre](${siteUrl}/#c-${c}-fiche), les QCM ratés et un DS blanc.`);
    return lines;
  }
  async function examTick() {
    const now = parisNow(), d = now.date;
    for (const [id, x] of Object.entries(EX())) {
      const left = dayDiff(d, x.date);
      if (left < 0) { delete EX()[id]; save(); continue; }
      const key = left === 0 ? "J0" : d;
      if (x.sent && x.sent[key]) continue;
      if (left === 0 ? now.hour < 7 : now.hour < 18) continue;
      (x.sent || (x.sent = {}))[key] = 1; save();
      const t = site.CH[x.c].title;
      const e = new EmbedBuilder().setColor(COL[x.c] || 0x2450c8);
      if (left === 0) e.setTitle(`💪 C'est aujourd'hui : contrôle de ${t} !`).setDescription(`Respire, lis bien chaque question, et rédige comme dans les corrigés. Tu as travaillé, ça va bien se passer.\n\nUn dernier coup d'œil : [la fiche du chapitre](${siteUrl}/#c-${x.c}-fiche).`);
      else {
        const plan = examPlan(x.c, left), part = left === 1 ? null : plan[0];
        e.setTitle(`⏰ Contrôle de ${t} ${left === 1 ? "demain" : `dans ${left} jours`}`)
          .setDescription([part ? `**Ce soir :** ${part.map(l => `[${l.n}. ${cut(l.t, 48)}](${siteUrl}/#c-${x.c}-${l.n})`).join(" · ")}` : `**Ce soir :** la [fiche du chapitre](${siteUrl}/#c-${x.c}-fiche), puis refais les exercices que tu avais ratés.`,
            "", "Entraîne-toi avec le bouton ci-dessous, et si tu bloques, demande au Prof IA. 🤖"].join("\n"));
      }
      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId("xex:" + x.c).setLabel("Un exercice").setEmoji("🎲").setStyle(ButtonStyle.Primary),
        new ButtonBuilder().setCustomId("cv:new").setLabel("Parler au Prof IA").setEmoji("🤖").setStyle(ButtonStyle.Secondary),
        new ButtonBuilder().setLabel("Le cours").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(`${siteUrl}/#c-${x.c}`));
      try { const u = await client.users.fetch(x.uid); await u.send({ embeds: [e], components: left === 0 ? [] : [row] }); }
      catch (err) { x.dmFail = (x.dmFail || 0) + 1; if (x.dmFail >= 2) delete EX()[id]; save(); }
    }
  }

  /* ---------------- présence, logo et profil du bot ---------------- */
  let presenceK = 0;
  function presence() {
    if (!ready) return;
    const D = db.daily && db.daily.date === today() ? db.daily : null;
    const st = ai.status();
    const items = [
      st.local || st.claude ? "🤖 Prof IA en ligne · mentionne-moi !" : "😴 Prof IA endormi · /exercice pour s'entraîner",
      D ? `🏆 Défi du jour : ${D.solved.length} résolu${D.solved.length > 1 ? "s" : ""}` : `🏆 Défi du jour à ${DAILY_HOUR} h`,
      `📚 ${Object.keys(db.users).length} élève${Object.keys(db.users).length > 1 ? "s" : ""} · ${siteUrl.replace(/^https?:\/\//, "")}`,
      "📅 /controle : rappels avant ton contrôle"
    ];
    client.user.setPresence({ activities: [{ type: ActivityType.Custom, name: "statut", state: items[presenceK++ % items.length] }], status: st.local || st.claude ? "online" : "idle" });
  }
  const BRAND = path.join(__dirname, "public", "brand");
  const fileHash = b => crypto.createHash("sha1").update(b).digest("hex").slice(0, 12);
  async function brand(g) {
    const B = db.brand || (db.brand = {});
    const read = f => { try { return fs.readFileSync(path.join(BRAND, f)); } catch (e) { return null; } };
    const av = read("bot-avatar.png"), bn = read("bot-banner.png"), sv = read("server-icon.png");
    if (av && B.avatar !== fileHash(av)) { try { await client.user.setAvatar(av); B.avatar = fileHash(av); console.log("✔ Avatar du bot mis à jour."); } catch (e) { console.warn("Avatar :", e.message); } }
    if (bn && B.banner !== fileHash(bn)) { try { await client.user.setBanner(bn); B.banner = fileHash(bn); } catch (e) { console.warn("Bannière :", e.message); } }
    const desc = `Le bot de la Masterclass Maths (1re et Terminale) 📚\n🤖 Prof IA : conversations privées, photos, réponses lues à voix haute\n🏆 Défi du jour · 🎲 exercices corrigés · 📅 rappels de contrôle\n${siteUrl}`;
    const appKey = fileHash(Buffer.concat([av || Buffer.alloc(0), Buffer.from(desc)]));
    if (B.app !== appKey) {
      try {
        const r = await fetch("https://discord.com/api/v10/applications/@me", { method: "PATCH", headers: { Authorization: "Bot " + CFG.botToken, "content-type": "application/json" },
          body: JSON.stringify({ description: desc, ...(av ? { icon: "data:image/png;base64," + av.toString("base64") } : {}) }) });
        if (r.ok) B.app = appKey; else console.warn("Profil de l'application :", r.status, (await r.text()).slice(0, 200));
      } catch (e) { console.warn("Profil de l'application :", e.message); }
    }
    if (g && sv && B.guildIcon !== fileHash(sv) && g.members.me.permissions.has(P.ManageGuild)) {
      try { await g.setIcon(sv, "Logo de la Masterclass"); B.guildIcon = fileHash(sv); console.log("✔ Icône du serveur mise à jour."); } catch (e) { console.warn("Icône du serveur :", e.message); }
    }
    save();
  }
  // Lecture des messages (fils du Prof IA, forum) : activée pour l'application si besoin, avant la connexion
  async function decideIntents() {
    // Deux autorisations « privilégiées » : lire les messages (fils du Prof IA) et voir les arrivées/départs.
    // Pour un petit bot (moins de 100 serveurs), on peut les activer nous-mêmes avec les drapeaux « limités ».
    const MC = 1 << 18, MCL = 1 << 19, GM = 1 << 14, GML = 1 << 15, H = { Authorization: "Bot " + CFG.botToken, "content-type": "application/json" };
    try {
      const r = await fetch("https://discord.com/api/v10/applications/@me", { headers: H });
      const app = r.ok ? await r.json() : null;
      if (app) {
        let flags = app.flags || 0;
        const want = (flags & (MC | MCL) ? 0 : MCL) | (flags & (GM | GML) ? 0 : GML);
        if (want) {
          let p = await fetch("https://discord.com/api/v10/applications/@me", { method: "PATCH", headers: H, body: JSON.stringify({ flags: flags | want }) });
          if (!p.ok) p = await fetch("https://discord.com/api/v10/applications/@me", { method: "PATCH", headers: H, body: JSON.stringify({ flags: (flags & ((1 << 13) | GML | MCL)) | want }) });
          if (p.ok) { flags |= want; console.log("✔ Autorisations Discord activées (lecture des messages, arrivées des membres)."); }
          else console.warn(`⚠ Autorisations non activées (${p.status}). Portail Discord → Bot → active « Server Members Intent » et « Message Content Intent ».`);
        }
        contentIntent = !!(flags & (MC | MCL));
        membersIntent = !!(flags & (GM | GML));
      }
    } catch (e) { console.warn("Intentions :", e.message); }
    setIntents();
  }
  function setIntents() {
    const list = [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.DirectMessages];
    if (contentIntent) list.push(GatewayIntentBits.MessageContent);
    if (membersIntent) list.push(GatewayIntentBits.GuildMembers);
    client.options.intents = new IntentsBitField(list).freeze();
  }

  /* ---------------- arrivées et départs ---------------- */
  const chUrl = key => S()[key] && CFG.guildId ? `https://discord.com/channels/${CFG.guildId}/${S()[key]}` : null;
  async function onJoin(m) {
    if (m.guild.id !== CFG.guildId || m.user.bot) return;
    // 1. rôles
    try {
      const roles = await ensureRoles(m.guild);
      if (roles[MEMBER_ROLE]) await m.roles.add(roles[MEMBER_ROLE], "Arrivée sur le serveur");
      if (db.users[m.id]) await syncRoles(m.id); // déjà lié au site (il revient) : il retrouve son niveau
    } catch (e) { if (!warnedRoles) { warnedRoles = true; console.warn("⚠ Rôle d'arrivée impossible (" + e.message + "). Place le rôle du bot tout en haut de la liste des rôles."); } }
    // 2. salon des arrivées
    const n = m.guild.memberCount;
    const e = new EmbedBuilder().setColor(0x22c55e).setAuthor({ name: "Nouvelle arrivée", iconURL: m.guild.iconURL() || undefined })
      .setThumbnail(m.user.displayAvatarURL({ size: 256 }))
      .setDescription(`👋 Bienvenue <@${m.id}> sur la **Masterclass Maths 1re** !\nTu es le **${n}ᵉ membre** du serveur.${S().bienvenue ? `\n\n➡️ Commence par <#${S().bienvenue}>.` : ""}`)
      .setTimestamp();
    await post("arrivees", { embeds: [e], allowedMentions: { users: [] } }).catch(() => {});
    // 3. message privé d'accueil
    const linked = !!db.users[m.id];
    const d = new EmbedBuilder().setColor(0x2450c8)
      .setAuthor({ name: "Masterclass Maths 1re", iconURL: client.user.displayAvatarURL() })
      .setTitle(`Bienvenue ${m.displayName || m.user.username} 👋`)
      .setThumbnail(m.guild.iconURL({ size: 256 }) || client.user.displayAvatarURL({ size: 256 }))
      .setDescription([
        "Ravi de t'avoir parmi nous ! Ici, on révise **toute la spé maths de Première et de Terminale** (épreuve anticipée et bac), gratuitement.",
        "",
        "**🚀 Pour bien démarrer**",
        linked ? "✅ Ton compte est déjà lié au site : tu retrouves ton niveau et ton XP." : `**1.** [Lie ton compte](${siteUrl}/auth/login) pour garder ta progression et gagner de l'XP.`,
        `**2.** Relève le **🏆 défi du jour** chaque matin à ${DAILY_HOUR} h${S().defi ? ` dans <#${S().defi}>` : ""}.`,
        `**3.** Bloqué sur un exo ? Le **🤖 Prof IA** t'aide en privé${S().profia ? ` dans <#${S().profia}>` : ""}, même avec une photo.`,
        "**4.** Un contrôle bientôt ? Tape `/controle` : plan de révision et rappels chaque soir.",
        "",
        "**🧰 Les commandes utiles**",
        "`/exercice` un exercice corrigé · `/page` une fiche d'exercices · `/profil` ta progression · `/aide` tout le reste",
        "",
        "Bonnes révisions, et n'hésite pas à poser tes questions dans l'entraide 💪"
      ].join("\n"))
      .setFooter({ text: "Site gratuit et bénévole · " + siteUrl.replace(/^https?:\/\//, "") });
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder().setLabel("Ouvrir le site").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(siteUrl),
      ...(linked ? [] : [new ButtonBuilder().setLabel("Lier mon compte").setEmoji("🔗").setStyle(ButtonStyle.Link).setURL(siteUrl + "/auth/login")]),
      ...(chUrl("bienvenue") ? [new ButtonBuilder().setLabel("Le guide du serveur").setEmoji("👋").setStyle(ButtonStyle.Link).setURL(chUrl("bienvenue"))] : []),
      ...(chUrl("profia") ? [new ButtonBuilder().setLabel("Prof IA").setEmoji("🤖").setStyle(ButtonStyle.Link).setURL(chUrl("profia"))] : []));
    await m.send({ embeds: [d], components: [row] }).catch(() => { /* MP fermés : tant pis */ });
  }
  async function onLeave(m) {
    if (m.guild.id !== CFG.guildId || (m.user && m.user.bot)) return;
    const u = m.user || await client.users.fetch(m.id).catch(() => null);
    const e = new EmbedBuilder().setColor(0x64748b).setAuthor({ name: "Départ" })
      .setDescription(`🚪 **${u ? u.username : "Un membre"}** a quitté le serveur. Bonne continuation !\n-# Il reste ${m.guild.memberCount} membres.`)
      .setTimestamp();
    if (u) e.setThumbnail(u.displayAvatarURL({ size: 128 }));
    await post("arrivees", { embeds: [e], allowedMentions: { users: [] } }).catch(() => {});
  }
  client.on(Events.GuildMemberAdd, m => onJoin(m).catch(e => console.warn("Arrivée :", e.message)));
  client.on(Events.GuildMemberRemove, m => onLeave(m).catch(e => console.warn("Départ :", e.message)));
  // Les membres déjà présents reçoivent aussi le rôle Membre (une seule fois au démarrage)
  async function giveMemberRoleToAll(g) {
    if (!membersIntent) return;
    const roles = await ensureRoles(g); const r = roles[MEMBER_ROLE]; if (!r) return;
    const all = await g.members.fetch();
    let k = 0;
    for (const m of all.values()) if (!m.user.bot && !m.roles.cache.has(r.id)) { await m.roles.add(r, "Rôle Membre").catch(() => {}); k++; await sleep(400); }
    if (k) console.log(`✔ Rôle « ${MEMBER_ROLE} » donné à ${k} membre(s) déjà présents.`);
  }

  /* ---------------- interactions ---------------- */
  client.on(Events.InteractionCreate, async i => {
    try {
      if (i.isAutocomplete()) {
        const foc = i.options.getFocused(true);
        if (foc.name === "chapitre") {
          const words = String(foc.value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter(Boolean);
          const list = site.ORDER.map(c => ({ name: chapName(c), value: c }))
            .filter(o => words.every(w => o.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(w))).slice(0, 25);
          return i.respond(list);
        }
        const c0 = i.options.getString("chapitre"), c = c0 && site.CH[c0] ? c0 : null; const q = (foc.value || "").toLowerCase();
        const list = (c ? site.themes(c).map(t => ({ name: t.label, value: t.key })) : site.ORDER.flatMap(ch => site.themes(ch).map(t => ({ name: cut(`${site.CH[ch].title} — ${t.label}`, 100), value: ch + ":" + t.key }))))
          .filter(o => o.name.toLowerCase().includes(q)).slice(0, 25);
        return i.respond(list);
      }
      if (i.isChatInputCommand()) {
        const n = i.commandName;
        if (n === "exercice") {
          let c = resolveChapter(i.options.getString("chapitre")), th = i.options.getString("theme");
          if (th && th.includes(":")) { const [a, b] = th.split(":"); c = c || a; th = b; }
          if (th && c && !site.themes(c).some(t => t.key === th)) th = null;
          const r = newExercise(c, th); if (!r) return i.reply({ content: "Impossible de créer un exercice, réessaie.", flags: MessageFlags.Ephemeral });
          const sc = scope(i, ["entrainement", "thread"]);
          return i.reply({ content: sc.hint.trim() || undefined, embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex), flags: sc.eph ? MessageFlags.Ephemeral : undefined });
        }
        if (n === "page") {
          const sujet = i.options.getString("sujet", true), sc = scope(i, ["entrainement", "thread"]);
          if (!ai.enabled()) return i.reply({ content: "😴 Le Prof IA dort en ce moment. Réessaie un peu plus tard !", flags: MessageFlags.Ephemeral });
          await i.deferReply({ flags: sc.eph ? MessageFlags.Ephemeral : undefined });
          try {
            const p = await pages.createPage(i.user.id, sujet);
            const e = new EmbedBuilder().setColor(0x7c5cff).setTitle("📄 " + cut(p.title, 200))
              .setDescription(cut(`Fiche sur **${cut(sujet, 120)}** : énoncé puis corrigé à déplier.\n\n${p.enonce.slice(0, 900)}`, 1500))
              .setFooter({ text: "Créée par le Prof IA · l'IA peut se tromper, vérifie avec le cours" });
            return i.editReply({ content: sc.hint.trim() || undefined, embeds: [e], components: [new ActionRowBuilder().addComponents(
              new ButtonBuilder().setLabel("Ouvrir la fiche").setEmoji("📄").setStyle(ButtonStyle.Link).setURL(pages.url(p.id)))] });
          } catch (e) {
            if (e.code === "quota") return i.editReply(`⏳ Tu as utilisé tes ${ai.CONF.daily} questions du jour. Reviens demain !`);
            return i.editReply("⚠️ Je n'ai pas réussi à créer la fiche. Réessaie dans un instant.");
          }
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
            const r = await ai.ask(i.user.id, [{ role: "user", content: q, images }], { where: "discord", maxTokens: 700, deep: !!i.options.getBoolean("approfondi"), expand: t => pages.expand(i.user.id, t) });
            const conv = convs.create(i.user.id, { from: "discord", msgs: [{ role: "user", content: q }, { role: "assistant", content: r.text }] });
            const answer = site.richToDiscord(r.text.replace(/```graphe[\s\S]*?```/g, `📈 *Graphique : ouvre le Prof IA sur ${siteUrl} pour le voir tracé.*`));
            const e = new EmbedBuilder().setColor(0x7c5cff).setAuthor({ name: "Prof IA · " + (i.member && i.member.displayName || i.user.username) + " demande :" })
              .setDescription(cut(`> ${cut(q, 300).replace(/\n/g, "\n> ")}\n\n${answer}`, 4000))
              .setFooter({ text: (r.left === Infinity ? "Questions illimitées" : `Il te reste ${r.left} question(s) aujourd'hui`) + " · l'IA peut se tromper, vérifie avec le cours" });
            if (att) e.setThumbnail(att.url);
            return i.editReply({ content: sc.hint.trim() || undefined, embeds: [e], components: [answerRow(conv, 1, { oneShot: true })] });
          } catch (e) {
            if (e.code === "quota") return i.editReply(`⏳ Tu as utilisé tes ${ai.CONF.daily} questions du jour. Reviens demain, ou relis le cours sur ${siteUrl} !`);
            if (e.code === "off") return i.editReply("😴 Le Prof IA vient de s'endormir (ordinateur éteint). Réessaie plus tard !");
            if (e.code === "timeout") return i.editReply("⌛ Le Prof IA a mis trop de temps (beaucoup de questions en même temps ?). Réessaie dans quelques minutes.");
            console.warn("Prof IA :", e.message);
            return i.editReply("😕 Le Prof IA n'a pas pu répondre. Réessaie dans un instant.");
          }
        }
        if (n === "conversation") {
          const q = i.options.getString("question");
          const c = convs.create(i.user.id, { from: "discord" });
          return startConversation(i, c, q);
        }
        if (n === "controle") {
          const c = resolveChapter(i.options.getString("chapitre")), dans = i.options.getInteger("dans");
          if (i.options.getString("chapitre") && !c) return i.reply({ content: "Je ne trouve pas ce chapitre : choisis-le dans la liste proposée.", flags: MessageFlags.Ephemeral });
          const mine = Object.entries(EX()).filter(([, x]) => x.uid === i.user.id).sort((a, b) => a[1].date.localeCompare(b[1].date));
          if (!c) return i.reply({ flags: MessageFlags.Ephemeral, content: mine.length
            ? "📅 **Tes contrôles :**\n" + mine.map(([, x]) => `• ${EMO[x.c] || "📝"} ${site.CH[x.c].title} — ${frDate(x.date)} (${dayDiff(today(), x.date) === 0 ? "aujourd'hui" : `dans ${dayDiff(today(), x.date)} j`})`).join("\n") + "\n-# Pour annuler : `/controle chapitre:… dans:0`"
            : "Aucun contrôle enregistré. Exemple : `/controle chapitre:Polynômes du second degré dans:3`" });
          const old = mine.find(([, x]) => x.c === c);
          if (dans === 0 || dans === null) {
            if (dans === 0) { if (old) { delete EX()[old[0]]; save(); } return i.reply({ content: old ? `🗑️ Rappels annulés pour **${site.CH[c].title}**.` : "Il n'y avait pas de rappel pour ce chapitre.", flags: MessageFlags.Ephemeral }); }
            return i.reply({ content: "Dans combien de jours est ton contrôle ? Exemple : `/controle chapitre:… dans:3`", flags: MessageFlags.Ephemeral });
          }
          const date = dayAdd(today(), dans);
          if (old) delete EX()[old[0]];
          EX()[crypto.randomBytes(5).toString("hex")] = { uid: i.user.id, c, date, sent: {}, t: Date.now() }; save();
          const e = new EmbedBuilder().setColor(COL[c] || 0x2450c8).setTitle(`📅 Contrôle de ${site.CH[c].title} — ${frDate(date)}`)
            .setDescription(cut([`C'est noté ! Voici ton plan de révision${dans === 1 ? " express" : ""} :`, "", ...planText(c, date), "",
              `🔔 Je t'enverrai un rappel en **message privé** chaque soir à 18 h avec ce qu'il te reste à revoir, et un mot d'encouragement le jour J.`,
              `🤖 Un blocage ? ${mention("profia") || "le Prof IA"} t'explique tout, en privé.`].join("\n"), 4000));
          const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId("xex:" + c).setLabel("Un exercice maintenant").setEmoji("🎲").setStyle(ButtonStyle.Primary),
            new ButtonBuilder().setLabel("Le cours").setEmoji("📚").setStyle(ButtonStyle.Link).setURL(`${siteUrl}/#c-${c}`));
          return i.reply({ embeds: [e], components: [row], flags: MessageFlags.Ephemeral });
        }
        if (n === "notifs") {
          const on = toggleOptIn(i.user.id);
          return i.reply({ content: on ? "🔔 C'est noté : tu recevras les annonces de la Masterclass en message privé. Refais `/notifs` pour arrêter." : "🔕 Tu ne recevras plus les annonces en message privé.", flags: MessageFlags.Ephemeral });
        }
        if (n === "annonce") {
          if (!ai.isOwner(i.user.id)) return i.reply({ content: "Cette commande est réservée au créateur de la Masterclass.", flags: MessageFlags.Ephemeral });
          const text = i.options.getString("message", true).replace(/\\n/g, "\n"), title = i.options.getString("titre"), ping = i.options.getBoolean("ping");
          const e = new EmbedBuilder().setColor(0x2450c8).setDescription(text).setTimestamp().setFooter({ text: "Annonce de la Masterclass Maths 1re" });
          if (title) e.setTitle("📢 " + title);
          const m = await post("annonces", { content: ping ? "@everyone" : undefined, embeds: [e], components: [optinRow()], allowedMentions: { parse: ping ? ["everyone"] : [] } });
          const subs = Object.keys(db.dmOptIn || {});
          const dm = i.options.getBoolean("mp");
          await i.reply({ content: (m ? `✅ Annonce publiée${mention("annonces") ? " dans " + mention("annonces") : ""}.` : "⚠️ Impossible de publier (salon introuvable).")
            + (dm ? `\n📨 Envoi en message privé à **${subs.length}** abonné(s)…` : `\n-# ${subs.length} membre(s) sont abonnés aux annonces en MP (option \`mp\`).`), flags: MessageFlags.Ephemeral });
          if (dm && subs.length) {
            let ok = 0, ko = 0;
            const de = EmbedBuilder.from(e).setFooter({ text: "Annonce de la Masterclass Maths 1re · /notifs pour ne plus les recevoir en MP" });
            for (const uid of subs) {
              try { const u = await client.users.fetch(uid); await u.send({ embeds: [de] }); ok++; } catch (x) { ko++; }
              await new Promise(r => setTimeout(r, 1500)); // doucement : Discord sanctionne les envois en rafale
            }
            await i.followUp({ content: `📨 Messages privés : **${ok}** envoyé(s)` + (ko ? `, ${ko} impossible(s) (MP fermés)` : "") + ".", flags: MessageFlags.Ephemeral }).catch(() => {});
          }
          return;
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
        if (n === "site") return i.reply({ flags: scope(i, []).eph ? MessageFlags.Ephemeral : undefined, embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("📚 Masterclass Maths 1re").setDescription(`Tout le programme de spécialité maths de **Première** et de **Terminale** : plus de 360 leçons en vidéo, QCM, problèmes corrigés, labos interactifs, entraînement infini, DS blancs. Terminale : ${siteUrl}/#tle\n\n🔗 **Lie ton compte Discord** sur le site pour sauvegarder ta progression, gagner des rôles de niveau et apparaître au \`/classement\`.`)], components: [siteRow()] });
        if (n === "aide") return i.reply({ flags: MessageFlags.Ephemeral, embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("🤖 Comment ça marche").setDescription([
          "`/exercice` — un exercice corrigé, nouveau à chaque fois (choisis un chapitre et un thème si tu veux).",
          "`/page` — une fiche d'exercices corrigés sur le thème de ton choix (ou demande-le au Prof IA : il te la crée).",
          "`/notifs` — reçois les annonces de la Masterclass en message privé (ou arrête).",
          "`/defi` — le défi du jour, le même pour tout le monde : +40 XP, et bonus pour les 3 premiers.",
          "`/profil` — ton niveau, ton XP, ta progression par chapitre.",
          "`/classement` — le top 10 du serveur.",
          "`/site` — le lien du cours et pour lier ton compte.",
          "`/prof` — une question rapide au Prof IA, avec une photo si tu veux (jamais la réponse du défi du jour).",
          "`/conversation` — une **conversation privée** avec le Prof IA : il garde la mémoire, lit tes photos et te répond à voix haute 🔊. Tu la retrouves aussi sur le site.",
          `\`@${client.user.username}\` — mentionne le bot n'importe où pour une question rapide, ou écris-lui en message privé.`,
          "`/controle` — un contrôle bientôt ? Plan de révision + rappel chaque soir en message privé.",
          "",
          ...(S().entrainement ? [
            `**Les salons :** défi chaque matin à ${DAILY_HOUR} h dans <#${S().defi}> · exercices dans <#${S().entrainement}> · questions dans <#${S().questions}> · top dans <#${S().classement}>.`,
            ""] : []),
          "**Répondre :** `3/4`, `-2 ; 5`, `sqrt(3)/2`, `2pi/3`, `1,5`, `e^2`, `aucune`…",
          "**Rôles :** ils montent tout seuls avec ton XP : " + site.LEVELS.map(l => `${l.emoji} ${l.name}`).join(" → ")
        ].join("\n"))] });
      }
      if (i.isStringSelectMenu() && i.customId === "cv:pick") {
        const c = convs.get(i.user.id, i.values[0]);
        if (!c) return i.update({ content: "Cette conversation n'existe plus.", components: [] });
        await i.update({ content: "⏳ J'ouvre la conversation…", components: [] });
        return startConversation(i, c);
      }
      if (i.isButton()) {
        const [k, id, o] = i.customId.split(":");
        if (k === "optin") {
          const on = toggleOptIn(i.user.id);
          return i.reply({ content: on ? "🔔 Abonné ! Tu recevras les prochaines annonces en message privé. Reclique pour te désabonner." : "🔕 Désabonné des annonces en message privé.", flags: MessageFlags.Ephemeral });
        }
        if (k === "tts") {
          const c = convs.byId(id), m = c && c.msgs[+o];
          if (!m) return i.reply({ content: "Cette réponse n'est plus disponible.", flags: MessageFlags.Ephemeral });
          if (!tts.status().enabled) return i.reply({ content: "🔇 La voix du Prof IA n'est pas disponible pour le moment.", flags: MessageFlags.Ephemeral });
          await i.deferReply({ flags: MessageFlags.Ephemeral });
          try {
            const audio = await tts.speakLong(i.user.id, speakable(m.content), ai.isOwner(i.user.id));
            return i.editReply({ content: "🔊 La réponse, lue par le Prof IA :", files: [new AttachmentBuilder(audio, { name: "prof-ia.mp3" })] });
          } catch (e) {
            return i.editReply(e.code === "quota" ? "🔇 Tu as écouté beaucoup de réponses aujourd'hui : la voix revient demain !" : "🔇 Je n'ai pas réussi à lire la réponse. Réessaie dans un instant.");
          }
        }
        if (k === "deep") {
          const c = convs.get(i.user.id, id);
          if (!c) return i.reply({ content: "Seule la personne qui a posé la question peut demander ça.", flags: MessageFlags.Ephemeral });
          await i.reply({ content: "🧠 Je revérifie tout, étape par étape (ça peut prendre jusqu'à 2 minutes)…", flags: MessageFlags.Ephemeral });
          const ch = i.channel || await client.channels.fetch(i.channelId).catch(() => null); if (!ch) return;
          return turn(c, ch, i.user.id, "Peux-tu revérifier ta dernière réponse en profondeur, étape par étape, et corriger s'il y a une erreur ?", [], null, { deep: true });
        }
        if (k === "cv") {
          if (id === "new") return startConversation(i, convs.create(i.user.id, { from: "discord" }));
          if (id === "list") {
            const row = convMenu(i.user.id);
            return i.reply({ content: row ? "📂 **Tes conversations** (celles du site sont là aussi) :" : "Tu n'as pas encore de conversation. Clique sur 💬 **Nouvelle conversation** !", components: row ? [row] : [], flags: MessageFlags.Ephemeral });
          }
          if (id === "open") {
            let c = convs.byId(o);
            if (!c) return i.reply({ content: "Cette conversation n'existe plus. Lance `/conversation` pour en ouvrir une nouvelle.", flags: MessageFlags.Ephemeral });
            // la question de quelqu'un d'autre : on t'en fait une copie rien qu'à toi
            if (c.uid !== i.user.id) c = convs.create(i.user.id, { from: "discord", title: c.title, msgs: c.msgs });
            return startConversation(i, c);
          }
          if (id === "end") {
            const c = convs.get(i.user.id, o);
            if (!c) return i.reply({ content: "Seule la personne de la conversation peut la terminer.", flags: MessageFlags.Ephemeral });
            await i.reply({ content: "👋 Conversation terminée. Tu la retrouves quand tu veux dans 📂 **Mes conversations** (ici ou sur le site)." });
            if (c.dm) { if ((db.dmActive || {})[i.user.id] === c.id) { delete db.dmActive[i.user.id]; save(); } }
            else if (i.channel && i.channel.isThread()) await i.channel.setArchived(true).catch(() => {});
            return;
          }
        }
        if (k === "xia") {
          const L = getLive(id);
          if (!L) return i.reply({ content: "⏰ Cet exercice a expiré.", flags: MessageFlags.Ephemeral });
          if (L.daily) return i.reply({ content: "😉 Pas d'aide du Prof IA sur le défi du jour tant qu'il est en cours !", flags: MessageFlags.Ephemeral });
          const c = convs.create(i.user.id, { from: "discord", title: cut("Exercice : " + L.ex.themeLabel, 70) });
          return startConversation(i, c, exText(L.ex) + "\n\nJe ne comprends pas cette correction. Peux-tu m'expliquer pas à pas, en partant de ce que je dois savoir du cours ?");
        }
        if (k === "xex") {
          const r = newExercise(site.CH[id] ? id : null);
          if (!r) return i.reply({ content: "Impossible de créer un exercice, réessaie.", flags: MessageFlags.Ephemeral });
          return i.reply({ embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex), flags: i.guildId ? MessageFlags.Ephemeral : undefined });
        }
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
          return i.reply({ content: cut("💡 **Correction**\n\n" + correctionText(L.ex), 2000), components: L.daily ? [] : [askRow(id)], flags: MessageFlags.Ephemeral });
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

  // Messages : conversations privées (fils, messages privés) et mentions du bot n'importe où
  const hinted = new Set();
  client.on(Events.MessageCreate, async msg => {
    try {
      if (!ready || msg.author.bot || msg.system || msg.webhookId) return;
      const uid = msg.author.id, me = client.user.id;
      const mentioned = msg.mentions && msg.mentions.users.has(me) && !msg.mentions.everyone;
      const clean = t => String(t || "").replace(new RegExp(`<@!?${me}>`, "g"), "").trim();
      if (!msg.guildId) { // message privé : la conversation active de l'élève
        let c = convs.get(uid, (db.dmActive || {})[uid]);
        if (!c || !c.dm) { c = convs.create(uid, { from: "discord" }); c.thread = msg.channel.id; c.dm = true; (db.dmActive || (db.dmActive = {}))[uid] = c.id; save(); }
        const text = clean(msg.content), images = await grabImages(msg);
        if (!text && !images.length) return;
        return turn(c, msg.channel, uid, text, images, null);
      }
      const c = convs.byThread(msg.channel.id);
      if (c) { // fil privé d'une conversation
        if (c.uid !== uid) return;
        const text = clean(msg.content), images = await grabImages(msg);
        if (!text && !images.length) {
          if (!contentIntent && !hinted.has(c.id)) { hinted.add(c.id); msg.reply({ content: `🙈 Je ne peux pas encore lire les messages ici : commence ton message par <@${me}> pour que je le voie.`, allowedMentions: { repliedUser: false } }).catch(() => {}); }
          return;
        }
        return turn(c, msg.channel, uid, text, images, msg);
      }
      // premier message d'un post du forum : le coup de pouce de l'IA est déjà prévu (voir ThreadCreate)
      if (contentIntent && msg.channel.isThread() && msg.channel.id === msg.id && msg.channel.parentId === S().questions) return;
      if (mentioned) { // question rapide n'importe où sur le serveur
        const text = clean(msg.content), images = await grabImages(msg);
        if (!text && !images.length) return msg.reply({ content: `👋 Oui ? Pose-moi ta question juste après la mention, ou ouvre une conversation privée avec \`/conversation\`${mention("profia") ? ` (ou dans ${mention("profia")})` : ""}.`, allowedMentions: { repliedUser: false } });
        const c2 = convs.create(uid, { from: "discord" });
        return turn(c2, msg.channel, uid, text, images, msg, { oneShot: true });
      }
    } catch (e) { console.warn("Message :", e.message); }
  });

  // Forum d'entraide : réponse automatique à chaque nouvelle question
  client.on(Events.ThreadCreate, async (th, isNew) => {
    try {
      if (!isNew || !S().questions || th.parentId !== S().questions) return;
      const forum = th.parent;
      const tagName = id => (forum && forum.availableTags.find(t => t.id === id) || {}).name;
      const chapters = th.appliedTags.map(tagName).map(nm => site.ORDER.find(k => SHORT[k] === nm)).filter(Boolean);
      const lines = ["Merci pour ta question ! Quelqu'un va venir t'aider. En attendant :", ""];
      if (chapters.length) for (const c of chapters) lines.push(`${EMO[c]} **${site.CH[c].title}** — [revoir le cours](${siteUrl}/#c-${c}) · entraîne-toi avec \`/exercice chapitre:${cut(site.CH[c].title, 100)}\``);
      else if (th.appliedTags.map(tagName).includes("Terminale")) lines.push(`🎓 Tous les cours de Terminale sont sur ${siteUrl}/#tle — et le Prof IA connaît tout le programme.`);
      else lines.push(`📚 Le cours complet est sur ${siteUrl} — ajoute le **tag du chapitre** à ton post, ça aide les autres à te répondre.`);
      lines.push("", "✍️ Pense à écrire **l'énoncé** et **ce que tu as déjà essayé** (une photo de ton brouillon, c'est parfait).", "Quand c'est réglé, clique sur le bouton ci-dessous.");
      const row = new ActionRowBuilder().addComponents(new ButtonBuilder().setCustomId("r:" + th.id).setLabel("C'est résolu").setEmoji("✅").setStyle(ButtonStyle.Success));
      for (let k = 0; k < 4; k++) { // le premier message du post doit exister avant qu'on puisse répondre
        await sleep(1500 + k * 1500);
        try { await th.send({ embeds: [new EmbedBuilder().setColor(0x2450c8).setDescription(cut(lines.join("\n"), 4000))], components: [row] }); break; }
        catch (e) { if (e.code !== 40058 && k > 0) throw e; }
      }
      // premier coup de pouce du Prof IA (piste et notions utiles, pas la solution complète)
      if (!contentIntent || !ai.enabled()) return;
      const starter = await th.fetchStarterMessage().catch(() => null);
      if (!starter || starter.author.bot) return;
      const images = await grabImages(starter);
      const q = [th.name, starter.content].filter(Boolean).join("\n\n").trim();
      if (!q && !images.length) return;
      const conv = convs.create(starter.author.id, { from: "discord", title: th.name });
      await turn(conv, th, starter.author.id, q, images, starter, { oneShot: true, silentErrors: true, header: "🤖 **Premier coup de pouce du Prof IA**",
        extra: "C'est une question postée dans le forum public d'entraide entre élèves. Donne une première piste claire et les notions de cours utiles, avec une question pour faire avancer l'élève, mais ne fais pas tout l'exercice : les autres élèves vont aussi l'aider." });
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
        giveMemberRoleToAll(g).catch(e => console.warn("⚠ Rôle Membre :", e.message));
      }
    }
    brand(await guild()).catch(e => console.warn("Logo :", e.message));
    presence(); setInterval(() => { try { presence(); } catch (e) { /* ignore */ } }, 45e3).unref();
    setInterval(() => examTick().catch(e => console.warn("Rappels de contrôle :", e.message)), 60e3).unref();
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
  async function start() {
    if (!CFG.botToken) return;
    await decideIntents();
    try { await client.login(CFG.botToken); }
    catch (e) {
      if (!(contentIntent || membersIntent) || !/disallowed intents/i.test(e.message)) throw e;
      console.warn("⚠ Discord refuse une autorisation : le bot démarre sans (pas d'accueil automatique, il faudra le mentionner). Portail Discord → Bot → active « Server Members Intent » et « Message Content Intent ».");
      contentIntent = false; membersIntent = false; await client.destroy().catch(() => {});
      setIntents();
      await client.login(CFG.botToken);
    }
  }
  const info = () => ({ ready, name: ready ? client.user.username : null, inGuild: ready && CFG.guildId ? client.guilds.cache.has(CFG.guildId) : null, profia: S().profia || null, guild: CFG.guildId || null });

  return { start, onLinked, onLevelUp, syncRoles, info, addBotUrl, client, openConversation, mirror };
};
