import { initializeApp, getApps } from 'firebase/app'
import { getMessaging, getToken, deleteToken, isSupported, onMessage } from 'firebase/messaging'

// Firebase web config for the Chennai Fresh project (public values, safe in the browser).
// The service worker (public/sw.js) holds the same config; keep both in step.
const firebaseConfig = {
  apiKey: 'AIzaSyCL-Paou0iPkddx_MNk0mAB_5Juo1Q_yX4',
  authDomain: 'chennaifresh-85087.firebaseapp.com',
  projectId: 'chennaifresh-85087',
  storageBucket: 'chennaifresh-85087.firebasestorage.app',
  messagingSenderId: '845899596504',
  appId: '1:845899596504:web:6772c6a67794db1ed50dad',
}

// Web Push certificate key pair: Firebase console -> Project settings -> Cloud Messaging.
const VAPID_KEY = import.meta.env.VITE_FIREBASE_VAPID_KEY as string | undefined
const APP_KEY = 'chennaidailyfresh'

function messaging() {
  const app = getApps()[0] ?? initializeApp(firebaseConfig)
  return getMessaging(app)
}

async function postToken(path: string, token: string) {
  await fetch(path, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(path.endsWith('register') ? { token, platform: 'web', app: APP_KEY } : { token }),
  })
}

// A browser keeps one push subscription per service worker. If an older web-push (VAPID) subscription
// is in the way, drop it and retry once.
async function tokenFor(reg: ServiceWorkerRegistration): Promise<string | null> {
  const opts = { vapidKey: VAPID_KEY as string, serviceWorkerRegistration: reg }
  try {
    return await getToken(messaging(), opts)
  } catch {
    const old = await reg.pushManager.getSubscription()
    if (old) {
      await fetch('/api/push/unsubscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: old.endpoint }),
      }).catch(() => {})
      await old.unsubscribe()
    }
    return await getToken(messaging(), opts)
  }
}

// Short two-tone chime, made in the browser so no audio file is needed.
export function playAlertSound() {
  try {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const now = ctx.currentTime
    ;[880, 1174].forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      const start = now + i * 0.18
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.35, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.18)
    })
    setTimeout(() => ctx.close().catch(() => {}), 800)
  } catch {}
}

// Haptic: vibrate on devices that support it (Android Chrome). iOS Safari ignores this.
export function buzz() {
  try { navigator.vibrate?.([300, 120, 300, 120, 300]) } catch {}
}

// Alerts that arrive while the site is open: FCM does not show them by itself in that case,
// so show them here with the same sound, vibration and style as a background alert.
let foregroundStarted = false
export function startForegroundAlerts(reg: ServiceWorkerRegistration) {
  if (foregroundStarted || !VAPID_KEY) return
  foregroundStarted = true
  isSupported().then(ok => {
    if (!ok) return
    onMessage(messaging(), (payload) => {
      const d = (payload.data || {}) as Record<string, string>
      const n = payload.notification || {}
      const kind = d.kind || 'general'
      const urgent = kind === 'order' || kind === 'rider' || kind === 'chat' || kind === 'admin'
      playAlertSound()
      buzz()
      reg.showNotification(n.title || 'Chennai Daily Fresh', {
        body: n.body,
        icon: '/images/app-icon-192.png',
        badge: '/images/app-icon-192.png',
        tag: d.tag || 'chennaidailyfresh',
        renotify: true,
        requireInteraction: urgent,
        vibrate: urgent ? [300, 120, 300, 120, 300] : [200, 100, 200],
        data: { url: d.url || '/', kind },
      } as NotificationOptions)
    })
  }).catch(() => {})
}

export async function enableFcmPush(reg: ServiceWorkerRegistration): Promise<boolean> {
  if (!VAPID_KEY || !(await isSupported())) return false
  const token = await tokenFor(reg)
  if (!token) return false
  await postToken('/api/fcm/register', token)
  return true
}

export async function disableFcmPush(reg: ServiceWorkerRegistration): Promise<void> {
  if (!VAPID_KEY || !(await isSupported())) return
  const token = await getToken(messaging(), { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg }).catch(() => null)
  if (token) {
    await postToken('/api/fcm/unregister', token)
    await deleteToken(messaging()).catch(() => {})
  }
}
