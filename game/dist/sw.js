// Service worker: carga rápida y juego sin conexión. Nunca guarda respuestas de /api.
const V = 'legiones-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api') || url.pathname === '/version.json') return;
  // La página: primero red (para recibir actualizaciones), si no hay red, la copia guardada.
  if (req.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html')) {
    e.respondWith((async () => {
      try { const r = await fetch(req); (await caches.open(V)).put('/', r.clone()); return r; }
      catch { return (await caches.match('/')) || Response.error(); }
    })());
    return;
  }
  // Imágenes, sonidos, fuentes: copia guardada al instante y se refresca por detrás.
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(req);
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
