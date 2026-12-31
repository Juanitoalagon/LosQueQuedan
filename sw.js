// deja el juego guardado en el móvil para jugar sin internet; al subir una versión nueva, la coge sola
const V = 'los-que-quedan-0.7.0-mybfdetj', F = ['./', 'index.html', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(F.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((K) => Promise.all(K.filter((k) => k.startsWith('los-que-quedan-') && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return; if (u.origin !== location.origin && !/^fonts\./.test(u.hostname)) return;
  e.respondWith(caches.open(V).then(async (c) => { const g = await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await c.match('index.html') : null); if (g) return g; const n = await fetch(r); if (n.ok || n.type === 'opaque') c.put(r, n.clone()); return n; })); });
