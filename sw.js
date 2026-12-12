/* Ribera: guarda la página en el equipo para abrirla sin señal. No guarda ni envía respuestas. */
const CACHE = 'ribera-v3';
const CORE = ['./', 'manifest.webmanifest', 'icon.svg'];
const FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700;9..144,800&family=Manrope:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap';

async function cacheFonts(c) { // opcional: sin las fuentes, la página usa las del equipo
  const res = await fetch(FONTS); if (!res.ok) return;
  const css = await res.clone().text(); await c.put(FONTS, res);
  const urls = [...css.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map((m) => m[1]);
  await Promise.all([...new Set(urls)].map((u) => c.add(u)));
}
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })));
  await cacheFonts(c).catch(() => {});
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ribera-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const q = e.request; if (q.method !== 'GET') return; // los envíos de datos no pasan por aquí
  const u = new URL(q.url);
  if (q.mode === 'navigate') { // con señal: versión más reciente; con mala señal o sin ella: copia guardada
    e.respondWith((async () => {
      const c = await caches.open(CACHE); const saved = await c.match('./');
      const net = fetch(new Request(q.url, { cache: 'no-cache' })).then(async (r) => { if (r.ok) await c.put('./', r.clone()); return r; });
      if (!saved) return net;
      net.catch(() => {}); e.waitUntil(net.catch(() => {}));
      const slow = new Promise((ok) => setTimeout(() => ok(saved), 4000));
      return Promise.race([net.then((r) => (r.ok ? r : saved)).catch(() => saved), slow]);
    })());
    return;
  }
  if (u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.match(q.url).then((m) => m || fetch(q)));
});
