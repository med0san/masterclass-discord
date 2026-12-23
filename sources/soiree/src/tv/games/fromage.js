import { clock, esc, pick, list } from '../clock.js';
import { world } from '../scene.js'; import { ui, av } from '../ui.js'; import { show } from '../show.js'; import { say } from '../voice.js'; import { sfx, music } from '../audio.js';
export default {
  id: 'fromage', name: 'Le dernier fromage', short: 'Partager ou voler ?', min: 4, curses: ['envers', 'brume', 'savon'],
  rules: n => `Il reste du fromage. En secret, tu partages ou tu voles. S’il y a ${n >= 7 ? 'un ou deux voleurs, ils raflent' : 'un seul voleur, il rafle'} tout. S’il y en a plus, ils se font choper et les gentils se régalent. Avant, chacun peut jurer. On a le droit de mentir.`,
  async run(R) {
    world.meule.go('cote'); world.view('question');
    const mult = [1, 1, 2, 3];
    for (let i = 0; i < 4; i++) {
      const l = R(), n = l.length; if (n < 3) return; const max = n >= 7 ? 2 : 1, pot = n * 60 * mult[i]; show.line(); music('pense'); l.forEach(p => ui.tag(p));
      ui.panel(`<div class="pot"><h3>Manche ${i + 1} sur 4</h3><div class="wheel"></div><h2 class="big">${pot} points de fromage</h2><p class="hint">Est-ce que tu jures de partager ?</p></div>`, 'side');
      say(i === 0 ? 'Première part. Qui jure de partager ?' : i === 3 ? 'Dernière part, et elle est énorme. Alors, on jure ?' : pick(['On remet ça. Qui jure ?', 'Regardez-vous dans les yeux. Qui jure ?']), { mood: 'louche' });
      const jure = await show.ask(l, () => ({ s: 'choice', title: 'Tout le monde verra ta réponse', cols: 1, opts: [{ v: 1, label: 'Je jure que je partage' }, { v: 0, label: 'Je ne promets rien' }] }), { time: 12, minimum: 2, onAns: (p, v) => { const c = world.chars.get(p.id); c.set(v ? 'swear' : 'think'); ui.bulle(p.id, v ? 'Je jure !' : 'Hmm…', 3); } });
      ui.panel(`<div class="pot"><h3>Manche ${i + 1} sur 4</h3><div class="wheel"></div><h2 class="big">${pot} points de fromage</h2><p class="hint">Jusqu’à ${max} voleur${max > 1 ? 's' : ''} : ils prennent tout. Au-delà : ils se font choper.</p></div>`, 'side'); l.forEach(p => ui.tag(p, { txt: jure.get(p.id) === 1 ? 'a juré' : null })); music('tension'); say('Maintenant, en secret. Tu partages, ou tu voles ?', { mood: 'louche' });
      const res = await show.ask(l, () => ({ s: 'choice', title: 'Personne ne voit ton écran', sub: `${pot} points à prendre`, cols: 1, secret: true, opts: [{ v: 'p', label: 'Partager', c: 7 }, { v: 'v', label: 'Voler', c: 0 }] }), { time: 15, minimum: 2, onAns: p => ui.tag(p, { st: 'ok', txt: jure.get(p.id) === 1 ? 'a juré' : null }) });
      const vol = l.filter(p => res.get(p.id) === 'v'), par = l.filter(p => !vol.includes(p)); l.forEach(p => { ui.tag(p); world.chars.get(p.id).set('scared'); }); sfx.roul(); await say('Résultat…', { mood: 'choc' }); await clock.sleep(.7); music(null);
      let txt, mood = 'content';
      const faux = vol.filter(p => jure.get(p.id) === 1); faux.forEach(p => show.st(p, 'parjure')); vol.forEach(p => show.st(p, 'vol'));
      if (!vol.length) { const g = Math.round(pot / n * 1.2); par.forEach(p => { show.give(p, g); ui.tag(p, { txt: '+' + g, st: 'up' }); world.chars.get(p.id).set('dance'); }); sfx.tada(); world.confetti(120); txt = 'Zéro voleur ! Je suis ému. Je fonds littéralement.'; }
      else if (vol.length <= max) { const g = Math.round(pot / vol.length); vol.forEach(p => { show.give(p, g); ui.tag(p, { txt: '+' + g, st: 'up' }); show.st(p, 'casse'); }); par.forEach(p => { ui.tag(p, { txt: '0', st: 'down' }); }); sfx.stab(); mood = 'choc';
        const bad = pick(vol); txt = faux.length ? `${list(faux.map(p => p.name))} ${faux.length > 1 ? 'avaient juré' : 'avait juré'} ! Et ${faux.length > 1 ? 'ils ont' : 'a'} tout volé. ${g} points.` : `${list(vol.map(p => p.name))} ${vol.length > 1 ? 'raflent' : 'rafle'} tout. ${g} points${vol.length > 1 ? ' chacun' : ''}.`; show.log.push({ t: 'vol', ids: vol.map(p => p.id), faux: faux.map(p => p.id), g }); }
      else { const g = par.length ? Math.round(pot / Math.max(2, par.length)) : 0; vol.forEach(p => { show.give(p, -80); ui.tag(p, { txt: '−80', st: 'down' }); show.st(p, 'chope'); }); par.forEach(p => { show.give(p, g); ui.tag(p, { txt: '+' + g, st: 'up' }); }); sfx.buzz(); txt = `${vol.length} voleurs ! Vous vous êtes marché dessus. ${par.length ? 'Les gentils mangent tout.' : 'Personne ne mange. Bravo.'}`; }
      if (vol.length) { vol.forEach(p => world.chars.get(p.id).set(vol.length <= max ? 'cheer' : 'sad')); par.forEach(p => world.chars.get(p.id).set(vol.length <= max ? 'sad' : 'cheer')); }
      ui.panel(`<div class="split"><div class="sv"><h3>${vol.length ? 'Voleur' + (vol.length > 1 ? 's' : '') : 'Aucun voleur'}</h3><div class="avs ${vol.length > 2 ? 'm' : ''}">${vol.map(p => `<div class="who">${av(p, vol.length > 2 ? '' : 'xl')}<b>${esc(p.name)}</b>${jure.get(p.id) === 1 ? '<em>avait juré</em>' : ''}</div>`).join('') || '<p class="hint">Incroyable</p>'}</div></div><div class="sp"><h3>Honnêtes</h3><div class="avs s">${par.map(p => av(p)).join('')}</div></div></div>`, 'side');
      await say(txt, { mood, hold: 1.2 });
    }
  }
};
