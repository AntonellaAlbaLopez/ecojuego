const CACHE_NAME = 'ecojuego-v1';
const assets = [
  './',
  './index.html',
  './css/styles.css',
  './js/game.js',
  './assets/images/castor.png',
  './assets/images/desierto.png',
  './assets/images/oasis.png',
  './assets/images/fauna.png',
  './assets/images/recursos.png',
  './assets/images/roca.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Se agregan los recursos estáticos al caché
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // Devuelve del caché si se encuentra, si no pide a la red
      return response || fetch(event.request);
    })
  );
});
