/* npm run verifier : vérifie que tout est bien réglé (token, clé secrète, serveur, bot). */
require("./lib/env");
const API = "https://discord.com/api/v10";
const env = k => (process.env[k] || "").trim();
const ok = m => console.log("  ✅ " + m), ko = m => console.log("  ❌ " + m), info = m => console.log("  ℹ️  " + m);
const H = { "User-Agent": "MasterclassBot (https://discord.com, 1.0)" };

(async () => {
  console.log("\nVérification de la configuration Masterclass…\n");
  const id = env("DISCORD_CLIENT_ID"), sec = env("DISCORD_CLIENT_SECRET"), tok = env("DISCORD_BOT_TOKEN");
  let gid = env("DISCORD_GUILD_ID"), bad = 0;

  const me = await fetch(API + "/users/@me", { headers: { ...H, Authorization: "Bot " + tok } });
  if (me.ok) { const u = await me.json(); ok(`Token du bot valide : ${u.username}`); if (u.id !== id) { ko("Le token n'appartient pas à l'application " + id); bad++; } }
  else { ko("Token du bot refusé : réinitialise-le dans le portail (Bot → Réinitialiser le token) et colle-le dans .env"); bad++; }

  const t = await fetch(API + "/oauth2/token", { method: "POST", headers: { ...H, "Content-Type": "application/x-www-form-urlencoded", Authorization: "Basic " + Buffer.from(id + ":" + sec).toString("base64") }, body: new URLSearchParams({ grant_type: "client_credentials", scope: "identify" }) });
  if (t.ok) ok("Clé secrète OAuth2 valide"); else { ko("Clé secrète refusée : OAuth2 → Réinitialiser la clé secrète, puis colle-la dans .env"); bad++; }

  if (!gid && env("DISCORD_INVITE")) {
    const code = env("DISCORD_INVITE").split("/").pop();
    const r = await fetch(API + "/invites/" + code, { headers: H }); if (r.ok) gid = (await r.json()).guild.id;
  }
  if (!gid) { ko("Serveur Discord inconnu : mets DISCORD_INVITE ou DISCORD_GUILD_ID dans .env"); bad++; }
  else {
    const g = await fetch(API + "/guilds/" + gid, { headers: { ...H, Authorization: "Bot " + tok } });
    if (g.ok) {
      const G = await g.json(); ok(`Le bot est bien sur le serveur « ${G.name} »`);
      const m = await (await fetch(`${API}/guilds/${gid}/members/${id}`, { headers: { ...H, Authorization: "Bot " + tok } })).json();
      const roles = G.roles, mine = roles.filter(r => m.roles.includes(r.id));
      const perms = mine.reduce((a, r) => a | BigInt(r.permissions), BigInt(roles.find(r => r.id === gid).permissions));
      const has = b => (perms & 8n) === 8n || (perms & b) === b;
      if (has(1n)) ok("Permission « Créer une invitation » (nécessaire pour faire rejoindre les élèves)"); else { ko("Il manque la permission « Créer une invitation » au bot"); bad++; }
      if (has(268435456n)) ok("Permission « Gérer les rôles »"); else { ko("Il manque la permission « Gérer les rôles » au bot"); bad++; }
      if ((perms & 8n) === 8n) info("Le bot a la permission Administrateur : ça marche, mais ce n'est pas nécessaire.");
      const top = Math.max(0, ...mine.map(r => r.position));
      const ours = roles.filter(r => /Élève Masterclass|Débutant|Apprenti|Initié|Confirmé|Expert|Maître|Légende/.test(r.name));
      if (ours.some(r => r.position >= top)) { ko("Le rôle du bot doit être AU-DESSUS des rôles de niveau : Paramètres du serveur → Rôles → glisse le rôle du bot tout en haut"); bad++; }
      else if (ours.length) ok("Ordre des rôles correct");
    } else {
      ko("Le bot n'est pas encore sur ton serveur. Ouvre ce lien et ajoute-le :");
      console.log(`     https://discord.com/oauth2/authorize?client_id=${id}&permissions=268520449&scope=bot%20applications.commands&guild_id=${gid}&disable_guild_select=true`);
      bad++;
    }
  }
  const url = (env("PUBLIC_URL") || "http://localhost:" + (env("PORT") || 3000)).replace(/\/+$/, "");
  info("Dans le portail Discord → OAuth2 → Redirects, il faut cette adresse EXACTE :");
  console.log("     " + url + "/auth/callback");
  console.log(bad ? `\n${bad} problème(s) à corriger.\n` : "\nTout est bon ! Lance le site avec : npm start\n");
})().catch(e => { console.error("Erreur :", e.message); process.exit(1); });
