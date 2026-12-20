import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// Default rewards config (overridden by site_settings)
const DEFAULT_POINTS_PER_100 = 1
const DEFAULT_POINT_VALUE = 0.10
const DEFAULT_MIN_REDEEM = 10
const DEFAULT_REF_REFERRER = 100
const DEFAULT_REF_NEW_USER = 50

export async function getRewardsConfig() {
  try {
    const { rows } = await query(
      `SELECT rewards_enabled, points_per_100, point_value, min_redeem_points,
              referral_referrer_points, referral_new_user_points
       FROM site_settings LIMIT 1`
    )
    const r = rows[0] || {}
    return {
      rewards_enabled: r.rewards_enabled !== false,
      points_per_100: Math.max(0, parseInt(r.points_per_100 ?? DEFAULT_POINTS_PER_100) || 0),
      point_value: Math.max(0.01, parseFloat(r.point_value ?? DEFAULT_POINT_VALUE) || DEFAULT_POINT_VALUE),
      min_redeem_points: Math.max(1, parseInt(r.min_redeem_points ?? DEFAULT_MIN_REDEEM) || DEFAULT_MIN_REDEEM),
      referral_referrer_points: Math.max(0, parseInt(r.referral_referrer_points ?? DEFAULT_REF_REFERRER) || 0),
      referral_new_user_points: Math.max(0, parseInt(r.referral_new_user_points ?? DEFAULT_REF_NEW_USER) || 0),
    }
  } catch {
    return {
      rewards_enabled: true,
      points_per_100: DEFAULT_POINTS_PER_100,
      point_value: DEFAULT_POINT_VALUE,
      min_redeem_points: DEFAULT_MIN_REDEEM,
      referral_referrer_points: DEFAULT_REF_REFERRER,
      referral_new_user_points: DEFAULT_REF_NEW_USER,
    }
  }
}

export async function isRewardsEnabled(): Promise<boolean> {
  const cfg = await getRewardsConfig()
  return cfg.rewards_enabled
}

// GET /api/loyalty/balance — get my points balance & rules
router.get('/balance', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const [balRes, cfg] = await Promise.all([
      query('SELECT COALESCE(SUM(points),0) AS balance FROM loyalty_points WHERE user_id=$1', [userId]),
      getRewardsConfig(),
    ])
    const balance = parseInt(balRes.rows[0]?.balance || '0')
    res.json({
      balance,
      value: (balance * cfg.point_value).toFixed(2),
      ...cfg,
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/loyalty/history — get my points history
router.get('/history', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM loyalty_points WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50',
      [(req as any).user.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/loyalty/redeem — redeem points at checkout
router.post('/redeem', auth, async (req: Request, res: Response) => {
  try {
    const cfg = await getRewardsConfig()
    if (!cfg.rewards_enabled) return res.status(400).json({ error: 'Rewards program is currently disabled' })
    const { points_to_use } = req.body
    const userId = (req as any).user.id
    if (!points_to_use || points_to_use < cfg.min_redeem_points) {
      return res.status(400).json({ error: `Minimum ${cfg.min_redeem_points} points to redeem` })
    }

    const { rows } = await query(
      'SELECT COALESCE(SUM(points),0) AS balance FROM loyalty_points WHERE user_id=$1',
      [userId]
    )
    const balance = parseInt(rows[0]?.balance || '0')
    if (points_to_use > balance) return res.status(400).json({ error: 'Insufficient points' })

    const discount = parseFloat((points_to_use * cfg.point_value).toFixed(2))
    res.json({ ok: true, points_used: points_to_use, discount_value: discount })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Internal: award points for a delivered order (idempotent, gated by rewards_enabled)
export async function awardOrderPoints(userId: number, orderTotal: number, orderNumber: string): Promise<void> {
  try {
    const cfg = await getRewardsConfig()
    if (!userId || !cfg.rewards_enabled || cfg.points_per_100 <= 0) return
    const existing = await query(
      "SELECT id FROM loyalty_points WHERE user_id=$1 AND reason='order' AND reference=$2 LIMIT 1",
      [userId, orderNumber]
    )
    if (existing.rows.length > 0) return
    const points = Math.floor(orderTotal / 100) * cfg.points_per_100
    if (points <= 0) return
    await dualWrite(
      'INSERT INTO loyalty_points (user_id, points, reason, reference) VALUES ($1,$2,$3,$4)',
      [userId, points, 'order', orderNumber]
    )
    await dualWrite(
      'UPDATE users SET loyalty_points_balance = COALESCE(loyalty_points_balance, 0) + $1 WHERE id=$2',
      [points, userId]
    )
    console.log(`[Loyalty] Awarded ${points} points to user ${userId} for delivered order ${orderNumber}`)
  } catch (e: any) { console.warn('[Loyalty] Award failed:', e.message) }
}

// Internal: deduct points on redemption
export async function deductPoints(userId: number, points: number, orderNumber: string): Promise<void> {
  try {
    await dualWrite(
      'INSERT INTO loyalty_points (user_id, points, reason, reference) VALUES ($1,$2,$3,$4)',
      [userId, -points, 'redeem', orderNumber]
    )
    await dualWrite(
      'UPDATE users SET loyalty_points_balance = GREATEST(loyalty_points_balance - $1, 0) WHERE id=$2',
      [points, userId]
    )
  } catch (e: any) { console.warn('[Loyalty] Deduct failed:', e.message) }
}

// Admin: GET & PUT rewards calculation config
router.get('/admin/config', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    res.json(await getRewardsConfig())
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/admin/config', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const {
      rewards_enabled = true,
      points_per_100 = 1,
      point_value = 0.10,
      min_redeem_points = 10,
      referral_referrer_points = 100,
      referral_new_user_points = 50,
    } = req.body
    const existing = await query('SELECT id FROM site_settings LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE site_settings SET rewards_enabled=$1, points_per_100=$2, point_value=$3,
         min_redeem_points=$4, referral_referrer_points=$5, referral_new_user_points=$6 WHERE id=$7`,
        [
          Boolean(rewards_enabled),
          Math.max(0, parseInt(points_per_100) || 0),
          Math.max(0.01, parseFloat(point_value) || 0.10),
          Math.max(1, parseInt(min_redeem_points) || 10),
          Math.max(0, parseInt(referral_referrer_points) || 0),
          Math.max(0, parseInt(referral_new_user_points) || 0),
          existing.rows[0].id,
        ]
      )
    }
    res.json({ ok: true, config: await getRewardsConfig() })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: GET all customer points history (earned & reduced)
router.get('/admin/history', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows } = await query(`
      SELECT lp.*, u.username, u.first_name, u.phone
      FROM loyalty_points lp
      JOIN users u ON u.id = lp.user_id
      ORDER BY lp.created_at DESC
      LIMIT 150
    `)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: GET all user balances
router.get('/admin/balances', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows } = await query(`
      SELECT u.id, u.username, u.first_name, u.phone,
        COALESCE(SUM(lp.points),0) AS balance
      FROM users u
      LEFT JOIN loyalty_points lp ON lp.user_id = u.id
      GROUP BY u.id ORDER BY balance DESC LIMIT 100`)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: add/remove points manually
router.post('/admin/adjust', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { user_id, points, reason } = req.body
    if (!user_id || !points) return res.status(400).json({ error: 'user_id and points required' })
    await dualWrite(
      'INSERT INTO loyalty_points (user_id, points, reason, reference) VALUES ($1,$2,$3,$4)',
      [user_id, points, reason || 'manual', 'admin']
    )
    await dualWrite(
      'UPDATE users SET loyalty_points_balance = GREATEST(loyalty_points_balance + $1, 0) WHERE id=$2',
      [points, user_id]
    )
    res.json({ ok: true, message: `${points > 0 ? 'Added' : 'Removed'} ${Math.abs(points)} points` })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
