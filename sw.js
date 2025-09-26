const cacheName = 'primeira-pwa-v1';
const filesToCache = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/main.js',
  '/images/pwa-logo.png',
  '/images/pwa.svg'
];

// Instalando o service worker e armazenando recursos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName)
      .then(cache => cache.addAll(filesToCache))
      .then(() => self.skipWaiting())
  );
});

// Ativando e limpando caches antigos
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== cacheName) return caches.delete(key);
        })
      )
    ).then(() => self.clients.claim())
  );
});

// Interceptando requisições - responde do cache, caso exista
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) return response; // retorna do cache
        return fetch(event.request)    // tenta da rede
          .then(netResponse => {
            // opcional: colocar na cache dinânica
            return caches.open(cacheName).then(cache => {
              try {
                cache.put(event.request, netResponse.clone());
              } catch (e) {
                // alguns requests (ex: cors ou opaque) podem falhar ao gravar
              }
              return netResponse;
            });
          })
          .catch(() => {
            // fallback: pode retornar uma página offline estática (se houver)
            return caches.match('/index.html');
          });
      })
  );
});
