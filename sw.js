/* Cash flow: guarda la app en el teléfono para que abra al instante y sin conexión.
   Sirve lo guardado y, por detrás, busca si hay una versión nueva para la próxima vez. */
const CACHE = 'cash-flow-1';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/rhd.woff2', 'fonts/rhd-i.woff2', 'fonts/rht.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.searchParams.has('fresco')) return;   // la app pregunta por la versión que hay en internet: eso va directo, sin pasar por lo guardado
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const guardado = await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await c.match('index.html') : undefined);
    const nuevo = fetch(u.pathname, { cache: 'no-cache' }).then(res => { if (res && res.ok) c.put(u.pathname, res.clone()); return res; }).catch(() => undefined);
    e.waitUntil(nuevo);
    return guardado || (await nuevo) || new Response('Sin conexión.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
