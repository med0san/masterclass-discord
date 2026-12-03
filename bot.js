/* Masterclass 1re — bot Discord.
   Commandes : /exercice, /defi, /profil, /classement, /site, /aide
   + rôles automatiques (élève lié, niveaux) et annonces. */
const {
  Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder, EmbedBuilder, ActionRowBuilder,
  ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle, PermissionFlagsBits, MessageFlags, ChannelType
} = require("discord.js");
const crypto = require("crypto");
const { db, save } = require("./lib/db");
const site = require("./lib/site");
const { profile, leaderboard, rankOf, displayName } = require("./lib/profile");

const COL = { second: 0x2450c8, suitesgen: 0x0e7c86, suitesag: 0x0b8a5f, derloc: 0xc2410c, derglob: 0xb4235a, exp: 0x5b47c9, trigo: 0x0369a1, ps: 0x7a3fb8, georep: 0xa16207, proba: 0xbe123c, va: 0x4d7c0f };
const EMO = { second: "📈", suitesgen: "🔢", suitesag: "🪜", derloc: "📐", derglob: "📉", exp: "🚀", trigo: "🎯", ps: "🧲", georep: "🗺️", proba: "🎲", va: "📊" };
const LINKED_ROLE = "🎓 Élève Masterclass";
const PERMS = 268520449n; // gérer les rôles, créer une invitation, voir les salons, envoyer des messages, intégrer des liens, lire l'historique
const XP_EX = 10, XP_DAILY = 40, XP_DAILY_PODIUM = [30, 20, 10];

const bar = (f, n = 10) => { const k = Math.max(0, Math.min(n, Math.round(f * n))); return "█".repeat(k) + "░".repeat(n - k); };
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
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
    new SlashCommandBuilder().setName("aide").setDescription("Comment fonctionne le bot")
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

  /* ---------------- exercices ---------------- */
  function exEmbed(ex, opts = {}) {
    let d = "";
    if (ex.tex) d += "**" + site.texToText(ex.tex) + "**\n\n";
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
        if (pos <= 3) announce(`🏆 <@${uid}> a résolu le **défi du jour** en position **${pos}** ! Lance \`/defi\` pour tenter ta chance.`).catch(() => {});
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
      .setAuthor({ name: displayName(p.user), iconURL: discordUser ? discordUser.displayAvatarURL() : undefined })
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
          return i.reply({ embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex) });
        }
        if (n === "defi") { const D = daily(); return i.reply({ content: `**${D.solved.length}** élève(s) l'ont déjà résolu aujourd'hui.`, embeds: [exEmbed(D.ex, { daily: true })], components: exRows("daily-" + D.date, D.ex, true) }); }
        if (n === "profil") { const u = i.options.getUser("membre") || i.user; return i.reply({ embeds: [profileEmbed(u.id, u)], components: db.users[u.id] ? [] : [siteRow()] }); }
        if (n === "classement") return i.reply({ embeds: [leaderboardEmbed()], components: [siteRow()] });
        if (n === "site") return i.reply({ embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("📚 Masterclass Maths 1re").setDescription(`Tout le programme de spécialité maths de Première : 164 leçons en vidéo, QCM, problèmes corrigés, labos interactifs, entraînement infini, DS blancs.\n\n🔗 **Lie ton compte Discord** sur le site pour sauvegarder ta progression, gagner des rôles de niveau et apparaître au \`/classement\`.`)], components: [siteRow()] });
        if (n === "aide") return i.reply({ flags: MessageFlags.Ephemeral, embeds: [new EmbedBuilder().setColor(0x2450c8).setTitle("🤖 Comment ça marche").setDescription([
          "`/exercice` — un exercice corrigé, nouveau à chaque fois (choisis un chapitre et un thème si tu veux).",
          "`/defi` — le défi du jour, le même pour tout le monde : +40 XP, et bonus pour les 3 premiers.",
          "`/profil` — ton niveau, ton XP, ta progression par chapitre.",
          "`/classement` — le top 10 du serveur.",
          "`/site` — le lien du cours et pour lier ton compte.",
          "",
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
          return i.reply({ embeds: [exEmbed(r.ex)], components: exRows(r.id, r.ex) });
        }
      }
      if (i.isModalSubmit() && i.customId.startsWith("m:")) return judge(i, i.customId.slice(2), i.fields.getTextInputValue("rep"));
    } catch (e) {
      console.error("Erreur d'interaction :", e);
      if (i.isRepliable() && !i.replied && !i.deferred) i.reply({ content: "Oups, une erreur est survenue.", flags: MessageFlags.Ephemeral }).catch(() => {});
    }
  });

  client.on(Events.GuildCreate, () => registerCommands().catch(e => console.warn("Commandes :", e.message)));

  client.once(Events.ClientReady, async c => {
    ready = true;
    console.log(`✔ Bot connecté : ${c.user.tag}`);
    await registerCommands().catch(e => console.warn("⚠ Commandes non installées :", e.message));
    if (CFG.guildId && !c.guilds.cache.has(CFG.guildId)) {
      console.log("\n⚠ Le bot n'est PAS encore sur ton serveur Discord. Ouvre ce lien pour l'ajouter :\n  " + addBotUrl() + "\n");
    } else if (CFG.guildId) {
      const g = await guild(); if (g) await ensureRoles(g).catch(e => console.warn("⚠ Rôles non créés :", e.message, "→ place le rôle du bot en haut de la liste des rôles."));
    }
  });

  /* ---------------- appelé par le serveur ---------------- */
  async function announce(text, embed) { const ch = await announceChannel(); if (ch) await ch.send({ content: text, embeds: embed ? [embed] : [], allowedMentions: { users: [] } }); }
  async function onLinked(uid, { isNew, joined }) {
    if (!ready) return;
    setTimeout(() => syncRoles(uid), joined === "new" ? 2500 : 300);
    if (isNew) await announce(`🎉 Bienvenue <@${uid}> ! Ton compte est lié à la **Masterclass Maths 1re**. Tape \`/aide\` pour découvrir le bot, ou \`/defi\` pour le défi du jour.`);
  }
  async function onLevelUp(uid, p) {
    if (!ready) return;
    await syncRoles(uid);
    await announce(`⬆️ <@${uid}> passe au niveau **${p.level.emoji} ${p.level.name}** avec **${p.total} XP** ! Bravo 👏`);
  }
  async function start() { if (!CFG.botToken) return; await client.login(CFG.botToken); }
  const info = () => ({ ready, name: ready ? client.user.username : null, inGuild: ready && CFG.guildId ? client.guilds.cache.has(CFG.guildId) : null });

  return { start, onLinked, onLevelUp, syncRoles, info, addBotUrl, client };
};
