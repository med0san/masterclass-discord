/* La page Jouer : roue, coffre, ticket à gratter, rolls, plus Versus et « Qui est-ce ? ».
   Les quatre premiers utilisent les vraies pièces : le serveur lance les commandes du bot, la page ne fait que montrer le résultat. */
'use strict';
const pause = (ms) => new Promise((ok) => setTimeout(ok, calme.matches ? 0 : ms));
const NS = 'http://www.w3.org/2000/svg';
function dessin(tag, attrs = {}, ...kids) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids.flat(3)); return e; }

// ---------- La roue, à l'échelle ----------
// Chaque part a la taille de sa vraie chance (la fine tranche dorée = 1 sur 100). Les gros lots communs sont coupés en plusieurs parts.
const TONS = { 10000: ['#ffd21f', '#1b1145'], 2000: ['#1b1145', '#ffd21f'], 500: ['#4c8dff', '#0d0730'], 200: ['#ffffff', '#1b1145'], 50: ['#f59db0', '#1b1145'] };
function parts(table) {
  const total = table.reduce((s, [p]) => s + p, 0), files = table.map(([poids, prix]) => { const n = poids >= 15 ? 4 : poids >= 4 ? 2 : 1; return Array.from({ length: n }, () => ({ prix, a: (poids / total / n) * 360 })); });
  const out = []; // on alterne les lots autour de la roue
  for (let k = 0; files.some((f) => f.length); k++) { const f = files[k % files.length]; if (f.length) out.push(f.pop()); }
  let d = 0; for (const p of out) { p.de = d; d += p.a; } return out;
}
function roue(table) {
  const l = parts(table), pt = (a, r) => { const t = ((a - 90) * Math.PI) / 180; return `${(100 + r * Math.cos(t)).toFixed(2)} ${(100 + r * Math.sin(t)).toFixed(2)}`; };
  const g = dessin('g', {}, l.map((p) => {
    const [fond, encre] = TONS[p.prix] || ['#fff', '#1b1145'], m = p.de + p.a / 2, part = dessin('path', { d: `M100 100L${pt(p.de, 96)}A96 96 0 0 1 ${pt(p.de + p.a, 96)}Z`, fill: fond, stroke: '#1b1145', 'stroke-width': 0.8 });
    if (p.a < 6) return [part];
    const t = dessin('text', { x: 100, y: 14, transform: `rotate(${m} 100 100)`, 'text-anchor': 'middle', fill: encre, class: 'lot', 'font-size': p.a < 12 ? 6.4 : 9.5 }); t.textContent = p.a < 12 ? '2k' : fmt(p.prix); return [part, t];
  }));
  g.style.transformOrigin = '100px 100px';
  const s = dessin('svg', { viewBox: '0 0 200 200', class: 'roue', role: 'img', 'aria-label': `Roue : ${table.map(([p, x]) => `${fmt(x)} pièces, ${p} chances sur 100`).join(' ; ')}` }, dessin('circle', { cx: 100, cy: 100, r: 99, fill: '#1b1145' }), g, dessin('circle', { cx: 100, cy: 100, r: 15, fill: '#fff', stroke: '#1b1145', 'stroke-width': 3 }), dessin('path', { d: 'M91 0h18l-9 19z', fill: '#ffd21f', stroke: '#1b1145', 'stroke-width': 2, 'stroke-linejoin': 'round' }));
  let angle = 0;
  return { el: s, async tourne(prix) {
    const choix = l.filter((p) => p.prix === prix), p = choix[Math.floor(Math.random() * choix.length)], vise = p.de + p.a * (0.2 + Math.random() * 0.6);
    angle = Math.ceil(angle / 360) * 360 + 360 * 6 - vise;
    g.style.transition = calme.matches ? 'none' : 'transform 4.6s cubic-bezier(.12, .72, .08, 1)'; g.style.transform = `rotate(${angle}deg)`;
    await pause(4700);
  } };
}
const issue = () => h('p.issue', { 'aria-live': 'polite' });

function blocRoue(m) {
  const r = roue(D.jeux.roue), dit = issue(), b = h('button.bouton.jaune', { type: 'button', disabled: !m.roue }, m.roue ? 'Tourner la roue' : 'Reviens demain');
  b.addEventListener('click', async () => {
    b.disabled = true; dit.textContent = '';
    const x = await jouerA('roue');
    if (x.refus) { dit.textContent = x.refus; return; }
    enJeu = true; await r.tourne(x.r.base); enJeu = false;
    dit.textContent = `+${fmt(x.r.gain)} pièces${x.r.base >= 10000 ? '. LE MÉGA !' : x.r.base >= 2000 ? ', gros lot !' : '.'}`; b.textContent = 'Reviens demain';
    if (x.r.base >= 500) confettis(x.r.base >= 2000 ? 90 : 40); solde();
  });
  return h('section.stand.roue-stand', h('div', r.el), h('div.stand-texte', h('h3', 'La roue du jour'), h('p', 'Gratuite, une fois par jour. Les parts sont à l\'échelle : la fine tranche dorée, c\'est le 10 000.'), b, dit));
}

// ---------- Le coffre ----------
function coffreSvg() {
  const couvercle = dessin('g', { class: 'couvercle' }, dessin('path', { d: 'M18 62c0-26 16-38 82-38s82 12 82 38v6H18z', fill: '#e5203f', stroke: '#0d0730', 'stroke-width': 5, 'stroke-linejoin': 'round' }), dessin('path', { d: 'M48 27v40M152 27v40', stroke: '#ffd21f', 'stroke-width': 9 }));
  return dessin('svg', { viewBox: '0 0 200 160', class: 'coffre', 'aria-hidden': 'true' }, dessin('path', { d: 'M26 70h148v20H26z', fill: '#ffd21f', class: 'lueur' }), dessin('path', { d: 'M18 72h164v70a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z', fill: '#b9112d', stroke: '#0d0730', 'stroke-width': 5, 'stroke-linejoin': 'round' }), dessin('path', { d: 'M48 74v74M152 74v74', stroke: '#ffd21f', 'stroke-width': 9 }), couvercle, dessin('path', { d: 'M84 58h32v26a16 16 0 0 1-32 0z', fill: '#ffd21f', stroke: '#0d0730', 'stroke-width': 4 }), dessin('circle', { cx: 100, cy: 74, r: 5, fill: '#0d0730' }));
}
const attente = (b, t, nom) => { // un bouton qui se réactive tout seul quand l'attente est finie
  const maj = () => { const l = t - Date.now(); b.disabled = l > 0; b.replaceChildren(l > 0 ? 'Encore' : nom, ...(l > 0 ? [jusqua(t, 'un instant')] : [])); if (l > 0) setTimeout(() => b.isConnected && maj(), l + 300); };
  maj();
};
function blocCoffre(m) {
  const s = coffreSvg(), dit = issue(), b = h('button.bouton.jaune', { type: 'button' }), nom = `Ouvrir pour ${fmt(D.jeux.coffre.prix)}`;
  attente(b, m.coffre, nom);
  b.addEventListener('click', async () => {
    b.disabled = true; dit.textContent = ''; s.classList.remove('ouvert'); s.classList.add('tremble');
    const [x] = await Promise.all([jouerA('coffre'), pause(900)]);
    s.classList.remove('tremble');
    if (x.refus) { dit.textContent = x.refus; attente(b, D.moi.coffre, nom); return; }
    s.classList.add('ouvert'); await pause(260);
    const net = x.r.gain - x.r.prix;
    dit.textContent = x.r.jackpot ? `JACKPOT ×50 ! +${fmt(x.r.gain)} pièces !` : `${fmt(x.r.gain)} pièces dedans (${net >= 0 ? '+' : '−'}${fmt(Math.abs(net))}).`;
    if (net > 0) confettis(x.r.jackpot ? 120 : 30);
    solde(); attente(b, D.moi.coffre, nom);
  });
  return h('section.stand.coffre-stand', h('div', s), h('div.stand-texte', h('h3', 'Le coffre mystère'), h('p', `Une chance sur 100 de repartir avec ${fmt(D.jeux.coffre.jackpot)}. En moyenne, il rend un peu moins que sa mise.`), b, dit));
}

// ---------- Le ticket à gratter ----------
function blocTicket(m) {
  const prix = 200, dit = issue(), b = h('button.bouton', { type: 'button' }), nom = `Acheter un ticket à ${prix}`, zone = h('div.ticket-zone', h('div.ticket-vide', 'Trois symboles pareils et c\'est gagné'));
  attente(b, m.gratter, nom);
  b.addEventListener('click', async () => {
    b.disabled = true; dit.textContent = '';
    const x = await jouerA('gratter');
    if (x.refus) { dit.textContent = x.refus; attente(b, D.moi.gratter, nom); return; }
    enJeu = true; solde(x.r.gain); // le gain reste caché tant qu'on n'a pas gratté
    const cases = h('div.ticket-cases', x.r.grille.map((e) => h('span', e))), c = h('canvas', { 'aria-hidden': 'true' }), tout = h('button.mini', { type: 'button', onclick: () => fini() }, 'Tout gratter');
    zone.replaceChildren(cases, c); dit.replaceChildren('Gratte avec le doigt ou la souris. ', tout);
    let ok = false;
    const fini = () => { if (ok) return; ok = true; enJeu = false; c.classList.add('parti'); setTimeout(() => c.remove(), 500);
      if (x.r.gain) for (const e of cases.children) if (e.textContent === x.r.sym) e.classList.add('gagne');
      dit.textContent = x.r.gain ? `Trois ${x.r.sym} : +${fmt(x.r.gain)} pièces !` : 'Pas de triple cette fois.'; if (x.r.gain > prix) confettis(x.r.gain >= 5000 ? 110 : 45);
      solde(); attente(b, D.moi.gratter, nom); };
    const larg = zone.clientWidth, haut = zone.clientHeight, k = Math.min(2, devicePixelRatio || 1); c.width = larg * k; c.height = haut * k;
    const g = c.getContext('2d', { willReadFrequently: true }); g.scale(k, k);
    g.fillStyle = '#c5cfdf'; g.fillRect(0, 0, larg, haut); g.fillStyle = '#aab6ca'; g.font = '400 15px Dela, sans-serif';
    for (let y = 0; y < haut + 30; y += 30) for (let q = (y / 30) % 2 ? -50 : 0; q < larg; q += 104) g.fillText('Passione', q, y);
    g.globalCompositeOperation = 'destination-out'; g.lineWidth = 38; g.lineCap = 'round'; g.lineJoin = 'round';
    let avant = null, coups = 0;
    const gratte = (e) => { if (ok || (e.pointerType === 'mouse' && !e.buttons)) { avant = null; return; } const z = c.getBoundingClientRect(), p = [e.clientX - z.left, e.clientY - z.top]; g.beginPath(); g.moveTo(...(avant || p)); g.lineTo(p[0] + 0.1, p[1]); g.stroke(); avant = p;
      if (++coups % 12 === 0) { const d = g.getImageData(0, 0, c.width, c.height).data; let v = 0, n = 0; for (let q = 3; q < d.length; q += 4 * 53) { n++; if (d[q] < 40) v++; } if (v / n > 0.58) fini(); } };
    c.addEventListener('pointerdown', (e) => { try { c.setPointerCapture(e.pointerId); } catch { /* tant pis */ } avant = null; gratte(e); }); c.addEventListener('pointermove', gratte); c.addEventListener('pointerup', () => { avant = null; });
  });
  return h('section.stand.ticket-stand', h('div', zone), h('div.stand-texte', h('h3', 'Le ticket à gratter'), h('ul.lots', D.jeux.gratter.map(([s, x]) => h('li', h('span', { 'aria-hidden': 'true' }, `${s}${s}${s}`), h('b.num', fmt(x))))), b, dit));
}

// ---------- Les rolls : un paquet à déchirer ----------
function blocRoll(m) {
  const dit = issue(), zone = h('div.paquet-zone'), b = h('button.bouton.jaune', { type: 'button' }), prends = h('button.bouton', { type: 'button', hidden: true });
  const nomme = () => { const n = D.moi.rolls; b.textContent = n ? `Ouvrir un paquet (${pl(n, 'gratuit')})` : `Ouvrir un paquet pour ${fmt(D.jeux.roll)}`; };
  const paquet = () => h('div.paquet', { 'aria-hidden': 'true' }, h('span.dela', 'Passione'), h('span', 'Un perso'));
  let minuteur;
  zone.append(paquet()); nomme();
  b.addEventListener('click', async () => {
    b.disabled = true; prends.hidden = true; dit.textContent = ''; clearInterval(minuteur); const pq = paquet(); zone.replaceChildren(pq); pq.classList.add('secoue');
    const [x] = await Promise.all([jouerA('roll'), pause(700)]);
    pq.classList.remove('secoue');
    if (x.refus) { dit.textContent = x.refus; b.disabled = false; nomme(); return; }
    P ||= await chargePersos().catch(() => null);
    const c = { ...x.r.perso, a: x.r.a }, qui = c.a && pote(c.a);
    pq.classList.add('dechire'); await pause(420);
    const carte = P ? perso(c) : h('p', c.nom); carte.classList.add('sort'); zone.replaceChildren(carte);
    if (c.rar <= 1) confettis(c.rar === 0 ? 120 : 50);
    b.disabled = false; nomme(); solde();
    if (c.a) { dit.textContent = `${c.nom}. ${c.a === D.moi.id ? 'Tu l\'as déjà.' : `Déjà pris par ${qui?.nom || 'quelqu\'un'}.`}`; return; }
    dit.textContent = `${c.nom}${c.serie ? `, de ${c.serie}` : ''}.`;
    const attend = D.moi.claim > Date.now();
    prends.hidden = false; prends.disabled = attend; prends.textContent = attend ? 'Tu as déjà claim il y a moins de 2 h' : 'Claim';
    minuteur = setInterval(() => { const s = Math.ceil((x.r.fin - Date.now()) / 1000); if (s <= 0) { clearInterval(minuteur); prends.hidden = true; dit.textContent = `Trop tard pour ${c.nom}.`; } else if (!attend) prends.textContent = `Claim (${s} s)`; }, 1000);
    prends.onclick = async () => { prends.disabled = true; const y = await jouerA('claim', { cle: x.r.cle }); clearInterval(minuteur); prends.hidden = true; if (y.refus) { dit.textContent = y.refus; return; } P = null; dit.textContent = `${c.nom} est à toi !`; confettis(60); zone.firstChild?.classList.add('a-toi'); };
  });
  return h('section.stand.roll-stand', h('div', zone), h('div.stand-texte', h('h3', 'Les paquets de persos'), h('p', 'Six gratuits par heure. Ton roll s\'affiche aussi sur Discord : claim vite, les autres peuvent te le prendre.'), h('div.actions', b, prends), dit));
}

// ---------- La page ----------
let enJeu = false; // une animation est en cours : on ne redessine pas la page par-dessus
function solde(cache = 0) { const e = document.getElementById('solde'), me = pote(D.moi.id); if (!e || !me) return; const de = +e.dataset.v, a = me.coins - cache, t0 = performance.now(); e.dataset.v = a; if (calme.matches || de === a) { e.textContent = fmt(a); return; }
  const pas = (t) => { const k = Math.min(1, (t - t0) / 700); e.textContent = fmt(de + (a - de) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); }
const GUIDES = [['economy', 'Économie'], ['bank', 'Banque'], ['casino', 'Casino'], ['lottery', 'Loterie'], ['market', 'Bourse'], ['heists', 'Braquages'], ['gacha', 'Roll anime'], ['ranks', 'Classements'], ['events', 'Événements'], ['gaming', 'Gaming'], ['fun', 'Fun'], ['birthdays', 'Anniversaires'], ['ideas', 'Idées']];
const jeuBande = (nom, texte, ...liens) => h('article.jeu', h('div', h('h3', nom), h('p', texte)), h('div.actions', liens.map(([t, href], k) => h('a.bouton' + (k ? '' : '.jaune'), { href }, t))));
const jeuxBande = () => h('div', jeuBande('Raclette Royale', 'Le jeu de soirée. La télé affiche la partie, chaque téléphone devient une manette.', ['Jouer sur ton téléphone', '/soiree'], ['Ouvrir sur la télé', '/soiree/tv']),
  jeuBande('Cavale', 'La chasse à l\'homme en vrai, dehors, avec le GPS de vos téléphones.', ['Jouer', '/cavale'], ['Appli Android', '/appli-cavale']));
function pageJouer() {
  const m = D.moi, me = pote(m.id), pret = me && !m.nouveau;
  return [h('section.bloc', h('div.tete', h('h2', 'Jouer'), me && h('p.bourse', h('span.num', { id: 'solde', 'data-v': me.coins }, fmt(me.coins)), ' pièces sur toi')),
    D.folle && h('p.vif', h('span', `Heure folle : tes gains comptent ×${D.folle.mult}`), h('span', 'encore ', jusqua(D.folle.fin, 'fini'))),
    pret ? h('div.stands', blocRoll(m), blocRoue(m), blocCoffre(m), blocTicket(m)) : h('p', 'Envoie un premier message sur le serveur : le bot t\'ouvrira un porte-monnaie avec 100 pièces.')),
  h('section.bloc', h('h2', 'Entre potes'), h('div.portes', h('a', { href: '#quiestce' }, h('span.dela', 'Qui est-ce ?'), h('span', 'Une photo floue, quatre potes, dix manches.')), h('a', { href: '#versus' }, h('span.dela', 'Versus'), h('span', 'Mets deux potes face à face et compare tout.')))),
  h('section.bloc', h('h2', 'Les jeux de la bande'), jeuxBande()),
  h('section.bloc', h('h2', 'Les guides de stratégie'), h('ul.guides', GUIDES.map(([k, nom]) => h('li', h('a', { href: `guides/${k}.pdf`, target: '_blank', rel: 'noopener' }, nom)))))];
}

// ---------- Versus ----------
let VS = null;
const DUEL = [['Niveau', 'niv', String], ['Temps en vocal', 'voc', heures], ['Messages', 'msg', fmt], ['XP cette semaine', 'wXp', fmt], ['Pièces sur soi', 'coins', fmt], ['Persos', 'persos', fmt], ['Succès', (p) => p.badges.length, fmt], ['Cours en bourse', 'prix', fmt]];
function versus() {
  const actifs = [...D.potes].filter((p) => p.xp > 0).sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  if (actifs.length < 2) return h('section.bloc', h('h2', 'Versus'), h('p', 'Il faut au moins deux potes actifs.'));
  if (!VS) { const d = D.duos.find((x) => x.includes(D.moi.id)), moi = actifs.some((p) => p.id === D.moi.id) ? D.moi.id : actifs[0].id; VS = [moi, d ? (d[0] === moi ? d[1] : d[0]) : actifs.find((p) => p.id !== moi).id]; }
  const [a, b] = VS.map(pote), v = (p, k) => (typeof k === 'function' ? k(p) : p[k]);
  let pa = 0, pb = 0;
  const lignes = DUEL.map(([nom, k, f]) => { const x = v(a, k), y = v(b, k), t = Math.max(x, y, 1); if (x > y) pa++; if (y > x) pb++; return h('li', h('b.num' + (x > y ? '.mieux' : ''), f(x)), h('span', nom), h('b.num' + (y > x ? '.mieux' : ''), f(y)), h('i', { style: { width: `${(x / t) * 50}%` } }), h('i.d', { style: { width: `${(y / t) * 50}%` } })); });
  const choix = (n) => h('select', { id: 'vs' + n, 'aria-label': n ? 'Deuxième pote' : 'Premier pote', onchange: (e) => { VS[n] = e.target.value; if (VS[0] === VS[1]) VS[1 - n] = actifs.find((p) => p.id !== VS[n]).id; rendre(); } }, actifs.map((p) => h('option', { value: p.id, selected: p.id === VS[n] }, p.nom)));
  const ens = D.duos.find((x) => x.includes(a.id) && x.includes(b.id));
  return h('section.bloc', h('h2', 'Versus'), h('div.face', h('div', choix(0), vignette(a)), h('p.score', { 'aria-live': 'polite' }, h('span.dela', `${pa} à ${pb}`), h('span', pa === pb ? 'Égalité parfaite' : `${(pa > pb ? a : b).nom} l'emporte`)), h('div', choix(1), vignette(b))),
    h('ul.duel', lignes), ens && h('p', { style: { 'margin-top': '22px' } }, `Ensemble, ils ont passé ${heures(ens[2])} en vocal.`));
}

// ---------- Qui est-ce ? ----------
function quiEstCe() {
  const z = h('div'), l = D.potes.filter((p) => p.av && !/embed\/avatars/.test(p.av)), record = () => { try { return +localStorage.getItem('passione:quiestce') || 0; } catch { return 0; } };
  const melange = (t) => { const o = [...t]; for (let k = o.length - 1; k > 0; k--) { const q = Math.floor(Math.random() * (k + 1)); [o[k], o[q]] = [o[q], o[k]]; } return o; };
  const taille = (p, t) => p.av.replace(/size=\d+/, 'size=' + t);
  const accueilJeu = () => z.replaceChildren(h('p', 'Une photo de profil floue, quatre potes. Plus tu réponds vite, plus tu marques : 3 points, puis 2, puis 1.'), record() > 0 && h('p.note', { style: { 'margin-top': '8px' } }, `Ton record : ${record()} sur 30.`), h('p', { style: { 'margin-top': '20px' } }, h('button.bouton.jaune', { type: 'button', onclick: partie }, 'Commencer')));
  function partie() {
    const suite = melange(l).slice(0, 10); let score = 0, n = 0;
    const manche = () => {
      const p = suite[n]; if (!p || !z.isConnected) return fin();
      let pts = 3, fini = false; const img = h('img.flou', { src: taille(p, 16), alt: 'Photo de profil floue', referrerpolicy: 'no-referrer' }), barre = h('i');
      const t = [setTimeout(() => { pts = 2; img.src = taille(p, 32); }, 4000), setTimeout(() => { pts = 1; img.src = taille(p, 64); }, 8000)];
      const choix = melange([p, ...melange(l.filter((x) => x.id !== p.id)).slice(0, 3)]).map((x) => h('button.bouton', { type: 'button', onclick: (e) => { if (fini) return; fini = true; t.forEach(clearTimeout); const ok = x.id === p.id; if (ok) score += pts; img.src = taille(p, 256); img.classList.remove('flou'); barre.style.animation = 'none'; for (const q of e.currentTarget.parentElement.children) { q.disabled = true; if (q.dataset.id === p.id) q.classList.add('juste'); } if (!ok) e.currentTarget.classList.add('faux'); dit.textContent = ok ? `Oui, +${pts} !` : `Raté, c'était ${p.nom}.`; n++; setTimeout(manche, 1500); }, 'data-id': x.id }, x.nom));
      const dit = h('p.issue', { 'aria-live': 'polite' }, `Manche ${n + 1} sur ${suite.length}, ${pl(score, 'point')}`);
      z.replaceChildren(h('div.enquete', h('div.portrait', img, h('span.temps', barre)), h('div', dit, h('div.reponses', choix))));
    };
    const fin = () => { const max = suite.length * 3, bat = score > record(); if (bat) try { localStorage.setItem('passione:quiestce', score); } catch { /* pas de mémoire ici */ } if (bat && score) confettis(70); z.replaceChildren(h('p.enorme', `${score} sur ${max}`), h('p', bat ? 'Nouveau record !' : score >= max * 0.7 ? 'Tu connais ta bande.' : 'Va traîner plus souvent en vocal.'), h('p', { style: { 'margin-top': '20px' } }, h('button.bouton.jaune', { type: 'button', onclick: partie }, 'Rejouer'))); };
    manche();
  }
  if (l.length < 4) z.append(h('p', 'Il faut au moins quatre potes avec une photo de profil.')); else accueilJeu();
  return h('section.bloc', h('h2', 'Qui est-ce ?'), h('div', { style: { 'margin-top': '18px' } }, z));
}
