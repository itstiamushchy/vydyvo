/* Кеш для роботи без мережі (лише під http/https). Ядро кешується при встановленні, картки — при відкритті. */
const CACHE = 'vydyvo-v2';
const CORE = ['./', 'index.html', 'manifest.json', 'icon.svg', 'css/base.css', 'css/themes.css', 'css/print.css',
  'js/loader.js', 'js/router.js', 'js/storage.js', 'js/search.js', 'js/trainer.js', 'js/controls.js', 'js/engine.js',
  'js/lib/vector.js', 'js/lib/plot.js', 'js/lib/mech.js', 'js/lib/circuit.js', 'js/lib/solver.js',
  'catalog/subjects.js', 'js/app.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('vydyvo-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const path = new URL(req.url).pathname;
  const core = req.mode === 'navigate' || CORE.some(u => path.endsWith('/' + u.replace(/^\.\//, '')) || (u === './' && path.endsWith('/'))) || /\/catalog\/[a-z]{2}\.js$/.test(path);
  if (core) {                                   // ядро і каталоги: спершу мережа, щоб не змішувати старі й нові файли
    e.respondWith(caches.open(CACHE).then(async cache => {
      try { const res = await fetch(req, { cache: 'no-cache' }); if (res.ok) cache.put(req, res.clone()); return res; }
      catch (err) { const hit = await cache.match(req); if (hit) return hit; throw err; }
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req);
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
    if (hit) { e.waitUntil(net); return hit; }
    return net;
  }));
});
self.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'cache') return;
  const port = e.ports[0];
  e.waitUntil(caches.open(CACHE).then(async cache => {
    let ok = 0, fail = 0;
    for (const u of e.data.urls) {
      try { await cache.add(u); ok++; } catch (err) { fail++; }
    }
    if (port) port.postMessage({ ok, fail });
  }));
});
