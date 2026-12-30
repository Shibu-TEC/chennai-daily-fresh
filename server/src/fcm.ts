import { App, initializeApp, cert } from 'firebase-admin/app'
import { getMessaging } from 'firebase-admin/messaging'
import { query, dualWrite } from './db'

// Firebase Cloud Messaging sender.
// Set FIREBASE_SERVICE_ACCOUNT_JSON to the service-account key JSON (raw or base64).
// If it is not set, every function here is a no-op and the existing web push still works.

let firebaseApp: App | null = null

function getFirebaseApp(): App | null {
  if (firebaseApp) return firebaseApp
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  if (!raw) return null
  try {
    const json = raw.trim().startsWith('{') ? raw : Buffer.from(raw, 'base64').toString('utf8')
    firebaseApp = initializeApp({ credential: cert(JSON.parse(json)) })
    return firebaseApp
  } catch (e: any) {
    console.warn('[FCM] FIREBASE_SERVICE_ACCOUNT_JSON is invalid:', e.message)
    return null
  }
}

export interface FcmPayload {
  title: string
  body: string
  url?: string
  tag?: string
  // 'order' | 'rider' | 'chat' | 'admin' | 'general' — decides the Android channel and how loud/sticky the alert is
  kind?: string
}

// Android notification channel per kind. The Flutter app creates these channels (see push.dart).
const CHANNEL_FOR_KIND: Record<string, string> = {
  order: 'orders',
  rider: 'rider_alerts',
  chat: 'chat_messages',
  admin: 'rider_alerts',
  general: 'general',
}

// FCM returns these codes when a token is dead (app uninstalled, token rotated)
const DEAD_TOKEN_CODES = new Set([
  'messaging/registration-token-not-registered',
  'messaging/invalid-registration-token',
])

async function sendToTokens(tokens: string[], payload: FcmPayload): Promise<{ sent: number; failed: number }> {
  const app = getFirebaseApp()
  if (!app || !tokens.length) return { sent: 0, failed: 0 }

  const siteUrl = (process.env.PUBLIC_SITE_URL || '').replace(/\/$/, '')
  const url = payload.url || '/'
  const kind = payload.kind || 'general'
  const channelId = CHANNEL_FOR_KIND[kind] || 'general'
  const sticky = kind === 'order' || kind === 'rider' || kind === 'chat'
  let sent = 0
  let failed = 0

  // FCM accepts at most 500 tokens per multicast call
  for (let i = 0; i < tokens.length; i += 500) {
    const batch = tokens.slice(i, i + 500)
    const res = await getMessaging(app).sendEachForMulticast({
      tokens: batch,
      notification: { title: payload.title, body: payload.body },
      // data values must be strings; the app reads url/kind to deep-link and style on tap
      data: { url, tag: payload.tag || 'default', kind },
      android: {
        priority: 'high',
        ttl: 60 * 60 * 1000,
        notification: {
          tag: payload.tag || 'default',
          channelId,            // sound + vibration are set on the channel in the app
          sound: 'default',     // used on older Android versions without channels
          defaultVibrateTimings: true,
          defaultSound: true,
          priority: 'max',
          visibility: 'public',
        },
      },
      webpush: {
        headers: { Urgency: 'high', TTL: '3600' },
        notification: {
          icon: '/images/app-icon-192.png',
          badge: '/images/app-icon-192.png',
          tag: payload.tag || 'default',
          vibrate: [200, 100, 200, 100, 200],
          requireInteraction: sticky,
          renotify: true,
        } as any,
        fcmOptions: siteUrl && url.startsWith('/') ? { link: siteUrl + url } : undefined,
      },
    })

    const dead: string[] = []
    res.responses.forEach((r, idx) => {
      if (r.success) { sent++; return }
      failed++
      if (r.error && DEAD_TOKEN_CODES.has(r.error.code)) dead.push(batch[idx])
    })
    if (dead.length) {
      await dualWrite('DELETE FROM fcm_tokens WHERE token = ANY($1::text[])', [dead]).catch(() => {})
    }
  }
  return { sent, failed }
}

// Send to every device a given user has registered
export async function sendFcmToUser(userId: string, payload: FcmPayload) {
  if (!getFirebaseApp()) return { sent: 0, failed: 0 }
  try {
    const { rows } = await query('SELECT token FROM fcm_tokens WHERE user_id = $1', [userId])
    return await sendToTokens(rows.map((r: any) => r.token), payload)
  } catch (e: any) {
    console.warn('[FCM] sendFcmToUser failed:', e.message)
    return { sent: 0, failed: 0 }
  }
}

// Send to every device registered for this app
export async function broadcastFcm(app: string, payload: FcmPayload) {
  if (!getFirebaseApp()) return { sent: 0, failed: 0 }
  try {
    const { rows } = await query('SELECT token FROM fcm_tokens WHERE app = $1', [app])
    return await sendToTokens(rows.map((r: any) => r.token), payload)
  } catch (e: any) {
    console.warn('[FCM] broadcastFcm failed:', e.message)
    return { sent: 0, failed: 0 }
  }
}

export function fcmConfigured(): boolean {
  return !!getFirebaseApp()
}
