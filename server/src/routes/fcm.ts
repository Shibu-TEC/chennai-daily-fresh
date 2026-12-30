import { Router, Request, Response } from 'express'
import jwt from 'jsonwebtoken'
import { dualWrite } from '../db'
import { fcmConfigured } from '../fcm'

const router = Router()

const ALLOWED_APPS = ['chennaidailyfresh']
const ALLOWED_PLATFORMS = ['android', 'ios', 'web']

// Logged-in user id if a valid token is sent; null for guests (guests still get broadcasts)
function optionalUserId(req: Request): number | null {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1]
    if (!token) return null
    const secret = process.env.JWT_SECRET || process.env.JWT_ACCESS_SECRET
    if (!secret) return null
    const decoded: any = jwt.verify(token, secret)
    return decoded?.id ? Number(decoded.id) : null
  } catch {
    return null
  }
}

// GET /api/fcm/status — lets the admin page show whether the server can send FCM
router.get('/status', (_req: Request, res: Response) => {
  res.json({ configured: fcmConfigured() })
})

// POST /api/fcm/register  { token, platform, app }
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { token, platform = 'android', app = 'chennaidailyfresh' } = req.body || {}
    if (typeof token !== 'string' || token.length < 20 || token.length > 4096) {
      return res.status(400).json({ error: 'Invalid token' })
    }
    if (!ALLOWED_PLATFORMS.includes(platform)) return res.status(400).json({ error: 'Invalid platform' })
    if (!ALLOWED_APPS.includes(app)) return res.status(400).json({ error: 'Invalid app' })

    await dualWrite(
      `INSERT INTO fcm_tokens (token, user_id, platform, app, created_at, updated_at)
       VALUES ($1, $2, $3, $4, NOW(), NOW())
       ON CONFLICT (token) DO UPDATE SET user_id = EXCLUDED.user_id, platform = EXCLUDED.platform,
         app = EXCLUDED.app, updated_at = NOW()`,
      [token, optionalUserId(req), platform, app]
    )
    res.json({ ok: true })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// POST /api/fcm/unregister  { token }
router.post('/unregister', async (req: Request, res: Response) => {
  try {
    const { token } = req.body || {}
    if (typeof token !== 'string' || !token) return res.status(400).json({ error: 'token required' })
    await dualWrite('DELETE FROM fcm_tokens WHERE token = $1', [token])
    res.json({ ok: true })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

export default router
