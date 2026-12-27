// Le cœur du bot. Utilisable seul (index.js) ou à côté d'un site (start(token) depuis server.js).
const { Client, GatewayIntentBits, Partials, Events, ActivityType, MessageFlags } = require('discord.js');
const { err, channelByKey, isAdmin } = require('./utils');
const xp = require('./features/xp');
const counting = require('./features/counting');
const tempvoice = require('./features/tempvoice');
const afk = require('./features/afk');
const backup = require('./features/backup');
const recover = require('./features/recover');
const listen = require('./features/listen');
const weekly = require('./features/weekly');
const events = require('./features/events');
const botchannels = require('./features/botchannels');
const welcome = require('./features/welcome');
const timers = require('./features/timers');
const cleanupSetup = require('./features/cleanup');
const { ChannelType } = require('discord.js');
const db = require('./db');
const { homeGuilds, isHome } = require('./home');

// 🛟 Filet de sécurité : une erreur imprévue ne doit jamais tuer le bot (ni le site, qui tourne dans le même programme)
if (!global.__potesSafety) {
  global.__potesSafety = true;
  process.on('unhandledRejection', (e) => console.error('[potes] [erreur non gérée]', e?.stack || e));
  process.on('uncaughtException', (e) => console.error('[potes] [exception]', e?.stack || e));
}

const commands = new Map();
const buttons = {};
for (const file of ['voc', 'setup', 'config', 'levels', 'economy', 'extras', 'fortune', 'alliance', 'gacha', 'collectif', 'banque', 'fun', 'gaming', 'utility', 'secret', 'taux', 'gacha2', 'progress', 'aide', 'cambriolage', 'doublecompte', 'site']) {
  const mod = require(`./commands/${file}`);
  for (const c of mod) commands.set(c.data.name, c);
  Object.assign(buttons, mod.buttons || {});
}
buttons.afk = (i, args) => afk.handle(i, args);
const panels = require('./features/panels');
const despam = require('./features/despam');
const alts = require('./features/alts');
const progress = require('./features/progress');
require('./features/journal'); // fil d'actu du site
const hooks = require('./hooks');
buttons.panel = panels.makeButtons(commands).panel;
// Le salon de chaque commande (catégorie BOT, voir features/botchannels.js)
const CHANNEL_OF = {};
for (const [key, names] of Object.entries({
  casino: ['coffre', 'gratter', 'roue', 'fusee', 'machine', 'blackjack', 'pileouface'],
  economy: ['daily', 'travail', 'solde', 'donner', 'boutique', 'cagnotte', 'quetes', 'titre'],
  bank: ['banque', 'alliance', 'investir', 'assurance', 'preter', 'dette'],
  lottery: ['loterie'],
  market: ['bourse'],
  heists: ['braquage', 'volbande', 'pari', 'vol', 'duel', 'prime', 'cambrioler'],
  gacha: ['roll', 'collection', 'vendreperso', 'echangeperso', 'donnerperso', 'index', 'combat', 'series', 'enchere'],
  ranks: ['rang', 'classement', 'potes', 'duos', 'wrapped', 'succes'],
  fun: ['8ball', 'de', 'choix', 'tupreferes', 'pfc', 'note', 'ship', 'blague', 'sondage'],
  birthdays: ['anniv'],
  ideas: ['idee'],
  gaming: ['lfg', 'equipes', 'quoijouer'],
  events: ['attaquer'],
})) for (const n of names) CHANNEL_OF[n] = key;
const commandBody = () => [...commands.values()].map((c) => c.data.toJSON());

let client = null;

// Active automatiquement les intents « Server Members » et « Message Content » de l'application
async function enableIntents(token) {
  const H = { Authorization: `Bot ${token}`, 'Content-Type': 'application/json' };
  const GM = 1 << 14, GML = 1 << 15, MC = 1 << 18, MCL = 1 << 19;
  try {
    const r = await fetch('https://discord.com/api/v10/applications/@me', { headers: H });
    if (!r.ok) return;
    const app = await r.json();
    const flags = app.flags || 0;
    const want = (flags & (MC | MCL) ? 0 : MCL) | (flags & (GM | GML) ? 0 : GML);
    if (!want) return;
    const p = await fetch('https://discord.com/api/v10/applications/@me', { method: 'PATCH', headers: H, body: JSON.stringify({ flags: (flags & ((1 << 13) | GML | MCL)) | want }) });
    console.log(p.ok ? '✔ [potes] Intents Discord activés automatiquement' : `⚠ [potes] Intents non activés (${p.status}) : active-les dans le portail Discord → Bot`);
  } catch (e) { console.warn('[potes] intents :', e.message); }
}

function makeClient(privileged) {
  const intents = [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.GuildVoiceStates];
  if (privileged) intents.push(GatewayIntentBits.GuildMembers, GatewayIntentBits.MessageContent);
  const c = new Client({ intents, partials: [Partials.GuildMember] });

  c.on(Events.Error, (e) => console.error('[potes] [discord]', e?.message || e));
  c.on(Events.ShardError, (e) => console.error('[potes] [connexion]', e?.message || e));
  c.on(Events.ShardDisconnect, (ev) => console.warn('[potes] déconnecté de Discord', ev?.code));
  c.once(Events.ClientReady, async () => {
    console.log(`✅ [potes] Connecté en tant que ${c.user.tag} sur ${c.guilds.cache.size} serveur(s)`);
    // D'abord : recharger les données sauvegardées dans Discord (le conteneur repart de zéro à chaque déploiement)
    const hadBackup = {};
    for (const g of homeGuilds(c)) {
      try { hadBackup[g.id] = await backup.restore(g); } catch (e) { console.error(`[potes] restauration ${g.name}`, e); }
    }
    // Pendant un redéploiement : on attend que l'ancien bot passe la main (jamais deux bots actifs)
    await backup.waitLive(c);
    for (const g of homeGuilds(c)) if (!hadBackup[g.id]) await recover.run(g, c).catch((e) => console.error('[potes] récupération', e));
    backup.start(c);
    backup.backupAll();
    const body = commandBody();
    try {
      await c.application.commands.set([]); // retire les anciennes commandes globales
      for (const g of homeGuilds(c)) await g.commands.set(body).catch((e) => console.warn(`[potes] commandes sur ${g.name} :`, e.message));
      // Les autres serveurs (ex. Masterclass Maths) : aucune commande du bot des potes
      for (const g of c.guilds.cache.values()) if (!isHome(g)) await g.commands.set([]).catch(() => {});
      console.log(`🏠 [potes] Serveur(s) des potes : ${homeGuilds(c).map((g) => g.name).join(', ') || 'aucun'}`);
      console.log(`✅ [potes] ${body.length} commandes installées sur chaque serveur`);
    } catch (e) { console.error('❌ [potes] commandes :', e.message); }

    const statuses = [
      [ActivityType.Playing, 'Fortnite avec les potes'],
      [ActivityType.Watching, '/aide pour tout voir'],
      [ActivityType.Playing, 'Dead by Daylight 🔪'],
      [ActivityType.Listening, 'vos vocaux 👂'],
      [ActivityType.Competing, 'au /classement'],
    ];
    let s = 0;
    const setStatus = () => { const [type, name] = statuses[s++ % statuses.length]; c.user.setActivity(name, { type }); };
    setStatus();
    setInterval(setStatus, 30_000);
    await cleanupSetup.run(c).catch((e) => console.error('[potes] nettoyage', e));
    await tempvoice.cleanup(c);
    await botchannels.run(c).catch((e) => console.error('[potes] salons BOT', e));
    await botchannels.cleanOthers(c).catch((e) => console.error('[potes] nettoyage autres serveurs', e));
    xp.startVoiceTicker(c);
    listen.start(c);
    weekly.start(c);
    events.start(c);
    const fortune = require('./commands/fortune');
    setInterval(() => fortune.tick(c).catch((e) => console.error('[potes] braquages', e)), 15_000);
    const gacha2 = require('./commands/gacha2');
    setInterval(() => gacha2.tick(c).catch((e) => console.error('[potes] enchères', e)), 15_000);
    progress.start(c);
    panels.startAll(c).catch((e) => console.error('[potes] menus', e));
    despam.runOnce(c).catch((e) => console.error('[potes] nettoyage spam', e));
    require('./features/heistfix').runOnce(c).catch((e) => console.error('[potes] correction braquages', e));
    require('./features/bdayfix').runOnce(c).catch((e) => console.error('[potes] correction anniversaires', e));
    require('./features/refundfix').runOnce(c).catch((e) => console.error('[potes] remboursement', e));
    timers.start(c);
  });

  // Nouveau serveur → les commandes y sont installées tout de suite
  // Nouveau serveur → commandes installées + salon « Crée ton vocal » créé tout seul
  c.on(Events.GuildCreate, async (g) => {
    if (!isHome(g)) return;
    await g.commands.set(commandBody()).catch(() => {});
    const conf = db.guild(g.id).config;
    conf.channels ??= {};
    if (conf.channels.voiceHub && g.channels.cache.has(conf.channels.voiceHub)) return;
    const parent = g.channels.cache.find((ch) => ch.type === ChannelType.GuildVoice && ch.parentId)?.parentId;
    const hub = await g.channels.create({ name: 'Crée ton vocal', type: ChannelType.GuildVoice, parent, position: 0 }).catch(() => null);
    if (hub) { conf.channels.voiceHub = hub.id; conf.renamedV1 = true; db.save(); console.log(`🔊 [potes] « Crée ton vocal » créé sur ${g.name}`); }
  });

  c.on(Events.InteractionCreate, async (interaction) => {
    if (interaction.guild && !isHome(interaction.guild)) return;
    if (!backup.isLive()) return; // l'autre bot (en cours de remplacement) s'en occupe
    // Menus déroulants des commandes (ex. choisir un perso)
    if (interaction.isAutocomplete()) {
      const cmd = commands.get(interaction.commandName);
      if (cmd?.autocomplete) await Promise.resolve(cmd.autocomplete(interaction)).catch(() => interaction.respond([]).catch(() => {}));
      else interaction.respond([]).catch(() => {});
      return;
    }
    if (!interaction.inGuild()) return interaction.isRepliable() && interaction.reply({ content: 'Utilise-moi sur le serveur 😉' }).catch(() => {});
    afk.markActive(interaction.member);
    try {
      if (interaction.isChatInputCommand()) {
        // Chaque commande dans son salon (si ce salon existe), pour tout le monde
        const key = CHANNEL_OF[interaction.commandName];
        const home = key && channelByKey(interaction.guild, key);
        if (home && interaction.channelId !== home.id) {
          return interaction.reply({ embeds: [err(`Cette commande se fait dans ${home} 😉`)], flags: MessageFlags.Ephemeral });
        }
        // 👥 Doubles comptes et comptes tout neufs
        if (await alts.gate(interaction, interaction.commandName, interaction.options.getSubcommand(false))) return;
        const cmd = commands.get(interaction.commandName);
        if (cmd) await cmd.execute(interaction);
      } else if (interaction.isButton() || interaction.isAnySelectMenu() || interaction.isModalSubmit()) {
        const [prefix, ...args] = interaction.customId.split(':');
        if (alts.mainOf(interaction.guild.id, interaction.user.id) && (await alts.gate(interaction, null))) return;
        if (buttons[prefix]) await buttons[prefix](interaction, args);
      }
    } catch (e) {
      console.error(`[potes] [${interaction.commandName || interaction.customId}]`, e);
      const payload = { embeds: [err('Oups, une erreur est survenue.')], flags: MessageFlags.Ephemeral };
      if (interaction.replied || interaction.deferred) interaction.followUp(payload).catch(() => {});
      else interaction.reply(payload).catch(() => {});
    }
  });

  c.on(Events.MessageCreate, async (message) => {
    if (message.guild && !isHome(message.guild)) return;
    if (!backup.isLive() || !message.guild) return;
    panels.onMessage(message); // le menu de commandes redescend en bas du salon
    if (message.author.bot || !message.member) return;
    afk.markActive(message.member);
    try {
      if (await events.onMessage(message)) return;
      if (await counting.onMessage(message)) return;
      // 🧹 Spam (messages à moins de 5 s d'intervalle, répétés ou d'1-2 caractères) : ne compte ni en messages ni en XP
      if (despam.isSpam(message)) return;
      if (alts.mainOf(message.guild.id, message.author.id)) return; // double compte : pas d'XP
      await xp.onMessage(message);
      hooks.emit('message', message.guild.id, message.author.id);
    } catch (e) { console.error('[potes] message', e); }
  });
  c.on(Events.VoiceStateUpdate, (o, n) => {
    if (!isHome(n.guild)) return;
    if (!backup.isLive()) return;
    try { afk.onVoiceUpdate(o, n); listen.onVoiceUpdate(o, n); } catch (e) { console.error('[potes] afk', e); }
    tempvoice.onVoiceUpdate(o, n).catch((e) => console.error('[potes] voice', e));
  });
  c.on(Events.GuildMemberAdd, (m) => backup.isLive() && isHome(m.guild) && welcome.onJoin(m).catch(() => {}));
  c.on(Events.GuildMemberRemove, (m) => backup.isLive() && isHome(m.guild) && welcome.onLeave(m).catch(() => {}));
  return c;
}

async function start(token) {
  if (!token) { console.error('❌ [potes] Pas de token Discord'); return; }
  await enableIntents(token);
  client = makeClient(true);
  try {
    await client.login(token);
  } catch (e) {
    if (!/disallowed intents/i.test(e.message)) throw e;
    console.warn('⚠ [potes] Intents refusés : le bot démarre sans (pas d\'accueil auto ni de #compteur). Active « Server Members » et « Message Content » dans le portail Discord → Bot.');
    await client.destroy().catch(() => {});
    client = makeClient(false);
    await client.login(token);
  }
  return client;
}

const info = () => ({ ready: !!client?.isReady(), name: client?.isReady() ? client.user.username : null, guilds: client?.guilds.cache.size || 0 });

module.exports = { start, info, getClient: () => client };
