const CACHE_NAME = 'lilith-vn-v3.0.0';
const CORE_FILES = [
  './',
  './index.html',
  './manifest.json',
  './data/chapters.json',
  './assets/hub_bg.webp',
  './assets/hub_lilith.webp',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './chapters/ch1_sekolah.html',
  './chapters/ch2_kamakura.html',
  './chapters/ch3_beach.html',
  './chapters/minigame_cafe.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
