import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

// POST /api/accounts/cart-sync — save cart for abandoned cart tracking
router.post('/cart-sync', auth, async (req: Request, res: Response) => {
  try {
    const { cart_data, total_value } = req.body
    await dualWrite(
      `INSERT INTO abandoned_carts (user_id, cart_data, total_value, last_updated, reminder_sent)
       VALUES ($1,$2,$3,NOW(),false)
       ON CONFLICT (user_id) DO UPDATE SET cart_data=$2, total_value=$3, last_updated=NOW(), reminder_sent=false`,
      [(req as any).user.id, JSON.stringify(cart_data || []), total_value || 0]
    )
    res.json({ ok: true })
  } catch { res.json({ ok: false }) }
})

// ── SOURCING REQUESTS ─────────────────────────────────────────────────────────
router.get('/sourcing-requests', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT sr.*, u.username AS customer_name
      FROM product_sourcing_requests sr
      LEFT JOIN users u ON u.id = sr.customer_id
      ORDER BY sr.created_at DESC
    `)
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.patch('/sourcing-requests/:id', auth, async (req: Request, res: Response) => {
  try {
    const { status, admin_notes, estimated_price } = req.body
    const { rows } = await dualWrite(
      `UPDATE product_sourcing_requests SET status=$1, admin_notes=$2, estimated_price=$3, updated_at=NOW() WHERE id=$4 RETURNING *`,
      [status, admin_notes, estimated_price || null, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SUPPORT SESSIONS ──────────────────────────────────────────────────────────
router.get('/support-sessions', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT ss.*, u.username AS customer_name,
        (SELECT message FROM support_chat_messages WHERE session_id=ss.id ORDER BY created_at DESC LIMIT 1) AS last_message
      FROM support_sessions ss
      LEFT JOIN users u ON u.id = ss.customer_id
      ORDER BY ss.created_at DESC
    `)
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.get('/support-sessions/:id/messages', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM support_chat_messages WHERE session_id=$1 ORDER BY created_at ASC',
      [req.params.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/support-sessions/:id/reply', auth, async (req: Request, res: Response) => {
  try {
    const { message } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO support_chat_messages (session_id, role, message) VALUES ($1,'staff',$2) RETURNING *`,
      [req.params.id, message]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SUBSCRIPTION PLANS CRUD ───────────────────────────────────────────────────
router.get('/subscription-plans-all', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM subscription_plans ORDER BY price')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/subscription-plans', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const {
      name, price, duration_months = 1, duration_days = 30, discount_percentage = 0,
      description = '', is_active = true, free_delivery = false, priority_support = false,
      early_access = false, badge_color = '#FFD700', display_order = 0
    } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO subscription_plans
        (name, price, duration_months, duration_days, discount_percentage, description,
         is_active, free_delivery, priority_support, early_access, badge_color, display_order)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [name, price, duration_months, duration_days, discount_percentage, description,
       is_active, free_delivery, priority_support, early_access, badge_color, display_order]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/subscription-plans/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const {
      name, price, duration_months, duration_days, discount_percentage,
      description, is_active, free_delivery, priority_support,
      early_access, badge_color, display_order
    } = req.body
    const { rows } = await dualWrite(
      `UPDATE subscription_plans SET
        name=$1, price=$2, duration_months=$3, duration_days=$4, discount_percentage=$5,
        description=$6, is_active=$7, free_delivery=$8, priority_support=$9,
        early_access=$10, badge_color=$11, display_order=$12
       WHERE id=$13 RETURNING *`,
      [name, price, duration_months, duration_days, discount_percentage,
       description, is_active, free_delivery, priority_support,
       early_access, badge_color, display_order, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/subscription-plans/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    await dualWrite('DELETE FROM subscription_plans WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})



// POST /api/accounts/sourcing-requests — customer creates a sourcing request
router.post('/sourcing-requests', auth, async (req: Request, res: Response) => {
  try {
    const { product_name, quantity_kg, needed_in_days, notes } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO product_sourcing_requests (customer_id, product_name, quantity_kg, delivery_days, description, status, created_at)
       VALUES ($1,$2,$3,$4,$5,'pending',NOW()) RETURNING *`,
      [(req as any).user.id, product_name, quantity_kg || 1, needed_in_days || 7, notes || '']
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})
// ── CUSTOMER SUPPORT (no admin required) ──────────────────────────────────────

// GET /api/accounts/my-support — get or create session for logged-in user
router.get('/my-support', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM support_sessions WHERE customer_id=$1 ORDER BY created_at DESC LIMIT 1',
      [(req as any).user.id]
    )
    if (rows.length) {
      const { rows: msgs } = await query(
        'SELECT * FROM support_chat_messages WHERE session_id=$1 ORDER BY created_at ASC',
        [rows[0].id]
      )
      return res.json({ session: rows[0], messages: msgs })
    }
    // Create new session
    const { rows: newSession } = await dualWrite(
      'INSERT INTO support_sessions (customer_id, status) VALUES ($1, $2) RETURNING *',
      [(req as any).user.id, 'open']
    )
    res.json({ session: newSession[0], messages: [] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Automated Meat-Shop Support Assistant (with live order & delivery tracking)
async function buildAutomatedReply(raw: string, userId: number): Promise<string> {
  const q = raw.toLowerCase()
  if (q.includes('order') || q.includes('track') || q.includes('status') || q.includes('cancel') || q.includes('refund') || q.includes('where')) {
    try {
      const { rows } = await query(
        `SELECT id, order_number, status, total_amount, tracking_number, tracking_link, created_at
         FROM orders WHERE user_id=$1 ORDER BY created_at DESC LIMIT 2`,
        [userId]
      )
      if (rows.length > 0) {
        const lines = rows.map((o: any) => {
          const st = String(o.status || 'pending').replace(/_/g, ' ').toUpperCase()
          const date = o.created_at ? new Date(o.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : ''
          const track = o.tracking_number ? ` · Tracking: ${o.tracking_number}` : ''
          return `• #${o.order_number} (${date}) — Status: ${st} · ₹${Number(o.total_amount || 0).toFixed(0)}${track}`
        })
        return `📦 Your Recent Order & Delivery Status:\n${lines.join('\n')}\n\nOpen the Orders tab below to view live timeline & invoice.`
      }
    } catch {}
    return '📦 You have no orders placed yet! Once you place an order, you can track its live delivery status here or in the Orders tab.'
  }
  if (q.includes('hour') || q.includes('time') || q.includes('deliver') || q.includes('open') || q.includes('when')) {
    return '🚚 We deliver fresh every day from 6:00 AM – 10:00 PM (15-minute express delivery across Chennai). Free delivery on all orders above ₹299!'
  }
  if (q.includes('tomato') || q.includes('onion') || q.includes('fruit') || q.includes('veg') || q.includes('mango') || q.includes('banana') || q.includes('keerai') || q.includes('price') || q.includes('cut')) {
    return '🥬 All vegetables, leafy greens, seasonal fruits, exotic salads & sambar cut packs are sourced fresh every morning! Browse the Categories tab to order for 15-minute delivery.'
  }
  if (q.includes('bulk') || q.includes('party') || q.includes('wedding') || q.includes('custom')) {
    return '🎉 We happily supply bulk vegetable & fruit orders for family functions and restaurants! Tap "Request Bulk / Custom Order" below to share your quantity and date.'
  }
  if (q.includes('hygien') || q.includes('fresh') || q.includes('frozen') || q.includes('chemical') || q.includes('organic')) {
    return '✅ 100% Farm-Fresh, Triple-Checked Quality, and Carbide-Free Fruits. Sourced daily from Tamil Nadu farms with zero artificial ripening.'
  }
  return 'Thanks for reaching out to Chennai Daily Fresh! Our team has received your message and will reply shortly. You can also ask about 15-min delivery hours, live order status, fresh vegetables & fruits, or tap "Request Bulk / Custom Order" below.'
}

// POST /api/accounts/my-support/message — customer sends a message (+ automated reply)
router.post('/my-support/message', auth, async (req: Request, res: Response) => {
  try {
    const { message } = req.body
    if (!message) return res.status(400).json({ error: 'Message required' })
    const userId = (req as any).user.id
    // Get or create session
    let { rows } = await query(
      'SELECT id FROM support_sessions WHERE customer_id=$1 ORDER BY created_at DESC LIMIT 1',
      [userId]
    )
    let sessionId: any
    if (rows.length) {
      sessionId = rows[0].id
    } else {
      const { rows: ns } = await dualWrite(
        'INSERT INTO support_sessions (customer_id, status) VALUES ($1, $2) RETURNING id',
        [userId, 'open']
      )
      sessionId = ns[0].id
    }
    const { rows: msg } = await dualWrite(
      'INSERT INTO support_chat_messages (session_id, role, message) VALUES ($1, $2, $3) RETURNING *',
      [sessionId, 'customer', message]
    )
    const replyText = await buildAutomatedReply(message, userId)
    const { rows: botMsg } = await dualWrite(
      'INSERT INTO support_chat_messages (session_id, role, message) VALUES ($1, $2, $3) RETURNING *',
      [sessionId, 'ai', replyText]
    )
    res.json({ ...msg[0], auto_reply: botMsg[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SUPPORT CHAT SETTINGS (admin) ─────────────────────────────────────────────

router.get('/support-settings', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM support_chat_settings ORDER BY id LIMIT 1')
    if (!rows.length) {
      return res.json({
        welcome_message: 'Hey! Welcome to The Village Fresh Meat Support. How can we help you today?',
        auto_replies: ['What are your delivery hours?', 'I need help with my order', 'I want to source a product'],
        auto_close_hours: 24
      })
    }
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/support-settings', auth, async (req: Request, res: Response) => {
  try {
    const { welcome_message, auto_replies, auto_close_hours } = req.body
    // Upsert
    const { rows: existing } = await query('SELECT id FROM support_chat_settings LIMIT 1')
    if (existing.length) {
      const { rows } = await dualWrite(
        `UPDATE support_chat_settings SET welcome_message=$1, auto_replies=$2, auto_close_hours=$3, updated_at=NOW() WHERE id=$4 RETURNING *`,
        [welcome_message, JSON.stringify(auto_replies || []), auto_close_hours || 24, existing[0].id]
      )
      return res.json(rows[0])
    }
    const { rows } = await dualWrite(
      `INSERT INTO support_chat_settings (welcome_message, auto_replies, auto_close_hours) VALUES ($1,$2,$3) RETURNING *`,
      [welcome_message, JSON.stringify(auto_replies || []), auto_close_hours || 24]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SUPPORT CHAT IMAGE UPLOAD (customer) ──────────────────────────────────────

const chatUploadsDir = path.join(__dirname, '../../uploads/chat')
if (!fs.existsSync(chatUploadsDir)) fs.mkdirSync(chatUploadsDir, { recursive: true })

const chatUpload = multer({
  storage: multer.diskStorage({
    destination: (req: any, file: any, cb: any) => cb(null, chatUploadsDir),
    filename: (req: any, file: any, cb: any) => cb(null, `${Date.now()}-${file.originalname.replace(/[^a-z0-9.]/gi, '_')}`)
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req: any, file: any, cb: any) => {
    const allowed = /jpeg|jpg|png|gif|webp/
    cb(null, allowed.test(file.mimetype))
  }
})

router.post('/my-support/upload', auth, chatUpload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided' })
    const imageUrl = `/uploads/chat/${req.file.filename}`
    // Also save as a chat message with image
    let { rows } = await query(
      'SELECT id FROM support_sessions WHERE customer_id=$1 ORDER BY created_at DESC LIMIT 1',
      [(req as any).user.id]
    )
    let sessionId: any
    if (rows.length) {
      sessionId = rows[0].id
    } else {
      const { rows: ns } = await dualWrite(
        'INSERT INTO support_sessions (customer_id, status) VALUES ($1, $2) RETURNING id',
        [(req as any).user.id, 'open']
      )
      sessionId = ns[0].id
    }
    const { rows: msg } = await dualWrite(
      'INSERT INTO support_chat_messages (session_id, role, message, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [sessionId, 'customer', req.body.caption || '📷 Image', imageUrl]
    )
    res.json({ ...msg[0], image_url: imageUrl })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
