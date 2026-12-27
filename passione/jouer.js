/* Jouer depuis le site : on lance LES VRAIES commandes du bot (mêmes règles, mêmes attentes, mêmes chances,
   mêmes pièces), avec une fausse « interaction » Discord. Chaque commande donne son résultat au site avec i.site(…). */
const db = require('../potes/db');
const alts = require('../potes/features/alts');
const backup = require('../potes/features/backup');
const { channelByKey } = require('../potes/utils');
const gacha = require('../potes/commands/gacha');

const CMDS = Object.fromEntries([...require('../potes/commands/economy'), ...require('../potes/commands/fortune'), ...gacha].map((c) => [c.data.name, c]));
const GAMES = { daily: 'daily', travail: 'travail', roue: 'roue', coffre: 'coffre', gratter: 'gratter', roll: 'roll' };
const busy = new Map(); // une action à la fois par personne
const rolls = new Map(); // clé du roll → message Discord (pour le mettre à jour quand on claim depuis le site)

const plain = (s) => String(s || '').replace(/^❌\s*/, '').replace(/\*\*|`/g, '').replace(/<t:(\d+):\w>/g, (_, t) => `dans ${Math.max(1, Math.ceil((t * 1000 - Date.now()) / 60_000))} min`).replace(/<@!?\d+>/g, 'quelqu\'un').trim();
const textOf = (x) => (typeof x === 'string' ? x : x?.content || (x?.embeds?.[0]?.data || x?.embeds?.[0])?.description || '');

function fake(guild, member, o = {}) {
  const out = { r: null, said: null };
  const none = () => null;
  const say = async (x) => { out.said ??= textOf(x); };
  const i = {
    guild, guildId: guild.id, client: guild.client, member, user: member.user, channel: o.channel || null, channelId: o.channel?.id || null,
    options: { getString: none, getInteger: none, getNumber: none, getBoolean: none, getUser: none, getMember: none, getSubcommand: none },
    reply: say, followUp: say, editReply: say, update: say, deferReply: async () => {}, fetchReply: async () => ({ id: 'site' }),
    site: (r) => { out.r = r; },
    ...o.over,
  };
  return { i, out };
}

// Le roll s'affiche aussi dans le salon roll-anime, avec le bouton Claim : les autres ont leur chance, comme d'habitude
async function roll(guild, member) {
  const channel = channelByKey(guild, 'gacha');
  let msg = null, first = true, error = null;
  const { i, out } = fake(guild, member, { channel, over: {
    editReply: async (p) => {
      if (!first) return msg?.edit(p).catch(() => {});
      first = false;
      if (!out.r) { error = textOf(p); return null; }
      msg = await channel?.send({ ...p, content: `${p.content} · 🌐 depuis le site` }).catch(() => null);
      if (msg) { rolls.set(out.r.cle, msg); if (rolls.size > 50) rolls.delete(rolls.keys().next().value); }
      return msg;
    },
  } });
  await CMDS.roll.execute(i);
  return { r: out.r, said: error || out.said };
}
async function claim(guild, member, cle) {
  const { i, out } = fake(guild, member, { channel: channelByKey(guild, 'gacha'), over: { update: async (p) => rolls.get(cle)?.edit(p).catch(() => {}) } });
  await gacha.buttons.gacha(i, ['claim', cle]);
  return { r: out.r, said: out.said };
}

/** Renvoie { r } si c'est joué, ou { refus: 'pourquoi' }. */
async function play(guild, member, what, body = {}) {
  if (!backup.isLive()) return { refus: 'Le bot redémarre. Réessaie dans 2 à 3 minutes.' };
  if (alts.mainOf(guild.id, member.id)) return { refus: 'Ce compte est déclaré comme double compte : il ne peut pas jouer.' };
  if (busy.get(member.id) > Date.now()) return { refus: 'Doucement, une chose à la fois.' };
  busy.set(member.id, Date.now() + 30_000);
  try {
    let res;
    if (what === 'claim') res = await claim(guild, member, String(body.cle || ''));
    else if (what === 'roll') res = await roll(guild, member);
    else if (GAMES[what]) { const f = fake(guild, member); await CMDS[GAMES[what]].execute(f.i); res = { r: f.out.r, said: f.out.said }; } else return { refus: 'Jeu inconnu.' };
    return res.r ? { r: res.r, coins: db.user(guild.id, member.id).coins } : { refus: plain(res.said) || 'Ça n\'a pas marché. Réessaie.' };
  } finally { busy.delete(member.id); }
}
module.exports = { play };
