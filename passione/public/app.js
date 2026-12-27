/* L'album de Passione, côté navigateur. Tout le texte venant de Discord (pseudos, salons) passe par
   textContent : personne ne peut glisser du code dans son pseudo. */
'use strict';
const $app = document.getElementById('app');
const fmt = (n) => Math.floor(n).toLocaleString('fr-FR');
const heures = (min) => (min >= 60 ? `${fmt(min / 60)} h ${String(Math.floor(min % 60)).padStart(2, '0')}` : `${Math.floor(min)} min`);
const pl = (n, un, des = un + 's') => `${fmt(n)} ${n > 1 ? des : un}`;
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** h('p.note', { onclick }, 'texte', enfant…) */
function h(sel, attrs, ...kids) {
  const [tag, ...cls] = sel.split('.');
  const el = document.createElement(tag || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') for (const [p, x] of Object.entries(v)) el.style.setProperty(p, x);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) el.append(c);
  return el;
}
const svg = (d) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', d); s.append(p); return s; };
const COCHE = 'M4 12.5l5.5 5.5L20 6.5';

// ---------- Comptes à rebours ----------
function duree(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000)), j = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return j ? `${j} j ${hh} h` : hh ? `${hh} h ${String(m).padStart(2, '0')}` : m ? `${m} min` : `${s} s`;
}
const jusqua = (t, fini = 'maintenant') => h('span.num', { 'data-fin': t, 'data-fini': fini }, t > Date.now() ? duree(t - Date.now()) : fini);
setInterval(() => { for (const el of document.querySelectorAll('[data-fin]')) { const l = el.dataset.fin - Date.now(), t = l > 0 ? duree(l) : el.dataset.fini; if (el.textContent !== t) el.textContent = t; } }, 1000);

// ---------- Réseau ----------
let D = null, P = null, vus = false; // l'album, les persos
const api = async (u) => { const r = await fetch(u, { credentials: 'same-origin' }); const j = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(j.souci || 'erreur'), { souci: j.souci || 'erreur' }); return j; };
const pote = (id) => D.potes.find((p) => p.id === id);

const SOUCIS = {
  membre: 'Ce compte Discord n\'est pas sur le serveur Passione. Demande une invitation à un pote, puis reconnecte-toi.',
  expire: 'Ce lien a expiré ou a déjà servi. Connecte-toi ici, ou refais /site sur Discord.',
  annule: 'Connexion annulée. L\'album t\'attend quand tu veux.',
  discord: 'Discord a refusé la connexion. Réessaie, ou tape /site sur le serveur.',
  bot: 'Le bot redémarre. L\'album rouvre dans 2 à 3 minutes.',
};

// ---------- Vignettes ----------
const penche = (n) => `${(((n * 37) % 9) - 4) * 0.45}deg`; // toujours le même angle pour la même personne
function photo(src, alt = '') {
  const img = h('img', { src, alt, loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
  img.addEventListener('error', () => img.replaceWith(h('span.sans')), { once: true });
  return img;
}
function vignette(p, { bouton = true, k = 0 } = {}) {
  return h(`${bouton ? 'button' : 'div'}.vignette.p${p.palier}`, { type: bouton && 'button', style: { '--r': bouton ? penche(p.n) : '-1.5deg', '--k': Math.min(k, 24) }, onclick: bouton && (() => fiche(p.id)), 'aria-label': bouton && `${p.nom}, numéro ${p.n}, niveau ${p.niv}` },
    h('span.photo', h('span.haut', h('span', String(p.n)), h('small', `niv. ${p.niv}`)), photo(p.av)), h('span.nom', p.nom));
}
const rond = (p) => { const i = h('img.rond', { src: p.av, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }); i.addEventListener('error', () => i.replaceWith(h('span.rond')), { once: true }); return i; };

// ---------- Couverture ----------
async function couverture(souci) {
  document.title = 'Passione';
  const etat = h('p.etat', { 'aria-live': 'polite' }, 'Une vignette par pote.'), cases = h('div.cases', { 'aria-hidden': 'true' });
  const lot = h('p');
  $app.replaceChildren(h('div.couverture',
    h('h1', 'Passione'),
    h('div.plat',
      h('main.intro', { id: 'page', style: { margin: '0', padding: '0' } },
        souci && SOUCIS[souci] && h('p.souci', { role: 'alert' }, SOUCIS[souci]),
        etat, lot,
        h('a.bouton.jaune', { href: 'connexion' }, 'Se connecter avec Discord'),
        h('small', 'L\'album est réservé aux membres du serveur. Déjà sur Discord ? Tape ', h('b', '/site'), ' et le bot t\'ouvre la porte.')),
      cases)));
  const s = await api('api/public').catch(() => null);
  if (!s?.pret) { lot.remove(); if (souci !== 'bot') etat.textContent = 'Une vignette par pote. Le bot redémarre, l\'album rouvre dans 2 à 3 minutes.'; setTimeout(() => !D && etat.isConnected && couverture(souci), 20_000); return; }
  etat.textContent = `${pl(s.membres, 'pote')} dans l'album, ${s.vocal ? `${fmt(s.vocal)} en vocal en ce moment` : 'personne en vocal pour l\'instant'}.`;
  if (s.loterie.jackpot) lot.replaceChildren(`Jackpot de la loterie : ${fmt(s.loterie.jackpot)} pièces, tirage dans `, jusqua(s.loterie.tirage), '.'); else lot.remove();
  cases.replaceChildren(...Array.from({ length: Math.min(s.membres, 84) }, (_, k) => h('span.vide', String(k + 1))));
}

// ---------- Structure ----------
const PAGES = {
  accueil: ['Accueil', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', accueil],
  album: ['Album', 'M5 4h14v16H5zM9 4v16M12.5 9h3.5M12.5 13h3.5', album],
  classement: ['Classement', 'M3 20v-7h6v7M9 20V5h6v15M15 20v-10h6v10z', classement],
  persos: ['Persos', 'M7 3h10v14H7zM4 7v14h10M12 7l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z', persos],
  jeux: ['Jeux', 'M7 8h10a4 4 0 014 4l-1 5a2.4 2.4 0 01-4.200.8L14.500 16h-5l-1.300 1.800A2.400 2.400 0 014 17l-1-5a4 4 0 014-4zM8 10.500v3M6.500 12h3M16 11.500v1', jeux],
};
const route = () => (PAGES[location.hash.slice(1)] ? location.hash.slice(1) : 'accueil');
function cadre() {
  $app.replaceChildren(
    h('header.dos', h('div',
      h('a.titre', { href: '#accueil' }, 'Passione'),
      h('nav.onglets', { 'aria-label': 'Pages' }, Object.entries(PAGES).map(([k, [nom, d]]) => h('a', { href: '#' + k, 'data-page': k }, svg(d), nom))),
      h('button.quitter', { type: 'button', onclick: async () => { await fetch('quitter', { method: 'POST' }); D = null; history.replaceState(null, '', location.pathname); couverture(); } }, 'Se déconnecter'))),
    h('main', { id: 'page', tabindex: '-1' }), h('dialog', { id: 'fiche', 'aria-label': 'Fiche d\'un pote', onclick: (e) => e.target === e.currentTarget && e.currentTarget.close() }));
}
function rendre(neuf) {
  const r = route(), main = document.getElementById('page');
  document.title = r === 'accueil' ? 'Passione' : `${PAGES[r][0]} de Passione`;
  for (const a of document.querySelectorAll('.onglets a')) a.dataset.page === r ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const y = scrollY, garde = !neuf && document.activeElement?.id;
  main.replaceChildren(...[PAGES[r][2](neuf)].flat().filter(Boolean));
  if (neuf) scrollTo(0, 0); else { scrollTo(0, y); if (garde) document.getElementById(garde)?.focus(); }
}

// ---------- Accueil ----------
const etatVoc = (v) => (v.stream ? ['En stream', true] : v.cam ? ['Caméra', true] : v.sourd ? ['En sourdine'] : v.muet ? ['Micro coupé'] : null);
function accueil() {
  const me = pote(D.moi.id), m = D.moi, actifs = D.vocaux.filter((c) => !c.afk), n = actifs.reduce((s, c) => s + c.gens.length, 0);
  const vocal = h('section.bloc',
    h('h2', n ? `${pl(n, 'pote')} en vocal` : 'Personne en vocal'),
    D.vocaux.length ? h('div.vocal', D.vocaux.map((c) => h('div' + (c.afk ? '.dort' : ''),
      h('h3', c.nom, c.max ? h('span', `${c.gens.length} sur ${c.max}`) : null),
      h('ul.rangee', c.gens.map((v) => { const p = pote(v.id), e = etatVoc(v); return p && h('li', vignette(p), e && h(`span.signe${e[1] ? '.direct' : ''}`, e[0])); })))))
      : h('p.note', 'Lance le mouvement : rejoins «\u00a0Crée ton vocal\u00a0» sur Discord, il s\'affichera ici.'));
  return [
    (D.folle || D.boss) && h('div', D.folle && h('p.vif', h('span', `Heure folle : gains du casino ×${D.folle.mult}`), h('span', 'encore ', jusqua(D.folle.fin, 'fini'))),
      D.boss && h('div.vif.boss', h('span', D.boss.nom), h('progress', { value: D.boss.pv, max: D.boss.max, 'aria-label': 'Points de vie du boss' }), h('span.num', `${fmt(D.boss.pv)} PV`), h('span', 'il fuit dans ', jusqua(D.boss.fin, 'fini')))),
    vocal, me && maVignette(me, m), me && !m.nouveau && aFaire(m), serveur()];
}
function niveau(p) {
  return h('div', h('p', h('b', `Niveau ${p.niv}`), `, plus que ${fmt(p.xpPour - p.xpDans)} XP avant le ${p.niv + 1}`),
    h('div.jauge', { role: 'img', 'aria-label': `${Math.round((p.xpDans / p.xpPour) * 100)} % du niveau` }, h('i', { style: { width: `${(p.xpDans / p.xpPour) * 100}%` } })),
    prochain(p));
}
function prochain(p) {
  const r = D.paliers.find((x) => x.level > p.niv);
  return h('p.note', r ? `Prochain rôle : ${r.name} au niveau ${r.level}.` : 'Tous les rôles sont débloqués.');
}
const chiffres = (l) => h('dl.chiffres', l.filter(Boolean).map(([a, b]) => h('div', h('dt', a), h('dd.num', b))));
function maVignette(p, m) {
  const rang = D.potes.filter((x) => x.xp > p.xp).length + 1;
  return h('section.bloc', h('h2', 'Ta vignette'), h('div.moi', h('div.grande', vignette(p, { bouton: false })),
    h('div', p.titre && h('p', { style: { 'margin-bottom': '10px' } }, h('b', p.titre)), niveau(p),
      chiffres([p.xp > 0 && ['Classement XP', rang === 1 ? '1er' : `${rang}e`], ['Pièces sur toi', fmt(p.coins)], ['En banque', fmt(m.banque || 0)], ['En vocal', heures(p.voc)], ['Messages', fmt(p.msg)], ['Persos', fmt(p.persos)], ['Succès', `${p.badges.length} sur ${Object.keys(D.succes).length}`]]),
      h('p', { style: { 'margin-top': '22px' } }, h('button.bouton', { type: 'button', onclick: () => fiche(p.id) }, 'Voir tes succès et tes potes')))));
}
function aFaire(m) {
  const now = Date.now();
  const li = (fait, nom, etat) => h('li' + (fait ? '.fait' : ''), h('span.case', fait && svg(COCHE)), h('b', nom, fait && h('span.sr', ' (fait)')), h('span.num', etat));
  const pret = () => h('span.pret', 'Prêt');
  const cmd = (dispo, nom, t) => li(!dispo, nom, dispo ? pret() : t ? h('span.note', 'dans ', jusqua(t)) : h('span.note', 'demain'));
  return h('section.bloc', h('h2', 'À faire aujourd\'hui'), h('div.faire',
    h('ul', m.quetes.map((q) => li(q.ok, q.nom, q.ok ? h('span.note', `+${fmt(m.quetesPrix.REWARD)}`) : `${q.fait} sur ${q.sur}`)),
      li(m.quetesBonus, 'Finir les 3 quêtes', h(m.quetesBonus ? 'span.note' : 'span', `+${fmt(m.quetesPrix.ALL_BONUS)}`))),
    h('ul', cmd(m.daily <= now, '/daily', m.daily), cmd(m.travail <= now, '/travail', m.travail), cmd(m.roue, '/roue'),
      li(!m.rolls, '/roll', m.rolls ? h('span.pret', pl(m.rolls, 'gratuit')) : h('span.note', 'dans ', jusqua(Math.ceil(now / 3600e3) * 3600e3))), cmd(m.claim <= now, 'Claim un perso', m.claim))));
}
function serveur() {
  const l = D.loterie, t = D.moi.tickets || 0, c = D.cagnotte;
  return h('section.bloc.cote',
    h('div', h('h2', 'La loterie'), h('div.billet', { style: { 'margin-top': '18px' } },
      h('p', l.jackpot ? 'Jackpot actuel' : 'Personne n\'a encore joué'), h('p.gros.num', l.jackpot ? fmt(l.jackpot) : `${fmt(l.prix)} le ticket`),
      h('p', 'Tirage dans ', jusqua(l.tirage), l.joueurs ? `, ${pl(l.joueurs, 'joueur')}` : ''),
      h('p', h('b', t ? `Tu as ${pl(t, 'ticket')}.` : 'Tu n\'as pas de ticket : /loterie sur Discord.')),
      l.joueurs > 0 && !l.double && h('p', `Le jackpot est doublé dès ${l.minJoueurs} joueurs.`))),
    h('div', h('h2', 'La cagnotte'), h('div', { style: { 'margin-top': '18px' } },
      c.doubleXp ? h('p', h('b', 'Double XP pour tout le monde'), ', encore ', jusqua(c.doubleXp, 'fini')) : h('p', `${fmt(c.total)} pièces sur ${fmt(c.but)}. Une fois pleine : double XP pour tous pendant 48 h.`),
      h('div.jauge', h('i', { style: { width: `${Math.min(100, (c.total / c.but) * 100)}%` } }))),
      D.anniversaires.length > 0 && h('div', { style: { 'margin-top': '32px' } }, h('h3', 'Prochains anniversaires'), h('ul.anniv', D.anniversaires.map((a) => { const p = pote(a.id); return h('li', rond(p), h('span', h('b', p.nom), h('br'), `${a.jour === 1 ? '1er' : a.jour} ${MOIS[a.mois - 1]}`), h('span', a.dans === 0 ? 'aujourd\'hui' : a.dans === 1 ? 'demain' : `dans ${a.dans} j`)); })))));
}

// ---------- Album ----------
let tri = 'numero';
function album(neuf) {
  const l = [...D.potes].sort(tri === 'niveau' ? (a, b) => b.xp - a.xp : (a, b) => a.n - b.n);
  const opt = (k, nom) => h('button', { type: 'button', id: 'tri-' + k, 'aria-pressed': String(tri === k), onclick: () => { tri = k; rendre(); } }, nom);
  const presents = [...new Set(D.potes.map((p) => p.palier))].sort((a, b) => a - b);
  return [h('section.bloc', h('div.tete', h('div', h('h2', `L'album des ${D.potes.length} potes`), h('p.note', { style: { 'margin-top': '8px' } }, 'Le numéro, c\'est l\'ordre d\'arrivée sur le serveur.')), h('div.choix', { style: { margin: '0', padding: '0' } }, opt('numero', 'Par numéro'), opt('niveau', 'Par niveau'))),
    h('div.planche' + (neuf ? '.colle' : ''), l.map((p, k) => vignette(p, { k })))),
  h('section.bloc', h('h3', 'La couleur suit le niveau'), h('ul.legende', { style: { 'margin-top': '12px' } }, D.paliers.map((r, k) => ({ nom: `${r.name}, niveau ${r.level}`, k: k + 1 })).map((r) => h('li', h(`span.vignette.p${r.k}`, h('span.photo')), h('span' + (presents.includes(r.k) ? '' : '.note'), r.nom)))))];
}
async function fiche(id) {
  const d = document.getElementById('fiche'), p = pote(id);
  if (!p) return;
  const potes = D.duos.filter((x) => x[0] === id || x[1] === id).slice(0, 3).map(([a, b, min]) => ({ p: pote(a === id ? b : a), min })).filter((x) => x.p);
  const coll = h('div');
  const a = Object.entries(D.succes).sort(([x], [y]) => p.badges.includes(y) - p.badges.includes(x));
  d.replaceChildren(h('button.fermer', { type: 'button', 'aria-label': 'Fermer', onclick: () => d.close() }, '×'), h('div.fiche',
    h('div.moi', h('div.grande', vignette(p, { bouton: false })), h('div', h('h2', p.nom), p.titre && h('p', { style: { margin: '8px 0' } }, h('b', p.titre)), h('div', { style: { 'margin-top': '12px' } }, niveau(p)),
      chiffres([[p.id === D.moi.id ? 'Pièces sur toi' : 'Porte-monnaie', fmt(p.coins)], ['En vocal', heures(p.voc)], ['Messages', fmt(p.msg)], ['Série de /daily', `${p.serie} j`]]))),
    potes.length > 0 && h('section', h('h3', 'Ses potes de vocal'), h('ul.anniv', potes.map((x) => h('li', rond(x.p), h('b', x.p.nom), h('span.num', heures(x.min)))))),
    coll,
    h('section', h('h3', `Succès : ${p.badges.length} sur ${a.length}`), h('ul.succes', { style: { 'margin-top': '14px' } }, a.map(([k, s]) => h('li' + (p.badges.includes(k) ? '' : '.bloque'), h('span.e', { 'aria-hidden': 'true' }, s.e), h('span', h('b', s.nom), h('small', s.comment))))))));
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  if (p.persos) { await chargePersos().catch(() => null); const m = (P?.persos || []).filter((c) => c.a === id).slice(0, 6); if (m.length) coll.replaceChildren(h('h3', `Ses plus beaux persos (${p.persos} en tout)`), h('div.planche', { style: { 'margin-top': '14px', 'grid-template-columns': 'repeat(auto-fill, minmax(92px, 1fr))' } }, m.map((c) => perso(c, false)))); }
}

// ---------- Classements ----------
let vue = 'semaine';
const VUES = { semaine: 'Cette semaine', niveau: 'Niveau', vocal: 'Vocal', messages: 'Messages', pieces: 'Pièces', duos: 'Duos', bourse: 'Bourse' };
function rangs(champ, val, sous, max = 50) {
  const l = D.potes.filter((p) => p[champ] > 0).sort((a, b) => b[champ] - a[champ]).slice(0, max), top = l[0]?.[champ] || 1;
  if (!l.length) return h('p.note', 'Encore personne ici. Parlez, passez en vocal, et ça se remplit.');
  return h('ol.rangs', l.map((p, k) => h('li' + (p.id === D.moi.id ? '.toi' : ''), h('button.ligne', { type: 'button', onclick: () => fiche(p.id) },
    h('span.place', String(k + 1)), rond(p), h('span.qui', h('b', p.nom), sous?.(p, k) && h('small', sous(p, k))), h('span.val.num', val(p))), h('span.tige', { style: { width: `${(p[champ] / top) * 100}%` } }))));
}
function classement() {
  const s = D.semaine, lot = (_, k) => (s.prix[k] ? `+${fmt(s.prix[k])} pièces dimanche` : null);
  const corps = {
    semaine: () => [h('p', 'Remise à zéro dimanche à 20 h, dans ', jusqua(s.fin), '. Le top 3 de chaque colonne gagne des pièces.'), h('div.deux', h('div', h('h3', 'XP'), rangs('wXp', (p) => fmt(p.wXp), lot, 10)), h('div', h('h3', 'Temps en vocal'), rangs('wVoice', (p) => heures(p.wVoice), lot, 10)))],
    niveau: () => rangs('xp', (p) => [`niv. ${p.niv}`, h('small', `${fmt(p.xp)} XP`)], (p) => p.titre),
    vocal: () => rangs('voc', (p) => heures(p.voc)),
    messages: () => rangs('msg', (p) => fmt(p.msg)),
    pieces: () => [h('p.note', 'Ce que chacun a sur lui. Les comptes en banque restent secrets.'), rangs('coins', (p) => fmt(p.coins), (p) => p.titre)],
    duos: () => (D.duos.length ? h('ol.rangs', D.duos.slice(0, 20).map(([a, b, min], k) => { const x = pote(a), y = pote(b), moi = a === D.moi.id || b === D.moi.id; return h('li' + (moi ? '.toi' : ''), h('div.ligne.duo', h('span.place', String(k + 1)), h('span.paire', rond(x), rond(y)), h('span.qui', h('b', `${x.nom} et ${y.nom}`)), h('span.val.num', heures(min))), h('span.tige', { style: { width: `${(min / D.duos[0][2]) * 100}%` } })); })) : h('p.note', 'Pas encore de duo. Il faut être au moins deux en vocal.')),
    bourse,
  }[vue]();
  return h('section.bloc', h('h2', vue === 'bourse' ? 'La bourse des potes' : vue === 'duos' ? 'Les duos inséparables' : 'Classement'),
    h('div.choix', { role: 'group', 'aria-label': 'Quel classement' }, Object.entries(VUES).map(([k, nom]) => h('button', { type: 'button', id: 'vue-' + k, 'aria-pressed': String(vue === k), onclick: () => { vue = k; rendre(); document.getElementById('vue-' + k)?.focus(); } }, nom))),
    h('div', { style: { display: 'grid', gap: '18px', 'margin-top': '20px' } }, corps));
}
function bourse() {
  const a = Object.fromEntries((D.moi.actions || []).map((x) => [x.id, x])), l = [...D.potes].sort((x, y) => y.prix - x.prix);
  const val = Object.values(a).reduce((s, x) => s + x.n * (pote(x.id)?.prix || 0), 0), cout = Object.values(a).reduce((s, x) => s + x.cout, 0);
  return [h('p', 'Le prix suit l\'activité des 7 derniers jours. Achète et vends avec /bourse sur Discord. ', val > 0 && h('b', `Tes actions valent ${fmt(val)} pièces (${val >= cout ? '+' : '−'}${fmt(Math.abs(val - cout))}).`)),
    h('ol.rangs', l.map((p, k) => h('li' + (a[p.id] ? '.toi' : ''), h('button.ligne.action', { type: 'button', onclick: () => fiche(p.id) }, h('span.place', String(k + 1)), rond(p), h('span.qui', h('b', p.nom), a[p.id] && h('small', `Tu en as ${fmt(a[p.id].n)}`)),
      h('span.cours', { role: 'img', 'aria-label': 'Activité des 7 derniers jours' }, p.jours.map((j) => h('i', { style: { height: `${(j / Math.max(1, ...p.jours)) * 100}%` } }))), h('span.val.num', fmt(p.prix))))))];
}

// ---------- Persos ----------
let filtre = 'tous', cherche = '', montre = 60, enCours = null;
const chargePersos = () => (P ? Promise.resolve(P) : (enCours ??= api('api/persos').then((x) => { if (x.persos.length) P = x; return x; }).finally(() => { enCours = null; })));
const sansAccent = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function perso(c, qui = true) {
  const p = c.a && pote(c.a);
  return h(`figure.vignette.perso.r${c.rar}`, h('span.photo', h('span.haut', h('span', String(c.rang)), h('small', P.raretes[c.rar].nom)), photo(c.img)), h('figcaption', h('span.nom', { title: c.nom }, c.nom), qui && h('span.de', p ? [photo(p.av), h('span', p.nom)] : h('span', c.a ? 'Pris' : 'Libre'))));
}
function persos() {
  const zone = h('div');
  const remplir = () => {
    if (!P) return zone.replaceChildren(h('p.note', 'Chargement des persos…'));
    const q = sansAccent(cherche.trim());
    const l = P.persos.filter((c) => (filtre === 'tous' || (filtre === 'moi' ? c.a === D.moi.id : filtre === 'libres' ? !c.a : c.rar === +filtre)) && (!q || sansAccent(c.nom).includes(q) || sansAccent(c.serie).includes(q)));
    zone.replaceChildren(h('p.note', { 'aria-live': 'polite', style: { 'margin-bottom': '16px' } }, l.length ? pl(l.length, 'perso') : filtre === 'moi' && !q ? 'Tu n\'as pas encore de perso. Fais /roll sur Discord, puis claim.' : 'Aucun perso ne correspond. Essaie un autre nom ou un autre filtre.'),
      h('div.planche', l.slice(0, montre).map((c) => perso(c))), ...(l.length > montre ? [h('button.bouton.plus', { type: 'button', onclick: () => { montre += 120; remplir(); } }, 'Afficher plus de persos')] : []));
  };
  const chips = h('div.choix', { role: 'group', 'aria-label': 'Filtrer' });
  const dessine = () => chips.replaceChildren(...[['tous', 'Tous'], ['moi', 'Les tiens'], ['libres', 'Libres'], ...(P ? P.raretes.map((r, k) => [String(k), r.nom + 's']) : [])].map(([k, nom]) => h('button', { type: 'button', 'aria-pressed': String(filtre === k), onclick: () => { filtre = k; montre = 60; dessine(); remplir(); } }, nom)));
  dessine(); remplir();
  P = P && Date.now() - P.at > 60_000 ? null : P;
  if (!P) chargePersos().then((x) => { if (P) P.at = Date.now(); dessine(); if (x.persos.length) remplir(); else zone.replaceChildren(h('p.note', 'La liste des persos se télécharge encore. Reviens dans une minute.')); }).catch(() => zone.replaceChildren(h('p.note', 'Les persos ne répondent pas. Recharge la page dans une minute.')));
  return h('section.bloc', h('h2', 'Les persos'), h('div.outils', h('input', { type: 'search', id: 'cherche', placeholder: 'Un nom ou un anime', 'aria-label': 'Chercher un perso ou un anime', value: cherche, oninput: (e) => { cherche = e.target.value; montre = 60; remplir(); } }), chips), h('div', { style: { 'margin-top': '20px' } }, zone));
}

// ---------- Jeux ----------
const GUIDES = [['economy', 'Économie'], ['bank', 'Banque'], ['casino', 'Casino'], ['lottery', 'Loterie'], ['market', 'Bourse'], ['heists', 'Braquages'], ['gacha', 'Roll anime'], ['ranks', 'Classements'], ['events', 'Événements'], ['gaming', 'Gaming'], ['fun', 'Fun'], ['birthdays', 'Anniversaires'], ['ideas', 'Idées']];
function jeux() {
  const jeu = (nom, texte, ...liens) => h('article.jeu', h('div', h('h3', nom), h('p', texte)), h('div.actions', liens.map(([t, href], k) => h('a.bouton' + (k ? '' : '.jaune'), { href }, t))));
  return [h('section.bloc', h('h2', 'Les jeux de la bande'), h('div',
    jeu('Raclette Royale', 'Le jeu de soirée. La télé affiche la partie, chaque téléphone devient une manette.', ['Jouer sur ton téléphone', '/soiree'], ['Ouvrir sur la télé', '/soiree/tv']),
    jeu('Cavale', 'La chasse à l\'homme en vrai, dehors, avec le GPS de vos téléphones.', ['Jouer', '/cavale'], ['Appli Android', '/appli-cavale']))),
  h('section.bloc', h('h2', 'Les guides de stratégie'), h('ul.guides', GUIDES.map(([k, nom]) => h('li', h('a', { href: `guides/${k}.pdf`, target: '_blank', rel: 'noopener' }, nom)))))];
}

// ---------- Mise en route ----------
let dernier = '';
async function charge(premier) {
  try {
    const x = await api('api/album'), s = JSON.stringify(x);
    const change = s !== dernier; dernier = s; D = x;
    if (!vus) { vus = true; cadre(); rendre(true); } else if (change && ['accueil', 'album', 'classement'].includes(route())) rendre();
  } catch (e) {
    if (e.souci === 'connexion' || e.souci === 'membre') { D = null; vus = false; if (premier || !document.querySelector('.couverture')) couverture(e.souci === 'membre' ? 'membre' : premier); return; }
    if (!vus) $app.replaceChildren(h('p.attente', e.souci === 'bot' ? SOUCIS.bot : 'L\'album ne répond pas. Nouvel essai dans quelques secondes.'));
  }
}
addEventListener('hashchange', () => D && vus && rendre(true));
const q = new URLSearchParams(location.search).get('souci');
if (q) history.replaceState(null, '', location.pathname + location.hash);
charge(q || 'non');
setInterval(() => !document.hidden && (D || !document.querySelector('.couverture')) && charge(), 20_000);
document.addEventListener('visibilitychange', () => !document.hidden && D && charge());
