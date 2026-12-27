/* Ce qui se raconte : la couverture (avant connexion) et le Wrapped de l'année en story. */
'use strict';

// ---------- Couverture ----------
// Avant connexion, on ne montre que des nombres : jamais un pseudo ni une photo.
const mystere = (palier, texte, k = 0) => h(`div.vignette.p${palier}`, { style: { '--r': penche(k + 2) } }, h('span.photo', h('span.haut', h('span', '?'), h('small', texte)), h('span.sans.inconnu', '?')));
async function couverture(souci) {
  document.title = 'Passione';
  const etat = h('p.etat', { 'aria-live': 'polite' }, 'Une vignette par pote.'), cases = h('div.cases', { 'aria-hidden': 'true' }), lot = h('p'), suite = h('div.dedans');
  const entrer = () => h('a.bouton.jaune', { href: 'connexion' }, 'Se connecter avec Discord');
  $app.replaceChildren(h('div.couverture',
    h('h1', 'Passione'),
    h('div.plat', h('main.intro', { id: 'page', style: { margin: '0', padding: '0' } },
      souci && SOUCIS[souci] && h('p.souci', { role: 'alert' }, SOUCIS[souci]), etat, lot, entrer(),
      h('small', 'L\'album est réservé aux membres du serveur. Déjà sur Discord ? Tape ', h('b', '/site'), ' et le bot t\'ouvre la porte.')), cases)), suite);
  const s = await api('api/public').catch(() => null);
  if (!s?.pret) { lot.remove(); if (souci !== 'bot') etat.textContent = 'Une vignette par pote. Le bot redémarre, l\'album rouvre dans 2 à 3 minutes.'; setTimeout(() => !D && etat.isConnected && couverture(souci), 20_000); return; }
  etat.textContent = `${pl(s.membres, 'pote')} dans l'album, ${s.vocal ? `${fmt(s.vocal)} en vocal en ce moment` : 'personne en vocal pour l\'instant'}.`;
  if (s.loterie.jackpot) lot.replaceChildren(`Jackpot de la loterie : ${fmt(s.loterie.jackpot)} pièces, tirage dans `, jusqua(s.loterie.tirage), '.'); else lot.remove();
  const large = innerWidth >= 900, n = Math.min(s.membres, large ? 24 : 20);
  cases.replaceChildren(...Array.from({ length: n }, (_, k) => h('span.vide', k === n - 1 && s.membres > n ? `+${s.membres - n + 1}` : String(k + 1))));
  collage(cases);

  // La suite de la page : ce qu'il y a dedans, avec une roue à essayer
  const r = roue(s.roue), dit = h('p.issue', { 'aria-live': 'polite' }), b = h('button.bouton', { type: 'button' }, 'Lancer la roue pour de faux');
  b.addEventListener('click', async () => { b.disabled = true; dit.textContent = ''; let x = Math.random() * s.roue.reduce((q, [p]) => q + p, 0), prix = 0; for (const [p, v] of s.roue) { x -= p; if (x < 0) { prix = v; break; } } await r.tourne(prix); dit.textContent = `${fmt(prix)} pièces… si t'étais connecté.`; if (prix >= 500) confettis(50); b.disabled = false; });
  const t = s.total;
  suite.replaceChildren(
    h('section.bloc.recap', h('p.dela', `${fmt(t.heures)} heures de vocal, ${fmt(t.messages)} messages, ${fmt(t.persos)} persos attrapés et ${fmt(t.succes)} succès débloqués.`), h('p.note', 'Et ça bouge en direct, à chaque message et à chaque vocal.')),
    h('section.bloc', h('h2', 'Ta vignette monte en gamme'), h('p.note', { style: { 'margin-top': '8px' } }, 'Parle, passe en vocal, et la couleur change avec ton niveau.'),
      h('ul.gamme', s.paliers.map((p, k) => h('li', mystere(k + 1, `niv. ${p.level}`, k), h('b', p.name.replace(/^\S+\s/, '')))))),
    h('section.stand.roue-stand.bloc', h('div', r.el), h('div.stand-texte', h('h3', 'Joue avec tes vraies pièces'), h('p', 'La roue du jour, le coffre, les tickets à gratter et les paquets de persos : tout ce que fait le bot, sans quitter la page.'), b, dit)),
    h('section.bloc', h('h2', 'Et aussi dedans'), h('ul.aussi', [['Le vocal en direct', 'Qui est là, dans quel salon, qui stream.'], ['Le journal', 'Les niveaux, les casses et les gros coups de chacun.'], ['Les souvenirs', 'Les photos et vidéos du salon media.'], ['Ton Wrapped', 'Ton année sur le serveur, en story.'], ['Versus', 'Deux potes face à face, tout est comparé.'], ['Qui est-ce ?', 'Reconnais la bande sur des photos floues.']].map(([a, c]) => h('li', h('b', a), h('span', c)))), h('p', { style: { 'margin-top': '32px' } }, entrer())),
    h('section.bloc', h('h2', 'Ouvert à tous'), h('p.note', { style: { 'margin-top': '8px' } }, 'Ces deux jeux marchent sans connexion.'), jeuxBande()));
}
function collage(cases) { // des vignettes mystère viennent se coller dans les cases vides
  const l = [...cases.children].slice(0, -1).sort(() => Math.random() - 0.5).slice(0, Math.ceil(cases.children.length * 0.4));
  l.forEach((c, k) => setTimeout(() => { if (!c.isConnected) return; const v = mystere([0, 1, 0, 2, 3, 0, 4, 1, 2, 5][k % 10], '', +c.textContent || k); v.querySelector('.haut span').textContent = c.textContent; c.replaceWith(h('div.colle', v)); }, calme.matches ? 0 : 500 + k * 420));
}

// ---------- Wrapped ----------
const saison = () => { const d = new Date(), m = d.getMonth(); return m === 11 ? d.getFullYear() : m === 0 ? d.getFullYear() - 1 : null; };
function annonceRecit() {
  const an = saison(); if (!an) return null;
  return h('section.bloc', h('button.affiche', { type: 'button', onclick: () => recit(an) }, h('span.dela', `Ton Wrapped ${an}`), h('span', 'Ton année sur le serveur, en quelques pages.'), h('span.go', 'Regarder')));
}
const place = (p, k) => D.potes.filter((x) => x[k] > p[k]).length + 1, eme = (n) => (n === 1 ? '1er' : `${n}e`);
function pagesRecit(an) {
  const p = pote(D.moi.id), duo = D.duos.find((x) => x.includes(p.id)), ami = duo && pote(duo[0] === p.id ? duo[1] : duo[0]), mien = (P?.persos || []).filter((c) => c.a === p.id), jours = p.voc / 1440, total = D.potes.reduce((s, x) => s + x.voc, 0), top = D.duos[0];
  const succes = p.badges.slice(0, 6).map((k) => D.succes[k]);
  return [
    ['rouge', h('p.moyen', `${an}, ton année dans la bande`), h('div.r-vignette', vignette(p, { bouton: false }))],
    ['ciel', h('p.moyen', 'Tu as passé'), h('p.enorme', heures(p.voc)), h('p.moyen', 'en vocal.'), h('p', jours >= 1 ? `Mis bout à bout, ça fait ${jours.toFixed(1).replace('.0', '').replace('.', ',')} jours sans raccrocher.` : p.voc > 0 ? `De quoi regarder ${pl(Math.max(1, Math.round(p.voc / 24)), 'épisode')} d'anime.` : 'Le vocal t\'attend en janvier.'), p.voc > 0 && h('p', h('b', `${eme(place(p, 'voc'))} du serveur.`))],
    ami && ['jaune', h('p.moyen', 'Ton pote de vocal numéro un'), h('div.r-duo', vignette(p, { bouton: false }), vignette(ami, { bouton: false })), h('p.moyen', h('b', `${heures(duo[2])} ensemble`)), h('p', `${ami.nom} doit connaître tous tes secrets.`)],
    ['nuit', h('p.moyen', 'Tu as écrit'), h('p.enorme', fmt(p.msg)), h('p.moyen', p.msg > 1 ? 'messages.' : 'message.'), h('p', h('b', `${eme(place(p, 'msg'))} bavard du serveur.`))],
    mien.length > 0 && ['rouge', h('p.moyen', 'Ton plus beau perso'), h('div.r-vignette', perso(mien[0], false)), h('p', `Le numéro ${mien[0].rang} de tous les persos, sur ${pl(mien.length, 'perso')} dans ta collection.`)],
    ['jaune', h('p.moyen', 'Tu finis l\'année avec'), h('p.enorme', fmt(p.coins + (D.moi.banque || 0))), h('p.moyen', 'pièces.'), h('p', `${fmt(p.coins)} sur toi, ${fmt(D.moi.banque || 0)} bien au chaud en banque.`)],
    succes.length > 0 && ['ciel', h('p.moyen', `${pl(p.badges.length, 'succès', 'succès')} dans la poche`), h('ul.r-succes', succes.map((s) => h('li', h('span', { 'aria-hidden': 'true' }, s.e), s.nom)))],
    ['nuit', h('p.moyen', 'Et la bande, tous ensemble'), h('p.enorme', `${fmt(total / 60)} h`), h('p.moyen', 'de vocal.'), top && h('p', `Le duo de l'année : ${pote(top[0]).nom} et ${pote(top[1]).nom}, ${heures(top[2])}.`)],
    ['rouge', h('p.moyen', 'À garder, ou à envoyer'), h('div.r-carte')],
  ].filter(Boolean);
}
async function recit(an) {
  await chargePersos().catch(() => null);
  const l = pagesRecit(an), d = h('dialog.recit', { 'aria-label': `Ton Wrapped ${an}`, onclose: () => d.remove() }), barres = h('div.r-barres', { 'aria-hidden': 'true' }, l.map(() => h('i'))), scene = h('div.r-scene', { 'aria-live': 'polite' });
  let n = 0;
  const va = (k) => {
    if (k < 0) k = 0; if (k >= l.length) return d.close();
    n = k; const [ton, ...corps] = l[n]; d.dataset.ton = ton; scene.replaceChildren(h('div.r-page', corps)); [...barres.children].forEach((b, q) => b.classList.toggle('vu', q <= n));
    d.querySelector('.r-nav .bouton').textContent = n === l.length - 1 ? 'Terminer' : 'Suivant';
    if (n === l.length - 1) carteFinale(scene.querySelector('.r-carte'), an);
  };
  d.append(barres, h('button.r-fermer', { type: 'button', 'aria-label': 'Fermer', onclick: () => d.close() }, '×'), scene, h('div.r-nav', h('button', { type: 'button', onclick: () => va(n - 1) }, 'Retour'), h('button.bouton.jaune', { type: 'button', onclick: () => va(n + 1) }, 'Suivant')));
  scene.addEventListener('click', (e) => { if (e.target.closest('button, a, canvas')) return; va(e.clientX < innerWidth * 0.3 ? n - 1 : n + 1); });
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') va(n + 1); if (e.key === 'ArrowLeft') va(n - 1); });
  document.body.append(d); va(0); d.showModal(); d.querySelector('.r-nav .bouton').focus();
}
// Une image à partager, dessinée ici : elle ne contient que tes chiffres à toi
async function carteFinale(z, an) {
  const p = pote(D.moi.id), c = h('canvas', { width: 1080, height: 1350, role: 'img', 'aria-label': `Résumé ${an} de ${p.nom}` }), g = c.getContext('2d');
  await Promise.all(['400 80px Dela', '700 40px Barlow', '700 60px "Barlow SC"'].map((f) => document.fonts.load(f))).catch(() => {});
  const img = await new Promise((ok) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = p.av; });
  const T = (t, x, y, f, coul, larg) => { g.font = f; g.fillStyle = coul; g.fillText(t, x, y, larg); };
  g.fillStyle = '#e5203f'; g.fillRect(0, 0, 1080, 1350);
  T('Passione', 62, 190, '400 172px Dela', '#fff', 960); T(`${an}`, 66, 268, '700 56px Barlow', '#ffd21f');
  g.save(); g.translate(290, 700); g.rotate(-0.05); g.shadowColor = 'rgba(27,17,69,.45)'; g.shadowBlur = 40; g.shadowOffsetY = 22; g.fillStyle = '#fff'; g.fillRect(-218, -316, 436, 632); g.shadowColor = 'transparent';
  g.fillStyle = ['#4c8dff', '#e39a5f', '#c5cfdf', '#ffd21f', '#b9a2ff', '#ffb52e'][p.palier]; g.fillRect(-198, -296, 396, 96); T(String(p.n), -174, -226, '400 58px Dela', '#0d0730'); g.textAlign = 'right'; T(`niv. ${p.niv}`, 178, -230, '700 48px "Barlow SC"', '#0d0730'); g.textAlign = 'left';
  if (img) g.drawImage(img, -198, -200, 396, 396); else { g.fillStyle = '#4c8dff'; g.fillRect(-198, -200, 396, 396); }
  T(p.nom, -190, 278, '700 62px "Barlow SC"', '#1b1145', 380); g.restore();
  [[heures(p.voc), 'en vocal'], [fmt(p.msg), 'messages'], [fmt(p.persos), 'persos'], [`${p.badges.length}`, 'succès']].forEach(([a, b], k) => { T(a, 560, 470 + k * 150, '400 78px Dela', '#fff', 470); T(b, 564, 520 + k * 150, '700 38px Barlow', '#ffd0d7'); });
  const duo = D.duos.find((x) => x.includes(p.id));
  g.fillStyle = '#1b1145'; g.fillRect(0, 1140, 1080, 210); T(duo ? `${heures(duo[2])} avec le même pote de vocal` : 'L\'album de la bande', 66, 1236, '700 46px Barlow', '#fff', 950); T('passione.cv', 66, 1300, '700 40px Barlow', '#ffd21f');
  const nom = `passione-${an}.png`, blob = await new Promise((ok) => { try { c.toBlob(ok, 'image/png'); } catch { ok(null); } });
  if (!z.isConnected) return;
  z.replaceChildren(c);
  if (!blob) return;
  const f = new File([blob], nom, { type: 'image/png' }), lien = URL.createObjectURL(blob);
  z.append(h('div.actions', navigator.canShare?.({ files: [f] }) && h('button.bouton.jaune', { type: 'button', onclick: () => navigator.share({ files: [f] }).catch(() => {}) }, 'Partager'), h('a.bouton', { href: lien, download: nom }, 'Télécharger l\'image')));
}
