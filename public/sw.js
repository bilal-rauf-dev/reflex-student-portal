/* Generated builds replace the version marker. Keep scope relative for GitHub Pages. */
const version = '__REFLEX_BUILD_VERSION__';
const scope = new URL(self.registration.scope);
const cachePrefix = 'reflex:' + scope.href + ':';
const cacheName = cachePrefix + version;
const index = new URL('index.html', scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const manifest = await fetch(new URL('precache.json', scope), { cache: 'no-store' });
    if (!manifest.ok) throw new Error('ReFlex precache manifest could not be loaded');
    const paths = await manifest.json();
    const cache = await caches.open(cacheName);
    await cache.addAll(paths.map((path) => new URL(path, scope).href));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)
      || request.headers.has('Range')) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const navigation = request.mode === 'navigate';
    // The precache serves public static files by URL, even if a module request sends a different Origin header.
    const cached = await cache.match(navigation ? index : request, { ignoreVary: true });
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok && !navigation) await cache.put(request, response.clone()).catch(() => {});
    return response;
  })());
});
