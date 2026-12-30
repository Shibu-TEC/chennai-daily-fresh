// Chennai Daily Fresh Service Worker - Offline-First PWA + Push Notifications
const CACHE_NAME = 'chennaidailyfresh-v13';

// Firebase Cloud Messaging: this worker also receives FCM messages.
// Config must match src/lib/fcm.ts. Notification payloads are shown by the Firebase SDK.
importScripts(
  'https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js'
);
firebase.initializeApp({
  apiKey: 'AIzaSyCL-Paou0iPkddx_MNk0mAB_5Juo1Q_yX4',
  authDomain: 'chennaifresh-85087.firebaseapp.com',
  projectId: 'chennaifresh-85087',
  storageBucket: 'chennaifresh-85087.firebasestorage.app',
  messagingSenderId: '845899596504',
  appId: '1:845899596504:web:6772c6a67794db1ed50dad',
});
firebase.messaging();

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

// Precache the app shell (index.html, /pos, + all JS/CSS chunks) so the POS opens even if server is offline
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(['/', '/pos', '/manifest.json', '/images/chennai-daily-fresh-logo.jpg'].map((u) => cacheUrl(cache, u)));
    try {
      const html = await (await fetch('/', { cache: 'no-store' })).text();
      const entry = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
      // Lazy page chunks (e.g. the POS screen) are referenced from the entry bundle, so precache them too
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
  if (!event.request.url.startsWith(self.location.origin)) return;
  if (event.request.url.includes('/api/')) return;
  // Skip Vite dev server requests
  if (event.request.url.includes('@vite') || event.request.url.includes('@react-refresh') || event.request.url.includes('node_modules') || event.request.url.includes('.tsx') || event.request.url.includes('.ts')) return;

  // Hashed build files never change: serve from cache first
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

  // Product & category images (/images/, /uploads/): serve network-first, fall back to cache on offline or 5xx (Error 1033)
  if (event.request.url.includes('/images/') || event.request.url.includes('/uploads/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const net = fetch(event.request).then((res) => {
          if (res.ok && res.type === 'basic') {
            toCacheable(res).then((copy) => caches.open(CACHE_NAME).then((c) => c.put(event.request, copy))).catch(() => {});
            return res;
          }
          if (cached) return cached;
          return res;
        }).catch(() => cached || Response.error());
        return cached || net;
      })
    );
    return;
  }

  // App shell & SPA routes (/pos, /admin/pos, /): fall back to cached shell on offline OR 5xx/530 (Error 1033)
  event.respondWith(
    fetch(event.request)
      .then(async (res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          toCacheable(res).then((copy) => caches.open(CACHE_NAME).then((c) => c.put(event.request, copy))).catch(() => {});
          return res;
        }
        if (res && res.status >= 500) {
          const hit = await caches.match(event.request);
          if (hit) return hit;
          if (event.request.mode === 'navigate') {
            const shell = (await caches.match('/pos')) || (await caches.match('/'));
            if (shell) return shell;
          }
        }
        return res;
      })
      .catch(async () => {
        const hit = await caches.match(event.request);
        if (hit) return hit;
        if (event.request.mode === 'navigate') {
          return (await caches.match('/pos')) || (await caches.match('/')) || Response.error();
        }
        return Response.error();
      })
  );
});

self.addEventListener('push', (event) => {
  // FCM messages are shown by the Firebase SDK above; skip them here to avoid a duplicate
  try {
    const raw = event.data ? JSON.parse(event.data.text()) : null;
    if (raw && (raw.from || raw.fcmMessageId || raw.data || raw.notification)) return;
  } catch (e) {}
  let data = {
    title: 'Chennai Daily Fresh',
    body: 'You have a new notification',
    icon: '/images/chennai-daily-fresh-logo.jpg',
    url: '/',
    tag: 'chennaidailyfresh',
    sound: 'default',
  };
  try {
    if (event.data) data = { ...data, ...JSON.parse(event.data.text()) };
  } catch (e) {}

  event.waitUntil(showAlert(data));
});

// One place that styles every alert: order/rider/chat alerts stay on screen and buzz longer.
function showAlert(data) {
  const kind = data.kind || 'general';
  const urgent = kind === 'order' || kind === 'rider' || kind === 'chat' || kind === 'admin';
  return self.registration.showNotification(data.title, {
    body: data.body,
    icon: data.icon || '/images/app-icon-192.png',
    badge: '/images/app-icon-192.png',
    tag: data.tag || 'chennaidailyfresh',
    renotify: true,
    vibrate: urgent ? [300, 120, 300, 120, 300] : [200, 100, 200],
    data: { url: data.url || '/', kind },
    requireInteraction: urgent,
    silent: false,
    actions: kind === 'chat' || kind === 'rider' ? [{ action: 'open', title: 'Open' }] : [],
  });
}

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
