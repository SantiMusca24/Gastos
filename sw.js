// Guarda la app en el celular para que abra sin internet.
// Con conexión busca siempre la última versión; sin conexión usa la guardada.
const CACHE = 'gastos-23';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'logo-180.png', 'logo-192.png', 'logo-512.png',
  'onest.woff2', 'gsap.min.js', 'pdf.min.mjs', 'pdf.worker.min.mjs'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('gastos-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Lo que se manda a la app desde el menú Compartir: se deja a mano y la app lo abre
  if (e.request.method === 'POST' && u.origin === location.origin && u.pathname.endsWith('/compartir')) {
    e.respondWith((async () => {
      try {
        const fs = (await e.request.formData()).getAll('archivos').filter(f => f instanceof File && f.size), c = await caches.open('compartido');
        for (const k of await c.keys()) await c.delete(k);
        await Promise.all(fs.map((f, i) => c.put('compartido-' + i, new Response(f, { headers: { 'content-type': f.type || 'image/jpeg', 'x-n': encodeURIComponent(f.name || ''), 'x-m': String(f.lastModified || '') } }))));
      } catch {}
      return Response.redirect('./?compartido', 303);
    })());
    return;
  }
  // El lector de capturas pesa: se baja una sola vez, cuando se usa
  if (e.request.method === 'GET' && u.origin === location.origin && u.pathname.includes('/lector/')) {
    e.respondWith((async () => {
      const c = await caches.open('lector-1'), g = await c.match(e.request);
      if (g) return g;
      const r = await fetch(e.request);
      if (r.ok) e.waitUntil(c.put(e.request, r.clone()));
      return r;
    })());
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok) e.waitUntil(c.put(e.request, r.clone()));
      return r;
    } catch {
      return (await c.match(e.request)) || (e.request.mode === 'navigate' ? c.match('./') : Response.error());
    }
  })());
});
