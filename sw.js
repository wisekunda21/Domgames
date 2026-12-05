const C = 'dom-games-v5';
const CORE = ['./', './index.html', './street-legends.html', './fight.html', './pro-football.html',
  './faces.js', './footsprites.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png',
  ...Array.from({length:24},(_,i)=>`./assets/pro-football/portraits/player_${String(i+1).padStart(2,'0')}.png`)];
self.addEventListener('install', e => {
  // add files one by one so a single missing file cannot break the install
  e.waitUntil(caches.open(C).then(c => Promise.all(CORE.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
