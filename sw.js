// Vesparia service worker. Cache the whole demo for offline use.
const CACHE = 'vesparia-1.18';

const CORE = [
  './',
  './index.html',
  './app.css',
  './scripts/app.js',
  './scripts/workers/avif.js',
  './demo/seed.js',
  './scripts/icons.js',
  './manifest.json',
  './assets/fonts/atkinson-hyperlegible-next.woff2',
  './licenses/avif-LICENSE.txt',
  './scripts/vendor/avif/encoder.js',
  './scripts/vendor/avif/encoder-data.js',
  './assets/icons/logo.png',
  './assets/icons/favicon-32.png',
  './assets/icons/favicon-16.png',
  './assets/icons/icon-96.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-1024.png',
  './assets/icons/maskable-512.png',
  './assets/icons/monochrome-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/launch/750x1334.png',
  './assets/launch/828x1792.png',
  './assets/launch/1125x2436.png',
  './assets/launch/1170x2532.png',
  './assets/launch/1206x2622.png',
  './assets/launch/1242x2688.png',
  './assets/launch/1284x2778.png',
  './assets/launch/1290x2796.png',
  './assets/launch/1320x2868.png',
  './demo/media/avatars/0057.avif',
  './demo/media/avatars/0118.avif',
  './demo/media/avatars/0083.avif',
  './demo/media/avatars/0112.avif',
  './demo/media/avatars/0173.avif',
  './demo/media/avatars/0040.avif',
  './demo/media/avatars/0177.avif',
  './demo/media/avatars/0157.avif',
  './demo/media/avatars/0087.avif',
  './demo/media/avatars/0162.avif',
  './demo/media/avatars/0048.avif',
  './demo/media/avatars/0018.avif',
  './demo/media/avatars/0152.avif',
  './demo/media/avatars/0074.avif',
  './demo/media/avatars/0107.avif',
  './demo/media/avatars/0181.avif',
  './demo/media/avatars/0205.avif',
  './demo/media/avatars/0024.avif',
  './demo/media/avatars/0036.avif',
  './demo/media/avatars/0210.avif',
  './demo/media/avatars/0184.avif',
  './demo/media/avatars/0050.avif',
  './demo/media/avatars/0189.avif',
  './demo/media/avatars/0001.avif',
  './demo/media/avatars/0028.avif',
  './demo/media/avatars/0051.avif',
  './demo/media/avatars/0004.avif',
  './demo/media/avatars/0013.avif',
  './demo/media/avatars/0016.avif',
  './demo/media/avatars/0009.avif',
  './demo/media/avatars/0119.avif',
  './demo/media/avatars/0037.avif',
  './demo/media/avatars/0138.avif'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const cachePut = (res) => {
    if (!res || !res.ok) return;
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
  };

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          cachePut(res);
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // App code and styles: always try the network first, so a deploy is picked
  // up on the next load. Images and fonts: cache first, refresh in the
  // background for the load after.
  const shell = /\.(?:html|js|css|json)$/.test(url.pathname) || url.pathname.endsWith('/');

  if (shell) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          cachePut(res);
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || Response.error()))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        cachePut(res);
        return res;
      }).catch(() => hit || Response.error());
      return hit || network;
    })
  );
});
