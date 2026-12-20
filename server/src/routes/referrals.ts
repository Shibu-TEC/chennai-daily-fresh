import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { getRewardsConfig } from './loyalty'

const router = Router()

function generateCode(username: string): string {
  const base = username.toUpperCase().replace(/[^A-Z0-9]/g, '').substring(0, 6)
  const suffix = Math.random().toString(36).substring(2, 5).toUpperCase()
  return `${base}${suffix}`
}

// GET /api/referrals/my-code — get or create my referral code
router.get('/my-code', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: userRows } = await query('SELECT username, referred_by FROM users WHERE id=$1', [userId])
    const referredBy = userRows[0]?.referred_by || ''
    const { rows } = await query('SELECT * FROM referral_codes WHERE user_id=$1', [userId])
    if (rows.length) return res.json({ ...rows[0], referred_by: referredBy })

    // Create new code
    let code = generateCode(userRows[0]?.username || 'USER')
    // Ensure uniqueness
    let attempts = 0
    while (attempts < 5) {
      const { rows: existing } = await query('SELECT id FROM referral_codes WHERE code=$1', [code])
      if (!existing.length) break
      code = generateCode(userRows[0]?.username || 'USER')
      attempts++
    }
    const { rows: created } = await dualWrite(
      'INSERT INTO referral_codes (user_id, code) VALUES ($1,$2) RETURNING *',
      [userId, code]
    )
    res.json({ ...created[0], referred_by: referredBy })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/referrals/my-stats — how many times my code was used
router.get('/my-stats', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: code } = await query('SELECT * FROM referral_codes WHERE user_id=$1', [userId])
    if (!code.length) return res.json({ times_used: 0, points_earned: 0, referrals: [] })

    const { rows: uses } = await query(`
      SELECT ru.*, u.username AS referred_name, u.created_at AS joined_at
      FROM referral_uses ru
      JOIN users u ON u.id = ru.referred_user
      WHERE ru.referral_id=$1 ORDER BY ru.created_at DESC`,
      [code[0].id]
    )
    res.json({
      code: code[0].code,
      times_used: uses.length,
      points_earned: uses.filter((u: any) => u.rewarded).length * code[0].reward_points,
      referrals: uses
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/referrals/apply — apply referral code
router.post('/apply', auth, async (req: Request, res: Response) => {
  try {
    const cfg = await getRewardsConfig()
    if (!cfg.rewards_enabled) return res.status(400).json({ error: 'Rewards program is currently disabled' })
    const { code } = req.body
    const userId = (req as any).user.id
    if (!code) return res.status(400).json({ error: 'Code required' })

    // Check code exists and doesn't belong to this user
    const { rows: codeRows } = await query(
      'SELECT * FROM referral_codes WHERE code=$1', [String(code).trim().toUpperCase()]
    )
    if (!codeRows.length) return res.status(400).json({ error: 'Invalid referral code' })
    if (codeRows[0].user_id === userId) return res.status(400).json({ error: 'Cannot use your own referral code' })

    // Check user hasn't already used a referral code
    const { rows: existing } = await query(
      'SELECT id FROM referral_uses WHERE referred_user=$1', [userId]
    )
    const { rows: uRows } = await query('SELECT referred_by FROM users WHERE id=$1', [userId])
    if (existing.length || uRows[0]?.referred_by) {
      return res.status(400).json({ error: 'You have already used a referral code' })
    }

    const referrerPts = cfg.referral_referrer_points
    const newUserPts = cfg.referral_new_user_points

    // Record the use
    await dualWrite(
      'INSERT INTO referral_uses (referral_id, referred_user) VALUES ($1,$2)',
      [codeRows[0].id, userId]
    )
    await dualWrite(
      'UPDATE referral_codes SET times_used = COALESCE(times_used, 0) + 1 WHERE id=$1',
      [codeRows[0].id]
    )
    await dualWrite(
      'UPDATE users SET referred_by=$1 WHERE id=$2',
      [codeRows[0].code, userId]
    )

    // Award points to referrer
    if (referrerPts > 0) {
      await dualWrite(
        'INSERT INTO loyalty_points (user_id, points, reason, reference) VALUES ($1,$2,$3,$4)',
        [codeRows[0].user_id, referrerPts, 'referral', `ref_${userId}`]
      )
      await dualWrite(
        'UPDATE users SET loyalty_points_balance = COALESCE(loyalty_points_balance, 0) + $1 WHERE id=$2',
        [referrerPts, codeRows[0].user_id]
      )
    }
    // Mark as rewarded
    await dualWrite(
      'UPDATE referral_uses SET rewarded=true WHERE referral_id=$1 AND referred_user=$2',
      [codeRows[0].id, userId]
    )

    // Award new user bonus points too
    if (newUserPts > 0) {
      await dualWrite(
        'INSERT INTO loyalty_points (user_id, points, reason, reference) VALUES ($1,$2,$3,$4)',
        [userId, newUserPts, 'referral_bonus', codeRows[0].code]
      )
      await dualWrite(
        'UPDATE users SET loyalty_points_balance = COALESCE(loyalty_points_balance, 0) + $1 WHERE id=$2',
        [newUserPts, userId]
      )
    }

    res.json({ ok: true, message: `Referral applied! You earned ${newUserPts} bonus points. ${referrerPts} points awarded to your referrer.` })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: GET all referrals
router.get('/admin/all', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows } = await query(`
      SELECT rc.*, u.username, u.first_name,
        COUNT(ru.id) AS uses,
        SUM(CASE WHEN ru.rewarded THEN 1 ELSE 0 END) AS rewarded_uses
      FROM referral_codes rc
      JOIN users u ON u.id = rc.user_id
      LEFT JOIN referral_uses ru ON ru.referral_id = rc.id
      GROUP BY rc.id, u.username, u.first_name
      ORDER BY uses DESC`)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
