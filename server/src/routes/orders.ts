import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { onOrderConfirmed, onOutForDelivery } from './whatsapp'
import { sendPushToUser } from './push'
import { awardOrderPoints, deductPoints, getRewardsConfig } from './loyalty'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

// ── Upload setup ──────────────────────────────────────────────────────────────
const proofDir = path.join(__dirname, '../../uploads/payment_proofs')
if (!fs.existsSync(proofDir)) fs.mkdirSync(proofDir, { recursive: true })
const proofUpload = multer({
  dest: proofDir,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req: any, file: any, cb: any) => {
    // Content-type check (first layer — client provided)
    if (/^image\/(jpeg|png|webp)$/.test(file.mimetype)) cb(null, true)
    else cb(new Error('Only JPEG/PNG/WebP allowed'))
  }
})

// ── Magic byte validation (like Django) ───────────────────────────────────────
function validateMagicBytes(filePath: string): boolean {
  try {
    const buf = Buffer.alloc(8)
    const fd = fs.openSync(filePath, 'r')
    fs.readSync(fd, buf, 0, 8, 0)
    fs.closeSync(fd)
    // JPEG: ff d8 ff
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true
    // PNG: 89 50 4e 47
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true
    // WebP: 52 49 46 46 (RIFF)
    if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46) return true
    return false
  } catch { return false }
}

// ── Server-side promo validation (matches Django can_use + calculate_discount) ─
async function validateAndApplyPromo(code: string, userId: number, orderSubtotal: number): Promise<any> {
  if (!code) return { discount: 0, code: null }

  const { rows } = await query(
    `SELECT * FROM promo_codes
     WHERE code=$1 AND is_active=true
       AND (valid_from IS NULL OR valid_from <= NOW())
       AND (valid_until IS NULL OR valid_until > NOW())`,
    [code.toUpperCase()]
  )
  if (!rows.length) throw new Error('Invalid or expired promo code')
  const promo = rows[0]

  // Global usage limit
  if (promo.max_uses && promo.used_count >= promo.max_uses)
    throw new Error('Promo code usage limit reached')

  // Minimum order amount
  if (promo.min_order_amount && orderSubtotal < parseFloat(promo.min_order_amount))
    throw new Error(`Minimum order amount ₹${promo.min_order_amount} required`)

  // Per-user usage limit (like Django max_uses_per_user)
  if (promo.max_uses_per_user && promo.max_uses_per_user > 0) {
    const { rows: used } = await query(
      `SELECT COUNT(*) FROM order_promo_usage WHERE user_id=$1 AND promo_code=$2`,
      [userId, promo.code]
    )
    if (parseInt(used[0].count) >= promo.max_uses_per_user)
      throw new Error('You have already used this promo code the maximum number of times')
  }

  // Calculate discount
  let discount = 0
  if (promo.discount_type === 'percentage') {
    discount = (orderSubtotal * parseFloat(promo.discount_value)) / 100
  } else if (promo.discount_type === 'free_delivery') {
    discount = 0 // handled separately as delivery fee waiver
  } else {
    discount = Math.min(parseFloat(promo.discount_value), orderSubtotal)
  }

  return { discount: parseFloat(discount.toFixed(2)), code: promo.code, promoId: promo.id, freeDelivery: promo.discount_type === 'free_delivery' }
}

// ── Dashboard stats ───────────────────────────────────────────────────────────
router.get('/dashboard-stats', auth, async (req: Request, res: Response) => {
  try {
    const [orders, revenue, pending, products, customers, delivered, todayRev] = await Promise.all([
      query('SELECT COUNT(*) FROM orders'),
      query("SELECT COALESCE(SUM(total_amount),0) AS total FROM orders WHERE payment_status='success'"),
      query("SELECT COUNT(*) FROM orders WHERE status='pending'"),
      query('SELECT COUNT(*) FROM products WHERE is_active=true'),
      query("SELECT COUNT(*) FROM users WHERE role='buyer'"),
      query("SELECT COUNT(*) FROM orders WHERE status='delivered'"),
      query("SELECT COALESCE(SUM(total_amount),0) AS total FROM orders WHERE DATE(created_at)=CURRENT_DATE AND payment_status='success'"),
    ])
    res.json({
      total_orders: Number(orders.rows[0].count),
      total_revenue: Number(revenue.rows[0].total).toFixed(2),
      pending_orders: Number(pending.rows[0].count),
      total_products: Number(products.rows[0].count),
      total_customers: Number(customers.rows[0].count),
      delivered_orders: Number(delivered.rows[0].count),
      today_revenue: Number(todayRev.rows[0].total).toFixed(2),
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── List orders ───────────────────────────────────────────────────────────────
router.get('/', auth, async (req: Request, res: Response) => {
  try {
    const { status = '', search = '', page = 1, page_size = 50, date_from = '', date_to = '', today = '' } = req.query as any
    const offset = (page - 1) * page_size
    let sql: string, params: any[]
    if ((req as any).user.role === 'admin') { sql = 'SELECT * FROM orders WHERE 1=1'; params = [] }
    else { sql = 'SELECT * FROM orders WHERE user_id=$1'; params = [(req as any).user.id] }
    if (status) { params.push(status); sql += ` AND status=$${params.length}` }
    if (search) { params.push('%' + search + '%'); sql += ` AND (order_number ILIKE $${params.length} OR customer_name ILIKE $${params.length} OR customer_phone ILIKE $${params.length})` }
    if (date_from) { params.push(date_from); sql += ` AND DATE(created_at) >= $${params.length}` }
    if (date_to) { params.push(date_to); sql += ` AND DATE(created_at) <= $${params.length}` }
    if (today === 'true') sql += ' AND DATE(created_at) = CURRENT_DATE'
    sql += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(page_size, offset)
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Get single order ──────────────────────────────────────────────────────────
router.get('/:id', auth, async (req: Request, res: Response) => {
  try {
    const sql = (req as any).user.role === 'admin'
      ? 'SELECT * FROM orders WHERE id=$1'
      : 'SELECT * FROM orders WHERE id=$1 AND user_id=$2'
    const params = (req as any).user.role === 'admin' ? [req.params.id] : [req.params.id, (req as any).user.id]
    const { rows: [order] } = await query(sql, params)
    if (!order) return res.status(404).json({ error: 'Not found' })
    const { rows: items } = await query(
      "SELECT oi.*, COALESCE(p.name, oi.item_name, 'Item') AS product_name FROM order_items oi LEFT JOIN products p ON p.id = oi.product_id WHERE oi.order_id = $1",
      [req.params.id]
    )
    res.json({ ...order, items })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Admin: update order status ────────────────────────────────────────────────
router.patch('/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { status, tracking_link, tracking_number } = req.body
    const updates = ['updated_at=NOW()']
    const vals: any[] = []
    if (status) { vals.push(status); updates.push(`status=$${vals.length}`) }
    if (status === 'delivered') { updates.push("payment_status='success'") }
    if (tracking_link !== undefined) { vals.push(tracking_link); updates.push(`tracking_link=$${vals.length}`) }
    if (tracking_number !== undefined) { vals.push(tracking_number); updates.push(`tracking_number=$${vals.length}`) }
    vals.push(req.params.id)
    const { rows } = await dualWrite(`UPDATE orders SET ${updates.join(',')} WHERE id=$${vals.length} RETURNING *`, vals)
    const order = rows[0]
    if (order && status) {
      if (status === 'confirmed') onOrderConfirmed(order).catch(console.error)
      if (status === 'shipped' || status === 'out_for_delivery') onOutForDelivery(order).catch(console.error)
      if (status === 'delivered' && order.user_id) {
        await awardOrderPoints(order.user_id, parseFloat(order.total_amount), order.order_number)
        // Auto-activate any pending premium plans, veggie boxes, and package purchases for this order/customer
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

      // Push notification on status change
      if (order.user_id) {
        const pushMessages: Record<string, { title: string; body: string }> = {
          confirmed:        { title: 'Order Confirmed ✅', body: `Order #${order.order_number} is confirmed!` },
          out_for_delivery: { title: 'Out for Delivery 🚚', body: `Order #${order.order_number} is on the way!` },
          shipped:          { title: 'Order Shipped 📦',   body: `Order #${order.order_number} has been shipped` },
          delivered:        { title: 'Delivered! 🎉',      body: `Order #${order.order_number} delivered. Enjoy!` },
          cancelled:        { title: 'Order Cancelled',    body: `Order #${order.order_number} was cancelled` },
        }
        const msg = pushMessages[status]
        if (msg) sendPushToUser(String(order.user_id), { ...msg, icon: '/images/app-icon-192.png', url: '/account', tag: `order-${order.order_number}` }).catch(() => {})
      }
    }
    res.json(order)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Create order (with server-side promo re-validation + used_count increment) ─
router.post('/', auth, async (req: Request, res: Response) => {
  try {
    const {
      items, total_amount, subtotal,
      promo_code, promo_discount,
      subscription_discount, payment_method,
      shipping_address, notes,
      customer_name: checkout_name,
      customer_phone: checkout_phone,
      customer_email: checkout_email,
      loyalty_points_used,
    } = req.body
    if (!items || !items.length) return res.status(400).json({ error: 'No items in order' })

    // ── Server-side pricing: prices come from the database, never from the browser ──
    for (const item of items) {
      const qty = Number(item.qty)
      if (!Number.isFinite(qty) || qty <= 0 || qty > 1000) return res.status(400).json({ error: 'Invalid item quantity' })
      item.qty = qty
      if (item.product_id && Number(item.product_id) > 0) {
        const { rows: [p] } = await query(
          'SELECT CASE WHEN offer_price_value > 0 THEN offer_price_value ELSE base_price_value END AS price FROM products WHERE id=$1 AND is_active=true',
          [item.product_id])
        if (!p) return res.status(400).json({ error: 'An item in your cart is no longer available' })
        item.price = Number(p.price)
      } else if (item.subscription_plan_id) {
        const { rows: [sp] } = await query('SELECT price FROM subscription_plans WHERE id=$1 AND is_active=true', [item.subscription_plan_id])
        if (!sp) return res.status(400).json({ error: 'That subscription plan is no longer available' })
        item.price = Number(sp.price)
      } else if (item.package_id) {
        const { rows: [pk] } = await query('SELECT ROUND(base_price*(1-discount_percentage/100.0),2) AS price FROM package_deals WHERE id=$1 AND is_active=true', [item.package_id])
        if (!pk) return res.status(400).json({ error: 'That package is no longer available' })
        item.price = Number(pk.price)
      } else if (item.milk_plan_id) {
        const { rows: [mp] } = await query('SELECT monthly_price AS price FROM milk_subscription_plans WHERE id=$1 AND is_active=true', [item.milk_plan_id])
        if (!mp) return res.status(400).json({ error: 'That milk plan is no longer available' })
        item.price = Number(mp.price)
      }
    }
    const orderSubtotal = items.reduce((s: number, i: any) => s + Number(i.price) * Number(i.qty), 0)

    // ── Server-side promo re-validation (like Django checkout() view) ──────────
    let validatedPromoCode = ''
    let validatedPromoDiscount = 0
    let freeDelivery = false

    if (promo_code) {
      try {
        const result = await validateAndApplyPromo(promo_code, (req as any).user.id, orderSubtotal)
        validatedPromoCode = result.code || ''
        validatedPromoDiscount = result.discount
        freeDelivery = result.freeDelivery || false
      } catch (promoErr: any) {
        // Promo invalid at order time — proceed without it (warn only)
        console.warn(`Promo ${promo_code} invalid at order time:`, promoErr.message)
      }
    }

    // Subscription discount is computed on the server from the customer's active plan
    const { rows: [activeSub] } = await query(
      `SELECT sp.discount_percentage, sp.free_delivery FROM customer_subscriptions cs JOIN subscription_plans sp ON sp.id = cs.plan_id
       WHERE cs.customer_id=$1 AND cs.status='active' AND cs.end_date > NOW() LIMIT 1`, [(req as any).user.id]).catch(() => ({ rows: [] as any[] }))
    const subFreeDelivery = !!activeSub?.free_delivery
    const serverSubDiscount = Math.round(orderSubtotal * (Number(activeSub?.discount_percentage || 0) / 100) * 100) / 100

    // Delivery fee
    const deliveryFee = (freeDelivery || subFreeDelivery || orderSubtotal >= 500) ? 0 : 40

    // Server-side loyalty points validation
    let validatedPointsUsed = 0
    let loyaltyDiscount = 0
    const requestedPts = Math.floor(Number(loyalty_points_used || 0))
    const preLoyaltyTotal = Math.max(orderSubtotal + deliveryFee - validatedPromoDiscount - serverSubDiscount, 0)
    const rewardsCfg = await getRewardsConfig()
    if (requestedPts >= rewardsCfg.min_redeem_points && preLoyaltyTotal > 0 && rewardsCfg.rewards_enabled) {
      const { rows: balRows } = await query('SELECT COALESCE(SUM(points),0) AS balance FROM loyalty_points WHERE user_id=$1', [(req as any).user.id])
      const availPts = parseInt(balRows[0]?.balance || '0')
      const maxPtsForOrder = Math.floor(preLoyaltyTotal / rewardsCfg.point_value)
      validatedPointsUsed = Math.min(requestedPts, availPts, maxPtsForOrder)
      if (validatedPointsUsed >= rewardsCfg.min_redeem_points) {
        loyaltyDiscount = parseFloat((validatedPointsUsed * rewardsCfg.point_value).toFixed(2))
      } else {
        validatedPointsUsed = 0
      }
    }

    // Re-calculate total server-side (don't trust client total)
    const serverTotal = preLoyaltyTotal - loyaltyDiscount
    const finalTotal = Math.max(serverTotal, 0).toFixed(2)

    const orderNum = 'CDF' + Date.now().toString().slice(-8)
    const { rows: [order] } = await dualWrite(
      `INSERT INTO orders (
        order_number, user_id, customer_name, customer_email, customer_phone,
        total_amount, subtotal, promo_code, promo_discount, subscription_discount,
        status, payment_method, payment_status, shipping_address, notes,
        delivery_date, created_at, updated_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'pending',$11,'pending',$12,$13,$14,NOW(),NOW()) RETURNING *`,
      [
        orderNum, (req as any).user.id,
        checkout_name || (req as any).user.first_name || (req as any).user.username,
        checkout_email || (req as any).user.email || '',
        checkout_phone || (req as any).user.phone || '',
        finalTotal, orderSubtotal,
        validatedPromoCode, validatedPromoDiscount,
        serverSubDiscount,
        payment_method || 'cod',
        shipping_address || '', notes || '',
        // Extract delivery date from notes ("Delivery: YYYY-MM-DD | ...")
        (() => {
          const match = (notes || '').match(/Delivery:\s*(\d{4}-\d{2}-\d{2})/)
          return match ? match[1] : null
        })(),
      ]
    )

    // Create order items
    for (const item of items) {
      if (!item.product_id || Number(item.product_id) <= 0) {
        await dualWrite(
          'INSERT INTO order_items (order_id,product_id,sku_id,quantity,unit_price,subtotal,item_name) VALUES ($1,NULL,NULL,$2,$3,$4,$5)',
          [order.id, item.qty, item.price, item.price * item.qty, item.name || 'Item']
        ).catch((e: any) => console.error('[OrderItem non-product]', e.message))
        if (item.package_id) {
          await dualWrite(
            "INSERT INTO package_purchases (customer_id, package_id, amount_paid, status) VALUES ($1,$2,$3,'pending')",
            [(req as any).user.id, item.package_id, item.price * item.qty]
          ).catch(() => {})
          // Deduct exact kg from chosen package products in stock
          const { rows: [pkgInfo] } = await query('SELECT min_weight_kg FROM package_deals WHERE id=$1', [item.package_id]).catch(() => ({ rows: [] as any[] }))
          let prodIds: number[] = Array.isArray(item.selected_product_ids) && item.selected_product_ids.length
            ? item.selected_product_ids.map(Number).filter((n: number) => n > 0)
            : []
          if (!prodIds.length) {
            const { rows: pdp } = await query('SELECT product_id FROM package_deal_products WHERE package_id=$1', [item.package_id]).catch(() => ({ rows: [] as any[] }))
            prodIds = pdp.map((r: any) => Number(r.product_id))
          }
          if (prodIds.length) {
            const totalPkgKg = Math.max(0.5, Number(pkgInfo?.min_weight_kg || prodIds.length * 0.5)) * Number(item.qty || 1)
            const perProdKg = Math.round((totalPkgKg / prodIds.length) * 100) / 100
            for (const pid of prodIds) {
              await dualWrite(
                'UPDATE products SET stock_kg = GREATEST(stock_kg - $1, 0), total_sold = COALESCE(total_sold,0) + $1, updated_at=NOW() WHERE id=$2',
                [perProdKg, pid]
              ).catch(() => {})
              await dualWrite(
                'UPDATE skus SET stock_units = GREATEST(stock_units - $1, 0) WHERE product_id=$2 AND is_active=true',
                [perProdKg, pid]
              ).catch(() => {})
            }
          }
        }
        if (item.subscription_plan_id) {
          const { rows: [sp] } = await query('SELECT * FROM subscription_plans WHERE id=$1', [item.subscription_plan_id]).catch(() => ({ rows: [] as any[] }))
          const dur = sp?.duration_months || 1
          await dualWrite(`DELETE FROM customer_subscriptions WHERE customer_id=$1 AND status='pending'`, [(req as any).user.id]).catch(() => {})
          await dualWrite(
            `UPDATE customer_subscriptions SET status='upgraded', updated_at=NOW() WHERE customer_id=$1 AND status='active' AND plan_id <> $2`,
            [(req as any).user.id, item.subscription_plan_id]
          ).catch(() => {})
          await dualWrite(
            `INSERT INTO customer_subscriptions (customer_id, plan_id, start_date, end_date, status, amount_paid, payment_method, payment_reference, payment_status, admin_notes)
             VALUES ($1, $2, NOW(), NOW() + ($3::int * INTERVAL '1 month'), 'pending', $4, $5, $6, 'pending', $7)`,
            [(req as any).user.id, item.subscription_plan_id, Number(dur) || 1, item.price * item.qty, payment_method || 'cod', order.order_number || '', `Order #${order.order_number}`]
          ).catch((e: any) => console.error('[InsertCustomerSub]', e.message))
        }
        if (item.milk_plan_id) {
          const cfg = item.milk_config || {}
          await dualWrite(
            `INSERT INTO milk_subscriptions (customer_id, plan_id, quantity_ml, frequency, custom_days, delivery_address, delivery_time, monthly_amount, status, payment_status, start_date)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'pending', 'pending', CURRENT_DATE)`,
            [
              (req as any).user.id,
              item.milk_plan_id,
              cfg.quantity_ml || 500,
              cfg.frequency || 'daily',
              JSON.stringify(cfg.custom_days || []),
              cfg.delivery_address || shipping_address || '',
              cfg.delivery_time || 'morning',
              item.price * item.qty,
            ]
          ).catch((e: any) => console.error('[InsertMilkSub]', e.message))
        }
        continue
      }
      let skuId = item.sku_id
      if (!skuId) {
        const { rows: skus } = await query('SELECT id FROM skus WHERE product_id=$1 AND is_active=true LIMIT 1', [item.product_id])
        if (skus.length) skuId = skus[0].id
      }
      if (!skuId) {
        const skuCode = (item.name || 'PROD').toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 15) + '_' + item.product_id
        const { rows: ns } = await dualWrite(
          "INSERT INTO skus (product_id,sku_code,weight_kg,unit,price,stock_units,is_active) VALUES ($1,$2,1,'kg',$3,0,true) ON CONFLICT (sku_code) DO UPDATE SET price=$3 RETURNING id",
          [item.product_id, skuCode, item.price]
        )
        skuId = ns[0].id
      }
      await dualWrite(
        'INSERT INTO order_items (order_id,product_id,sku_id,quantity,unit_price,subtotal) VALUES ($1,$2,$3,$4,$5,$6)',
        [order.id, item.product_id, skuId, item.qty, item.price, item.price * item.qty]
      )
      // ── Deduct stock on order placement ──────────────────────────────────────
      await dualWrite(
        'UPDATE skus SET stock_units = GREATEST(stock_units - $1, 0) WHERE id=$2',
        [item.qty, skuId]
      ).catch(() => {})
      await dualWrite(
        'UPDATE products SET stock_kg = GREATEST(stock_kg - $1, 0), total_sold = COALESCE(total_sold,0) + $1, updated_at=NOW() WHERE id=$2',
        [item.qty, item.product_id]
      ).catch(() => {})
    }

    // ── Increment promo used_count + track per-user usage (like Django apply_to_order) ──
    if (validatedPromoCode) {
      await dualWrite(
        'UPDATE promo_codes SET used_count = used_count + 1 WHERE code=$1',
        [validatedPromoCode]
      ).catch(() => {})
      await dualWrite(
        'INSERT INTO order_promo_usage (user_id, promo_code, order_id) VALUES ($1,$2,$3)',
        [(req as any).user.id, validatedPromoCode, order.id]
      ).catch(() => {})
    }

    // Deduct redeemed loyalty points if used
    if (validatedPointsUsed >= rewardsCfg.min_redeem_points) {
      await deductPoints((req as any).user.id, validatedPointsUsed, order.order_number)
    }

    // Loyalty points are awarded when order status becomes 'delivered'

    // ── Set auto-cancel for UPI orders not paid within 2 hours ────────────────
    if ((payment_method || 'cod') === 'upi') {
      await dualWrite(
        'UPDATE orders SET auto_cancel_at=NOW() + INTERVAL \'2 hours\' WHERE id=$1',
        [order.id]
      ).catch(() => {})
    }

    // Clear abandoned cart on successful order
    await dualWrite(
      "UPDATE abandoned_carts SET cart_data='[]', total_value=0, reminder_sent=true, last_updated=NOW() WHERE user_id=$1",
      [(req as any).user.id]
    ).catch(() => {})

    // The login token has no email: read the customer's saved email so the confirmation can be sent
    const { rows: mailRows } = await query('SELECT email FROM users WHERE id=$1', [(req as any).user.id]).catch(() => ({ rows: [] as any[] }))
    sendOrderEmail(order, items, {      ...(req as any).user,
      first_name: checkout_name || (req as any).user.first_name,
      email: checkout_email || (req as any).user.email || mailRows[0]?.email,
      phone: checkout_phone || (req as any).user.phone,
    }).catch(() => {})
    onOrderConfirmed(order).catch(() => {})
    // Push notification
    if ((req as any).user?.id) {
      sendPushToUser(String((req as any).user.id), {
        title: 'Order Confirmed! 🛒',
        body: `Order #${order.order_number} placed for ₹${order.total_amount}`,
        icon: '/images/app-icon-192.png',
        url: '/account',
        tag: `order-${order.order_number}`,
      }).catch(() => {})
    }
    res.status(201).json({ ok: true, order_id: order.id, order_number: order.order_number })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Admin: verify payment proof ───────────────────────────────────────────────
router.post('/:id/verify-payment', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows: [order] } = await query('SELECT * FROM orders WHERE id=$1', [req.params.id])
    if (!order) return res.status(404).json({ error: 'Order not found' })
    await dualWrite(
      `UPDATE orders SET payment_status='success', status=CASE WHEN status='pending' THEN 'confirmed' ELSE status END, updated_at=NOW() WHERE id=$1`,
      [req.params.id]
    )
    res.json({ ok: true, message: 'Payment verified and order confirmed' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/:id/cancel', auth, async (req: Request, res: Response) => {
  try {
    const { reason = '' } = req.body
    const { rows: [order] } = await query(
      'SELECT * FROM orders WHERE id=$1 AND user_id=$2',
      [req.params.id, (req as any).user.id]
    )
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if (['delivered', 'cancelled'].includes(order.status))
      return res.status(400).json({ error: 'This order cannot be cancelled' })
    if (['shipped', 'out_for_delivery'].includes(order.status))
      return res.status(400).json({ error: 'Order is already shipped and cannot be cancelled' })

    // Restore stock for each item (like Django cancel_order)
    const { rows: orderItems } = await query(
      'SELECT oi.quantity, oi.sku_id, oi.product_id FROM order_items oi WHERE oi.order_id=$1',
      [order.id]
    )
    for (const item of orderItems) {
      await dualWrite(
        'UPDATE skus SET stock_units = stock_units + $1 WHERE id=$2',
        [item.quantity, item.sku_id]
      ).catch(() => {})
    }

    // Set payment status based on prior payment (like Django refund_pending)
    const newPaymentStatus = order.payment_status === 'success' ? 'refund_pending' : order.payment_status

    await dualWrite(
      `UPDATE orders SET status='cancelled', payment_status=$1, cancel_reason=$2, cancelled_at=NOW(), updated_at=NOW() WHERE id=$3`,
      [newPaymentStatus, reason, order.id]
    )

    res.json({ ok: true, message: order.payment_status === 'success' ? 'Order cancelled. Refund will be processed by admin.' : 'Order cancelled successfully.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Upload payment proof (with magic byte validation like Django) ──────────────
router.post('/:id/upload-proof', auth, proofUpload.single('payment_proof'), async (req: Request, res: Response) => {
  try {
    const { rows: [order] } = await query('SELECT * FROM orders WHERE id=$1 AND user_id=$2', [req.params.id, (req as any).user.id])
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if (order.payment_status === 'success') return res.status(400).json({ error: 'Already paid' })
    if (!(req as any).file) return res.status(400).json({ error: 'No file uploaded' })

    // Magic byte validation (like Django — content-type alone is spoofable)
    if (!validateMagicBytes((req as any).file.path)) {
      fs.unlinkSync((req as any).file.path)
      return res.status(400).json({ error: 'Invalid file: not a valid image' })
    }

    const proofPath = '/uploads/payment_proofs/' + (req as any).file.filename
    await dualWrite(
      `UPDATE orders SET payment_proof=$1, payment_status='pending_verification', updated_at=NOW() WHERE id=$2`,
      [proofPath, req.params.id]
    )
    res.json({ ok: true, proof_url: proofPath })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Email helper ──────────────────────────────────────────────────────────────
async function sendOrderEmail(order: any, items: any[], user: any): Promise<void> {
  try {
    const nodemailer = require('nodemailer')

    // Resolve SMTP — prefer EMAIL_USER/PASS (legacy), then SMTP_USER/SMTP_PASS (docker)
    const smtpUser = process.env.EMAIL_USER || process.env.SMTP_USER || ''
    const smtpPass = process.env.EMAIL_PASS || process.env.SMTP_PASS || ''
    const smtpHost = process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com'
    const smtpPort = parseInt(process.env.EMAIL_PORT || process.env.SMTP_PORT || '587')

    if (!smtpUser || !smtpPass) return

    const ALLOWED_SMTP_HOSTS = ['smtp.gmail.com', 'smtp.office365.com', 'smtp.zoho.com', 'smtp-relay.gmail.com', 'smtp.resend.com']
    if (!ALLOWED_SMTP_HOSTS.includes(smtpHost)) return

    const t = nodemailer.createTransport({ host: smtpHost, port: smtpPort, secure: smtpPort === 465, auth: { user: smtpUser, pass: smtpPass } })

    const customerEmail = user.email
    const customerName = user.first_name || user.username || 'Valued Customer'
    const paymentLabel = (order.payment_method || 'cod').toUpperCase() === 'COD' ? 'Cash on Delivery' : (order.payment_method || '').toUpperCase()
    const deliveryNote = (order.notes || '').replace('Delivery: ', '').split('|')[0].trim()

    // Sender: the real shop address (EMAIL_FROM), not the SMTP login name
    const fromEmail = (process.env.EMAIL_FROM || '').match(/<([^>]+)>/)?.[1] || (process.env.EMAIL_FROM || '').trim() || smtpUser
    const logoUrl = 'https://chennaifresh.in/images/app-icon-192.png'

    const itemRows = items.map((i: any) => `
      <tr>
        <td style="padding:10px 16px;border-bottom:1px solid #f0fdf4">
          <span style="font-size:14px;color:#1f2937;font-weight:500">${i.name}</span>
          <span style="font-size:12px;color:#6b7280;margin-left:6px">× ${i.qty}</span>
        </td>
        <td style="padding:10px 16px;border-bottom:1px solid #f0fdf4;text-align:right;font-size:14px;font-weight:600;color:#1f2937">₹${(i.price * i.qty).toFixed(2)}</td>
      </tr>`).join('')

    const customerHtml = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f0fdf4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <div style="max-width:520px;margin:32px auto;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#15803d 0%,#16a34a 50%,#22c55e 100%);padding:36px 24px;text-align:center">
      <img src="${logoUrl}" width="80" height="80" alt="Chennai Daily Fresh" style="display:block;margin:0 auto 12px;width:80px;height:80px;border-radius:50%;background:#ffffff" />
      <h1 style="color:white;margin:0;font-size:24px;font-weight:700;letter-spacing:-0.5px">Chennai Daily Fresh</h1>
      <p style="color:#bbf7d0;margin:6px 0 0;font-size:13px">Fresh vegetables & fruits, delivered fast in Chennai</p>
    </div>

    <!-- Success Banner -->
    <div style="background:#f0fdf4;border-bottom:2px solid #bbf7d0;padding:16px 24px;text-align:center">
      <p style="margin:0;font-size:18px;font-weight:700;color:#15803d">✅ Order Confirmed!</p>
      <p style="margin:4px 0 0;font-size:13px;color:#4b7c59">Order <strong>#${order.order_number}</strong> has been placed successfully</p>
    </div>

    <!-- Greeting -->
    <div style="padding:24px 24px 0">
      <p style="margin:0;font-size:15px;color:#1f2937">Hi <strong>${customerName}</strong> 👋</p>
      <p style="margin:8px 0 0;font-size:14px;color:#6b7280;line-height:1.6">
        Thank you for your order! We're preparing your fresh organic items and will deliver them on time.
      </p>
    </div>

    <!-- Order Details -->
    <div style="padding:20px 24px">
      <div style="background:#f9fafb;border-radius:12px;padding:16px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Order Number</span>
          <span style="font-size:13px;font-weight:700;color:#15803d">#${order.order_number}</span>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Payment</span>
          <span style="font-size:13px;font-weight:600;color:#1f2937">${paymentLabel}</span>
        </div>
        ${deliveryNote ? `<div style="display:flex;justify-content:space-between">
          <span style="font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Delivery Date</span>
          <span style="font-size:13px;font-weight:600;color:#1f2937">📅 ${deliveryNote}</span>
        </div>` : ''}
      </div>

      <!-- Items -->
      <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">Items Ordered</p>
      <table style="width:100%;border-collapse:collapse;background:#fafafa;border-radius:12px;overflow:hidden;border:1px solid #f0fdf4">
        ${itemRows}
        <tr style="background:#f0fdf4">
          <td style="padding:12px 16px;font-weight:700;font-size:15px;color:#15803d">Total</td>
          <td style="padding:12px 16px;text-align:right;font-weight:800;font-size:16px;color:#15803d">₹${order.total_amount}</td>
        </tr>
      </table>
    </div>

    <!-- Delivery Address -->
    ${order.shipping_address ? `<div style="padding:0 24px 20px">
      <p style="margin:0 0 6px;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.5px">📍 Delivery Address</p>
      <p style="margin:0;font-size:13px;color:#6b7280;background:#f9fafb;padding:12px;border-radius:10px;line-height:1.5">${order.shipping_address}</p>
    </div>` : ''}

    <!-- CTA -->
    <div style="padding:0 24px 24px;text-align:center">
      <a href="https://chennaifresh.in/orders" style="display:inline-block;background:linear-gradient(135deg,#15803d,#16a34a);color:white;text-decoration:none;padding:14px 32px;border-radius:12px;font-weight:700;font-size:14px">
        View My Orders →
      </a>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:20px 24px;text-align:center">
      <p style="margin:0;font-size:12px;color:#9ca3af">Questions? Reply to this email or WhatsApp us</p>
      <p style="margin:6px 0 0;font-size:12px;color:#9ca3af">🌿 <strong>Chennai Daily Fresh</strong> · chennaifresh.in</p>
    </div>
  </div>
</body>
</html>`

    // Email to customer
    if (customerEmail) {
      await t.sendMail({
        from: '"Chennai Daily Fresh" <' + fromEmail + '>',
        to: customerEmail,
        subject: `✅ Order Confirmed #${order.order_number} — ₹${order.total_amount}`,
        html: customerHtml,
      })
    }

    // Email to admin — compact summary
    const adminItemList = items.map((i: any) => `${i.name} ×${i.qty} = ₹${(i.price * i.qty).toFixed(2)}`).join('<br>')
    await t.sendMail({
      from: '"Chennai Daily Fresh Orders" <' + fromEmail + '>',
      to: fromEmail,
      subject: `🛒 New Order #${order.order_number} — ₹${order.total_amount} (${paymentLabel})`,
      html: `
      <div style="font-family:sans-serif;max-width:480px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
        <div style="background:#15803d;padding:16px 20px">
          <h2 style="margin:0;color:white;font-size:18px">🛒 New Order Received</h2>
        </div>
        <div style="padding:20px">
          <table style="width:100%;font-size:14px;border-collapse:collapse">
            <tr><td style="padding:6px 0;color:#6b7280;width:120px">Order</td><td style="font-weight:700;color:#15803d">#${order.order_number}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Customer</td><td style="font-weight:600">${order.customer_name || customerName}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Phone</td><td>${order.customer_phone || user.phone || '—'}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Email</td><td>${customerEmail || '—'}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Amount</td><td style="font-weight:700;font-size:16px;color:#15803d">₹${order.total_amount}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Payment</td><td>${paymentLabel}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Address</td><td>${order.shipping_address || '—'}</td></tr>
            <tr><td style="padding:6px 0;color:#6b7280">Notes</td><td>${order.notes || '—'}</td></tr>
          </table>
          <div style="margin-top:16px;padding:12px;background:#f0fdf4;border-radius:8px;font-size:13px;color:#374151;line-height:1.8">
            <strong>Items:</strong><br>${adminItemList}
          </div>
          <div style="margin-top:16px;text-align:center">
            <a href="https://chennaifresh.in/admin/orders" style="background:#15803d;color:white;text-decoration:none;padding:10px 24px;border-radius:8px;font-weight:700;font-size:13px">View in Admin →</a>
          </div>
        </div>
      </div>`,
    })
  } catch (e: any) { console.error('Email error:', e.message) }
}

export default router
