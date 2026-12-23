/* Des robots pour compléter l'équipe ou tester le jeu tout seul. */
import { clock, rnd, pick, int, shuffle } from './clock.js';
import { show } from './show.js';
const TXT = ['Un cornichon', 'La patate de trop', 'Ma belle-mère', 'Du fromage sur le canapé', 'C’est la faute du chien', 'Trois kilos de jambon', 'Appeler les pompiers', 'Dormir dans le poêlon', 'Un pingouin en doudoune', 'Je préfère ne pas répondre', 'Le wifi de la voisine', 'Une sieste de 14 heures', 'Deux raclettes par jour', 'Mon ex en trottinette'];
const NAMES = ['Robot Patate', 'Robot Jambon', 'Robot Oignon', 'Robot Tomme', 'Robot Reblo', 'Robot Pain', 'Robot Comté', 'Robot Bacon', 'Robot Poivre'];
const scrib = () => ({ w: 300, s: Array.from({ length: int(3, 7) }, () => { let x = rnd(60, 240), y = rnd(60, 240); const pts = []; const a = rnd(6), r = rnd(15, 70); for (let i = 0; i < 22; i++) pts.push(Math.round(x + Math.cos(a + i * .3) * r), Math.round(y + Math.sin(a + i * .33) * r)); return { c: int(0, 6), b: int(4, 9), p: pts }; }) });
export const bots = {
  add() { const n = NAMES.find(x => !show.players.some(p => p.name === x)); if (!n || show.players.length >= 12) return; const p = { id: 'b' + Math.random().toString(36).slice(2, 7), name: n, color: show.freeColor(), av: null, score: 0, on: true, bot: true, ready: true, dossier: {}, in: {}, ev: [] }; show.players.push(p); show.arrive(p); show.onChange && show.onChange(); return p; },
  fillDossier(p, qs) { qs.forEach(q => { p.dossier[q.id] = pick(TXT); }); },
  react(p, d) {
    if (d.n == null) return; const n = d.n; if (d.s === 'mg') { const T = Math.max(3, d.end - clock.t); let k = 0; const f = () => { k++; p.live = d.lower ? undefined : d.bot * Math.min(1, k / 5); if (k < 5) clock.sleep(T * .15, false).then(f); else show.answer(p, n, d.bot); }; clock.sleep(T * .2, false).then(f); return; } if (!['text', 'choice', 'draw'].includes(d.s)) return;
    const v = d.s === 'text' ? d.items.map(() => pick(TXT)) : d.s === 'draw' ? scrib() : pick(d.opts.filter(o => !o.dis)).v;
    clock.sleep(rnd(1.5, Math.min(9, Math.max(2, (d.left || 12) * .6))), false).then(() => show.answer(p, n, v));
  }
};
