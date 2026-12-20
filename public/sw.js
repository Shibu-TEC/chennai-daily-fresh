// The Village Fresh Meat Service Worker - PWA + Push Notifications
const CACHE_NAME = 'thevillagefreshmeat-v5';

// Cached copies must not keep Content-Encoding/Content-Length: the stored body is already decoded
async function toCacheable(res) {
  const body = await res.clone().blob();
  const headers = new Headers(res.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');
  return new Response(body, { status: res.status, statusText: res.statusText, headers });
}

async function cacheUrl(cache, url) {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok && res.type === 'basic') await cache.put(url, await toCacheable(res));
  } catch (e) {}
}

// Precache the app shell (index.html + the JS/CSS it loads) so the POS can open with no connection
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(['/', '/manifest.json', '/images/village-fresh-meat-logo.jpg'].map((u) => cacheUrl(cache, u)));
    try {
      const html = await (await fetch('/', { cache: 'no-store' })).text();
      const entry = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
      // Lazy page chunks (e.g. the POS screen) are referenced from the entry bundle, so read them from there too
      const chunks = new Set(entry);
      for (const url of entry.filter((u) => u.endsWith('.js'))) {
        const code = await (await fetch(url, { cache: 'no-store' })).text();
        for (const m of code.matchAll(/["'(]\.?\/?(?:assets\/)?([A-Za-z0-9_.-]+-[A-Za-z0-9_-]{6,}\.(?:js|css))["')]/g)) chunks.add('/assets/' + m[1]);
      }
      await Promise.all([...chunks].map((u) => cacheUrl(cache, u)));
    } catch (e) {}
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  // Only cache same-origin requests
  if (!event.request.url.startsWith(self.location.origin)) return;
  if (event.request.url.includes('/api/')) return;
  if (event.request.url.includes('/uploads/')) return;
  if (event.request.url.includes('/media/')) return;
  // Skip Vite dev server requests
  if (event.request.url.includes('@vite') || event.request.url.includes('@react-refresh') || event.request.url.includes('node_modules') || event.request.url.includes('.tsx') || event.request.url.includes('.ts')) return;

  // Hashed build files never change: serve them from cache first (works with no connection)
  if (event.request.url.includes('/assets/')) {
    event.respondWith(
      caches.match(event.request).then((hit) => hit || fetch(event.request).then((res) => {
        if (res.ok && res.type === 'basic') {
          toCacheable(res).then((copy) => caches.open(CACHE_NAME).then((c) => c.put(event.request, copy))).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          toCacheable(res).then((copy) => caches.open(CACHE_NAME).then((c) => c.put(event.request, copy))).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        // Offline: serve the cached copy, or the cached app shell for any page (SPA routes like /admin/pos)
        const hit = await caches.match(event.request);
        if (hit) return hit;
        if (event.request.mode === 'navigate') return (await caches.match('/')) || Response.error();
        return Response.error();
      })
  );
});

self.addEventListener('push', (event) => {
  let data = {
    title: 'The Village Fresh Meat',
    body: 'You have a new notification',
    icon: '/images/village-fresh-meat-logo.jpg',
    url: '/',
    tag: 'thevillagefreshmeat',
    sound: 'default',
  };
  try {
    if (event.data) data = { ...data, ...JSON.parse(event.data.text()) };
  } catch (e) {}

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      badge: '/images/village-fresh-meat-logo.jpg',
      tag: data.tag,
      renotify: true,
      vibrate: [200, 100, 200], // vibration pattern
      data: { url: data.url },
      requireInteraction: false,
      silent: false, // allow sound
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return clients.openWindow(url);
    })
  );
});