import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { notifyUser } from '../notify'

const router = Router()
const MAX_LEN = 1000

type Who = { id: number; role: string }

function who(req: Request): Who {
  const u = (req as any).user || {}
  return { id: Number(u.id), role: String(u.role || '') }
}

function cleanText(v: unknown): string | null {
  const t = String(v ?? '').trim()
  if (!t || t.length > MAX_LEN) return null
  return t
}

async function loadOrder(orderId: number) {
  const { rows } = await query('SELECT id, order_number, user_id, rider_id FROM orders WHERE id = $1', [orderId])
  return rows[0] || null
}

// â”€â”€ Order chat â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Visible to: admin, the customer who placed the order, and the rider assigned to it.

router.get('/order/:orderId', auth, async (req: Request, res: Response) => {
  try {
    const me = who(req)
    const order = await loadOrder(Number(req.params.orderId))
    if (!order) return res.status(404).json({ error: 'Order not found' })
    const allowed = me.role === 'admin' || me.id === order.user_id || (me.role === 'rider' && me.id === order.rider_id)
    if (!allowed) return res.status(403).json({ error: 'Not allowed' })

    const { rows } = await query(
      `SELECT m.id, m.sender_role, m.body, m.created_at, u.first_name, u.username
         FROM order_messages m LEFT JOIN users u ON u.id = m.sender_id
        WHERE m.order_id = $1 ORDER BY m.id DESC LIMIT 100`,
      [order.id]
    )
    res.json({ messages: rows.reverse(), rider_id: order.rider_id, order_number: order.order_number })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/order/:orderId', auth, async (req: Request, res: Response) => {
  try {
    const me = who(req)
    const text = cleanText(req.body?.text)
    if (!text) return res.status(400).json({ error: `Message must be 1-${MAX_LEN} characters` })
    const order = await loadOrder(Number(req.params.orderId))
    if (!order) return res.status(404).json({ error: 'Order not found' })

    let senderRole: string
    let toCustomer = false
    if (me.role === 'admin') {
      senderRole = 'admin'
      // Admin picks who gets it; default is the rider
      toCustomer = req.body?.to === 'customer'
    } else if (me.role === 'rider' && me.id === order.rider_id) {
      senderRole = 'rider'
      toCustomer = true
    } else if (me.id === order.user_id) {
      senderRole = 'customer'
    } else {
      return res.status(403).json({ error: 'Not allowed' })
    }

    if (senderRole === 'admin' && !toCustomer && !order.rider_id) {
      return res.status(400).json({ error: 'No rider is assigned to this order yet' })
    }

    await dualWrite(
      'INSERT INTO order_messages (order_id, rider_id, sender_id, sender_role, body) VALUES ($1,$2,$3,$4,$5)',
      [order.id, order.rider_id, me.id, senderRole, text]
    )

    // Alert the other side
    const label = senderRole === 'customer' ? 'Customer' : senderRole === 'rider' ? 'Your rider' : 'Shop'
    // Customers open the tracking page; riders open the rider page
    const url = senderRole === 'customer' || (senderRole === 'admin' && toCustomer)
      ? `/track/${order.order_number}`
      : '/rider'
    if (senderRole === 'customer' && order.rider_id) {
      await notifyUser(order.rider_id, { title: `ðŸ’¬ Message from customer Â· #${order.order_number}`, body: text, url: '/rider', tag: `chat-${order.id}`, kind: 'chat' })
    } else if (senderRole === 'rider' && order.user_id) {
      await notifyUser(order.user_id, { title: `ðŸ’¬ ${label} Â· Order #${order.order_number}`, body: text, url, tag: `chat-${order.id}`, kind: 'chat' })
    } else if (senderRole === 'admin') {
      const target = toCustomer ? order.user_id : order.rider_id
      if (target) await notifyUser(target, { title: `ðŸ“¢ Message from the shop Â· #${order.order_number}`, body: text, url, tag: `chat-${order.id}`, kind: toCustomer ? 'chat' : 'admin' })
    }

    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// â”€â”€ Direct admin <-> rider messages (not tied to an order) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
// Visible to: admin, and the rider themself.

router.get('/rider/:riderId', auth, async (req: Request, res: Response) => {
  try {
    const me = who(req)
    const riderId = req.params.riderId === 'me' ? me.id : Number(req.params.riderId)
    if (!(me.role === 'admin' || (me.role === 'rider' && me.id === riderId))) return res.status(403).json({ error: 'Not allowed' })
    const { rows } = await query(
      `SELECT m.id, m.sender_role, m.body, m.created_at, u.first_name, u.username
         FROM order_messages m LEFT JOIN users u ON u.id = m.sender_id
        WHERE m.order_id IS NULL AND m.rider_id = $1 ORDER BY m.id DESC LIMIT 100`,
      [riderId]
    )
    res.json({ messages: rows.reverse() })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/rider/:riderId', auth, async (req: Request, res: Response) => {
  try {
    const me = who(req)
    const riderId = req.params.riderId === 'me' ? me.id : Number(req.params.riderId)
    if (!(me.role === 'admin' || (me.role === 'rider' && me.id === riderId))) return res.status(403).json({ error: 'Not allowed' })
    const text = cleanText(req.body?.text)
    if (!text) return res.status(400).json({ error: `Message must be 1-${MAX_LEN} characters` })

    const senderRole = me.role === 'admin' ? 'admin' : 'rider'
    await dualWrite(
      'INSERT INTO order_messages (order_id, rider_id, sender_id, sender_role, body) VALUES (NULL,$1,$2,$3,$4)',
      [riderId, me.id, senderRole, text]
    )
    // Admin -> rider alerts the rider. Rider -> admin is read on the admin live page.
    if (senderRole === 'admin') {
      await notifyUser(riderId, { title: 'ðŸ“¢ Message from the shop', body: text, url: '/rider', tag: `shop-${riderId}`, kind: 'admin' })
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
