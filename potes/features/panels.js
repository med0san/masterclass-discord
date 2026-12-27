// 📋 Menus de commandes : dans chaque salon du bot, un message avec un menu déroulant qui liste ses commandes.
// Il reste toujours en bas : quand quelqu'un écrit (ou que le bot répond), il est supprimé puis reposté 3 s après le dernier message.
// Choisir une commande la lance comme si on l'avait tapée en « / » ; si elle a besoin de réglages (mise, pote, perso…),
// une petite fenêtre s'ouvre pour les remplir.
const { MessageFlags } = require('discord.js');
const cfg = require('../config');
const db = require('../db');
const { embed, err, channelByKey } = require('../utils');
const { homeGuilds, isHome } = require('../home');

const REPOST_MS = 3000;
const PANEL_TAG = 'panel:pick';

// Champs : n = nombre, t = texte, c = choix [[libellé, valeur]], u = pote, p = un de tes persos, a = un perso (nom tapé)
const n = (k, l, o = {}) => ({ k, l, type: 'n', req: true, ...o });
const t = (k, l, o = {}) => ({ k, l, type: 't', req: true, ...o });
const c = (k, l, opts, o = {}) => ({ k, l, type: 'c', req: true, opts, ...o });
const u = (k, l, o = {}) => ({ k, l, type: 'u', req: true, ...o });
const mise = (min = 10) => n('mise', 'Mise', { ph: `Au moins ${min}`, min });
const montant = (min = 1, ph) => n('montant', 'Montant', { min, ph: ph || `Au moins ${min}` });

// [emoji, libellé, description, commande, sous-commande, champs]
const PANELS = {
  casino: ['🎰 Casino', [
    ['🧰', 'Coffre mystère', '500 pièces • 1 chance sur 100 de gagner ×50', 'coffre'],
    ['🎟️', 'Ticket à gratter', '200 pièces • jusqu\'à 20 000', 'gratter'],
    ['🎡', 'Roue de la fortune', 'Gratuite, 1 fois par jour', 'roue'],
    ['🚀', 'Fusée', 'Encaisse avant l\'explosion', 'fusee', null, [mise(), n('auto', 'Encaisser tout seul à ×… (facultatif)', { req: false, ph: 'Ex : 2', min: 1.01, max: 100, num: true })]],
    ['🎰', 'Machine à sous', 'Jusqu\'à ×77', 'machine', null, [mise()]],
    ['🃏', 'Blackjack', 'Contre le croupier', 'blackjack', null, [mise()]],
    ['🪙', 'Pile ou face', 'Double ou rien', 'pileouface', null, [c('choix', 'Ton choix', [['Pile', 'pile'], ['Face', 'face']]), mise()]],
    ['📊', 'Voir les chances', 'Les vrais taux de chaque jeu', 'taux'],
  ]],
  economy: ['💰 Économie', [
    ['🎁', 'Récompense du jour', 'Bonus si tu reviens chaque jour', 'daily'],
    ['💼', 'Travailler', 'Toutes les heures', 'travail'],
    ['🎯', 'Mes quêtes du jour', '3 quêtes, 500 pièces chacune', 'quetes'],
    ['💰', 'Mon solde', 'Ton porte-monnaie', 'solde'],
    ['🤝', 'Donner des pièces', 'À un pote', 'donner', null, [u('membre', 'Pote'), montant()]],
    ['🛒', 'Boutique', 'Voir ce qu\'on peut acheter', 'boutique', 'voir'],
    ['🎨', 'Acheter un rôle perso', '5 000 pièces', 'boutique', 'role', [t('nom', 'Nom du rôle', { ph: 'Ex : Le Parrain', max: 32 }), t('couleur', 'Couleur', { ph: 'Ex : #ff0055', max: 20 })]],
    ['⚡', 'Acheter un boost XP ×2', '1 500 pièces pour 1 h', 'boutique', 'boost'],
    ['👑', 'Titres de prestige', 'Voir les titres et leurs prix', 'titre', 'voir'],
    ['👑', 'Acheter un titre', 'De 10 000 à 500 000', 'titre', 'acheter', [c('titre', 'Titre', () => require('./progress').TITLES.map(([v, name, p]) => [`${name} — ${p.toLocaleString('fr-FR')} pièces`, v]))]],
    ['🏺', 'Donner à la cagnotte', 'À 100 000 : double XP pour tous', 'cagnotte', 'donner', [montant(10)]],
    ['🏺', 'Voir la cagnotte', 'Où on en est', 'cagnotte', 'voir'],
  ]],
  bank: ['🏛️ Banque, alliance et placements', [
    ['🏦', 'Ma banque', 'À l\'abri des vols jusqu\'à 100 000, +1 % par jour', 'banque', 'voir'],
    ['📥', 'Déposer en banque', '0 = tout', 'banque', 'deposer', [montant(0, '0 = tout')]],
    ['📤', 'Retirer de la banque', '0 = tout', 'banque', 'retirer', [montant(0, '0 = tout')]],
    ['💸', 'Faire un virement', 'De ta banque à celle d\'un pote', 'banque', 'virement', [u('membre', 'Pote'), montant(), t('motif', 'Motif (facultatif)', { req: false, max: 100 })]],
    ['📜', 'Historique de la banque', 'Tes 20 dernières opérations', 'banque', 'historique'],
    ['🛡️', 'Assurance anti-vol', '2 000 pièces : 50 % remboursé si on te vole (24 h)', 'assurance'],
    ['🤝', 'Proposer une alliance', 'Banque commune à 2', 'alliance', 'proposer', [u('membre', 'Pote')]],
    ['ℹ️', 'Mon alliance', 'Infos et niveau', 'alliance', 'info'],
    ['📥', 'Déposer dans l\'alliance', '', 'alliance', 'deposer', [montant()]],
    ['📤', 'Retirer de l\'alliance', 'Ta part', 'alliance', 'retirer', [montant()]],
    ['🎁', 'Bonus d\'alliance', 'Une fois par jour', 'alliance', 'bonus'],
    ['🏆', 'Classement des alliances', '', 'alliance', 'classement'],
    ['🗡️', 'Trahir mon allié', 'Il y a une confirmation', 'alliance', 'trahir'],
    ['📊', 'Placer des pièces', 'Au moins 7 jours, jusqu\'à ×10', 'investir', 'placer', [montant(100, '100 à 100 000')]],
    ['📊', 'Mon placement', 'Où il en est', 'investir', 'voir'],
    ['💰', 'Récupérer mon placement', 'Après 7 jours', 'investir', 'recuperer'],
    ['💸', 'Prêter des pièces', 'Remboursé tout seul sur ses gains', 'preter', null, [u('membre', 'À qui'), montant(100), n('interets', 'Intérêts en % (facultatif, 10 par défaut)', { req: false, min: 0, max: 50, ph: '10' })]],
    ['💸', 'Mes prêts et dettes', '', 'dette', 'voir'],
    ['💸', 'Rembourser une dette', '', 'dette', 'rembourser', [u('membre', 'À qui'), n('montant', 'Montant (facultatif, tout par défaut)', { req: false, min: 0 })]],
  ]],
  lottery: ['🎟️ Loterie', [
    ['🎟️', 'Acheter des tickets', '100 pièces le ticket, 50 max', 'loterie', 'tickets', [n('nombre', 'Combien de tickets', { min: 1, max: 50, ph: '1 à 50' })]],
    ['💰', 'Voir la loterie', 'Jackpot, tes tickets, tes chances', 'loterie', 'voir'],
  ]],
  market: ['📈 Bourse des potes', [
    ['📈', 'Voir les cours', 'Le prix de chaque pote', 'bourse', 'voir'],
    ['🛒', 'Acheter des actions', '', 'bourse', 'acheter', [u('membre', 'Pote'), n('nombre', 'Combien', { min: 1, max: 1000 })]],
    ['💸', 'Vendre des actions', '', 'bourse', 'vendre', [u('membre', 'Pote'), n('nombre', 'Combien', { min: 1 })]],
    ['💼', 'Mon portefeuille', '', 'bourse', 'portefeuille'],
  ]],
  heists: ['🏦 Braquages, vols et paris', [
    ['🏦', 'Lancer un braquage', '2 à 5 joueurs, 29 à 55 % de réussite, ×2', 'braquage', null, [mise(50)]],
    ['🥷', 'Vol en bande', 'Plus vous êtes, plus ça passe', 'volbande', null, [u('cible', 'Cible')]],
    ['🚓', 'Voler un pote', '40 % de réussite', 'vol', null, [u('cible', 'Cible')]],
    ['🏚️', 'Cambrioler une banque', 'En solo, ce qui dépasse 100 000', 'cambrioler', null, [u('cible', 'Cible')]],
    ['⚔️', 'Duel', 'Le gagnant rafle la mise', 'duel', null, [u('adversaire', 'Adversaire'), mise()]],
    ['🤝', 'Pari', 'Sur n\'importe quoi', 'pari', null, [u('contre', 'Contre'), mise(), t('sujet', 'Sur quoi ?', { ph: 'Ex : je gagne la prochaine game', max: 200 })]],
    ['🎯', 'Mettre une prime', 'Celui qui le vole la récupère', 'prime', 'mettre', [u('cible', 'Cible'), montant(100)]],
    ['🎯', 'Voir les primes', '', 'prime', 'voir'],
  ]],
  gacha: ['🎴 Roll anime', [
    ['🎲', 'Roll', '6 gratuits par heure', 'roll'],
    ['🎴', 'Ma collection', 'Tes persos', 'collection'],
    ['📚', 'Mes séries', 'Complète un anime = bonus chaque jour', 'series'],
    ['📖', 'Index', 'Tous les persos et leurs proprios', 'index', null, [c('rarete', 'Rareté (facultatif)', [['💎 Légendaire', 'leg'], ['🟣 Épique', 'epi'], ['🔵 Rare', 'rare'], ['⚪ Commun', 'com']], { req: false }), t('recherche', 'Recherche (facultatif)', { req: false, ph: 'Ex : Naruto', max: 50 })]],
    ['⚔️', 'Combat de persos', 'Tes 3 meilleurs contre les siens', 'combat', null, [u('adversaire', 'Adversaire'), mise()]],
    ['🔨', 'Mettre aux enchères', 'Pendant 1 h', 'enchere', null, [{ k: 'perso', l: 'Ton perso', type: 'p', req: true }, n('prix', 'Prix de départ', { min: 50 })]],
    ['💰', 'Vendre un perso', 'Il redevient libre', 'vendreperso', null, [{ k: 'perso', l: 'Ton perso', type: 'p', req: true }]],
    ['🔄', 'Échanger un perso', 'Avec un pote', 'echangeperso', null, [u('membre', 'Pote'), { k: 'donne', l: 'Tu donnes', type: 'p', req: true }, t('recois', 'Tu reçois (nom de son perso)', { ph: 'Ex : Gojo', max: 60 })]],
    ['🎁', 'Offrir un perso', 'À un pote', 'donnerperso', null, [u('membre', 'Pote'), { k: 'perso', l: 'Ton perso', type: 'p', req: true }]],
  ]],
  ranks: ['🏆 Classements et succès', [
    ['🆙', 'Mon rang', 'Niveau, XP, titre et succès', 'rang'],
    ['🏆', 'Classement', 'Le top 10', 'classement', null, [c('type', 'Quel classement', [['✨ Niveau / XP', 'xp'], ['🪙 Les plus riches', 'coins'], ['🎙️ Temps en vocal', 'voiceMinutes'], ['💬 Messages', 'messages'], ['📅 XP de la semaine', 'wXp'], ['📅 Vocal de la semaine', 'wVoice']])]],
    ['🏅', 'Mes succès', '1 000 pièces par succès', 'succes'],
    ['🫂', 'Mes potes de vocal', 'Avec qui tu passes le plus de temps', 'potes'],
    ['💞', 'Les duos', 'Ceux qui passent le plus de temps ensemble', 'duos'],
    ['🎁', 'Wrapped', 'Le résumé de l\'année', 'wrapped', null, [c('pour', 'Pour', [['🙋 Moi', 'moi'], ['🌍 Le serveur', 'serveur']])]],
  ]],
  events: ['⚡ Événements', [
    ['⚔️', 'Attaquer le boss', 'Quand il y en a un', 'attaquer'],
    ['📊', 'Voir les chances', 'Drops, boss, loterie', 'taux', null, null, { jeu: 'events' }],
  ]],
  fun: ['😂 Fun', [
    ['🎱', 'Boule magique', 'Pose une question', '8ball', null, [t('question', 'Ta question', { max: 200 })]],
    ['🎲', 'Lancer un dé', '6 faces par défaut', 'de', null, [n('faces', 'Nombre de faces (facultatif)', { req: false, min: 2, max: 1000, ph: '6' })]],
    ['🤷', 'Le bot choisit', '', 'choix', null, [t('options', 'Les choix, séparés par des virgules', { ph: 'Ex : pizza, kebab, sushi', max: 300 })]],
    ['🤔', 'Tu préfères…', 'Un dilemme à voter', 'tupreferes'],
    ['✂️', 'Pierre-feuille-ciseaux', 'Contre le bot', 'pfc'],
    ['📝', 'Noter un truc', 'Sur 10', 'note', null, [t('truc', 'Quoi ?', { max: 100 })]],
    ['💘', 'Ship', 'Compatibilité entre 2 potes', 'ship', null, [u('a', 'Premier pote'), u('b', 'Deuxième (facultatif, toi par défaut)', { req: false })]],
    ['😂', 'Une blague', 'Nulle, promis', 'blague'],
    ['📊', 'Sondage', 'Vrai sondage Discord', 'sondage', null, [t('question', 'Question', { max: 200 }), t('reponses', 'Réponses, séparées par des virgules', { max: 300 })]],
  ]],
  gaming: ['🎮 Gaming', [
    ['🔎', 'Chercher des joueurs', 'Ping le rôle du jeu', 'lfg', null, [c('jeu', 'Jeu', [['Fortnite', 'fortnite'], ['Dead by Daylight', 'dbd'], ['Valorant', 'valorant'], ['Counter-Strike', 'cs'], ['Minecraft', 'minecraft'], ['Autres jeux', 'autres']]), n('places', 'Places (facultatif)', { req: false, min: 2, max: 20 })]],
    ['⚖️', 'Faire des équipes', 'Avec les gens de ton vocal', 'equipes', null, [n('nombre', 'Nombre d\'équipes (facultatif, 2 par défaut)', { req: false, min: 2, max: 6 })]],
    ['🎡', 'À quoi on joue ?', 'Le bot décide', 'quoijouer'],
  ]],
  birthdays: ['🎂 Anniversaires', [
    ['🎂', 'Enregistrer mon anniversaire', '', 'anniv', 'definir', [n('jour', 'Jour', { min: 1, max: 31 }), c('mois', 'Mois', ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'].map((m, i) => [m, String(i + 1)]), { int: true })]],
    ['📅', 'Les prochains anniversaires', '', 'anniv', 'liste'],
    ['🗑️', 'Supprimer mon anniversaire', '', 'anniv', 'supprimer'],
  ]],
  ideas: ['💡 Idées', [
    ['💡', 'Proposer une idée', 'Les autres votent 👍 / 👎', 'idee', null, [t('idee', 'Ton idée', { ph: 'Ex : un tournoi de blackjack le vendredi', max: 300, long: true })]],
  ]],
};

// 📘 Chaque menu se termine par le PDF de stratégie du salon
for (const [key, [, items]] of Object.entries(PANELS)) items.push(['📘', 'Stratégie du salon (PDF)', 'Le guide complet avec tous les chiffres', 'strategie', null, null, { salon: key }]);

// ---------- Le message du menu ----------
function panelMessage(key) {
  const [title, items] = PANELS[key];
  return {
    embeds: [embed('Choisis une commande dans le menu 👇\n*Les commandes en `/` marchent toujours aussi.*', cfg.COLOR_GOLD).setTitle(title)],
    components: [{
      type: 1,
      components: [{
        type: 3, custom_id: `${PANEL_TAG}:${key}`, placeholder: 'Choisis une commande…',
        options: items.slice(0, 25).map(([emoji, label, description], idx) => ({ label: label.slice(0, 100), value: String(idx), description: description ? description.slice(0, 100) : undefined, emoji: { name: emoji } })),
      }],
    }],
    allowedMentions: { parse: [] },
  };
}
const store = (gid) => { const g = db.guild(gid); g.panels ??= {}; return g.panels; };
const keyOfChannel = (guild, chId) => Object.keys(PANELS).find((k) => channelByKey(guild, k)?.id === chId);

const pending = new Map(); // salon → minuteur de repost
const busy = new Set();
async function repost(guild, key) {
  const ch = channelByKey(guild, key);
  if (!ch) return;
  if (busy.has(ch.id)) return schedule(guild, key);
  busy.add(ch.id);
  try {
    const s = store(guild.id);
    const last = ch.lastMessageId;
    if (s[key] && s[key] === last) return; // le menu est déjà le dernier message
    if (s[key]) await ch.messages.delete(s[key]).catch(() => {});
    const msg = await ch.send(panelMessage(key)).catch((e) => { console.warn(`[potes] menu #${ch.name} :`, e.message); return null; });
    if (msg) { s[key] = msg.id; db.save(); }
  } finally { busy.delete(ch.id); }
}
function schedule(guild, key, ms = REPOST_MS) {
  const k = `${guild.id}:${key}`;
  clearTimeout(pending.get(k));
  pending.set(k, setTimeout(() => { pending.delete(k); repost(guild, key).catch((e) => console.error('[potes] menu', e)); }, ms));
}
// Appelé pour chaque message (humain ou bot) dans un salon du serveur
function onMessage(message) {
  if (!message.guild || !isHome(message.guild)) return;
  const key = keyOfChannel(message.guild, message.channel.id);
  if (!key) return;
  if (message.id === store(message.guild.id)[key]) return;
  if (message.author.id === message.client.user.id && message.components?.[0]?.components?.[0]?.customId?.startsWith(PANEL_TAG)) return;
  schedule(message.guild, key);
}
async function startAll(client) {
  for (const guild of homeGuilds(client)) for (const key of Object.keys(PANELS)) await repost(guild, key).catch(() => {});
}

// ---------- Lancer une commande depuis le menu ----------
// On « déguise » l'interaction du menu (ou de la fenêtre) en commande slash : la commande du bot tourne telle quelle.
function asCommand(i, name, sub, vals) {
  const has = (k) => vals[k] !== undefined && vals[k] !== null && vals[k] !== '';
  const options = {
    getSubcommand: () => sub,
    getSubcommandGroup: () => null,
    getString: (k) => (has(k) ? String(vals[k]) : null),
    getInteger: (k) => (has(k) ? Math.trunc(Number(vals[k])) : null),
    getNumber: (k) => (has(k) ? Number(vals[k]) : null),
    getBoolean: (k) => (has(k) ? !!vals[k] : null),
    getUser: (k) => (has(k) ? vals[k].user || vals[k] : null),
    getMember: (k) => (has(k) ? vals[k].member || i.guild.members.cache.get(vals[k].id) || null : null),
    getChannel: () => null,
    getAttachment: () => null,
    getFocused: () => '',
  };
  // 🔔 La réponse (publique) mentionne la personne qui a utilisé le menu
  const me = i.user.id;
  const isEph = (x) => x && typeof x === 'object' && (x.ephemeral || (Number(x.flags) & 64));
  const ping = (x) => {
    if (typeof x === 'string') x = { content: x };
    if (!x || isEph(x)) return x;
    const content = x.content || '';
    const out = { ...x, content: content.includes(`<@${me}>`) ? content : `<@${me}> ${content}`.trim() };
    if (x.allowedMentions) {
      const am = { ...x.allowedMentions };
      if (!(am.parse || []).includes('users')) am.users = [...new Set([...(am.users || []), me])];
      out.allowedMentions = am;
    }
    return out;
  };
  const wrapped = {
    reply: (x) => i.reply(ping(x)),
    followUp: (x) => i.followUp(x),
    editReply: (x) => i.editReply(ping(x)),
    // Une réponse « en cours » ne notifie pas : on poste directement un petit message qui mentionne la personne
    deferReply: (x) => (isEph(x) ? i.deferReply(x) : i.reply({ content: `<@${me}> ⏳`, allowedMentions: { users: [me] } })),
  };
  return new Proxy(i, {
    get(target, prop) {
      if (prop in wrapped) return wrapped[prop];
      if (prop === 'options') return options;
      if (prop === 'commandName') return name;
      if (prop === 'isChatInputCommand') return () => true;
      if (prop === 'isButton' || prop === 'isAnySelectMenu' || prop === 'isModalSubmit' || prop === 'isStringSelectMenu') return () => false;
      const v = Reflect.get(target, prop, target);
      return typeof v === 'function' ? v.bind(target) : v;
    },
  });
}

const optList = (f) => (typeof f.opts === 'function' ? f.opts() : f.opts);
async function fieldComponent(i, f, idx) {
  const id = `f${idx}`;
  if (f.type === 'u') return { type: 5, custom_id: id, min_values: f.req ? 1 : 0, max_values: 1, required: !!f.req };
  if (f.type === 'c') return { type: 3, custom_id: id, required: !!f.req, min_values: f.req ? 1 : 0, max_values: 1, options: optList(f).slice(0, 25).map(([label, value]) => ({ label, value: String(value) })) };
  if (f.type === 'p') {
    const g = require('../commands/gacha')._api;
    await g.loadPool().catch(() => null);
    const mine = g.ownedBy(i.guild.id, i.user.id);
    if (!mine.length) return null;
    if (mine.length <= 25) return { type: 3, custom_id: id, required: true, min_values: 1, max_values: 1, options: mine.map((x) => ({ label: `${x.name}`.slice(0, 100), value: String(x.id), description: `${g.rarityOf(x.rank).name} • #${x.rank}`, emoji: { name: g.rarityOf(x.rank).emoji } })) };
    return { type: 4, custom_id: id, style: 1, required: true, max_length: 60, placeholder: 'Le nom (ou un bout du nom) de ton perso' };
  }
  return { type: 4, custom_id: id, style: f.long ? 2 : 1, required: !!f.req, max_length: f.max || (f.type === 'n' ? 12 : 200), placeholder: f.ph || undefined };
}

async function openForm(i, key, idx, item) {
  const [emoji, label, , , , fields] = item;
  const components = [];
  for (const [k, f] of fields.entries()) {
    const comp = await fieldComponent(i, f, k);
    if (!comp) return i.reply({ embeds: [err('Tu n\'as aucun perso pour ça. Fais des `/roll` et claim-en d\'abord 🎴')], flags: MessageFlags.Ephemeral });
    components.push({ type: 18, label: f.l.slice(0, 45), component: comp });
  }
  try {
    return await i.showModal({ custom_id: `panel:form:${key}:${idx}`, title: `${emoji} ${label}`.slice(0, 45), components: components.slice(0, 5) });
  } catch (e) {
    // Secours si Discord refuse la fenêtre : on indique la commande slash équivalente
    console.error('[potes] fenêtre du menu', e.message);
    const [, , , name, sub] = item;
    return i.reply({ embeds: [err(`Oups, la fenêtre n'a pas pu s'ouvrir. Tape \`/${name}${sub ? ` ${sub}` : ''}\` à la place 🙏`)], flags: MessageFlags.Ephemeral }).catch(() => {});
  }
}

function readForm(i, fields) {
  const vals = {};
  for (const [k, f] of fields.entries()) {
    const id = `f${k}`;
    let v;
    try {
      if (f.type === 'u') {
        const users = i.fields.getSelectedUsers(id);
        const user = users?.first?.();
        if (user) v = { id: user.id, user, member: i.fields.getSelectedMembers?.(id)?.get?.(user.id) || i.guild.members.cache.get(user.id) };
      } else if (f.type === 'c') {
        v = i.fields.getStringSelectValues(id)?.[0];
        if (f.int && v !== undefined) v = Number(v);
      } else if (f.type === 'p') {
        // menu (25 persos max) ou texte (si plus de 25 persos)
        try { v = i.fields.getStringSelectValues(id)?.[0]; } catch { v = i.fields.getTextInputValue(id)?.trim(); }
      } else {
        v = i.fields.getTextInputValue(id)?.trim();
      }
    } catch { v = undefined; }
    if (f.type === 'n' && v !== undefined && v !== '') {
      const num = Number(String(v).replace(',', '.').replace(/[\s ]/g, ''));
      if (!Number.isFinite(num)) return { error: `**${f.l}** : écris un nombre.` };
      if (f.min !== undefined && num < f.min) return { error: `**${f.l}** : au moins ${f.min}.` };
      if (f.max !== undefined && num > f.max) return { error: `**${f.l}** : au plus ${f.max}.` };
      v = num;
    }
    if (f.req && (v === undefined || v === '')) return { error: `**${f.l}** est obligatoire.` };
    vals[f.k] = v;
  }
  return { vals };
}

async function run(i, commands, item, vals) {
  const [, , , name, sub, , preset] = item;
  const cmd = commands.get(name);
  if (!cmd) return i.reply({ embeds: [err('Commande introuvable.')], flags: MessageFlags.Ephemeral });
  if (await require('./alts').gate(i, name, sub || null)) return;
  await cmd.execute(asCommand(i, name, sub || null, { ...(preset || {}), ...vals }));
}
// Remet le menu à zéro (sinon Discord garde l'option choisie affichée)
const resetMenu = (i, key) => i.message?.edit?.({ components: panelMessage(key).components }).catch(() => {});

function makeButtons(commands) {
  return {
    async panel(i, [what, key, idx]) {
      const item = PANELS[key]?.[1]?.[what === 'pick' ? Number(i.values?.[0]) : Number(idx)];
      if (!item) return i.reply({ content: 'Ce menu est trop vieux, utilise celui tout en bas 👇', flags: MessageFlags.Ephemeral });
      if (what === 'pick') {
        const fields = item[5];
        if (fields?.length) { await openForm(i, key, i.values[0], item); return resetMenu(i, key); }
        await run(i, commands, item, {});
        return resetMenu(i, key);
      }
      if (what === 'form') {
        const { vals, error } = readForm(i, item[5]);
        if (error) return i.reply({ embeds: [err(error)], flags: MessageFlags.Ephemeral });
        return run(i, commands, item, vals);
      }
    },
  };
}

// Tous les noms de commandes utilisés par les menus (pour vérifier qu'aucun n'est cassé)
const allCommandNames = () => [...new Set(Object.values(PANELS).flatMap(([, items]) => items.map((x) => x[3])))];

module.exports = { PANELS, panelMessage, onMessage, startAll, schedule, makeButtons, asCommand, readForm, fieldComponent, allCommandNames, REPOST_MS };
