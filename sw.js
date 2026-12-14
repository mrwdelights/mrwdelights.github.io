/* MRW Delights: makes the site installable and readable without a connection.
   - Page, styles, scripts and the menu (prices): always the online version first,
     the saved copy only when there is no connection. A price change is seen at once.
   - Photos, fonts and icons: served from the phone straight away (fast on a weak connection),
     refreshed in the background.
   - Nothing else is touched: Instagram, TikTok and other sites always go through the network.
   Change VERSION only if this file changes how it works (old copies are then deleted). */
const VERSION = 'mrw-v1';
const CACHE = VERSION + '-site';
const MAX_ITEMS = 120;
const CORE = ['./', 'css/style.css?v=6', 'js/main.js?v=4', 'data/menu.js?v=4', 'img/logo-192.webp', 'img/logo-512.webp',
  'fonts/nunito.woff2?v=4', 'fonts/playfair.woff2?v=4', 'fonts/playfair-italic.woff2?v=4', 'fonts/great-vibes.woff2?v=4'];
const FRESH_FIRST = /\.(?:css|js)$|\/$|\.html$/;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'no-cache' })))).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const trim = async cache => {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_ITEMS; i++) await cache.delete(keys[i]);
};

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // other sites: never intercepted
  if (url.pathname.startsWith('/.well-known/')) return;

  if (req.mode === 'navigate' || FRESH_FIRST.test(url.pathname)) {
    const nav = req.mode === 'navigate';
    const home = nav && (url.pathname === '/' || url.pathname === '/index.html');
    const key = nav ? './' : req;                            // the site is a single page
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const r = await fetch(req);
        if (r.ok && r.type === 'basic' && (home || !nav)) cache.put(key, r.clone());
        return r;
      } catch (e) {
        return (await cache.match(key, { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const fresh = fetch(req).then(r => {
      if (r.ok && r.type === 'basic') cache.put(req, r.clone()).then(() => trim(cache));
      return r;
    });
    if (hit) { event.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })());
});
