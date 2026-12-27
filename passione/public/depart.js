/* Mise en route : chargé en dernier, quand toutes les pages existent. */
'use strict';
let dernier = '';
async function charge(premier) {
  try {
    const x = await api('api/album'), s = JSON.stringify(x);
    const change = s !== dernier; dernier = s; D = x;
    if (!vus) { vus = true; cadre(); rendre(true); } else if (change && ['accueil', 'album', 'classement'].includes(route()) && !document.querySelector('dialog[open]')) rendre();
  } catch (e) {
    if (e.souci === 'connexion' || e.souci === 'membre') { D = null; vus = false; if (premier || !document.querySelector('.couverture')) couverture(e.souci === 'membre' ? 'membre' : premier); return; }
    if (!vus) $app.replaceChildren(h('p.attente', e.souci === 'bot' ? SOUCIS.bot : 'L\'album ne répond pas. Nouvel essai dans quelques secondes.'));
  }
}
addEventListener('hashchange', () => { if (D && vus) { enJeu = false; rendre(true); } });
const q = new URLSearchParams(location.search).get('souci');
if (q) history.replaceState(null, '', location.pathname + location.hash);
charge(q || 'non');
setInterval(() => !document.hidden && !enJeu && (D || !document.querySelector('.couverture')) && charge(), 20_000);
document.addEventListener('visibilitychange', () => !document.hidden && D && !enJeu && charge());
