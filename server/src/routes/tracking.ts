import { Router, Request, Response, NextFunction } from 'express'
import bcrypt from 'bcryptjs'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { onOutForDelivery } from './whatsapp'
import { notifyUser } from '../notify'
import { awardOrderPoints } from './loyalty'

// Delivery tracking: customer order tracking (public, phone-verified), the rider workspace,
// and the admin live board. Riders send GPS from the browser every ~15 seconds.

const router = Router()

const ACTIVE_STATUSES = ['confirmed', 'shipped', 'out_for_delivery']
const RIDER_ONLINE_MS = 2 * 60 * 1000 // a rider is "online" if we heard from them in the last 2 minutes
const TRACK_STEPS = ['confirmed', 'shipped', 'out_for_delivery', 'delivered']
const STEP_LABEL: Record<string, string> = {
  confirmed: 'Order confirmed',
  shipped: 'Packed & ready',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
}
const STATUS_LABEL: Record<string, string> = {
  pending: 'Waiting for confirmation',
  ...STEP_LABEL,
  cancelled: 'Cancelled',
}

function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = (req as any).user?.role
    if (!roles.includes(role)) return res.status(403).json({ error: 'Not allowed' })
    next()
  }
}

function toCoord(v: any, min: number, max: number): number | null {
  if (v === null || v === undefined || v === '') return null
  const n = Number(v)
  return Number.isFinite(n) && n >= min && n <= max ? n : null
}

const digitsOnly = (s: any) => String(s ?? '').replace(/\D/g, '')

// The checkout stores "Map: https://maps.google.com/?q=lat,lng" in the order notes.
function parseDropoff(notes: string | null): { lat: number; lng: number } | null {
  const m = (notes || '').match(/q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)
  if (!m) return null
  const lat = toCoord(m[1], -90, 90)
  const lng = toCoord(m[2], -180, 180)
  return lat !== null && lng !== null ? { lat, lng } : null
}

async function getStoreLocation() {
  const { rows } = await query('SELECT store_area_name, store_lat, store_lng FROM delivery_settings LIMIT 1').catch(() => ({ rows: [] as any[] }))
  const r = rows[0] || {}
  return {
    name: r.store_area_name || 'Our shop',
    lat: toCoord(r.store_lat, -90, 90) ?? 13.0827,
    lng: toCoord(r.store_lng, -180, 180) ?? 80.2707,
  }
}

// Push + WhatsApp + loyalty + subscription activation, the same side effects as the admin status change.
async function applyDeliveredSideEffects(order: any) {
  if (!order.user_id) return
  await awardOrderPoints(order.user_id, parseFloat(order.total_amount), order.order_number).catch((e: any) => console.error('[Points]', e.message))
  await dualWrite(
    `UPDATE customer_subscriptions cs
     SET status='active', payment_status='success', start_date=NOW(),
         end_date=NOW() + INTERVAL '1 month' * COALESCE((SELECT duration_months FROM subscription_plans WHERE id=cs.plan_id), 1),
         updated_at=NOW()
     WHERE cs.customer_id=$1 AND cs.status='pending'`,
    [order.user_id]
  ).catch((e: any) => console.error('[ActivateSub]', e.message))
  await dualWrite(
    `UPDATE milk_subscriptions SET status='active', payment_status='success', start_date=COALESCE(start_date, CURRENT_DATE), updated_at=NOW()
     WHERE customer_id=$1 AND status='pending'`,
    [order.user_id]
  ).catch((e: any) => console.error('[ActivateMilkSub]', e.message))
  await dualWrite(
    `UPDATE package_purchases SET status='active' WHERE customer_id=$1 AND status='pending'`,
    [order.user_id]
  ).catch((e: any) => console.error('[ActivatePkg]', e.message))
}

function notifyCustomer(order: any, stage: string) {
  if (!order.user_id) return
  const msgs: Record<string, { title: string; body: string }> = {
    out_for_delivery: { title: 'Out for Delivery 🚚', body: `Order #${order.order_number} is on the way! Tap to track.` },
    delivered: { title: 'Delivered! 🎉', body: `Order #${order.order_number} delivered. Enjoy!` },
  }
  const msg = msgs[stage]
  if (msg) {
    notifyUser(order.user_id, { ...msg, url: `/track/${order.order_number}`, tag: `order-${order.order_number}`, kind: 'order' }).catch(() => {})
  }
}

// ── Customer: track one order (public). Needs the order number AND the phone used for it. ──
router.get('/track/:orderNumber', async (req: Request, res: Response) => {
  try {
    const phone = digitsOnly(req.query.phone)
    if (phone.length < 10) return res.status(400).json({ error: 'Enter the 10-digit phone number used for this order' })
    const { rows } = await query(
      `SELECT o.order_number, o.status, o.customer_name, o.customer_phone, o.shipping_address, o.notes,
              o.total_amount, o.updated_at, o.out_for_delivery_at, o.delivered_at, o.rider_id,
              u.first_name AS rider_first, u.username AS rider_username, u.phone AS rider_phone,
              u.rider_lat, u.rider_lng, u.rider_loc_at
         FROM orders o LEFT JOIN users u ON u.id = o.rider_id
        WHERE o.order_number = $1`,
      [String(req.params.orderNumber)]
    )
    const o = rows[0]
    // Same message for "no such order" and "wrong phone", so the endpoint cannot be used to probe order numbers.
    if (!o || digitsOnly(o.customer_phone).slice(-10) !== phone.slice(-10)) {
      return res.status(404).json({ error: 'No order found with that number and phone' })
    }

    const store = await getStoreLocation()
    const onWay = o.status === 'out_for_delivery'
    const riderLat = toCoord(o.rider_lat, -90, 90)
    const riderLng = toCoord(o.rider_lng, -180, 180)
    const riderShown = !!o.rider_id && (ACTIVE_STATUSES.includes(o.status) || o.status === 'delivered')

    res.json({
      order_number: o.order_number,
      status: o.status,
      label: STATUS_LABEL[o.status] || o.status,
      cancelled: o.status === 'cancelled',
      steps: TRACK_STEPS.map((s) => ({ key: s, label: STEP_LABEL[s] })),
      current_step: TRACK_STEPS.indexOf(o.status),
      customer_first_name: String(o.customer_name || '').split(' ')[0],
      address: o.shipping_address || '',
      total_amount: Number(o.total_amount),
      updated_at: o.updated_at,
      out_for_delivery_at: o.out_for_delivery_at,
      delivered_at: o.delivered_at,
      store,
      dropoff: parseDropoff(o.notes),
      rider: riderShown
        ? {
            name: o.rider_first || o.rider_username || 'Delivery partner',
            phone: o.rider_phone || null,
            // Live position is only shared while the order is on its way
            lat: onWay ? riderLat : null,
            lng: onWay ? riderLng : null,
            loc_at: onWay ? o.rider_loc_at : null,
          }
        : null,
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Rider: my deliveries (unassigned + assigned to me, ready to go out) ──
router.get('/rider/deliveries', auth, requireRole('rider', 'admin'), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const { rows } = await query(
      `SELECT o.id, o.order_number, o.status, o.customer_name, o.customer_phone, o.shipping_address, o.notes,
              o.total_amount, o.payment_status, o.payment_method, o.rider_id, o.created_at, o.out_for_delivery_at,
              (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) AS item_count
         FROM orders o
        WHERE o.status = ANY($1) AND (o.rider_id IS NULL OR o.rider_id = $2)
        ORDER BY o.created_at ASC`,
      [ACTIVE_STATUSES, user.id]
    )
    res.json({
      deliveries: rows.map((o: any) => ({ ...o, dropoff: parseDropoff(o.notes), mine: o.rider_id === user.id })),
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Rider: change an order's stage. Taking an unassigned order claims it. ──
router.post('/rider/orders/:id/stage', auth, requireRole('rider', 'admin'), async (req: Request, res: Response) => {
  try {
    const user = (req as any).user
    const stage = String(req.body.stage || '')
    if (!['out_for_delivery', 'delivered'].includes(stage)) return res.status(400).json({ error: 'Invalid stage' })
    const { rows: found } = await query('SELECT id, status, rider_id FROM orders WHERE id = $1', [req.params.id])
    const cur = found[0]
    if (!cur) return res.status(404).json({ error: 'Order not found' })
    if (user.role === 'rider' && cur.rider_id && cur.rider_id !== user.id) {
      return res.status(403).json({ error: 'This order is assigned to another rider' })
    }
    if (!ACTIVE_STATUSES.includes(cur.status)) return res.status(400).json({ error: `Order is ${cur.status}` })

    const claimId = user.role === 'rider' ? user.id : null
    const { rows } = await dualWrite(
      `UPDATE orders SET
         status = $1::text,
         rider_id = COALESCE(rider_id, $2::int),
         out_for_delivery_at = CASE WHEN $1::text = 'out_for_delivery' THEN COALESCE(out_for_delivery_at, NOW()) ELSE out_for_delivery_at END,
         delivered_at = CASE WHEN $1::text = 'delivered' THEN NOW() ELSE delivered_at END,
         payment_status = CASE WHEN $1::text = 'delivered' THEN 'success' ELSE payment_status END,
         updated_at = NOW()
       WHERE id = $3 RETURNING *`,
      [stage, claimId, req.params.id]
    )
    const order = rows[0]

    if (stage === 'out_for_delivery') onOutForDelivery(order).catch(console.error)
    if (stage === 'delivered') await applyDeliveredSideEffects(order)
    notifyCustomer(order, stage)

    // A GPS fix sent with the stage change puts the rider on the map straight away
    const lat = toCoord(req.body.lat, -90, 90)
    const lng = toCoord(req.body.lng, -180, 180)
    if (lat !== null && lng !== null && user.role === 'rider') {
      await query('UPDATE users SET rider_lat=$1, rider_lng=$2, rider_loc_at=NOW() WHERE id=$3', [lat, lng, user.id]).catch(() => {})
    }
    res.json({ ok: true, order_id: order.id, status: order.status, rider_id: order.rider_id })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Rider: push my current GPS position ──
router.post('/rider/location', auth, requireRole('rider'), async (req: Request, res: Response) => {
  try {
    const lat = toCoord(req.body.lat, -90, 90)
    const lng = toCoord(req.body.lng, -180, 180)
    if (lat === null || lng === null) return res.status(400).json({ error: 'Invalid coordinates' })
    await query('UPDATE users SET rider_lat=$1, rider_lng=$2, rider_loc_at=NOW() WHERE id=$3', [lat, lng, (req as any).user.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Admin: live board (riders + every active delivery) ──
router.get('/admin/board', auth, requireRole('admin'), async (_req: Request, res: Response) => {
  try {
    const [orders, riders, store] = await Promise.all([
      query(
        `SELECT o.id, o.order_number, o.status, o.customer_name, o.customer_phone, o.shipping_address, o.notes,
                o.total_amount, o.payment_status, o.payment_method, o.rider_id, o.created_at, o.out_for_delivery_at,
                u.first_name AS rider_first, u.username AS rider_username, u.phone AS rider_phone,
                u.rider_lat, u.rider_lng, u.rider_loc_at
           FROM orders o LEFT JOIN users u ON u.id = o.rider_id
          WHERE o.status = ANY($1)
          ORDER BY o.created_at ASC`,
        [ACTIVE_STATUSES]
      ),
      query(
        `SELECT id, username, first_name, phone, is_active, rider_lat, rider_lng, rider_loc_at,
                (SELECT COUNT(*) FROM orders o WHERE o.rider_id = u.id AND o.status = ANY($1)) AS active_count
           FROM users u WHERE role = 'rider' ORDER BY first_name NULLS LAST, username`,
        [ACTIVE_STATUSES]
      ),
      getStoreLocation(),
    ])
    // Postgres returns NUMERIC columns as strings, so convert coordinates to numbers here
    const now = Date.now()
    const asCoords = (x: any) => ({
      rider_lat: toCoord(x.rider_lat, -90, 90),
      rider_lng: toCoord(x.rider_lng, -180, 180),
    })
    res.json({
      store,
      riders: riders.rows.map((r: any) => ({
        ...r,
        ...asCoords(r),
        online: !!r.rider_loc_at && now - new Date(r.rider_loc_at).getTime() < RIDER_ONLINE_MS,
      })),
      orders: orders.rows.map((o: any) => ({ ...o, ...asCoords(o), dropoff: parseDropoff(o.notes) })),
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Admin: assign an order to a rider (rider_id null = unassign) ──
router.post('/admin/orders/:id/assign', auth, requireRole('admin'), async (req: Request, res: Response) => {
  try {
    const riderId = req.body.rider_id === null || req.body.rider_id === '' || req.body.rider_id === undefined
      ? null
      : Number(req.body.rider_id)
    if (riderId !== null) {
      const { rows } = await query("SELECT id FROM users WHERE id = $1 AND role = 'rider'", [riderId])
      if (!rows[0]) return res.status(400).json({ error: 'That rider does not exist' })
    }
    const { rows } = await query('UPDATE orders SET rider_id = $1, updated_at = NOW() WHERE id = $2 RETURNING id, rider_id, order_number', [riderId, req.params.id])
    if (!rows[0]) return res.status(404).json({ error: 'Order not found' })
    // Tell the rider about the new delivery
    if (riderId !== null) {
      notifyUser(riderId, {
        title: '🛵 New delivery assigned',
        body: `Order #${rows[0].order_number} is yours. Open the rider page to start.`,
        url: '/rider',
        tag: `assign-${rows[0].id}`,
        kind: 'rider',
      }).catch(() => {})
    }
    res.json({ ok: true, id: rows[0].id, rider_id: rows[0].rider_id })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Admin: create a rider login ──
router.post('/admin/riders', auth, requireRole('admin'), async (req: Request, res: Response) => {
  try {
    const username = String(req.body.username || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    const firstName = String(req.body.first_name || '').trim()
    const phone = String(req.body.phone || '').trim()
    if (!/^[a-z0-9_.-]{3,30}$/.test(username)) return res.status(400).json({ error: 'Username: 3-30 letters, numbers, . _ or -' })
    if (password.length < 8) return res.status(400).json({ error: 'Password must be at least 8 characters' })
    const { rows: taken } = await query('SELECT id FROM users WHERE username = $1', [username])
    if (taken[0]) return res.status(409).json({ error: 'That username is already taken' })
    const hash = await bcrypt.hash(password, 10)
    const { rows } = await query(
      `INSERT INTO users (username, email, password, first_name, phone, role, is_active, is_staff, created_at, updated_at, date_joined)
       VALUES ($1, $2, $3, $4, $5, 'rider', TRUE, FALSE, NOW(), NOW(), NOW()) RETURNING id, username, first_name, phone`,
      [username, `${username}@rider.local`, hash, firstName, phone]
    )
    res.status(201).json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
