// Service worker: guarda la app para que abra sin internet.
// Sube el número de versión cada vez que cambies index.html para forzar la actualización.
const CACHE = 'royo-avatar-ai-v5';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'royo-avatar-shared').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Recibe fotos de "Compartir → Royo Avatar" (Royo Cloud, galería, Chrome/Google Imágenes).
async function handleShare(request) {
  const base = new URL('./', self.registration.scope).href;
  try {
    const form = await request.formData();
    const c = await caches.open('royo-avatar-shared');
    let file = null;
    for (const [, v] of form.entries()) if (v && typeof v !== 'string' && v.size) { file = v; break; }
    if (!file) {
      // Algunas apps comparten un enlace en vez del archivo: lo guardamos para intentar descargarlo.
      const text = [form.get('url'), form.get('text'), form.get('title')].filter(Boolean).join(' ');
      if (!text) return Response.redirect(base + '?shared=error', 303);
      await c.put('shared-link', new Response(text));
      return Response.redirect(base + '?shared=link', 303);
    }
    await c.put('shared-image', new Response(file, { headers: { 'Content-Type': file.type || 'image/jpeg', 'X-Name': encodeURIComponent(file.name || 'compartida') } }));
    return Response.redirect(base + '?shared=1', 303);
  } catch (err) {
    return Response.redirect(base + '?shared=error', 303);
  }
}

// Red primero (para recibir cambios), caché si no hay conexión.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method === 'POST' && url.pathname.endsWith('/share-target')) { e.respondWith(handleShare(e.request)); return; }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
