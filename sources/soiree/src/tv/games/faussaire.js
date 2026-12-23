import { fresh, clock, shuffle, esc, pick, list } from '../clock.js';
import { world } from '../scene.js'; import { ui, av } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music } from '../audio.js'; import { DESSINS } from '../content.js'; import { DESSINS2 } from '../content2.js'; import { render, clean } from '../../shared/draw.js';
export default {
  id: 'faussaire', name: 'Le faussaire', short: 'Un imposteur dessine au hasard', min: 4, curses: ['envers', 'pinceau', 'brume'],
  rules: n => `Tout le monde dessine la même chose. Sauf ${n >= 8 ? 'deux faussaires, qui ne savent' : 'un faussaire, qui ne sait'} pas quoi dessiner. Regardez les dessins, débattez, et votez. ${n >= 8 ? 'Les faussaires ne se connaissent pas.' : ''}`,
  async run(R) {
    const packs = fresh('dessins', DESSINS2, 2, DESSINS); let last = [];
    for (let m = 0; m < 2; m++) {
      let l = R(); if (l.length < 4) return; const nf = l.length >= 8 ? 2 : 1, T = packs[m], word = pick(T.w), pool = l.filter(p => !last.includes(p)); const fx = shuffle(pool.length >= nf ? pool : l).slice(0, nf); last = fx;
      world.meule.go('cote'); world.view('question'); show.line({ state: 'write' }); l.forEach(p => ui.tag(p)); music('pense');
      ui.panel(`<div class="q"><h2 class="big">Dessinez ce que dit votre téléphone</h2><p class="hint">Cachez votre écran</p></div>`, 'side'); ui.fit(ui.$('.big'), 5, 3); say(m ? 'Deuxième tableau. Nouveau sujet, nouveaux menteurs.' : 'À vos doigts gras. Cachez bien votre écran.', { mood: 'louche' });
      const res = await show.ask(l, p => fx.includes(p) ? { s: 'draw', title: 'Tu es faussaire !', sub: `Les autres dessinent ${T.c}. Improvise.`, bad: true } : { s: 'draw', title: `Dessine : ${word}`, sub: nf > 1 ? 'Deux faussaires ne connaissent pas le sujet' : 'Un faussaire ne connaît pas le sujet' }, { time: 60, onAns: p => { ui.tag(p, { st: 'ok' }); world.chars.get(p.id).set('dance'); } });
      const D = shuffle(l).map(p => ({ p, d: clean(res.get(p.id)) })); D.forEach(o => { if (o.d.s.length) show.drawings.push({ id: o.p.id, w: fx.includes(o.p) ? null : word, d: o.d }); });
      l = R(); world.meule.go('haut'); show.line(); music('tension'); l.forEach(p => ui.tag(p));
      ui.panel(`<h2 class="vq">Qui ne savait pas quoi dessiner ?</h2><div class="gal n${D.length}">${D.map((o, i) => `<div class="toile" data-id="${o.p.id}"><canvas></canvas><b>${esc(o.p.name)}</b><span class="vv"></span></div>`).join('')}</div>`, 'full haute'); ui.fit(ui.$('.vq'), 3, 2); const tl = ui.$$('.toile'); tl.forEach(e => e.classList.add('cache')); say('Voici vos œuvres.', { mood: 'content' });
      for (let i = 0; i < D.length; i++) { render(tl[i].querySelector('canvas'), D[i].d, 420); tl[i].classList.remove('cache'); sfx.woosh(); await clock.sleep(.55); }
      await say(pick(['Je vois des chefs-d’œuvre, et je vois des mensonges. Débattez.', 'Quelqu’un a dessiné n’importe quoi. Débattez, puis votez.']), { mood: 'louche' });
      const vr = await show.ask(l, p => ({ s: 'choice', title: nf > 1 ? 'Montre un des faussaires' : 'Qui est le faussaire ?', cols: 2, opts: l.map(o => ({ v: o.id, label: o.name, c: o.color, dis: o === p })) }), { time: 50, minimum: 6, onAns: p => ui.tag(p, { st: 'ok' }) });
      const cnt = new Map(); for (const [id, v] of vr) { if (!cnt.has(v)) cnt.set(v, []); cnt.get(v).push(show.P(id)); } for (const [v, ps] of cnt) { const e = ui.$(`[data-id="${v}"] .vv`); if (e) e.innerHTML = ps.filter(Boolean).map(p => av(p, 'mini')).join(''); } sfx.pop();
      await say(nf > 1 ? 'Les deux faussaires étaient…' : 'Et le faussaire était…', { mood: 'louche' }); sfx.roul(); await clock.sleep(1.2); music(null); sfx.stab(); tl.forEach(e => { const f = fx.some(p => p.id === e.dataset.id); e.classList.add(f ? 'faux' : 'vrai'); }); fx.forEach(p => { const c = world.chars.get(p.id); c && c.set('scared'); });
      const caught = fx.filter(p => (cnt.get(p.id) || []).length >= Math.max(2, Math.ceil(l.length * .3)));
      for (const p of l) { if (fx.some(f => vr.get(p.id) === f.id)) { show.give(p, 220); show.st(p, 'flair'); ui.tag(p, { txt: '+220', st: 'up' }); world.chars.get(p.id).set('cheer'); } } for (const f of fx) { const miss = l.length - 1 - (cnt.get(f.id) || []).length, g = caught.includes(f) ? 0 : Math.min(600, miss * 70); if (g) { show.give(f, g); ui.tag(f, { txt: '+' + g, st: 'up' }); show.st(f, 'faussaire'); world.chars.get(f.id).set('cheer'); } }
      await say(!caught.length ? `${list(fx.map(p => p.name))} ! ${fx.length > 1 ? 'Et ils vous ont' : 'Et tu les as'} tous eus.` : `${list(fx.map(p => p.name))} ! ${caught.length === fx.length ? 'Démasqué' + (fx.length > 1 ? 's' : '') : caught[0].name + ' est démasqué, mais pas l’autre'}.`, { mood: 'choc', hold: .8 });
      const still = caught.filter(p => R().includes(p)); if (still.length) { // dernière chance
        const opts = shuffle([word, ...shuffle(T.w.filter(w => w !== word)).slice(0, 5)]); ui.panel(`<div class="q"><h2 class="big">Dernière chance : c’était quoi, le sujet ?</h2><p class="hint">${list(still.map(p => esc(p.name)))} peut voler 300 points</p></div>`, 'side'); world.meule.go('cote'); ui.fit(ui.$('.big'), 4.6, 2.6); music('tension'); say('Dernière chance. Si tu trouves le sujet, tu voles trois cents points.');
        const g = await show.ask(still, () => ({ s: 'choice', title: 'Quel était le sujet ?', cols: 1, opts: opts.map(o => ({ v: o, label: o })) }), { time: 18, minimum: 2 }); const good = still.filter(p => g.get(p.id) === word); good.forEach(p => { show.give(p, 300); ui.tag(p, { txt: '+300', st: 'up' }); world.chars.get(p.id).set('dance'); }); sfx[good.length ? 'bon' : 'raté']();
        ui.panel(`<div class="q"><h3>Le sujet était</h3><h2 class="big">${esc(word)}</h2></div>`, 'side'); ui.fit(ui.$('.big'), 6, 3); await say(good.length ? `${list(good.map(p => p.name))} a trouvé : ${word}. Quelle arnaque.` : `Raté. C’était ${word}.`, { hold: 1 });
      }
    }
  }
};
