import { clock, shuffle, esc, pick } from '../clock.js';
import { world } from '../scene.js'; import { ui, av } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music } from '../audio.js'; import { DOSSIERS as D1 } from '../content.js'; import { DOSSIERS2 } from '../content2.js';
const DOSSIERS = [...DOSSIERS2, ...D1];
export default {
  id: 'dossiers', name: 'Les dossiers secrets', short: 'Qui a écrit ça ?', min: 4, curses: ['envers', 'brume', 'savon'],
  rules: 'J’ai lu vos dossiers secrets. Tous. Je vous lis une réponse, et vous trouvez qui l’a écrite. L’auteur gagne des points pour chaque personne qui se trompe, alors garde ton sérieux.',
  async run(R) {
    let l = R(); if (l.length < 4) return; world.meule.go('cote'); world.view('question'); show.line();
    const lack = l.filter(p => Object.keys(p.dossier).length < 1);
    if (lack.length) { // ceux qui n'ont pas rempli leur dossier au salon
      music('pense'); l.forEach(p => ui.tag(p, { st: lack.includes(p) ? '' : 'ok' })); ui.panel(`<div class="q"><h2 class="big">Il manque des dossiers</h2><p class="hint">${lack.map(p => esc(p.name)).join(', ')}, répondez sur vos téléphones</p></div>`, 'side'); ui.fit(ui.$('.big'), 5, 3); say('Certains dossiers sont vides. On répare ça.', { mood: 'fache' });
      const Q = new Map(lack.map(p => [p.id, shuffle(DOSSIERS).slice(0, 2)])); const r = await show.ask(lack, p => ({ s: 'text', items: Q.get(p.id).map(q => ({ q: q.q, ph: q.ph || 'Dis la vérité' })), max: 80 }), { time: 60, onAns: p => ui.tag(p, { st: 'ok' }) });
      for (const p of lack) { const v = r.get(p.id) || []; Q.get(p.id).forEach((q, i) => { const s = String(v[i] || '').trim(); if (s) p.dossier[q.id] = s; }); }
    }
    const pool = shuffle(l).map(p => { const k = Object.keys(p.dossier).filter(k => DOSSIERS.some(q => q.id === k)); if (!k.length) return null; const id = pick(k); return { p, q: DOSSIERS.find(q => q.id === id), r: p.dossier[id] }; }).filter(Boolean).slice(0, 8);
    for (const it of pool) {
      l = R(); if (l.length < 3) return; if (!l.includes(it.p)) continue; music('pense'); show.line({ state: 'think' }); l.forEach(p => ui.tag(p));
      ui.panel(`<div class="q"><h3>${esc(it.q.t || it.q.q)}</h3><h2 class="big quote">« ${esc(it.r)} »</h2><p class="hint">Qui a écrit ça ?</p></div>`, 'side'); ui.fit(ui.$('.big'), 4.6, 2);
      say(`${it.q.t || it.q.q} … « ${it.r} »`, { mood: pick(['louche', 'choc']) });
      const res = await show.ask(l, p => ({ s: 'choice', title: p === it.p ? 'C’est ta réponse ! Vote pour brouiller les pistes' : 'Qui a écrit ça ?', cols: 2, opts: l.map(o => ({ v: o.id, label: o.name, c: o.color, dis: p !== it.p && o === p })) }), { time: 22, minimum: 2.5, onAns: p => ui.tag(p, { st: 'ok' }) });
      const ok = l.filter(p => p !== it.p && res.get(p.id) === it.p.id), ko = l.filter(p => p !== it.p && res.has(p.id) && !ok.includes(p)); music('tension'); l.forEach(p => { ui.tag(p); world.chars.get(p.id).set('scared'); }); await say(pick(['Et la personne derrière cette phrase, c’est…', 'L’auteur de ce dossier est…', 'Roulement de patates…']), { mood: 'louche' }); sfx.roul(); await clock.sleep(1.2); music(null); sfx.stab();
      const ch = world.chars.get(it.p.id); l.forEach(p => world.chars.get(p.id).set('idle')); ch.set('cheer'); world.burst(ch.pos.x, 2.6, 2.6, 50);
      ok.forEach(p => { show.give(p, 180); ui.tag(p, { txt: '+180', st: 'up' }); world.chars.get(p.id).set('cheer'); }); const g = ko.length * 60; show.give(it.p, g); ui.tag(it.p, { txt: '+' + g, st: 'up' }); show.st(it.p, 'mystere', ko.length); ok.forEach(p => show.st(p, 'flair'));
      ui.panel(`<div class="q"><h3>« ${esc(it.r)} »</h3><div class="hero">${av(it.p, 'xxl')}<h2>${esc(it.p.name)}</h2></div><p class="hint">${ok.length ? ok.length + (ok.length > 1 ? ' personnes ont' : ' personne a') + ' trouvé' : 'Personne n’a trouvé'}</p></div>`, 'side');
      show.log.push({ t: 'dossier', q: it.q.t || it.q.q, r: it.r, id: it.p.id });
      await say(!ok.length ? `${it.p.name} ! Personne ne l’a vu venir.` : ok.length > ko.length ? `${it.p.name}, évidemment. On te connaît trop bien.` : `${it.p.name} ! ${ko.length > 1 ? ko.length + ' personnes sont tombées' : 'Quelqu’un est tombé'} dans le panneau.`, { mood: ok.length ? 'content' : 'choc', hold: .9 });
    }
  }
};
