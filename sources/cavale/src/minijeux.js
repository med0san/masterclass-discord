/* Mini-jeux des objectifs. Chacun reçoit une zone d'affichage et appelle fini(true|false). */
import { visage, suspect, sosie } from './visages.js';
const h = t => t[Math.floor(Math.random() * t.length)], attendre = ms => new Promise(r => setTimeout(r, ms));
const vibre = v => { try { navigator.vibrate && navigator.vibrate(v); } catch (e) {} };

export const NOMS = { serrure: 'La serrure', interphone: 'L’interphone', fils: 'Les fils', portrait: 'Le portrait-robot' };
export function jouer(jeu, el, fini, quitter) {
  let mort = false, boucle = 0, minuteur = 0; const stop = ok => { if (mort) return; mort = true; cancelAnimationFrame(boucle); clearInterval(minuteur); fini(ok); };
  el.hidden = false; el.innerHTML = `<div class="mjTete"><h2>${NOMS[jeu]}</h2><b id="mjT"></b></div><p id="mjAide"></p><div id="mjCorps"></div><button class="lien" id="mjSortir">Abandonner</button>`;
  const $ = s => el.querySelector(s), aide = t => { $('#mjAide').textContent = t; }, corps = $('#mjCorps');
  $('#mjSortir').onclick = () => { mort = true; cancelAnimationFrame(boucle); clearInterval(minuteur); quitter(); };
  const chrono = sec => { const fin = Date.now() + sec * 1000, f = () => { const r = Math.max(0, Math.ceil((fin - Date.now()) / 1000)); $('#mjT').textContent = r; if (!r) stop(false); }; f(); minuteur = setInterval(f, 200); };
  ({ serrure, interphone, fils, portrait })[jeu]();
  return () => { mort = true; cancelAnimationFrame(boucle); clearInterval(minuteur); el.hidden = true; };

  /* arrêter le curseur dans le vert, quatre fois, de plus en plus serré */
  function serrure() {
    chrono(40); aide('Arrête la goupille dans la partie claire. Quatre goupilles, deux ratés permis.');
    corps.innerHTML = '<div class="goupilles"><i></i><i></i><i></i><i></i></div><div class="rail"><span class="cible"></span><span class="curseur"></span></div><button class="btn plein grand">Bloquer</button>';
    const cible = corps.querySelector('.cible'), cur = corps.querySelector('.curseur'), pins = corps.querySelectorAll('.goupilles i'); let n = 0, rates = 0, l, g, t0 = performance.now(), x = 0;
    const poser = () => { l = 26 - n * 4; g = 8 + Math.random() * (84 - l); cible.style.cssText = `left:${g}%;width:${l}%`; }; poser();
    const pas = t => { if (mort) return; const v = 1500 - n * 230, k = ((t - t0) % (v * 2)) / v; x = (k < 1 ? k : 2 - k) * 100; cur.style.left = x + '%'; boucle = requestAnimationFrame(pas); }; boucle = requestAnimationFrame(pas);
    corps.querySelector('button').onclick = () => { if (x >= g - 1 && x <= g + l + 1) { pins[n].className = 'ok'; vibre(30); if (++n === 4) return stop(true); poser(); } else { vibre([60, 40, 60]); corps.querySelector('.rail').classList.remove('faux'); void corps.offsetWidth; corps.querySelector('.rail').classList.add('faux'); if (++rates > 2) stop(false); } };
  }
  /* retenir l'ordre des sonnettes */
  function interphone() {
    const noms = ['Martin', 'Diallo', 'Nguyen', 'Benali', 'Lopes', 'Petit'].sort(() => Math.random() - .5); let suite = [], etape = 3, i = 0, joue = true;
    corps.innerHTML = `<div class="sonnettes">${noms.map((n, k) => `<button data-k="${k}"><i></i>${n}</button>`).join('')}</div>`; const b = [...corps.querySelectorAll('button')];
    const montrer = async () => { joue = true; aide(`Regarde bien : ${etape} sonnettes.`); suite = Array.from({ length: etape }, () => Math.floor(Math.random() * 6)); i = 0; await attendre(700); for (const k of suite) { if (mort) return; b[k].classList.add('on'); vibre(20); await attendre(480); b[k].classList.remove('on'); await attendre(180); } aide('À toi, dans le même ordre.'); joue = false; };
    chrono(50); montrer();
    b.forEach((x, k) => { x.onclick = async () => { if (joue || mort) return; x.classList.add('on'); setTimeout(() => x.classList.remove('on'), 160); if (k !== suite[i]) { x.classList.add('faux'); joue = true; vibre([60, 40, 60]); await attendre(350); return stop(false); } vibre(20); if (++i === suite.length) { if (++etape > 5) { joue = true; await attendre(250); return stop(true); } montrer(); } }; });
  }
  /* lire la consigne et couper le bon fil, trois bombes */
  function fils() {
    const COUL = { rouge: '#e8362f', bleu: '#4f7bff', jaune: '#ffd23e', blanc: '#f3f7f2', vert: '#2fbf7c' }, ORD = ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième']; let n = 0; chrono(45);
    const poser = () => {
      const f = Array.from({ length: 5 }, () => h(Object.keys(COUL))), nb = c => f.filter(x => x === c).length, c = h(f), autre = h(Object.keys(COUL).filter(x => x !== c));
      const regles = [
        [`Coupe le dernier fil ${c} en partant du haut.`, f.lastIndexOf(c)],
        [`S’il y a plus de ${c} que de ${autre}, coupe le premier fil. Sinon, le dernier.`, nb(c) > nb(autre) ? 0 : 4],
        [`Compte les fils ${c}s. Coupe le fil qui porte ce numéro, en partant du haut.`, nb(c) - 1],
        [nb(autre) ? `Coupe le fil juste sous le premier ${autre}. S’il n’y a rien dessous, coupe le premier.` : `S’il n’y a aucun fil ${autre}, coupe le ${ORD[2]}. Sinon, le premier.`, nb(autre) ? (f.indexOf(autre) + 1) % 5 : 2]
      ]; const [t, bon] = h(regles); aide(`Bombe ${n + 1} sur 3. ${t}`);
      corps.innerHTML = `<div class="fils">${f.map((x, k) => `<button data-k="${k}" aria-label="Fil ${x}" style="--c:${COUL[x]}"><i></i><span>${x}</span></button>`).join('')}</div>`;
      corps.querySelectorAll('button').forEach((x, k) => { x.onclick = async () => { if (x.parentNode.dataset.fait) return; x.parentNode.dataset.fait = 1; x.classList.add('coupe'); vibre(30); await attendre(380); if (k !== bon) return stop(false); if (++n === 3) return stop(true); if (!mort) poser(); }; });
    }; poser();
  }
  /* retenir un visage puis le reconnaître, trois fois */
  async function portrait() {
    chrono(60);
    for (let n = 0; n < 3 && !mort; n++) {
      const v = suspect(), l = [v]; while (l.length < 6) { const s = sosie(v), k = JSON.stringify(s); if (!l.some(x => JSON.stringify(x) === k)) l.push(s); }
      aide(`Suspect ${n + 1} sur 3. Retiens ce visage.`); corps.innerHTML = `<div class="suspect">${visage(v, 220)}</div>`; await attendre(3600 - n * 600); if (mort) return;
      l.sort(() => Math.random() - .5); aide('Lequel est-ce ?'); corps.innerHTML = `<div class="tapissage">${l.map(x => `<button>${visage(x, 96)}</button>`).join('')}</div>`;
      const ok = await new Promise(r => corps.querySelectorAll('button').forEach((b, k) => { b.onclick = () => { b.className = l[k] === v ? 'ok' : 'faux'; vibre(l[k] === v ? 30 : [60, 40, 60]); r(l[k] === v); }; })); await attendre(400); if (!ok) return stop(false);
    }
    stop(true);
  }
}
