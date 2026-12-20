import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// ── Customers ─────────────────────────────────────────────────────────────────

router.get('/customers', auth, async (req: Request, res: Response) => {
  try {
    const { search = '', page = 1, page_size = 50 } = req.query as any
    const offset = (page - 1) * page_size
    let sql = `
      SELECT u.*,
        cs.status AS sub_status, cs.end_date AS sub_end,
        sp.name AS sub_plan_name,
        COALESCE((SELECT COUNT(*) FROM orders WHERE user_id = u.id), 0) AS total_orders,
        COALESCE((SELECT SUM(total_amount) FROM orders WHERE user_id = u.id AND status != 'cancelled'), 0) AS total_spent
      FROM users u
      LEFT JOIN customer_subscriptions cs ON cs.customer_id = u.id
      LEFT JOIN subscription_plans sp ON sp.id = cs.plan_id
      WHERE 1=1`
    const params: any[] = []
    if (search) {
      params.push(`%${search}%`)
      sql += ` AND (u.username ILIKE $1 OR u.email ILIKE $1 OR u.phone ILIKE $1)`
    }
    sql += ` ORDER BY u.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(page_size, offset)
    const { rows } = await query(sql, params)
    res.json({ results: rows.map(_customerShape) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Search by phone — must be before /:id
router.get('/customers/search', auth, async (req: Request, res: Response) => {
  try {
    const { phone } = req.query as any
    if (!phone) return res.json({ found: false })
    const { rows } = await query(
      `SELECT u.*, cs.status AS sub_status, cs.end_date AS sub_end, sp.name AS sub_plan_name
       FROM users u
       LEFT JOIN customer_subscriptions cs ON cs.customer_id = u.id
       LEFT JOIN subscription_plans sp ON sp.id = cs.plan_id
       WHERE u.phone = $1 LIMIT 1`,
      [phone]
    )
    if (!rows.length) return res.json({ found: false })
    const u = rows[0]
    res.json({
      found: true,
      customer: {
        id: u.id,
        name: `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.username,
        phone: u.phone,
        email: u.email,
      }
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/customers/:id', auth, async (req: Request, res: Response) => {
  try {
    const { rows: [u] } = await query(`
      SELECT u.*,
        cs.status AS sub_status, cs.end_date AS sub_end,
        sp.name AS sub_plan_name, sp.discount_percentage, sp.free_delivery,
        (SELECT COUNT(*) FROM orders WHERE user_id=u.id) AS total_orders
      FROM users u
      LEFT JOIN customer_subscriptions cs ON cs.customer_id = u.id
      LEFT JOIN subscription_plans sp ON sp.id = cs.plan_id
      WHERE u.id=$1`, [req.params.id])
    if (!u) return res.status(404).json({ error: 'Not found' })
    res.json({
      ..._customerShape(u),
      total_orders: Number(u.total_orders),
      subscription: u.sub_status ? {
        plan_name: u.sub_plan_name,
        status: u.sub_status,
        end_date: u.sub_end,
        discount_percentage: u.discount_percentage,
        free_delivery: u.free_delivery,
      } : null
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

const _customerShape = (u: any) => ({
  id: u.id, username: u.username, email: u.email,
  first_name: u.first_name, last_name: u.last_name,
  full_name: `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.username,
  phone: u.phone, role: u.role, address: u.address,
  can_comment: u.can_comment !== false,
  is_banned: u.is_banned === true,
  date_joined: u.created_at,
  created_at: u.created_at,
  has_active_subscription: u.sub_status === 'active' && new Date(u.sub_end) > new Date(),
  subscription_status: u.sub_status || null,
  subscription_plan_name: u.sub_plan_name || null,
  total_spent: parseFloat(u.total_spent) || 0,
  total_orders: parseInt(u.total_orders) || 0,
})

// ── Profile Update ────────────────────────────────────────────────────────────

router.put('/profile', auth, async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, phone, address } = req.body
    const { rows } = await dualWrite(
      `UPDATE users SET first_name=$1, last_name=$2, phone=$3, address=$4, updated_at=NOW()
       WHERE id=$5 RETURNING *`,
      [first_name || '', last_name || '', phone || '', address || '', (req as any).user.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'User not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Addresses ─────────────────────────────────────────────────────────────────

router.get('/addresses', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM user_addresses WHERE user_id=$1 ORDER BY is_default DESC, created_at DESC',
      [(req as any).user.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/addresses', auth, async (req: Request, res: Response) => {
  try {
    const { label, full_address, city, state, pincode, is_default, recipient_name, recipient_phone, door_no, lat, lng } = req.body
    if (is_default) {
      await dualWrite('UPDATE user_addresses SET is_default=false WHERE user_id=$1', [(req as any).user.id])
    }
    const { rows } = await dualWrite(
      `INSERT INTO user_addresses (user_id, label, full_address, city, state, pincode, is_default, recipient_name, recipient_phone, door_no, lat, lng)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [
        (req as any).user.id,
        label || 'Home',
        full_address,
        city || '',
        state || '',
        pincode || '',
        is_default || false,
        recipient_name || '',
        recipient_phone || '',
        door_no || '',
        lat != null && lat !== '' ? Number(lat) : null,
        lng != null && lng !== '' ? Number(lng) : null,
      ]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/addresses/:id', auth, async (req: Request, res: Response) => {
  try {
    const { label, full_address, city, state, pincode, is_default, recipient_name, recipient_phone, door_no, lat, lng } = req.body
    if (is_default) {
      await dualWrite('UPDATE user_addresses SET is_default=false WHERE user_id=$1', [(req as any).user.id])
    }
    const { rows } = await dualWrite(
      `UPDATE user_addresses SET label=$1, full_address=$2, city=$3, state=$4, pincode=$5, is_default=$6,
       recipient_name=COALESCE(NULLIF($7,''), recipient_name),
       recipient_phone=COALESCE(NULLIF($8,''), recipient_phone),
       door_no=COALESCE(NULLIF($9,''), door_no),
       lat=COALESCE($10, lat),
       lng=COALESCE($11, lng),
       updated_at=NOW()
       WHERE id=$12 AND user_id=$13 RETURNING *`,
      [
        label || 'Home',
        full_address,
        city || '',
        state || '',
        pincode || '',
        is_default || false,
        recipient_name || '',
        recipient_phone || '',
        door_no || '',
        lat != null && lat !== '' ? Number(lat) : null,
        lng != null && lng !== '' ? Number(lng) : null,
        req.params.id,
        (req as any).user.id,
      ]
    )
    res.json(rows[0] || { error: 'Not found' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/addresses/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM user_addresses WHERE id=$1 AND user_id=$2', [req.params.id, (req as any).user.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── My Orders (for user profile) ─────────────────────────────────────────────

router.get('/my-orders', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      `SELECT * FROM orders WHERE user_id=$1 ORDER BY created_at DESC LIMIT 20`,
      [(req as any).user.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

// ── My Sourcing Requests (for user profile) ───────────────────────────────────

router.get('/my-sourcing-requests', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM product_sourcing_requests WHERE customer_id=$1 ORDER BY created_at DESC',
      [(req as any).user.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

// ── Ban/Unban User (admin only) ───────────────────────────────────────────────

router.patch('/customers/:id/ban', auth, async (req: Request, res: Response) => {
  try {
    const { is_banned } = req.body
    const { rows } = await dualWrite(
      'UPDATE users SET is_banned=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
      [is_banned, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Toggle can_comment (admin only) ───────────────────────────────────────────

router.patch('/customers/:id/can-comment', auth, async (req: Request, res: Response) => {
  try {
    const { can_comment } = req.body
    const { rows } = await dualWrite(
      'UPDATE users SET can_comment=$1, updated_at=NOW() WHERE id=$2 RETURNING *',
      [can_comment, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Subscription Plans ────────────────────────────────────────────────────────

router.get('/subscription-plans', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM subscription_plans WHERE is_active=true ORDER BY price')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/subscriptions', auth, async (req: Request, res: Response) => {
  try {
    const { page = 1, page_size = 50, status = '' } = req.query as any
    const offset = (page - 1) * page_size
    let sql = `
      SELECT cs.*, u.username AS customer_name, u.phone AS customer_phone, sp.name AS plan_name, sp.price AS plan_price
      FROM customer_subscriptions cs
      JOIN users u ON u.id = cs.customer_id
      JOIN subscription_plans sp ON sp.id = cs.plan_id`
    const params: any[] = []
    if (status) { params.push(status); sql += ` WHERE cs.status=$${params.length}` }
    sql += ` ORDER BY cs.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(page_size, offset)
    const { rows } = await query(sql, params)
    res.json({
      results: rows.map((s: any) => ({
        ...s,
        days_remaining: Math.max(0, Math.floor((new Date(s.end_date).getTime() - new Date().getTime()) / 86400000))
      }))
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
