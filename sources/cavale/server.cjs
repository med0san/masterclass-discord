/* Lance Cavale tout seul, sans le site : node server.cjs (réglages de test : CAVALE_VITESSE=20) */
const http = require('http'), jeu = require('../../cavale');
const s = http.createServer((q, r) => jeu.middleware('/cavale')(q, r, () => { r.writeHead(302, { Location: '/cavale/' }); r.end(); }));
jeu.attach(s, '/cavale'); s.listen(+(process.env.PORT || 8090), () => console.log('Cavale : http://localhost:' + (process.env.PORT || 8090) + '/cavale/'));
