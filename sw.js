/* funciona sem internet: guarda o aplicativo no tablet e atualiza em segundo plano quando houver rede */
const CACHE = 'samae-interior-v1.0.0';
const ARQS = ['./', 'index.html', 'app.css', 'config.js', 'manifest.webmanifest', 'js/jszip.min.js', 'js/core.js', 'js/exportar.js', 'js/telas.js',
  'img/logo.png', 'img/icone-192.png', 'img/icone-512.png', 'ficha/FICHAS_DIGITAIS_ETAs_INTERIOR_TABLET.xlsx'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const rede = fetch(e.request).then((r) => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await rede) || new Response('Sem conexão', { status: 503 });
  }));
});
