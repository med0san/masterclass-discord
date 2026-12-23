/* Liaison de la télé avec les téléphones, par le serveur. Se reconnecte toute seule. */
const BASE = location.pathname.replace(/\/(tv|tele|tv\.html)\/?$/, '').replace(/\/$/, '');
export const net = { on: false, code: null, key: null, h: {}, base: BASE,
  start(h) { this.h = h; try { const s = JSON.parse(sessionStorage.rr_room || 'null'); if (s) { this.code = s.code; this.key = s.key; } } catch (e) { } this.open(); },
  open() {
    const ws = this.ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + BASE + '/ws');
    ws.onopen = () => { this.tries = 0; ws.send(JSON.stringify({ t: 'host', code: this.code, key: this.key })); };
    ws.onmessage = e => { const m = JSON.parse(e.data);
      if (m.t === 'room') { const neuf = this.code !== m.code; this.on = true; this.code = m.code; this.key = m.key; try { sessionStorage.rr_room = JSON.stringify({ code: m.code, key: m.key }); } catch (e) { } this.h.room(m, neuf); }
      else if (m.t === 'in') this.h.in(m.id, m.back); else if (m.t === 'out') this.h.out(m.id); else if (m.t === 'm') this.h.msg(m.id, m.d); else if (m.t === 'fin') { this.dead = true; this.h.dead && this.h.dead(m.why); } else if (m.t === 'err') this.h.err && this.h.err(m.why); };
    ws.onclose = () => { this.on = false; if (this.dead) return; this.h.off && this.h.off(); setTimeout(() => this.open(), Math.min(4000, 400 * 2 ** (this.tries = (this.tries || 0) + 1))); };
  },
  send(to, d) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify({ t: 's', to, d })); },
  kick(id) { if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify({ t: 'kick', id })); }
};
export const joinUrl = async () => { try { if (/^(localhost|127\.)/.test(location.hostname)) { const r = await (await fetch('/reseau')).json(); if (r.url) return r.url + BASE + '/'; } } catch (e) { } return location.origin + BASE + '/'; };
