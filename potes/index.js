// Lancement autonome du bot (sur ton PC ou sur un hébergeur)
try { require('dotenv').config(); } catch {}
const http = require('http');
const bot = require('./bot');

const TOKEN = process.env.DISCORD_TOKEN || process.env.DISCORD_BOT_TOKEN;
if (!TOKEN) { console.error('❌ DISCORD_TOKEN manquant (voir .env.example)'); process.exit(1); }

process.on('unhandledRejection', (e) => console.error('[unhandled]', e));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(0));

// Petit serveur web pour que l'hébergeur sache que le bot est vivant
const PORT = process.env.PORT || 8080;
http.createServer((_, res) => { res.writeHead(200); res.end(bot.info().ready ? 'Bot en ligne ✅' : 'Démarrage…'); }).listen(PORT, () => console.log(`🌐 Health check sur le port ${PORT}`));

bot.start(TOKEN).catch((e) => { console.error('❌ Le bot n\'a pas pu démarrer :', e.message); process.exit(1); });
