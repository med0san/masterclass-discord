/* Minuit moins une : salons (relais entre la télé et les téléphones) + fichiers du jeu.
   Le jeu tourne sur la télé ; ce serveur ne fait que transmettre et ne garde aucune photo ni réponse. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PUB = path.join(__dirname, 'public');
const LETTERS = 'ABCDEFGHJKLMNPRSTUVWXYZ';
const BAD = /^(PUTE|FION|CACA|PIPI|NAZI|BITE|SEXE|PEDE|NEGR|CULS|KKK.|MORT|VIOL|SALE)$/;
const MAX_ROOMS = 300, MAX_PHONES = 14, ROOM_TTL = 45 * 60e3;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml', '.bin': 'application/octet-stream', '.webmanifest': 'application/manifest+json' };

const rooms = new Map();
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };

function newCode() {
  for (;;) {
    let c = ''; for (let i = 0; i < 4; i++) c += LETTERS[crypto.randomInt(LETTERS.length)];
    if (!rooms.has(c) && !BAD.test(c)) return c;
  }
}
function closeRoom(r, why) {
  clearTimeout(r.timer); rooms.delete(r.code);
  for (const p of r.phones.values()) { send(p.ws, { t: 'fin', why }); if (p.ws) p.ws.close(); }
  if (r.tv) r.tv.close();
}
function armTimer(r) { clearTimeout(r.timer); r.timer = setTimeout(() => closeRoom(r, 'vide'), ROOM_TTL); if (r.timer.unref) r.timer.unref(); }

function onSocket(ws, ip) {
  let role = null, room = null, me = null, budget = 90, bytes = 1.5e6, last = Date.now();
  ws.alive = true; ws.on('pong', () => { ws.alive = true; });
  const bye = setTimeout(() => { if (!role) ws.close(); }, 15000);

  ws.on('message', (raw, bin) => {
    if (bin) return;
    const now = Date.now(), dt = (now - last) / 1000; last = now;
    if (role !== 'tv') { // anti-abus : un téléphone ne peut pas noyer la télé
      budget = Math.min(90, budget + dt * 45); bytes = Math.min(1.5e6, bytes + dt * 40000);
      budget--; bytes -= raw.length; if (budget < 0 || bytes < 0) return;
    }
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'ping') return send(ws, { t: 'pong', at: m.at });

    if (!role) {
      if (m.t === 'host') {
        let r = typeof m.code === 'string' && rooms.get(m.code);
        if (r && r.key === m.key) { if (r.tv && r.tv !== ws) { send(r.tv, { t: 'fin', why: 'ailleurs' }); r.tv.close(); } }
        else {
          if (rooms.size >= MAX_ROOMS) return send(ws, { t: 'err', why: 'plein' });
          const again = typeof m.code === 'string' && /^[A-Z]{4}$/.test(m.code) && !rooms.has(m.code) && /^[0-9a-f]{24}$/.test(m.key || ''); // la télé revient après un redémarrage du serveur
          r = { code: again ? m.code : newCode(), key: again ? m.key : crypto.randomBytes(12).toString('hex'), tv: null, phones: new Map(), seq: 0, timer: null };
          rooms.set(r.code, r);
        }
        role = 'tv'; room = r; r.tv = ws; clearTimeout(r.timer);
        send(ws, { t: 'room', code: r.code, key: r.key, on: [...r.phones].filter(([, p]) => p.ws).map(([id]) => id) });
        for (const p of r.phones.values()) send(p.ws, { t: 'tv', on: true });
        return;
      }
      if (m.t === 'join') {
        const r = typeof m.code === 'string' && rooms.get(m.code.toUpperCase());
        if (!r) return send(ws, { t: 'err', why: 'inconnu' });
        const secret = String(m.secret || '').slice(0, 64); if (secret.length < 12) return send(ws, { t: 'err', why: 'secret' });
        let id = null; for (const [k, p] of r.phones) if (p.secret === secret) id = k;
        const back = !!id;
        if (!id) {
          if (r.phones.size >= MAX_PHONES) return send(ws, { t: 'err', why: 'complet' });
          id = 'p' + crypto.createHash('sha256').update(r.code + secret).digest('hex').slice(0, 10); r.phones.set(id, { secret, ws: null });
        }
        const p = r.phones.get(id); if (p.ws && p.ws !== ws) { const old = p.ws; p.ws = null; send(old, { t: 'fin', why: 'ailleurs' }); old.close(); }
        p.ws = ws; role = 'phone'; room = r; me = id;
        send(ws, { t: 'ok', id, code: r.code, tv: !!r.tv });
        send(r.tv, { t: 'in', id, back });
        return;
      }
      return;
    }
    if (role === 'tv') {
      if (m.t === 's') { // vers un, plusieurs ou tous les téléphones
        const out = JSON.stringify({ t: 'd', d: m.d });
        if (m.to == null) for (const p of room.phones.values()) send(p.ws, out);
        else for (const id of [].concat(m.to)) { const p = room.phones.get(id); if (p) send(p.ws, out); }
      } else if (m.t === 'kick') { const p = room.phones.get(m.id); if (p) { send(p.ws, { t: 'fin', why: 'exclu' }); room.phones.delete(m.id); if (p.ws) p.ws.close(); } }
      return;
    }
    if (m.t === 'm') send(room.tv, { t: 'm', id: me, d: m.d });
  });

  ws.on('close', () => {
    clearTimeout(bye); if (!room) return;
    if (role === 'tv' && room.tv === ws) { room.tv = null; for (const p of room.phones.values()) send(p.ws, { t: 'tv', on: false }); armTimer(room); }
    if (role === 'phone') { const p = room.phones.get(me); if (p && p.ws === ws) { p.ws = null; send(room.tv, { t: 'out', id: me }); } }
  });
  ws.on('error', () => {});
}

/** Fichiers du jeu. Renvoie true si la requête a été servie. */
function serve(req, res, base) {
  let u; try { u = decodeURIComponent((req.url || '/').split('?')[0]); } catch (e) { return false; }
  if (base && u === base) { res.writeHead(302, { Location: base + '/' }); res.end(); return true; }
  if (base && !u.startsWith(base + '/')) return false;
  let rel = u.slice((base || '').length).replace(/^\/+/, '');
  if (rel === 'tv' || rel === 'tele') rel = 'tv.html';
  else if (rel === '' || /^[A-Za-z]{4}$/.test(rel)) rel = 'index.html';
  const f = path.normalize(path.join(PUB, rel));
  if (!f.startsWith(PUB + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) return false;
  const ext = path.extname(f), h = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'same-origin',
    'Cache-Control': ext === '.woff2' ? 'public, max-age=604800' : 'no-cache' };
  const st = fs.statSync(f), tag = `"${st.size.toString(36)}-${Math.floor(st.mtimeMs).toString(36)}"`; h.ETag = tag;
  if (req.headers['if-none-match'] === tag) { res.writeHead(304, h); res.end(); return true; }
  let file = f;
  if (/\bgzip\b/.test(req.headers['accept-encoding'] || '') && fs.existsSync(f + '.gz')) { file = f + '.gz'; h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  h['Content-Length'] = fs.statSync(file).size;
  res.writeHead(200, h); if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
  return true;
}

/** Branche les salons sur un serveur HTTP existant, à l'adresse `${base}/ws`. */
function attach(server, base = '') {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 600 * 1024, perMessageDeflate: false });
  server.on('upgrade', (req, socket, head) => {
    if ((req.url || '').split('?')[0] !== base + '/ws') return; // une autre adresse : le tri final est dans server.js
    wss.handleUpgrade(req, socket, head, ws => onSocket(ws));
  });
  const beat = setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 20000);
  if (beat.unref) beat.unref();
  return { rooms: () => rooms.size };
}

/** Pour Express : app.use(minuit.middleware('/soiree')) */
const middleware = base => (req, res, next) => { if ((req.method === 'GET' || req.method === 'HEAD') && serve(req, res, base)) return; next(); };

module.exports = { attach, serve, middleware };
