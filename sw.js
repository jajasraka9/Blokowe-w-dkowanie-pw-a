const CACHE_NAME = 'blokowe-wedkowanie-v18';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './assets/fish/ukleja.png',
  './assets/fish/ploc.png',
  './assets/fish/wzdrega.png',
  './assets/fish/karas.png',
  './assets/fish/okon.png',
  './assets/fish/lin.png',
  './assets/fish/leszcz.png',
  './assets/fish/pstrag.png',
  './assets/fish/karp.png',
  './assets/fish/mietus.png',
  './assets/fish/sandacz.png',
  './assets/fish/wegorz.png',
  './assets/fish/amur.png',
  './assets/fish/szczupak.png',
  './assets/fish/sum.png'
];

// Instalacja i zapisanie plików w cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Czyszczenie starych wersji cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Obsługa zapytań offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      return cachedResponse || fetch(event.request);
    })
  );
});