import { sendPushToUser } from './routes/push'
import { sendFcmToUser, FcmPayload } from './fcm'

// One call sends an alert to every device a user has: browser web push and the Flutter app (FCM).
// Failures are logged and never thrown, so an alert problem cannot break the order or chat that triggered it.
export async function notifyUser(userId: number | string, alert: FcmPayload): Promise<void> {
  const id = String(userId)
  const payload = { ...alert, url: alert.url || '/', tag: alert.tag || 'alert', kind: alert.kind || 'general' }
  await Promise.all([
    sendPushToUser(id, payload).catch((e: any) => console.warn('[notify] web push failed:', e.message)),
    sendFcmToUser(id, payload).catch((e: any) => console.warn('[notify] FCM failed:', e.message)),
  ])
}
