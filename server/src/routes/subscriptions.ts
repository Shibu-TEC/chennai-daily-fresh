import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

// ── Payment proof upload setup ────────────────────────────────────────────────
const subProofDir = path.join(__dirname, '../../uploads/subscription_proofs')
if (!fs.existsSync(subProofDir)) fs.mkdirSync(subProofDir, { recursive: true })
const subProofUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, subProofDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() || '.jpg'
      cb(null, `sub_${Date.now()}${ext}`)
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true)
    else cb(new Error('Only JPEG/PNG/WebP images allowed'))
  }
})

// ══════════════════════════════════════════════════════════════════════════════
// PUBLIC — Get active subscription plans
// ══════════════════════════════════════════════════════════════════════════════
router.get('/plans', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM subscription_plans WHERE is_active=true ORDER BY display_order, price'
    )
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER — Subscribe to a premium plan (supports upgrade with pro-rated credit)
// ══════════════════════════════════════════════════════════════════════════════
router.post('/subscribe', auth, async (req: Request, res: Response) => {
  try {
    const { plan_id, payment_method, payment_reference } = req.body
    const userId = (req as any).user.id

    // Get plan details
    const { rows: plans } = await query('SELECT * FROM subscription_plans WHERE id=$1 AND is_active=true', [plan_id])
    if (!plans.length) return res.status(404).json({ error: 'Plan not found' })
    const plan = plans[0]

    // Check if user has a pending subscription
    const { rows: pendingExist } = await query(
      "SELECT id FROM customer_subscriptions WHERE customer_id=$1 AND status='pending'",
      [userId]
    )
    if (pendingExist.length) return res.status(400).json({ error: 'You already have a pending subscription. Please upload payment proof or wait for admin approval.' })

    // Check if user already has an active subscription — calculate pro-rated credit
    const { rows: existing } = await query(
      "SELECT cs.*, sp.price AS plan_price, sp.duration_months AS plan_duration FROM customer_subscriptions cs JOIN subscription_plans sp ON sp.id = cs.plan_id WHERE cs.customer_id=$1 AND cs.status='active' AND cs.end_date > NOW()",
      [userId]
    )

    let credit = 0
    let upgradeFrom: any = null
    if (existing.length) {
      const current = existing[0]
      // Don't allow "upgrading" to same plan
      if (current.plan_id === plan_id) return res.status(400).json({ error: 'You are already on this plan' })

      // Calculate pro-rated credit: unused days × daily rate
      const startDate = new Date(current.start_date)
      const endDate = new Date(current.end_date)
      const now = new Date()
      const totalDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
      const usedDays = Math.max(0, Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
      const remainingDays = Math.max(0, totalDays - usedDays)
      const dailyRate = Number(current.plan_price) / totalDays
      credit = Math.round(dailyRate * remainingDays * 100) / 100

      upgradeFrom = current
    }

    const amountToPay = Math.max(0, Math.round((Number(plan.price) - credit) * 100) / 100)
    const durationMonths = plan.duration_months || 1

    // If upgrading, cancel the old subscription
    if (upgradeFrom) {
      await dualWrite(
        `UPDATE customer_subscriptions SET status='upgraded', admin_notes=CONCAT(COALESCE(admin_notes,''), ' | Upgraded to plan ${plan_id} on ', NOW()::text, '. Credit: ₹${credit}'), updated_at=NOW() WHERE id=$1`,
        [upgradeFrom.id]
      )
    }

    // Create new subscription
    const { rows } = await dualWrite(
      `INSERT INTO customer_subscriptions (customer_id, plan_id, start_date, end_date, status, amount_paid, payment_method, payment_reference, payment_status, admin_notes)
       VALUES ($1, $2, NOW(), NOW() + INTERVAL '1 month' * $3, 'pending', $4, $5, $6, 'pending', $7) RETURNING *`,
      [userId, plan_id, durationMonths, amountToPay, payment_method || 'upi', payment_reference || '', upgradeFrom ? `Upgraded from plan ${upgradeFrom.plan_id}. Credit: ₹${credit}` : '']
    )
    res.json({
      ok: true,
      subscription: rows[0],
      upgrade: !!upgradeFrom,
      credit,
      amount_to_pay: amountToPay,
      message: upgradeFrom
        ? `Upgraded! Credit ₹${credit} applied from your previous plan. Amount to pay: ₹${amountToPay}. Please upload payment proof.`
        : 'Subscription created. Please upload payment proof to activate.'
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER — Calculate upgrade price (preview before subscribing)
// ══════════════════════════════════════════════════════════════════════════════
router.get('/upgrade-price/:planId', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: plans } = await query('SELECT * FROM subscription_plans WHERE id=$1 AND is_active=true', [req.params.planId])
    if (!plans.length) return res.status(404).json({ error: 'Plan not found' })
    const newPlan = plans[0]

    const { rows: existing } = await query(
      "SELECT cs.*, sp.price AS plan_price, sp.name AS plan_name, sp.duration_months AS plan_duration FROM customer_subscriptions cs JOIN subscription_plans sp ON sp.id = cs.plan_id WHERE cs.customer_id=$1 AND cs.status='active' AND cs.end_date > NOW()",
      [userId]
    )

    if (!existing.length) {
      return res.json({ credit: 0, amount_to_pay: Number(newPlan.price), current_plan: null, new_plan: newPlan.name })
    }

    const current = existing[0]
    const startDate = new Date(current.start_date)
    const endDate = new Date(current.end_date)
    const now = new Date()
    const totalDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
    const usedDays = Math.max(0, Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)))
    const remainingDays = Math.max(0, totalDays - usedDays)
    const dailyRate = Number(current.plan_price) / totalDays
    const credit = Math.round(dailyRate * remainingDays * 100) / 100
    const amountToPay = Math.max(0, Math.round((Number(newPlan.price) - credit) * 100) / 100)

    res.json({
      current_plan: current.plan_name,
      new_plan: newPlan.name,
      total_days: totalDays,
      used_days: usedDays,
      remaining_days: remainingDays,
      daily_rate: Math.round(dailyRate * 100) / 100,
      credit,
      new_plan_price: Number(newPlan.price),
      amount_to_pay: amountToPay,
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER — Upload payment proof for subscription
// ══════════════════════════════════════════════════════════════════════════════
router.post('/upload-proof/:id', auth, subProofUpload.single('payment_proof'), async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: [sub] } = await query(
      'SELECT * FROM customer_subscriptions WHERE id=$1 AND customer_id=$2',
      [req.params.id, userId]
    )
    if (!sub) return res.status(404).json({ error: 'Subscription not found' })
    if (sub.status === 'active') return res.status(400).json({ error: 'Already active' })
    if (!(req as any).file) return res.status(400).json({ error: 'No file uploaded' })

    const proofPath = '/uploads/subscription_proofs/' + (req as any).file.filename
    await dualWrite(
      `UPDATE customer_subscriptions SET payment_proof=$1, payment_status='pending_verification', updated_at=NOW() WHERE id=$2`,
      [proofPath, req.params.id]
    )
    res.json({ ok: true, proof_url: proofPath, message: 'Payment proof uploaded. Admin will verify and activate your subscription.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER — Get my pending subscription (for showing payment UI)
// ══════════════════════════════════════════════════════════════════════════════
router.get('/my-pending', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await query(
      `SELECT cs.*, sp.name AS plan_name, sp.price, sp.discount_percentage, sp.free_delivery
       FROM customer_subscriptions cs
       JOIN subscription_plans sp ON sp.id = cs.plan_id
       WHERE cs.customer_id=$1 AND cs.status='pending'
       ORDER BY cs.created_at DESC LIMIT 1`,
      [userId]
    )
    res.json({ subscription: rows[0] || null })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Cancel customer's own pending subscription so they can switch plans
router.delete('/my-pending', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    await dualWrite(
      `DELETE FROM customer_subscriptions WHERE customer_id=$1 AND status='pending'`,
      [userId]
    )
    res.json({ ok: true, message: 'Pending subscription cancelled' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN — List all pending subscriptions for approval
// ══════════════════════════════════════════════════════════════════════════════
router.get('/admin/pending', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { rows } = await query(
      `SELECT cs.*, sp.name AS plan_name, sp.price AS plan_price, u.username AS customer_name, u.phone AS customer_phone
       FROM customer_subscriptions cs
       JOIN subscription_plans sp ON sp.id = cs.plan_id
       LEFT JOIN users u ON u.id = cs.customer_id
       WHERE cs.status='pending' OR cs.payment_status='pending_verification'
       ORDER BY cs.created_at DESC`
    )
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN — Activate a subscription (after verifying payment)
// ══════════════════════════════════════════════════════════════════════════════
router.post('/admin/activate/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { rows: [sub] } = await query('SELECT * FROM customer_subscriptions WHERE id=$1', [req.params.id])
    if (!sub) return res.status(404).json({ error: 'Subscription not found' })

    const plan = await query('SELECT * FROM subscription_plans WHERE id=$1', [sub.plan_id])
    const durationMonths = plan.rows[0]?.duration_months || 1

    await dualWrite(
      `UPDATE customer_subscriptions SET status='active', payment_status='success', start_date=NOW(), end_date=NOW() + INTERVAL '1 month' * $1, updated_at=NOW() WHERE id=$2`,
      [durationMonths, req.params.id]
    )
    res.json({ ok: true, message: 'Subscription activated' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN — Reject a subscription
// ══════════════════════════════════════════════════════════════════════════════
router.post('/admin/reject/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { reason } = req.body
    await dualWrite(
      `UPDATE customer_subscriptions SET status='rejected', payment_status='failed', admin_notes=$1, updated_at=NOW() WHERE id=$2`,
      [reason || 'Payment not verified', req.params.id]
    )
    res.json({ ok: true, message: 'Subscription rejected' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CUSTOMER — Get my active subscription
// ══════════════════════════════════════════════════════════════════════════════
router.get('/my-subscription', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await query(
      `SELECT cs.*, sp.name AS plan_name, sp.discount_percentage, sp.free_delivery, sp.priority_support, sp.badge_color
       FROM customer_subscriptions cs
       JOIN subscription_plans sp ON sp.id = cs.plan_id
       WHERE cs.customer_id=$1 AND cs.status='active' AND cs.end_date > NOW()
       ORDER BY cs.created_at DESC LIMIT 1`,
      [userId]
    )
    res.json({ subscription: rows[0] || null })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// MILK SUBSCRIPTION PLANS — Admin CRUD + Public listing
// ══════════════════════════════════════════════════════════════════════════════

// Public: Get active milk subscription plans
router.get('/milk/plans', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM milk_subscription_plans WHERE is_active=true ORDER BY display_order, monthly_price')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Get all milk plans (including inactive)
router.get('/milk/plans/all', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { rows } = await query('SELECT * FROM milk_subscription_plans ORDER BY display_order, monthly_price')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Create milk plan
router.post('/milk/plans', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { name, description, image_url, base_price_per_day, monthly_price, discount_percentage, duration_months, quantity_options, frequency_options, delivery_times, is_active, display_order } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO milk_subscription_plans (name, description, image_url, base_price_per_day, monthly_price, discount_percentage, duration_months, quantity_options, frequency_options, delivery_times, is_active, display_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [name, description || '', image_url || '', base_price_per_day, monthly_price, discount_percentage || 0, duration_months || 1, JSON.stringify(quantity_options || [250, 500, 1000]), JSON.stringify(frequency_options || ['daily', 'alternate', 'weekdays', 'custom']), JSON.stringify(delivery_times || ['morning', 'evening']), is_active !== false, display_order || 0]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Update milk plan
router.put('/milk/plans/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { name, description, image_url, base_price_per_day, monthly_price, discount_percentage, duration_months, quantity_options, frequency_options, delivery_times, is_active, display_order } = req.body
    const { rows } = await dualWrite(
      `UPDATE milk_subscription_plans SET name=$1, description=$2, image_url=$3, base_price_per_day=$4, monthly_price=$5, discount_percentage=$6, duration_months=$7, quantity_options=$8, frequency_options=$9, delivery_times=$10, is_active=$11, display_order=$12, updated_at=NOW()
       WHERE id=$13 RETURNING *`,
      [name, description || '', image_url || '', base_price_per_day, monthly_price, discount_percentage || 0, duration_months || 1, JSON.stringify(quantity_options || [250, 500, 1000]), JSON.stringify(frequency_options || ['daily', 'alternate', 'weekdays', 'custom']), JSON.stringify(delivery_times || ['morning', 'evening']), is_active !== false, display_order || 0, req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Plan not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Delete milk plan
router.delete('/milk/plans/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    await dualWrite('DELETE FROM milk_subscription_plans WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// MILK SUBSCRIPTIONS — CRUD
// ══════════════════════════════════════════════════════════════════════════════

// Customer: Create a milk subscription
router.post('/milk', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { plan_id, product_id, quantity_ml, frequency, custom_days, delivery_address, delivery_time, start_date, notes } = req.body

    if (!delivery_address) return res.status(400).json({ error: 'Delivery address is required' })
    if (!plan_id && !product_id) return res.status(400).json({ error: 'Plan or product is required' })

    // If plan_id provided, get plan details for pricing
    let monthlyAmount = 0
    let pricePerUnit = 0
    let duration = 1
    let resolvedProductId = product_id

    if (plan_id) {
      const { rows: planRows } = await query('SELECT * FROM milk_subscription_plans WHERE id=$1 AND is_active=true', [plan_id])
      if (!planRows.length) return res.status(404).json({ error: 'Milk plan not found' })
      const plan = planRows[0]
      monthlyAmount = Number(plan.monthly_price)
      pricePerUnit = Number(plan.base_price_per_day)
      duration = plan.duration_months || 1
    }

    const endDate = new Date()
    endDate.setMonth(endDate.getMonth() + duration)

    const { rows } = await dualWrite(
      `INSERT INTO milk_subscriptions (customer_id, product_id, plan_id, quantity_ml, frequency, custom_days, delivery_address, delivery_time, start_date, end_date, price_per_unit, monthly_amount, notes, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'pending') RETURNING *`,
      [userId, resolvedProductId || null, plan_id || null, quantity_ml || 500, frequency || 'daily', JSON.stringify(custom_days || []), delivery_address, delivery_time || 'morning', start_date || new Date().toISOString().split('T')[0], endDate.toISOString().split('T')[0], pricePerUnit, monthlyAmount, notes || '']
    )
    res.json({ ok: true, subscription: rows[0], message: 'Milk subscription created. Please upload payment proof to activate.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Upload payment proof for milk subscription
router.post('/milk/:id/upload-proof', auth, subProofUpload.single('payment_proof'), async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: [sub] } = await query(
      'SELECT * FROM milk_subscriptions WHERE id=$1 AND customer_id=$2',
      [req.params.id, userId]
    )
    if (!sub) return res.status(404).json({ error: 'Subscription not found' })
    if (sub.status === 'active') return res.status(400).json({ error: 'Already active' })
    if (!(req as any).file) return res.status(400).json({ error: 'No file uploaded' })

    const proofPath = '/uploads/subscription_proofs/' + (req as any).file.filename
    await dualWrite(
      `UPDATE milk_subscriptions SET payment_proof=$1, payment_status='pending_verification', updated_at=NOW() WHERE id=$2`,
      [proofPath, req.params.id]
    )
    res.json({ ok: true, proof_url: proofPath, message: 'Payment proof uploaded. Admin will verify and activate.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Get my milk subscriptions
router.get('/milk/my', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await query(
      `SELECT ms.*, p.name AS product_name, p.image_url AS product_image,
              msp.name AS plan_name, msp.discount_percentage AS plan_discount, msp.monthly_price AS plan_monthly_price,
              COALESCE(msp.duration_months, 1) AS duration_months,
              (COALESCE(ms.start_date, ms.created_at::date, CURRENT_DATE) + (COALESCE(msp.duration_months, 1) * INTERVAL '1 month'))::date AS end_date
       FROM milk_subscriptions ms
       LEFT JOIN products p ON p.id = ms.product_id
       LEFT JOIN milk_subscription_plans msp ON msp.id = ms.plan_id
       WHERE ms.customer_id=$1
       ORDER BY ms.created_at DESC`,
      [userId]
    )
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Pause a milk subscription
router.patch('/milk/:id/pause', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { pause_from, pause_until } = req.body
    const { rows } = await dualWrite(
      `UPDATE milk_subscriptions SET status='paused', pause_from=$1, pause_until=$2, updated_at=NOW()
       WHERE id=$3 AND customer_id=$4 RETURNING *`,
      [pause_from || new Date().toISOString().split('T')[0], pause_until || null, req.params.id, userId]
    )
    if (!rows.length) return res.status(404).json({ error: 'Subscription not found' })
    res.json({ ok: true, subscription: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Resume a milk subscription
router.patch('/milk/:id/resume', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await dualWrite(
      `UPDATE milk_subscriptions SET status='active', pause_from=NULL, pause_until=NULL, updated_at=NOW()
       WHERE id=$1 AND customer_id=$2 AND status='paused' RETURNING *`,
      [req.params.id, userId]
    )
    if (!rows.length) return res.status(404).json({ error: 'Subscription not found or not paused' })
    res.json({ ok: true, subscription: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Cancel a milk subscription (deletes pending, cancels active/paused)
router.patch('/milk/:id/cancel', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: deleted } = await dualWrite(
      `DELETE FROM milk_subscriptions WHERE id=$1 AND customer_id=$2 AND status='pending' RETURNING *`,
      [req.params.id, userId]
    )
    if (deleted.length) return res.json({ ok: true, subscription: deleted[0] })

    const { rows } = await dualWrite(
      `UPDATE milk_subscriptions SET status='cancelled', updated_at=NOW()
       WHERE id=$1 AND customer_id=$2 AND status IN ('active','paused') RETURNING *`,
      [req.params.id, userId]
    )
    if (!rows.length) return res.status(404).json({ error: 'Subscription not found' })
    res.json({ ok: true, subscription: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Customer: Update milk subscription
router.put('/milk/:id', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { quantity_ml, frequency, custom_days, delivery_address, delivery_time, notes } = req.body
    const { rows } = await dualWrite(
      `UPDATE milk_subscriptions SET quantity_ml=$1, frequency=$2, custom_days=$3, delivery_address=$4, delivery_time=$5, notes=$6, updated_at=NOW()
       WHERE id=$7 AND customer_id=$8 RETURNING *`,
      [quantity_ml, frequency, JSON.stringify(custom_days || []), delivery_address, delivery_time, notes || '', req.params.id, userId]
    )
    if (!rows.length) return res.status(404).json({ error: 'Subscription not found' })
    res.json({ ok: true, subscription: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// MILK DELIVERY LOG
// ══════════════════════════════════════════════════════════════════════════════

// Customer: View my delivery history
router.get('/milk/deliveries', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { from, to, subscription_id } = req.query as any
    let sql = `SELECT mdl.*, ms.product_id, p.name AS product_name
               FROM milk_delivery_log mdl
               JOIN milk_subscriptions ms ON ms.id = mdl.subscription_id
               LEFT JOIN products p ON p.id = ms.product_id
               WHERE mdl.customer_id=$1`
    const params: any[] = [userId]
    if (subscription_id) { params.push(subscription_id); sql += ` AND mdl.subscription_id=$${params.length}` }
    if (from) { params.push(from); sql += ` AND mdl.delivery_date >= $${params.length}` }
    if (to) { params.push(to); sql += ` AND mdl.delivery_date <= $${params.length}` }
    sql += ' ORDER BY mdl.delivery_date DESC LIMIT 100'
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN — Manage all milk subscriptions
// ══════════════════════════════════════════════════════════════════════════════

// Admin: List all milk subscriptions
router.get('/milk/admin/all', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { status, search } = req.query as any
    let sql = `SELECT ms.*, u.username AS customer_name, u.phone AS customer_phone, p.name AS product_name
               FROM milk_subscriptions ms
               LEFT JOIN users u ON u.id = ms.customer_id
               LEFT JOIN products p ON p.id = ms.product_id
               WHERE 1=1`
    const params: any[] = []
    if (status) { params.push(status); sql += ` AND ms.status=$${params.length}` }
    if (search) { params.push('%' + search + '%'); sql += ` AND (u.username ILIKE $${params.length} OR u.phone ILIKE $${params.length} OR p.name ILIKE $${params.length})` }
    sql += ' ORDER BY ms.created_at DESC'
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Log a delivery
router.post('/milk/admin/deliver', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { subscription_id, delivery_date, status, quantity_ml, amount, delivered_by, notes } = req.body
    // Get subscription info
    const { rows: subs } = await query('SELECT * FROM milk_subscriptions WHERE id=$1', [subscription_id])
    if (!subs.length) return res.status(404).json({ error: 'Subscription not found' })
    const sub = subs[0]

    const { rows } = await dualWrite(
      `INSERT INTO milk_delivery_log (subscription_id, customer_id, delivery_date, status, quantity_ml, amount, delivered_by, notes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [subscription_id, sub.customer_id, delivery_date || new Date().toISOString().split('T')[0], status || 'delivered', quantity_ml || sub.quantity_ml, amount || sub.price_per_unit, delivered_by || '', notes || '']
    )
    res.json({ ok: true, delivery: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Bulk log deliveries for a date (all active subscriptions)
router.post('/milk/admin/bulk-deliver', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { delivery_date, delivered_by } = req.body
    const date = delivery_date || new Date().toISOString().split('T')[0]

    // Get all active subscriptions that should deliver today
    const dayOfWeek = new Date(date).toLocaleDateString('en', { weekday: 'short' }).toLowerCase()
    const { rows: activeSubs } = await query(
      `SELECT * FROM milk_subscriptions WHERE status='active'`
    )

    let delivered = 0
    for (const sub of activeSubs) {
      // Check frequency
      if (sub.frequency === 'weekdays' && ['sat', 'sun'].includes(dayOfWeek)) continue
      if (sub.frequency === 'alternate') {
        const start = new Date(sub.start_date)
        const diff = Math.floor((new Date(date).getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
        if (diff % 2 !== 0) continue
      }
      if (sub.frequency === 'custom') {
        const days = sub.custom_days || []
        if (!days.includes(dayOfWeek)) continue
      }

      // Check if already logged
      const { rows: existing } = await query(
        'SELECT id FROM milk_delivery_log WHERE subscription_id=$1 AND delivery_date=$2',
        [sub.id, date]
      )
      if (existing.length) continue

      await dualWrite(
        `INSERT INTO milk_delivery_log (subscription_id, customer_id, delivery_date, status, quantity_ml, amount, delivered_by)
         VALUES ($1,$2,$3,'delivered',$4,$5,$6)`,
        [sub.id, sub.customer_id, date, sub.quantity_ml, sub.price_per_unit, delivered_by || '']
      )
      delivered++
    }

    res.json({ ok: true, delivered, date })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: View delivery log
router.get('/milk/admin/deliveries', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { date, subscription_id, status } = req.query as any
    let sql = `SELECT mdl.*, u.username AS customer_name, u.phone AS customer_phone, p.name AS product_name
               FROM milk_delivery_log mdl
               JOIN milk_subscriptions ms ON ms.id = mdl.subscription_id
               LEFT JOIN users u ON u.id = mdl.customer_id
               LEFT JOIN products p ON p.id = ms.product_id
               WHERE 1=1`
    const params: any[] = []
    if (date) { params.push(date); sql += ` AND mdl.delivery_date=$${params.length}` }
    if (subscription_id) { params.push(subscription_id); sql += ` AND mdl.subscription_id=$${params.length}` }
    if (status) { params.push(status); sql += ` AND mdl.status=$${params.length}` }
    sql += ' ORDER BY mdl.delivery_date DESC, mdl.created_at DESC LIMIT 200'
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Update delivery status
router.patch('/milk/admin/deliveries/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { status, notes } = req.body
    const { rows } = await dualWrite(
      'UPDATE milk_delivery_log SET status=$1, notes=$2 WHERE id=$3 RETURNING *',
      [status, notes || '', req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Update a milk subscription (change status, etc.)
router.patch('/milk/admin/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { status, quantity_ml, frequency, custom_days, delivery_time, price_per_unit, notes } = req.body
    const { rows } = await dualWrite(
      `UPDATE milk_subscriptions SET status=COALESCE($1,status), quantity_ml=COALESCE($2,quantity_ml),
       frequency=COALESCE($3,frequency), custom_days=COALESCE($4,custom_days),
       delivery_time=COALESCE($5,delivery_time), price_per_unit=COALESCE($6,price_per_unit),
       notes=COALESCE($7,notes), updated_at=NOW()
       WHERE id=$8 RETURNING *`,
      [status || null, quantity_ml || null, frequency || null, custom_days ? JSON.stringify(custom_days) : null, delivery_time || null, price_per_unit || null, notes || null, req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ══════════════════════════════════════════════════════════════════════════════
// CHECKOUT — Get subscription discount for a user
// ══════════════════════════════════════════════════════════════════════════════
router.get('/checkout-discount', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await query(
      `SELECT sp.discount_percentage, sp.free_delivery, sp.name AS plan_name
       FROM customer_subscriptions cs
       JOIN subscription_plans sp ON sp.id = cs.plan_id
       WHERE cs.customer_id=$1 AND cs.status='active' AND cs.end_date > NOW()
       LIMIT 1`,
      [userId]
    )
    if (!rows.length) return res.json({ discount_percentage: 0, free_delivery: false, plan_name: null })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router

// Admin: Update a milk subscription status
router.patch('/milk/admin/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { status } = req.body
    const VALID = ['active', 'paused', 'cancelled', 'expired', 'pending']
    if (!VALID.includes(status)) return res.status(400).json({ error: 'Invalid status' })
    const { rows } = await dualWrite(
      'UPDATE milk_subscriptions SET status=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
      [status, req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Subscription not found' })
    res.json({ ok: true, subscription: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: Update a delivery log entry status
router.patch('/milk/admin/deliveries/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' })
    const { status } = req.body
    const { rows } = await dualWrite(
      'UPDATE milk_delivery_log SET status=$1 WHERE id=$2 RETURNING *',
      [status, req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Delivery log not found' })
    res.json({ ok: true, delivery: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})
