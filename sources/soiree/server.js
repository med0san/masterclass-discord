/* Lance le jeu tout seul (sans le site) : node server.js */
const http = require('http');
const os = require('os');
const game = require('./relay');
const port = +(process.env.PORT || 8080);
const server = http.createServer((req, res) => {
  if (req.url === '/reseau') { // adresse à mettre dans le QR code quand on joue en local
    const ips = Object.values(os.networkInterfaces()).flat().filter(i => i.family === 'IPv4' && !i.internal).map(i => i.address);
    const best = ips.find(i => i.startsWith('192.168.')) || ips.find(i => i.startsWith('10.')) || ips[0] || null;
    res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ url: best ? `http://${best}:${port}` : null }));
  }
  if (!game.serve(req, res, '')) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('Page introuvable'); }
});
game.attach(server, '');
server.listen(port, () => console.log(`Minuit moins une : ouvre http://localhost:${port}/tv sur l'écran de télé`));
