import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// ── PROMO CODES ───────────────────────────────────────────────────────────────
router.get('/promo-codes', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM promo_codes ORDER BY created_at DESC')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/promo-codes', auth, async (req: Request, res: Response) => {
  try {
    const { code, discount_type, discount_value, min_order_amount = 0, max_uses, max_uses_per_user = 0, is_active = true, valid_from, valid_until } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO promo_codes (code, discount_type, discount_value, min_order_amount, max_uses, max_uses_per_user, is_active, valid_from, valid_until)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [code.toUpperCase(), discount_type, discount_value, min_order_amount, max_uses || null, max_uses_per_user, is_active, valid_from || new Date(), valid_until || null]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/promo-codes/:id', auth, async (req: Request, res: Response) => {
  try {
    const { code, discount_type, discount_value, min_order_amount = 0, max_uses, max_uses_per_user = 0, is_active, valid_from, valid_until } = req.body
    const { rows } = await dualWrite(
      `UPDATE promo_codes SET code=$1, discount_type=$2, discount_value=$3, min_order_amount=$4,
       max_uses=$5, max_uses_per_user=$6, is_active=$7, valid_from=$8, valid_until=$9 WHERE id=$10 RETURNING *`,
      [code.toUpperCase(), discount_type, discount_value, min_order_amount, max_uses || null, max_uses_per_user, is_active, valid_from || new Date(), valid_until || null, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/promo-codes/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM promo_codes WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── ANALYTICS ─────────────────────────────────────────────────────────────────
router.get('/analytics/daily-stats', auth, async (req: Request, res: Response) => {
  try {
    const days = Math.min(Math.max(parseInt(req.query.days as string) || 30, 1), 365)
    const { rows } = await query(`
      SELECT
        DATE(created_at) AS date,
        COUNT(*) AS orders,
        COALESCE(SUM(total_amount),0) AS revenue,
        0 AS new_users
      FROM orders
      WHERE created_at >= NOW() - ($1 || ' days')::INTERVAL
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `, [days])
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/analytics/page-views', auth, async (req: Request, res: Response) => {
  try {
    // Return empty if no page_views table — graceful fallback
    const { rows } = await query(`
      SELECT path, COUNT(*) AS views
      FROM page_views
      GROUP BY path
      ORDER BY views DESC
      LIMIT 20
    `).catch(() => ({ rows: [] }))
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})


// POST /api/orders/validate-promo — validate promo code
router.post('/validate-promo', auth, async (req: Request, res: Response) => {
  try {
    const { code, order_total } = req.body
    if (!code) return res.status(400).json({ error: 'Code required' })

    const { rows } = await query(
      `SELECT * FROM promo_codes
       WHERE code=$1 AND is_active=true
         AND (valid_from IS NULL OR valid_from <= NOW())
         AND (valid_until IS NULL OR valid_until > NOW())`,
      [code.toUpperCase()]
    )
    if (!rows.length) return res.status(400).json({ valid: false, error: 'Invalid or expired promo code' })

    const promo = rows[0]

    // Check max uses (global)
    if (promo.max_uses && promo.used_count >= promo.max_uses)
      return res.status(400).json({ valid: false, error: 'Promo code usage limit reached' })

    // Check min order
    if (promo.min_order_amount && order_total < promo.min_order_amount)
      return res.status(400).json({ valid: false, error: `Minimum order amount ₹${promo.min_order_amount} required` })

    // Check per-user limit (like Django max_uses_per_user)
    if (promo.max_uses_per_user && promo.max_uses_per_user > 0) {
      const { rows: used } = await query(
        'SELECT COUNT(*) FROM order_promo_usage WHERE user_id=$1 AND promo_code=$2',
        [(req as any).user.id, promo.code]
      )
      if (parseInt(used[0].count) >= promo.max_uses_per_user)
        return res.status(400).json({ valid: false, error: 'You have already used this promo code the maximum number of times' })
    }

    // Calculate discount
    let discount = 0
    let message = ''
    if (promo.discount_type === 'percentage') {
      discount = (order_total * promo.discount_value) / 100
      message = `${promo.discount_value}% discount applied`
    } else if (promo.discount_type === 'free_delivery') {
      discount = 0
      message = 'Free delivery applied!'
    } else {
      discount = Math.min(promo.discount_value, order_total)
      message = `₹${promo.discount_value} discount applied`
    }

    res.json({
      valid: true,
      discount: parseFloat(discount.toFixed(2)),
      message,
      free_delivery: promo.discount_type === 'free_delivery',
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
