import { fresh, clock, shuffle, esc, pick, list } from '../clock.js';
import { world } from '../scene.js'; import { ui, av, chip } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music } from '../audio.js'; import { QUI } from '../content.js'; import { QUI2 } from '../content2.js';
export default {
  id: 'qui', name: 'Qui de nous ?', short: 'Votez pour la bonne personne', min: 3, curses: ['envers', 'brume', 'savon'],
  rules: 'Une question, vingt secondes, un nom. Si tu votes comme la majorité, tu gagnes. Et si tu votes pour toi et que tu es élu, ça rapporte double.',
  async run(R) {
    world.meule.go('cote'); world.view('question'); show.line({ state: 'think' });
    for (const q of fresh('qui', QUI2, 5, QUI)) {
      const l = R(); if (l.length < 3) return; music('pense');
      ui.panel(`<div class="q"><h2 class="big">Qui de nous <span>${esc(q)}</span></h2><p class="hint" id="n">Votez sur vos téléphones</p></div>`, 'side'); ui.fit(ui.$('.big'), 5.2, 2.4);
      l.forEach(p => { ui.tag(p); world.chars.get(p.id).set('think'); }); say(`Qui de nous ${q}`, { mood: pick(['normal', 'louche']) });
      const res = await show.ask(l, p => ({ s: 'choice', title: `Qui de nous ${q}`, cols: 2, opts: l.map(o => ({ v: o.id, label: o.name + (o === p ? ' (toi)' : ''), c: o.color })) }), { time: 20, minimum: 2.5, onAns: p => { ui.tag(p, { st: 'ok' }); world.chars.get(p.id).set('hand'); } });
      const cnt = new Map(l.map(p => [p.id, []])); for (const [id, v] of res) if (cnt.has(v)) cnt.get(v).push(show.P(id));
      const rank = [...cnt].map(([id, v]) => ({ p: show.P(id), v: v.filter(Boolean) })).filter(o => o.p && o.v.length).sort((a, b) => b.v.length - a.v.length); if (!rank.length) { await say('Personne n’a voté. Bravo le courage.', { mood: 'triste' }); continue; }
      const top = rank[0].v.length, win = rank.filter(o => o.v.length === top); music('tension'); l.forEach(p => { ui.tag(p); world.chars.get(p.id).set('idle'); });
      ui.panel(`<div class="q small"><h3>Qui de nous ${esc(q)}</h3></div><div class="votes">${rank.slice(0, 4).map(o => `<div class="vr" data-id="${o.p.id}">${av(o.p)}<b>${esc(o.p.name)}</b><span class="vv">${o.v.map(v => av(v, 'mini')).join('')}</span></div>`).join('')}</div>`, 'side');
      const rows = ui.$$('.vr'); for (const r of rows) r.style.visibility = 'hidden'; sfx.roul(); await clock.sleep(.6);
      for (let i = rows.length - 1; i >= 0; i--) { rows[i].style.visibility = ''; rows[i].classList.add('in'); sfx.pop(); await clock.sleep(i ? .45 : .2); }
      win.forEach(o => { ui.$(`[data-id="${o.p.id}"]`).classList.add('win'); const c = world.chars.get(o.p.id); c.set('cheer'); }); sfx.tada(); world.burst(world.chars.get(win[0].p.id).pos.x, 2.5, 2.5, 40);
      for (const [id, v] of res) { const p = show.P(id); if (!p) continue; if (win.some(o => o.p.id === v)) { show.give(p, v === id ? 240 : 120); ui.tag(p, { txt: v === id ? '+240' : '+120', st: 'up' }); if (v === id) show.st(p, 'lucide'); } }
      for (const o of win) show.st(o.p, 'elu'); show.log.push({ t: 'elu', q, id: win[0].p.id, n: top });
      const w = win[0].p, u = l.length; await say(win.length > 1 ? `Égalité ! ${list(win.slice(0, 3).map(o => o.p.name))}. Battez-vous.` : top === u ? `${w.name}, à l’unanimité. Même toi tu as voté pour toi.` : pick([`${w.name}, ${top} voix. Personne n’est surpris.`, `${w.name} ! Le peuple a parlé.`, `C’est ${w.name}. On savait tous.`, `${w.name}, avec ${top} voix. Tu veux dire un mot ? Non.`]), { mood: 'content' });
    }
  }
};
