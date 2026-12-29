const CACHE = 'gridaudit-v2';
const ROOT = new URL('./', self.location.href);
const CORE = ['./index.html', './manifest.json'];
const CDN = [
  'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.allSettled(CDN.map(url => c.add(url)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('gridaudit-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const request = e.request, url = new URL(request.url);
  if (request.method !== 'GET') return;
  const own = url.origin === ROOT.origin && url.pathname.startsWith(ROOT.pathname);
  const allowed = CDN.includes(url.href);
  if (!own && !allowed) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(request);
      if (res.ok && res.type !== 'opaque' && (allowed || CORE.some(p=>new URL(p,ROOT).href===url.href))) {
        await c.put(request,res.clone()).catch(()=>{});
      }
      return res;
    } catch {
      const cached = await c.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate' && own) {
        const index = await c.match(new URL('./index.html', ROOT).href);
        if (index) return index;
      }
      return Response.error();
    }
  })());
});
