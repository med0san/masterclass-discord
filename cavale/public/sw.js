/* Garde l'appli ouvrable avec un réseau qui flanche. Le jeu lui-même passe toujours par le réseau. */
const C = 'cavale-2', F = ['./', 'app.js', 'app.css', 'fonts/titre-800.woff2', 'fonts/texte-400.woff2', 'fonts/texte-700.woff2', 'icone-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('cavale-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.apk')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && e.request.mode !== 'navigate') { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }).catch(() => e.request.mode === 'navigate' ? caches.match('./') : caches.match(e.request)));
});
