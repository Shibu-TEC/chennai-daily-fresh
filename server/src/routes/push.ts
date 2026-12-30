import { Router, Request, Response } from 'express'
import webpush from 'web-push'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// Configure VAPID — same keys as Buildinblocz so cross-app push works
if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY) {
  webpush.setVapidDetails(
    process.env.VAPID_EMAIL || 'mailto:buildinblocz@gmail.com',
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  )
}

// GET /api/push/vapid-public-key
router.get('/vapid-public-key', (req: Request, res: Response) => {
  res.json({ publicKey: process.env.VAPID_PUBLIC_KEY || '' })
})

// POST /api/push/subscribe
router.post('/subscribe', async (req: Request, res: Response) => {
  try {
    const { endpoint, keys, app = 'chennaidailyfresh' } = req.body
    if (!endpoint || !keys?.p256dh || !keys?.auth) {
      return res.status(400).json({ error: 'Invalid subscription' })
    }

    // Get user id from token if logged in
    let userId: any = null
    try {
      const jwt = require('jsonwebtoken')
      const token = (req as any).cookies?.token || req.headers.authorization?.replace('Bearer ', '')
      if (token) {
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET || 'thevillagefreshmeat-secret')
        userId = decoded.id
      }
    } catch {}

    const userAgent = (req.headers['user-agent'] || '').substring(0, 255)

    // Upsert subscription
    await dualWrite(
      `INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, user_agent, app, created_at, updated_at)
       VALUES ($1,$2,$3,$4,$5,$6,NOW(),NOW())
       ON CONFLICT (endpoint) DO UPDATE SET user_id=$1, p256dh=$3, auth=$4, app=$6, updated_at=NOW()`,
      [userId, endpoint, keys.p256dh, keys.auth, userAgent, app]
    ).catch(() => {
      // Table might not exist yet, create it
    })

    res.json({ ok: true })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// POST /api/push/unsubscribe
router.post('/unsubscribe', async (req: Request, res: Response) => {
  try {
    const { endpoint } = req.body
    if (!endpoint) return res.status(400).json({ error: 'endpoint required' })
    await dualWrite('DELETE FROM push_subscriptions WHERE endpoint=$1', [endpoint]).catch(() => {})
    res.json({ ok: true })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// ── Send push to a user ────────────────────────────────────────────────────────
export async function sendPushToUser(userId: string, payload: any): Promise<void> {
  if (!process.env.VAPID_PUBLIC_KEY) return
  try {
    const { rows } = await query('SELECT * FROM push_subscriptions WHERE user_id=$1', [userId])
    for (const sub of rows) {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          JSON.stringify({
            title: payload.title || 'Chennai Daily Fresh',
            body: payload.body,
            icon: payload.icon || '/images/chennai-daily-fresh-logo.jpg',
            badge: '/images/chennai-daily-fresh-logo.jpg',
            url: payload.url || '/',
            tag: payload.tag || 'chennaidailyfresh',
            kind: payload.kind || 'general',
          })
        )
      } catch (err: any) {
        if (err.statusCode === 410 || err.statusCode === 404) {
          await dualWrite('DELETE FROM push_subscriptions WHERE endpoint=$1', [sub.endpoint]).catch(() => {})
        }
      }
    }
  } catch {}
}

// ── Broadcast to all The Village Fresh Meat subscribers ────────────────────────────────────
export async function broadcastPush(payload: any): Promise<void> {
  if (!process.env.VAPID_PUBLIC_KEY) return
  try {
    const { rows } = await query('SELECT * FROM push_subscriptions WHERE app=$1', [payload.app || 'chennaidailyfresh'])
    for (const sub of rows) {
      try {
        await webpush.sendNotification(
          { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
          JSON.stringify({
            title: payload.title || 'Chennai Daily Fresh',
            body: payload.body,
            icon: payload.icon || '/images/chennai-daily-fresh-logo.jpg',
            badge: '/images/chennai-daily-fresh-logo.jpg',
            url: payload.url || '/',
            tag: payload.tag || 'chennaidailyfresh',
            kind: payload.kind || 'general',
          })
        )
      } catch (err: any) {
        if (err.statusCode === 410 || err.statusCode === 404) {
          await dualWrite('DELETE FROM push_subscriptions WHERE endpoint=$1', [sub.endpoint]).catch(() => {})
        }
      }
    }
  } catch {}
}

export default router
