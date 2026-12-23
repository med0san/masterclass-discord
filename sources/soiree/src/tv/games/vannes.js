import { fresh, clock, shuffle, esc, pick } from '../clock.js';
import { world } from '../scene.js'; import { ui, av, chip } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music } from '../audio.js'; import { VANNES, FINALES } from '../content.js'; import { VANNES2, FINALES2 } from '../content2.js';
const fill = (q, l, not = []) => q.replace(/\{j\}/g, () => { const c = l.filter(p => !not.includes(p)); return pick(c.length ? c : l).name; });
const NUL = ['(était occupé à manger)', '(a renversé son poêlon)', '(cherche encore)', '(plus de batterie, plus d’idée)'];
export default {
  id: 'vannes', name: 'Duel de vannes', short: 'Complète la phrase, fais rire la table', min: 4, curses: ['envers', 'brume', 'clavier'],
  rules: 'Tu reçois un début de phrase, et quelqu’un d’autre reçoit le même. Écrivez la meilleure bêtise. Ensuite la table vote. Sois drôle, ou sois battu.',
  async run(R) {
    let l = shuffle(R()); if (l.length < 4) return; world.meule.go('cote'); world.view('question'); show.line({ state: 'write' });
    const qs = fresh('vannes', VANNES2, l.length, VANNES), two = l.length < 8, duels = [];
    if (two) for (let i = 0; i < l.length; i++) duels.push([l[i], l[(i + 1) % l.length]]);
    else for (let i = 0; i < l.length; i += 2) duels.push(i + 1 < l.length ? [l[i], l[i + 1]] : [l[i], l[0]]);
    const D = duels.map(d => ({ a: d, q: fill(qs.pop(), l, d), r: [] })); const mine = new Map(l.map(p => [p.id, D.filter(d => d.a.includes(p))]));
    music('pense'); ui.panel(`<div class="q"><h2 class="big">Écrivez votre meilleure bêtise</h2><p class="hint">Les réponses des autres arrivent dès que tout le monde a fini</p></div>`, 'side'); ui.fit(ui.$('.big'), 5, 3);
    const res = await show.ask(l, p => ({ s: 'text', items: mine.get(p.id).map(d => ({ q: d.q, ph: 'Ta réponse' })), max: 70 }), { time: 45 + 30 * (mine.get(l[0].id).length), onAns: p => { ui.tag(p, { st: 'ok' }); world.chars.get(p.id) && world.chars.get(p.id).set('dance'); } });
    for (const p of l) mine.get(p.id).forEach((d, i) => { const v = res.get(p.id); d.r[d.a.indexOf(p)] = String((v && v[i]) || '').trim().slice(0, 90); });
    world.meule.go('haut');
    for (const d of D) {
      const now = R(); show.line(); now.forEach(p => ui.tag(p)); d.a.forEach(p => world.chars.get(p.id) && world.chars.get(p.id).set('scared')); music('lobby');
      ui.panel(`<h2 class="vq">${esc(d.q)}</h2><div class="duel"><div class="rep" id="r0"><p></p><div class="vv"></div></div><div class="rep" id="r1"><p></p><div class="vv"></div></div></div>`, 'full'); ui.fit(ui.$('.vq'), 3.6, 2);
      await say(d.q.replace(/_+/g, '…')); const ord = Math.random() < .5 ? [0, 1] : [1, 0];
      for (const k of [0, 1]) { const el = ui.$('#r' + k); el.querySelector('p').textContent = d.r[ord[k]] || pick(NUL); el.classList.add('in'); ui.fit(el.querySelector('p'), 3.4, 1.6); sfx.choc(); await clock.sleep(d.r[ord[k]] ? 1.7 : .9); }
      const vot = now.filter(p => !d.a.includes(p)); const vr = await show.ask(vot, () => ({ s: 'choice', title: 'La plus drôle ?', cols: 1, opts: ord.map((o, k) => ({ v: k, label: d.r[o] || '…' })) }), { time: 15, minimum: 1.5, onAns: p => ui.tag(p, { st: 'ok' }) });
      const v = [[], []]; for (const [id, k] of vr) if (v[k]) v[k].push(show.P(id)); const tot = v[0].length + v[1].length; sfx.roul(); await clock.sleep(1);
      for (const k of [0, 1]) { const el = ui.$('#r' + k), box = el.querySelector('.vv'); for (const p of v[k].filter(Boolean)) { box.insertAdjacentHTML('beforeend', av(p, 'mini')); sfx.pop(); await clock.sleep(.1); } }
      const w = v[0].length === v[1].length ? -1 : v[0].length > v[1].length ? 0 : 1, solo = w >= 0 && !v[1 - w].length && tot > 1;
      for (const k of [0, 1]) { const p = d.a[ord[k]], g = tot && d.r[ord[k]] ? Math.round(500 * v[k].length / tot) + (solo && k === w ? 200 : 0) : 0; if (g) show.give(p, g); show.st(p, 'rire', v[k].length); const el = ui.$('#r' + k); el.insertAdjacentHTML('beforeend', `<div class="by">${av(p)}<b>${esc(p.name)}</b><em>+${g}</em></div>`); if (k === w) el.classList.add('win'); else if (w >= 0) el.classList.add('lose'); const c = world.chars.get(p.id); if (c) c.set(k === w ? 'cheer' : w < 0 ? 'laugh' : 'sad'); if (d.r[ord[k]]) show.log.push({ t: 'vanne', q: d.q, r: d.r[ord[k]], id: p.id, n: tot ? v[k].length / tot : 0 }); }
      sfx[w < 0 ? 'boing' : 'bon'](); if (solo) { sfx.tada(); world.confetti(120); }
      const W = w >= 0 && d.a[ord[w]], L = w >= 0 && d.a[ord[1 - w]]; await say(w < 0 ? pick(['Égalité. Aussi nuls l’un que l’autre.', 'Égalité ! Partagez une patate.']) : solo ? `Unanimité ! ${W.name} écrase ${L.name}.` : pick([`${W.name} l’emporte.`, `Point pour ${W.name}. ${L.name}, ressers-toi à manger.`, `Bien joué ${W.name}.`]), { mood: w < 0 ? 'triste' : 'content' }); await clock.sleep(.6);
    }
    // toute la table sur la même phrase
    l = R(); if (l.length < 5) return; const q = fill(fresh('finales', FINALES2, 1, FINALES)[0], l); world.meule.go('cote'); music('action'); show.line({ state: 'write' }); l.forEach(p => ui.tag(p));
    ui.panel(`<div class="q"><h3>Dernière vanne, tout le monde sur la même phrase</h3><h2 class="big">${esc(q)}</h2></div>`, 'side'); ui.fit(ui.$('.big'), 4.6, 2.4); say(q.replace(/_+/g, '…'));
    const r = await show.ask(l, () => ({ s: 'text', items: [{ q, ph: 'Ta réponse' }], max: 60 }), { time: 50, onAns: p => ui.tag(p, { st: 'ok' }) });
    const an = shuffle(l.filter(p => r.get(p.id) && String(r.get(p.id)[0] || '').trim()).map(p => ({ p, r: String(r.get(p.id)[0]).trim().slice(0, 80), v: [] }))); if (an.length < 2) return;
    world.meule.go('haut'); music('lobby'); ui.panel(`<h2 class="vq">${esc(q)}</h2><div class="mur n${an.length}">${an.map((a, i) => `<div class="rep in" data-i="${i}"><p>${esc(a.r)}</p><div class="vv"></div></div>`).join('')}</div>`, 'full haute'); ui.fit(ui.$('.vq'), 3, 1.8); ui.$$('.rep p').forEach(e => ui.fit(e, 2.3, 1.3)); sfx.choc();
    const now = R(); now.forEach(p => ui.tag(p)); say('Votez pour la meilleure. Pas la vôtre, bien sûr.');
    const vr = await show.ask(now, p => ({ s: 'choice', title: 'La meilleure ?', cols: 1, opts: an.map((a, i) => ({ v: i, label: a.r, dis: a.p === p })) }), { time: 28, minimum: 3, onAns: p => ui.tag(p, { st: 'ok' }) });
    for (const [id, i] of vr) if (an[i] && an[i].p.id !== id) an[i].v.push(show.P(id)); sfx.roul(); await clock.sleep(1.3);
    const top = Math.max(1, ...an.map(a => a.v.length)); an.forEach((a, i) => { const el = ui.$(`[data-i="${i}"]`); el.querySelector('.vv').innerHTML = a.v.filter(Boolean).map(p => av(p, 'mini')).join(''); const g = a.v.length * 130 + (a.v.length === top ? 150 : 0); el.insertAdjacentHTML('beforeend', `<div class="by">${av(a.p)}<b>${esc(a.p.name)}</b><em>+${g}</em></div>`); if (a.v.length === top) el.classList.add('win'); show.give(a.p, g); show.st(a.p, 'rire', a.v.length); show.log.push({ t: 'vanne', q, r: a.r, id: a.p.id, n: a.v.length / now.length }); const c = world.chars.get(a.p.id); c && c.set(a.v.length === top ? 'cheer' : 'idle'); });
    sfx.tada(); world.confetti(120); await say(`${an.filter(a => a.v.length === top).map(a => a.p.name).slice(0, 2).join(' et ')}, comique officiel de la raclette !`, { mood: 'content', hold: 2.5 });
  }
};
