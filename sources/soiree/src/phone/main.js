/* La manette : tout ce qui se passe sur le téléphone. */
import { COLORS } from '../shared/palette.js';
import { INKS, stroke } from '../shared/draw.js';
import { runMini } from './mini.js';
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#main'), top = $('#top'), app = $('#app');
const mem = { get(k) { try { return localStorage[k]; } catch (e) { return null; } }, set(k, v) { try { localStorage[k] = v; } catch (e) { } } };
const parts = location.pathname.split('/'), last = parts[parts.length - 1]; const BASE = location.pathname.replace(/\/[^/]*$/, '');
let code = (/^[A-Za-z]{4}$/.test(last) ? last : new URLSearchParams(location.search).get('c') || '').toUpperCase();
let secret = mem.get('rr_secret'); if (!secret || secret.length < 12) { secret = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); mem.set('rr_secret', secret); }
let ws, tries = 0, dead = false, me = { n: mem.get('rr_name') || '', c: 0 }, cur = null, ppl = [], paused = false, off = null, live = null, av = mem.get('rr_av') || null, sure = false;
const tx = d => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ t: 'm', d })); };
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
const over = (h, act) => { const o = $('#over'); o.innerHTML = h ? `<div>${h}</div>` : ''; o.className = h ? 'on' : ''; if (act) o.querySelector('button').onclick = act; };
const toast = t => { const e = $('#toast'); e.textContent = t; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => { e.className = ''; }, 2200); };

/* ---------- connexion ---------- */
function connect() {
  clearTimeout(connect.t); if (ws) { ws.onclose = null; try { ws.close(); } catch (e) { } }
  ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + BASE + '/ws'); let got = 0;
  ws.onopen = () => ws.send(JSON.stringify({ t: 'join', code, secret }));
  ws.onmessage = e => { const m = JSON.parse(e.data); got = Date.now(); live = got;
    if (m.t === 'ok') { tries = 0; dead = false; mem.set('rr_code', code); if (!/\/[A-Za-z]{4}$/.test(location.pathname)) history.replaceState(null, '', BASE + '/' + code); over(m.tv ? '' : '<h2>La télé est éteinte</h2><p>Dès qu’elle revient, la partie reprend.</p>'); }
    else if (m.t === 'tv') over(m.on ? '' : '<h2>La télé est déconnectée</h2><p>Dès qu’elle revient, la partie reprend.</p>');
    else if (m.t === 'err') { dead = true; codeScreen({ inconnu: 'Aucune partie avec ce code. Regarde bien la télé.', complet: 'La partie est complète.' }[m.why] || 'Impossible de rejoindre.'); }
    else if (m.t === 'fin') { dead = true; over({ ailleurs: '<h2>Ouvert ailleurs</h2><p>Tu joues dans un autre onglet.</p><button type="button">Revenir ici</button>', exclu: '<h2>Tu as été retiré de la partie</h2><button type="button">Revenir</button>', vide: '<h2>La partie est finie</h2><button type="button">Rejoindre une autre partie</button>' }[m.why] || '<h2>Partie terminée</h2><button type="button">Rejoindre</button>', () => { over(''); dead = false; if (m.why === 'vide') codeScreen(); else connect(); }); }
    else if (m.t === 'd') recv(m.d); };
  ws.onclose = () => { if (dead) return; if (!off) off = setTimeout(() => over('<h2>Reconnexion…</h2><p>Garde cette page ouverte.</p>'), 1200); connect.t = setTimeout(connect, Math.min(3000, 250 * 2 ** tries++)); };
  clearTimeout(off); off = null;
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && code && !dead) { wake(); if (!ws || ws.readyState > 1) connect(); else ws.send(JSON.stringify({ t: 'ping' })); const t = live; setTimeout(() => { if (!document.hidden && !dead && live === t) connect(); }, 2500); } });
const wake = () => { try { navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => { }); } catch (e) { } };

function recv(d) {
  if (d.k === 'ui') { me = d.me; cur = d.d; if (d.d.left != null) cur.endAt = Date.now() + d.d.left * 1000; sure = true; show(); }
  else if (d.k === 'who') { me.c = d.color; if (sure && me.n) hi(); else profile(); }
  else if (d.k === 'flush') { if (cur && cur.n === d.n && flushFn) flushFn(); }
  else if (d.k === 'ppl') ppl = d.l;
  else if (d.k === 'buzz') buzz(d.ms); else if (d.k === 'toast') toast(d.txt);
  else if (d.k === 'hit') { buzz([40, 40, 80]); const e = document.createElement('div'); e.className = 'hit ' + d.e; e.innerHTML = `<b>${esc(d.by)}</b>`; document.body.append(e); setTimeout(() => e.remove(), 1100); }
  else if (d.k === 'pause') { paused = d.on; if (d.on) over('<h2>Pause</h2>'); else over(''); }
}
const hi = () => tx({ k: 'hi', name: me.n, av });

/* ---------- entrée ---------- */
function theme(c) { const q = COLORS[c] || COLORS[0]; document.documentElement.style.setProperty('--c', q.c); document.documentElement.style.setProperty('--i', q.i); $('meta[name=theme-color]').content = q.c; }
function codeScreen(msg = '') { cur = null; theme(3); top.innerHTML = ''; main.className = 'code'; main.innerHTML = `<h1>Raclette<br>Royale</h1><form><label for="c">Le code affiché sur la télé</label><input id="c" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" value="${esc(msg ? '' : code)}"><p class="err">${esc(msg)}</p><button>Rejoindre</button></form><p class="mini">Tu es sur le PC de la télé ? <a href="${BASE}/tv">Ouvrir l’écran de télé</a></p>`; const i = $('#c'); i.oninput = () => { i.value = i.value.replace(/[^a-z]/gi, '').toUpperCase(); }; $('form').onsubmit = e => { e.preventDefault(); if (i.value.length !== 4) return; code = i.value; dead = false; connect(); wake(); }; }
function profile() {
  theme(me.c); top.innerHTML = ''; main.className = 'prof'; main.innerHTML = `<h1>Ta tête</h1><div class="tete" id="t"></div><div class="two"><label class="btn"><input type="file" accept="image/*" capture="user" id="f">Photo</label><button type="button" class="alt" id="d">Dessiner</button></div><label for="n">Ton prénom</label><input id="n" maxlength="12" autocomplete="off" value="${esc(me.n)}" placeholder="12 lettres maximum"><button type="button" id="ok">À table !</button><p class="mini">Ta photo sert seulement pendant la partie. Le serveur ne la garde pas.</p>`;
  const draw = () => { $('#t').innerHTML = av ? `<img src="${av}" alt="Ta tête">` : '<span>?</span>'; }; draw();
  $('#f').onchange = e => { const f = e.target.files[0]; if (f) crop(f, u => { profile(); av = u || av; mem.set('rr_av', av || ''); profile(); }); }; $('#d').onclick = () => { me.n = $('#n').value; faceDraw(u => { if (u) { av = u; mem.set('rr_av', av); } profile(); }); };
  $('#n').oninput = e => { me.n = e.target.value; }; $('#ok').onclick = () => { me.n = $('#n').value.trim(); if (!me.n) { $('#n').focus(); toast('Écris ton prénom'); return; } mem.set('rr_name', me.n); sure = true; wake(); hi(); main.innerHTML = '<p class="big">Tu tombes sur la table…</p>'; };
}
function crop(file, done) { // cadrer son visage : glisser et zoomer
  const url = URL.createObjectURL(file), im = new Image(); im.onerror = () => { toast('Photo illisible, essaie une autre'); done(null); };
  im.onload = () => { main.className = 'prof'; main.innerHTML = '<h1>Place ton visage dans le rond</h1><canvas id="k" width="512" height="512" class="tete"></canvas><label for="z">Zoom</label><input type="range" id="z" min="1" max="4" step=".01" value="1.25"><div class="two"><button type="button" class="alt" id="no">Annuler</button><button type="button" id="ok">C’est bon</button></div>';
    const c = $('#k'), x = c.getContext('2d'), b = Math.max(512 / im.naturalWidth, 512 / im.naturalHeight); let z = 1.25, ox = 0, oy = im.naturalHeight > im.naturalWidth ? 40 : 0; const P = new Map(); let pd = 0;
    const r = () => { const w = im.naturalWidth * b * z, h = im.naturalHeight * b * z; ox = Math.max(-(w - 512) / 2, Math.min((w - 512) / 2, ox)); oy = Math.max(-(h - 512) / 2, Math.min((h - 512) / 2, oy)); x.drawImage(im, 256 - w / 2 + ox, 256 - h / 2 + oy, w, h); }; r();
    $('#z').oninput = e => { z = +e.target.value; r(); }; c.onpointerdown = e => { c.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); pd = 0; }; c.onpointermove = e => { const o = P.get(e.pointerId); if (!o) return; const k = 512 / c.clientWidth; if (P.size === 1) { ox += (e.clientX - o[0]) * k; oy += (e.clientY - o[1]) * k; } P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 2) { const [a, q] = [...P.values()], d = Math.hypot(a[0] - q[0], a[1] - q[1]); if (pd) { z = Math.max(1, Math.min(4, z * d / pd)); $('#z').value = z; } pd = d; } r(); }; c.onpointerup = c.onpointercancel = e => { P.delete(e.pointerId); pd = 0; };
    $('#no').onclick = () => done(null); $('#ok').onclick = () => { const o = document.createElement('canvas'); o.width = o.height = 256; o.getContext('2d').drawImage(c, 0, 0, 256, 256); URL.revokeObjectURL(url); done(o.toDataURL('image/jpeg', .82)); }; }; im.src = url;
}
function faceDraw(done) { main.className = 'draw'; main.innerHTML = '<h2>Dessine ta tête</h2>'; const s = board(main, { bg: '#FFE3C2', done: () => { const o = document.createElement('canvas'); o.width = o.height = 256; const x = o.getContext('2d'); x.fillStyle = '#FFE3C2'; x.fillRect(0, 0, 256, 256); s.data().s.forEach(q => stroke(x, q, 256 / 300)); done(o.toDataURL('image/jpeg', .85)); } }); }

/* ---------- planche à dessin ---------- */
function board(par, { bg = '#fff', fat = 0, done, change, blind = false } = {}) {
  const w = document.createElement('div'); w.className = 'board'; w.innerHTML = `<canvas width="600" height="600"></canvas><div class="inks">${INKS.map((c, i) => `<button type="button" style="--k:${c}" data-c="${i}" aria-label="Couleur ${i + 1}"></button>`).join('')}</div><div class="tools"><button type="button" class="alt" data-b>Pinceau</button><button type="button" class="alt" data-u>Annuler</button><button type="button" data-ok>J’ai fini</button></div>`; par.append(w);
  const c = $('canvas', w), x = c.getContext('2d'), S = []; let ink = 0, big = 0, s = null; const B = [5, 14, 30], redo = () => { x.fillStyle = bg; x.fillRect(0, 0, 600, 600); if (blind) { x.fillStyle = '#0002'; x.font = '800 44px sans-serif'; x.textAlign = 'center'; x.fillText('Tu ne vois rien, c’est normal', 300, 310, 540); return; } S.forEach(q => stroke(x, q, 2)); }; redo(); const pickInk = i => { ink = i; w.querySelectorAll('[data-c]').forEach((e, k) => e.classList.toggle('on', k === i)); }; pickInk(0);
  const flip = () => app.classList.contains('envers'); const at = e => { const r = c.getBoundingClientRect(); let a = (e.clientX - r.left) / r.width * 300, b = (e.clientY - r.top) / r.height * 300; if (flip()) { a = 300 - a; b = 300 - b; } return [Math.round(a), Math.round(b)]; };
  c.onpointerdown = e => { if (s) return; e.preventDefault(); c.setPointerCapture(e.pointerId); const p = at(e); s = { c: ink, b: fat || B[big], p: [...p], id: e.pointerId }; S.push(s); if (!blind) stroke(x, s, 2); }; c.onpointermove = e => { if (!s || s.id !== e.pointerId) return; const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; for (const q of evs.length ? evs : [e]) { const p = at(q), n = s.p.length; if (Math.hypot(p[0] - s.p[n - 2], p[1] - s.p[n - 1]) > 2.4) s.p.push(...p); } redoLast(); }; const redoLast = () => { if (blind) return; const p = s.p, n = p.length; if (n < 4) return; stroke(x, { ...s, p: p.slice(Math.max(0, n - 10)) }, 2); }; c.onpointerup = c.onpointercancel = e => { if (!s || s.id !== e.pointerId) return; delete s.id; s = null; redo(); change && change(); };
  w.onclick = e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.c) pickInk(+t.dataset.c); else if ('b' in t.dataset) { big = (big + 1) % 3; t.textContent = ['Pinceau', 'Gros pinceau', 'Énorme'][big]; } else if ('u' in t.dataset) { S.pop(); redo(); change && change(); } else if ('ok' in t.dataset) done(); };
  return { data: () => ({ s: S.map(q => ({ c: q.c, b: q.b, p: q.p })) }) };
}

/* ---------- écrans de jeu ---------- */
let flushFn = null, clean = [], sent = 0;
const act = v => { const n = cur.n; if (sent === n) return; sent = n; tx({ k: 'a', n, v }); buzz(18); };
function show() {
  clean.forEach(f => f()); clean = []; flushFn = null; theme(me.c); const d = cur; document.body.dataset.s = d.s;
  app.className = me.cur && d.n != null || (me.cur && d.s === 'pad') ? me.cur : ''; top.innerHTML = `<b>${esc(me.n)}</b>${d.endAt ? '<span id="tm"></span>' : ''}<span class="sc">${me.ph === 'lobby' ? '' : `${me.s} pts`}</span>${me.vip && me.ph !== 'lobby' ? '<button type="button" id="vip" aria-label="Menu du meneur">Meneur</button>' : ''}`;
  if (me.vip && $('#vip')) $('#vip').onclick = vipMenu;
  if (d.endAt) { const t = setInterval(() => { const l = Math.max(0, Math.ceil((d.endAt - Date.now()) / 1000)), e = $('#tm'); if (paused) d.endAt += 200; if (e) { e.textContent = l + ' s'; e.className = l <= 5 ? 'vite' : ''; } }, 200); clean.push(() => clearInterval(t)); }
  main.className = d.s; main.innerHTML = ''; main.scrollTop = 0; (SC[d.s] || SC.wait)(d); if (me.cur) curse(me.cur, d);
}
function vipMenu() { over(`<h2>Meneur de jeu</h2><button type="button" data-a="skip">Passer cette étape</button><button type="button" class="alt" data-a="pause">Mettre en pause</button><button type="button" class="alt" data-a="stop">Finir après cette épreuve</button><button type="button" class="alt" data-a="">Fermer</button>`); $('#over').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#over').onclick = null; over(''); if (!b.dataset.a) return; tx({ k: 'vip', a: b.dataset.a }); if (b.dataset.a === 'pause') setTimeout(() => { over('<h2>Pause</h2><button type="button">Reprendre</button>', () => tx({ k: 'vip', a: 'pause' })); }, 250); }; }
function curse(k, d) {
  if (k === 'savon') { const t = setInterval(() => main.querySelectorAll('button,.zone b').forEach(b => { b.style.transition = 'transform .35s'; b.style.transform = `translate(${(Math.random() - .5) * 34}%,${(Math.random() - .5) * 50}%)`; }), 850); clean.push(() => clearInterval(t)); }
  if (k === 'brume' && (d.n != null || d.s === 'pad')) { const t = setInterval(() => { main.style.filter = 'blur(9px)'; setTimeout(() => { main.style.filter = ''; }, 1500); }, 3300); clean.push(() => { clearInterval(t); main.style.filter = ''; }); }
}
const SC = {
  wait(d) {
    main.innerHTML = `<div class="mid"><h2>${esc(d.title)}</h2>${d.sub ? `<p>${esc(d.sub)}</p>` : ''}</div>${d.react ? `<div class="react"><div class="emo">${['😂', '👏', '😱', '🔥', '❤️', '💀'].map(e => `<button type="button" data-e="${e}">${e}</button>`).join('')}</div><div class="jet"><button type="button" data-j="tomate">Lancer une tomate</button><button type="button" data-j="cornichon">Lancer un cornichon</button></div></div>` : ''}`; let arme = null;
    main.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.e) { tx({ k: 're', e: { k: 'emo', v: b.dataset.e } }); buzz(12); } else if (b.dataset.j) { arme = b.dataset.j; const j = $('.react'); j.innerHTML = `<p>Sur qui ?</p><div class="grid">${ppl.filter(p => p.n !== me.n).map(p => `<button type="button" data-t="${p.id}" style="--c:${COLORS[p.c].c};--i:${COLORS[p.c].i}">${esc(p.n)}</button>`).join('')}</div><button type="button" class="alt" data-x>Retour</button>`; } else if (b.dataset.t) { tx({ k: 're', e: { k: arme, to: b.dataset.t } }); buzz(20); } else if ('x' in b.dataset) SC.wait(d); };
  },
  lobby(d) {
    const need = d.min - d.n; main.innerHTML = `<h2>Bienvenue à table</h2><p>${need > 0 ? `Encore ${need} personne${need > 1 ? 's' : ''} pour commencer.` : `${d.n} joueurs. ${me.vip ? 'C’est toi qui lances.' : 'Ça va commencer.'}`}</p>${me.vip ? `<button type="button" id="go" ${need > 0 ? 'disabled' : ''}>Lancer la partie</button><details ${lob.open ? 'open' : ''}><summary>${d.nb} épreuves choisies sur ${d.tout}</summary><p class="mini">Mélanger au hasard, les jamais jouées d’abord :</p><div class="trio">${[5, 8, 12].map(n => `<button type="button" class="alt" data-m="${n}">${n}</button>`).join('')}</div>${d.prog.map(f => `<h3>${esc(f.n)}</h3><div class="prog">${f.l.map(g => `<label><input type="checkbox" data-g="${g.id}" ${g.on ? 'checked' : ''}>${esc(g.n)}${g.neuf ? ' <em>nouveau</em>' : ''}</label>`).join('')}</div>`).join('')}<button type="button" class="alt" id="bot">Ajouter un robot</button></details>` : ''}<section><h3>Ton dossier secret</h3><p>Réponds en attendant. Les autres devront deviner que c’est toi.</p>${d.qs.map(q => `<label for="${q.id}">${esc(q.q)}</label><input id="${q.id}" data-q="${q.id}" maxlength="80" autocomplete="off" placeholder="${esc(q.ph || '')}" value="${esc(lob.v[q.id] != null ? lob.v[q.id] : d.dos[q.id] || '')}">`).join('')}</section><button type="button" class="alt" id="ed">Changer ma tête ou mon prénom</button>`;
    if (lob.f) { const e = document.getElementById(lob.f); if (e) { e.focus(); try { e.setSelectionRange(lob.c, lob.c); } catch (_) { } } } main.scrollTop = lob.y || 0; main.onscroll = () => { lob.y = main.scrollTop; };
    main.querySelectorAll('[data-q]').forEach(i => { i.oninput = () => { lob.v[i.dataset.q] = i.value; lob.f = i.id; lob.c = i.selectionStart; clearTimeout(lob.t); lob.t = setTimeout(() => { tx({ k: 'dos', v: lob.v }); }, 700); }; i.onblur = () => { lob.f = null; tx({ k: 'dos', v: lob.v }); }; });
    main.onclick = e => { const b = e.target; if (b.id === 'go') tx({ k: 'vip', a: 'start' }); if (b.id === 'bot') tx({ k: 'vip', a: 'bot' }); if (b.id === 'ed') profile(); if (b.dataset.m) tx({ k: 'vip', a: 'melange', v: +b.dataset.m }); }; const dt = $('details'); if (dt) dt.ontoggle = () => { lob.open = dt.open; }; main.querySelectorAll('[data-g]').forEach(i => { i.onchange = () => tx({ k: 'vip', a: 'prog', v: i.dataset.g }); });
  },
  text(d) {
    let i = 0; const v = d.items.map(() => ''), n = d.items.length; const send = () => act(v); flushFn = send; let t; const step = () => {
      main.innerHTML = `${n > 1 ? `<p>${i + 1} sur ${n}</p>` : ''}<h2>${esc(d.items[i].q).replace(/_+/g, '<u></u>')}</h2><textarea rows="2" maxlength="${d.max || 80}" enterkeyhint="${i < n - 1 ? 'next' : 'send'}" placeholder="${esc(d.items[i].ph || '')}"></textarea><button type="button">${i < n - 1 ? 'Suivante' : 'Envoyer'}</button>`; const a = $('textarea'); a.focus({ preventScroll: true }); let prev = '';
      a.oninput = () => { if (me.cur === 'clavier' && a.value.length > prev.length && Math.random() < 1 / 6) { const p = a.selectionStart; if (/[a-zà-ü]/i.test(a.value[p - 1] || '')) { a.value = a.value.slice(0, p - 1) + 'azertyuiopqsdfghjklmwxcvbn'[Math.random() * 26 | 0] + a.value.slice(p); a.setSelectionRange(p, p); } } prev = a.value; v[i] = a.value; clearTimeout(t); t = setTimeout(() => tx({ k: 'dr', n: d.n, v }), 500); };
      const nx = () => { if (!a.value.trim()) { toast('Écris quelque chose'); a.focus(); return; } if (++i < n) step(); else send(); }; a.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); nx(); } }; $('button', main).onclick = nx; if (me.cur) curse(me.cur, { s: 'x' }); }; step(); clean.push(() => clearTimeout(t));
  },
  choice(d) {
    main.innerHTML = `<h2>${esc(d.title || '')}</h2>${d.sub ? `<p>${esc(d.sub)}</p>` : ''}<div class="grid ${d.cols === 1 ? 'one' : d.cols === 4 ? 'four' : ''}">${d.opts.map((o, i) => `<button type="button" data-i="${i}" ${o.dis ? 'disabled' : ''} ${o.c != null ? `style="--c:${COLORS[o.c].c};--i:${COLORS[o.c].i}" class="col"` : ''}>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</button>`).join('')}</div>`;
    main.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; act(d.opts[+b.dataset.i].v); };
  },
  draw(d) { main.innerHTML = `<h2 class="${d.bad ? 'bad' : ''}">${esc(d.title)}</h2><p>${esc(d.sub || '')}</p>`; let t; const s = board(main, { blind: d.blind, fat: me.cur === 'pinceau' ? 38 : 0, done: () => act(s.data()), change: () => { clearTimeout(t); t = setTimeout(() => tx({ k: 'dr', n: d.n, v: s.data() }), 900); } }); flushFn = () => act(s.data()); clean.push(() => clearTimeout(t)); },
  pad(d) {
    const K = d.kind, inv = me.cur === 'miroir' ? -1 : 1; let st = { x: 0, y: 0, h: false }, lastS = '', lastT = 0, tm; const push = f => { const n = Date.now(), s = JSON.stringify(st); if (s === lastS && !f) return; clearTimeout(tm); if (n - lastT < 45 && !f) { tm = setTimeout(push, 46); return; } lastT = n; lastS = s; tx({ k: 'x', ...st }); }; clean.push(() => { clearTimeout(tm); }); const keep = setInterval(() => push(true), 700); clean.push(() => clearInterval(keep));
    const tap = (el, id) => { el.onpointerdown = e => { e.preventDefault(); el.classList.add('on'); buzz(14); tx({ k: 'x', tap: id }); }; el.onpointerup = el.onpointercancel = el.onpointerleave = () => el.classList.remove('on'); };
    if (K === 'stick') { main.innerHTML = `<p>${esc(d.title)}</p><div class="pad"><div class="zone" id="z"><b class="base"><i></i></b></div><div class="bts"><button type="button" id="b1">${esc(d.b1)}</button>${d.b2 ? `<button type="button" id="b2">${esc(d.b2)}</button>` : ''}</div></div>`; tap($('#b1'), d.t1 || 1); if (d.b2) tap($('#b2'), 2); else $('.bts').classList.add('un'); const z = $('#z'), b = $('.base'), k = $('.base i'); let id = null, cx = 0, cy = 0; const R = 58; z.onpointerdown = e => { if (id != null) return; e.preventDefault(); id = e.pointerId; z.setPointerCapture(id); const r = b.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; if (Math.hypot(e.clientX - cx, e.clientY - cy) > 95) { cx = e.clientX; cy = e.clientY; } mv(e); }; const mv = e => { if (e.pointerId !== id) return; let dx = (e.clientX - cx) / R, dy = (e.clientY - cy) / R; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; } const f = app.classList.contains('envers') ? -1 : 1; k.style.transform = `translate(${dx * R * f}px,${dy * R * f}px)`; st.x = +(dx * inv).toFixed(2); st.y = +(dy * inv).toFixed(2); push(); }; z.onpointermove = mv; z.onpointerup = z.onpointercancel = e => { if (e.pointerId !== id) return; id = null; k.style.transform = ''; st.x = st.y = 0; push(true); }; }
    else if (K === 'run') { main.innerHTML = `<p>${esc(d.title)}</p><div class="pad run"><button type="button" id="h">${esc(d.b1)}</button><button type="button" id="b2" ${d.b2off ? 'disabled' : ''}>${esc(d.b2)}</button></div>`; tap($('#b2'), 2); const h = $('#h'); h.onpointerdown = e => { e.preventDefault(); h.setPointerCapture(e.pointerId); h.classList.add('on'); st.h = true; buzz(10); push(true); }; h.onpointerup = h.onpointercancel = () => { h.classList.remove('on'); st.h = false; push(true); }; if (SC.held) { /* le bouton était tenu : on repart de zéro */ } push(true); }
    else if (K === 'turn') { main.innerHTML = '<div class="pad turn"><button type="button" id="l">Gauche</button><button type="button" id="r">Droite</button></div>'; const on = { l: 0, r: 0 }; for (const s of ['l', 'r']) { const e = $('#' + s); e.onpointerdown = q => { q.preventDefault(); on[s] = 1; e.classList.add('on'); st.x = (on.r - on.l) * inv; buzz(8); push(true); }; e.onpointerup = e.onpointercancel = e.onpointerleave = () => { on[s] = 0; e.classList.remove('on'); st.x = (on.r - on.l) * inv; push(true); }; } }
    else if (K === 'aim') { main.innerHTML = `<p>${esc(d.title)}</p><div class="terrain" id="t"><i></i></div><p class="mini">Le haut du rectangle, c’est le fond de la table.</p>`; const t = $('#t'), m = $('i', t); let ok = 0; t.onpointerdown = e => { e.preventDefault(); const n = Date.now(); if (n < ok) return; ok = n + (d.cd || 900); const r = t.getBoundingClientRect(), f = app.classList.contains('envers'); let x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; m.style.left = (f ? 1 - x : x) * 100 + '%'; m.style.top = (f ? 1 - y : y) * 100 + '%'; m.className = ''; void m.offsetWidth; m.className = 'on'; if (inv < 0) { x = 1 - x; y = 1 - y; } tx({ k: 'x', ax: +x.toFixed(3), ay: +y.toFixed(3), tap: 3 }); buzz(15); }; }
    else { main.innerHTML = `<p>${esc(d.title)}</p><div class="pad tap"><button type="button" id="b1">${esc(d.b1)}</button></div>`; tap($('#b1'), 1); }
  },
  mg(d) { const m = runMini(main, d, { tx, act, buzz, flip: () => app.classList.contains('envers') }); flushFn = m.flush; clean.push(m.stop); },
  end(d) { main.innerHTML = `<h2>La Gazette</h2><img src="${d.img}" alt="La une de la Gazette de la raclette"><a class="btn" download="Gazette de la raclette.jpg" href="${d.img}">Télécharger l’image</a><p class="mini">Sur iPhone, reste appuyé sur l’image puis « Enregistrer dans Photos ».</p>${me.vip ? '<button type="button" id="re">Rejouer</button>' : ''}`; const r = $('#re'); if (r) r.onclick = () => tx({ k: 'vip', a: 'start' }); }
};
const lob = { v: {}, open: false };
document.addEventListener('contextmenu', e => { if (e.target.tagName !== 'IMG') e.preventDefault(); }); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
theme(3); if (code) { main.innerHTML = '<p class="big">Connexion…</p>'; connect(); } else codeScreen();
document.addEventListener('pointerdown', wake, { once: true });
window.__ph = { get cur() { return cur; }, get me() { return me; }, tx, act };
