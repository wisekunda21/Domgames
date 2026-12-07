const C = 'dom-games-v6';
const CORE = ['./', './index.html', './pro-football.html', './street-legends.html', './fight.html', './soccer-legends.html',
  './faces.js', './footsprites.js', './manifest.webmanifest', './dom-after-dark/dom-after-dark.html','./dom-after-dark/casino-royale.html','./dom-after-dark/midnight-escape.html','./dom-after-dark/dom-underground.html','./dom-after-dark/crime-files.html','./dom-after-dark/great-heist.html','./dom-after-dark/highway-pursuit.html','./dom-after-dark/assets/after-dark.css','./dom-after-dark/assets/common.js','./dom-after-dark/assets/casino-keyart.jpg','./dom-after-dark/assets/horror-keyart.jpg','./dom-after-dark/assets/racing-keyart.jpg','./dom-after-dark/assets/crime-keyart.jpg','./dom-after-dark/assets/heist-keyart.jpg','./dom-after-dark/assets/highway-keyart.jpg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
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
