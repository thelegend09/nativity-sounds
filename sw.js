// Garde la page utilisable sans Internet. Les mp3 sont mis en cache par index.html.
const CACHE = 'nativite-v2'; // même nom dans index.html

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'vendor/alpine.min.js'])));
});

// Efface les copies des versions précédentes du cache.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n !== CACHE).map(n => caches.delete(n)))));
});

// Réseau d'abord, pour recevoir les mises à jour ; cache si le réseau ne répond pas.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(e.request);
      if (res.ok && !e.request.url.endsWith('.mp3')) (await caches.open(CACHE)).put(e.request, res.clone());
      return res;
    } catch (err) {
      const hit = await caches.match(e.request);
      if (hit) return hit;
      throw err;
    }
  })());
});
