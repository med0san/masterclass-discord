/* L'habillage 2D de la télé : panneaux, chrono, étiquettes sous les personnages. */
import { world } from './scene.js';
import { clock, esc } from './clock.js';
import { COLORS } from '../shared/palette.js';
import { sfx } from './audio.js';
const $ = s => document.querySelector(s);
export const av = (p, cls = '') => `<span class="av ${cls}" style="--c:${COLORS[p.color].c}">${p.av ? `<img src="${p.av}" alt="">` : `<b>${esc(p.name[0] || '?')}</b>`}</span>`;
export const chip = p => `<span class="chip" style="--c:${COLORS[p.color].c};--i:${COLORS[p.color].i}">${esc(p.name)}</span>`;
export const ui = {
  tags: new Map(), end: 0, last: 0,
  panel(html, cls = '') { const p = $('#panel'); p.className = 'on ' + cls; p.innerHTML = html; return p; },
  clear() { const p = $('#panel'); p.className = ''; p.innerHTML = ''; },
  $: s => $('#panel').querySelector(s), $$: s => [...$('#panel').querySelectorAll(s)],
  /** Texte qui rentre toujours dans sa boîte. */
  fit(el, max, min = 1.4) { if (!el) return; let s = max; el.style.fontSize = s + 'rem'; while (s > min && (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2)) { s -= .15; el.style.fontSize = s + 'rem'; } },
  timer(endAt, total) { this.end = endAt; this.total = total; this.last = 99; $('#timer').classList.toggle('on', !!endAt); },
  tag(p, { txt = null, st = '', hide = false } = {}) { let t = this.tags.get(p.id); if (!t) { const e = document.createElement('div'); e.className = 'tag'; e.innerHTML = '<i></i><span></span><em></em>'; e.style.setProperty('--c', COLORS[p.color].c); e.style.setProperty('--i', COLORS[p.color].i); $('#labels').append(e); t = { e, p }; this.tags.set(p.id, t); } t.e.querySelector('span').textContent = p.name; t.e.querySelector('em').textContent = txt == null ? '' : txt; t.e.dataset.st = st; t.hide = hide; return t; },
  untag(id) { const t = this.tags.get(id); if (t) { t.e.remove(); this.tags.delete(id); } },
  tagsMode(m) { this.tm = m; $('#labels').dataset.m = m; }, // 'pied', 'tete', 'non'
  /** Bulle éphémère au-dessus d'un personnage */
  bulle(id, txt, dur = 2.4) { const c = world.chars.get(id); if (!c) return; const e = document.createElement('div'); e.className = 'bulle'; e.textContent = txt; $('#labels').append(e); const o = { e, c, until: clock.t + dur }; (this.bs ||= []).push(o); },
  frame() {
    const W = innerWidth, H = innerHeight;
    for (const [id, t] of this.tags) { const c = world.chars.get(id); const off = !c || t.hide || this.tm === 'non' || !c.root.visible || c.pos.y < -.4; t.e.style.display = off ? 'none' : ''; if (off) continue; const q = this.tm === 'tete' ? world.project(c.pos.x, c.pos.y + 2.75, c.pos.z) : world.project(c.pos.x, Math.min(c.pos.y, c.floor || 0) - .1, c.pos.z + .45); t.e.style.transform = `translate(${q.x * W / 100}px,${q.y * H / 100}px) translate(-50%,${this.tm === 'tete' ? '-100%' : '0'})`; t.e.classList.toggle('off', !(t.p.on || t.p.bot)); }
    if (this.bs) this.bs = this.bs.filter(b => { if (clock.t > b.until) { b.e.remove(); return false; } const q = world.project(b.c.pos.x, b.c.pos.y + 2.6, b.c.pos.z); b.e.style.transform = `translate(${q.x * W / 100}px,${q.y * H / 100}px) translate(-50%,-100%)`; return true; });
    if (this.end) { const l = Math.max(0, this.end - clock.t), s = Math.ceil(l); if (s !== this.last) { this.last = s; $('#timer b').textContent = s; $('#timer').classList.toggle('vite', s <= 5); if (s <= 5 && s > 0) (s % 2 ? sfx.tic : sfx.tac)(); } $('#timer').style.setProperty('--k', this.total ? l / this.total : 0); }
  }
};
