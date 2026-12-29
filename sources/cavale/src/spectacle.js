/* Tout ce qui bouge : poursuite de l'accueil, révélation du camp, coups d'éclat pendant la partie, radar, confettis. */
const $ = id => document.getElementById(id), calme = matchMedia('(prefers-reduced-motion: reduce)').matches, attendre = ms => new Promise(r => setTimeout(r, ms));
export const ACC = { concierge: '#ff5fa2', facteur: '#ffd21f', livreur: '#12e0c4', electricien: '#ff8a2a', chat: '#a06bff', mamie: '#ff3f8e' };
const K = Object.keys(ACC), h = t => t[Math.floor(Math.random() * t.length)];
export const image = (k, pose, cl = '') => `<img class="${cl}" src="img/${pose}-${k}.webp" alt="" draggable="false">`;
export const rayons = c => `<i class="rayons" style="--c:${c}"></i>`;

/* accueil : des poursuites traversent la rue, la poussière flotte dans les néons */
export const accueil = (() => {
  let on = false, id = 0, t = 0, sens = 1; const c = $('poussiere'), x = c.getContext('2d'); let w, H, P = [];
  function taille() { const d = Math.min(1.5, devicePixelRatio || 1); w = c.clientWidth; H = c.clientHeight; c.width = w * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); P = Array.from({ length: 34 }, () => ({ x: Math.random() * w, y: Math.random() * H, r: .8 + Math.random() * 2.2, v: 6 + Math.random() * 16, p: Math.random() * 7, c: h(['#ffd27a', '#ff7ac8', '#7ad8ff', '#ffffff']) })); }
  function dessine(n) { const dt = Math.min(.05, (n - t) / 1000 || 0); t = n; x.clearRect(0, 0, w, H); for (const p of P) { p.y -= p.v * dt; p.x += Math.sin(n / 1400 + p.p) * 9 * dt; if (p.y < -8) { p.y = H * .8; p.x = Math.random() * w; } x.globalAlpha = .28 + .4 * Math.abs(Math.sin(n / 900 + p.p)); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } if (on) id = requestAnimationFrame(dessine); }
  async function poursuites() {
    const z = $('piste'); while (on) {
      const [f, a, b] = [...K].sort(() => Math.random() - .5); sens = -sens; z.innerHTML = [[f, 0, 0], [a, 1.05, 4], [b, 1.6, -7]].map(([k, r, y]) => `<div class="coureur" style="--s:${sens};--r:${r}s;--y:${y}px"><i class="court" style="background-image:url(img/course-${k}.webp)"></i><u></u></div>`).join(''); await attendre(5600);
    } z.innerHTML = '';
  }
  const pencher = ev => { const X = ev.gamma != null ? Math.max(-1, Math.min(1, ev.gamma / 28)) : (ev.clientX / innerWidth - .5) * 2; $('scene').style.setProperty('--px', X.toFixed(3)); };
  addEventListener('resize', () => { if (on) taille(); });
  return { lancer() { if (on) return; on = true; if (calme) return; taille(); id = requestAnimationFrame(dessine); poursuites(); addEventListener('deviceorientation', pencher); addEventListener('pointermove', pencher); }, arreter() { on = false; cancelAnimationFrame(id); removeEventListener('deviceorientation', pencher); removeEventListener('pointermove', pencher); } };
})();

/* début de partie : ton camp, en plein écran */
let fermerRev = 0;
export function revelation({ role, perso, minutes, allies, cache }) {
  const z = $('revelation'), f = role === 'fugitif', c = f ? '#1fe0c4' : '#ff3d6e'; clearTimeout(fermerRev);
  z.className = f ? 'f' : 'c'; z.innerHTML = `${rayons(c)}<div class="bandes"><i></i><i></i><i></i></div><p class="tues">Tu es</p><h2 class="grosRole">${[...(f ? 'Fugitif' : 'Chasseur')].map((l, i) => `<span style="--i:${i}">${l}</span>`).join('')}</h2>${image(perso, 'pose', 'heros')}<p class="consigne">${f ? cache ? `${minutes} min pour te cacher. Une fois en place, appuie sur « Je me planque ici ».` : `${minutes} min pour disparaître. Reste dans la zone.` : cache ? `Laisse-leur ${minutes} min, puis trouve-les et prends-les en photo.` : `Laisse-leur ${minutes} min d’avance, puis attrape-les tous.`}</p>${allies ? `<p class="allies">${allies}</p>` : ''}<button class="btn blanc">C’est parti</button>`;
  z.hidden = false; const fin = () => { clearTimeout(fermerRev); if (z.hidden || z.classList.contains('sort')) return; z.classList.add('sort'); setTimeout(() => { z.hidden = true; z.innerHTML = ''; }, calme ? 0 : 480); };
  z.onclick = fin; fermerRev = setTimeout(fin, 7000);
}
export const cacherRevelation = () => { clearTimeout(fermerRev); $('revelation').hidden = true; };

/* coup d'éclat : court, et il ne bloque jamais l'écran (on est dans la rue) */
let finCoup = 0;
export function coup({ titre, texte = '', perso, pose = 'pose', c = '#ffcb2e', ms = 2100 }) {
  const z = $('coup'); clearTimeout(finCoup); z.className = ''; z.style.setProperty('--c', c); z.innerHTML = `<div class="coupBande"><i></i>${perso ? image(perso, pose) : ''}<div><b>${titre}</b>${texte ? `<span>${texte}</span>` : ''}</div></div>`; void z.offsetWidth; z.className = 'on'; finCoup = setTimeout(() => { z.className = 'off'; finCoup = setTimeout(() => { z.className = ''; z.innerHTML = ''; }, 320); }, ms);
}
export function secousse(el) { if (calme || !el) return; el.classList.remove('secoue'); void el.offsetWidth; el.classList.add('secoue'); setTimeout(() => el.classList.remove('secoue'), 520); }
export function radar(c = '#ff3d6e') { const z = $('radar'); z.style.setProperty('--c', c); z.classList.remove('on'); void z.offsetWidth; z.classList.add('on'); setTimeout(() => z.classList.remove('on'), 2700); }

export function confettis(cols = ['#ffcb2e', '#ff3d6e', '#1fe0c4', '#9b6bff', '#ffffff'], ms = 4200) {
  if (calme) return; const c = $('confettis'), x = c.getContext('2d'), d = Math.min(2, devicePixelRatio || 1), w = innerWidth, H = innerHeight; c.width = w * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); c.style.display = 'block'; const t0 = performance.now(); let t = t0;
  const P = Array.from({ length: 150 }, (_, i) => { const g = i % 2; return { x: g ? -10 : w + 10, y: H * (.35 + Math.random() * .25), vx: (g ? 1 : -1) * (90 + Math.random() * 420), vy: -380 - Math.random() * 520, r: Math.random() * 7, vr: (Math.random() - .5) * 14, l: 6 + Math.random() * 8, c: h(cols), f: Math.random() * 7 }; });
  const pas = n => { const dt = Math.min(.04, (n - t) / 1000); t = n; x.clearRect(0, 0, w, H); for (const p of P) { p.vy += 640 * dt; p.vx *= 1 - .9 * dt; p.vy = Math.min(p.vy, 210); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.scale(1, Math.cos(n / 130 + p.f)); x.fillStyle = p.c; x.fillRect(-p.l / 2, -p.l / 3, p.l, p.l * .66); x.restore(); } if (n - t0 < ms) requestAnimationFrame(pas); else { x.clearRect(0, 0, w, H); c.style.display = 'none'; } }; requestAnimationFrame(pas);
}
/* un nombre qui monte */
export function compter(el, n, dec = 0, ms = 900) { if (calme) { el.textContent = n.toFixed(dec).replace('.', ','); return; } const t0 = performance.now(), pas = t => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 3; el.textContent = (n * e).toFixed(dec).replace('.', ','); if (k < 1 && el.isConnected) requestAnimationFrame(pas); }; requestAnimationFrame(pas); }
