// Verkeer op Niveau: werkt ook offline. Bij een nieuwe versie verandert de cachenaam.
const CACHE = 'verkeer-40b7b3b890';
const BESTANDEN = ['./', 'index.html', 'app.40b7b3b890.js', 'actie.js', 'verhuis.js', 'huisstijl/op-niveau.css', 'huisstijl/fonts/montserrat-latin.woff2', 'huisstijl/fonts/lexend-latin.woff2', 'huisstijl/logo/icoon.svg', 'huisstijl/logo/woordmerk-verkeer-licht.svg', 'huisstijl/logo/woordmerk-algemeen-licht.svg', 'huisstijl/logo/golfpijl.svg', 'manifest.webmanifest', 'media/foto/bushalte.jpg', 'media/foto/fietsers-twee-kanten.jpg', 'media/foto/fietsers-uitgezonderd.jpg', 'media/foto/fietsstraat.jpg', 'media/foto/fietsstrook.jpg', 'media/foto/haaientanden.jpg', 'media/foto/tramrails.jpg', 'media/foto/uitgezonderd-bord.jpg', 'media/foto/zebrapad.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(BESTANDEN.map(b => c.add(b).catch(() => null)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('verkeer-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/media/film/')) return; // filmpjes niet in de offline-opslag (groot, en video vraagt stukjes op)
  if (u.pathname.includes('/uitleg/')) return; // uitlegpagina: gewone webpagina, niet in de app-opslag (en nooit als index.html bewaren)
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put('index.html', k)); return r; } return caches.match('index.html').then(m => m || r); }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(n => { if (n.ok) { const k = n.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return n; })));
});
