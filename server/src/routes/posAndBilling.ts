import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { checkPosCodes } from '../utils/posCodes'

const router = Router()

// In-memory cart per session (keyed by user id)
const carts: Record<number, any> = {}

function getCart(userId: number): any {
  if (!carts[userId]) carts[userId] = { items: [] }
  return carts[userId]
}

function cartTotals(cart: any): any {
  const subtotal = cart.items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
  return {
    ...cart,
    subtotal: subtotal.toFixed(2),
    tax_amount: '0.00',
    discount: '0.00',
    total: subtotal.toFixed(2),
  }
}

// ── POS Customers Directory (merged from users, orders, POS bills & saved addresses) ──
router.get('/customers', auth, async (req: Request, res: Response) => {
  try {
    const q = String(req.query.q || '').trim().toLowerCase()
    const [uRes, oRes, bRes, aRes] = await Promise.all([
      query("SELECT id, username, first_name, last_name, phone, email FROM users WHERE COALESCE(phone,'') <> '' OR COALESCE(email,'') <> '' ORDER BY created_at DESC LIMIT 200"),
      query("SELECT customer_name, customer_phone, customer_email FROM orders WHERE COALESCE(customer_phone,'') <> '' ORDER BY created_at DESC LIMIT 200"),
      query("SELECT customer_name, customer_phone, customer_email FROM billing_bills WHERE COALESCE(customer_phone,'') <> '' ORDER BY created_at DESC LIMIT 200"),
      query("SELECT recipient_name, recipient_phone FROM user_addresses WHERE COALESCE(recipient_phone,'') <> '' ORDER BY updated_at DESC LIMIT 100"),
    ])

    const map = new Map<string, any>()
    const upsert = (name: string, phone: string, email: string, source: string) => {
      const cleanPhone = String(phone || '').trim()
      const key = cleanPhone.replace(/\D/g, '').slice(-10) || String(email || '').trim().toLowerCase()
      if (!key) return
      const existing = map.get(key)
      if (!existing) {
        map.set(key, {
          name: String(name || '').trim(),
          phone: cleanPhone,
          email: String(email || '').trim(),
          source,
        })
      } else {
        if (!existing.name && name) existing.name = String(name).trim()
        if (!existing.email && email) existing.email = String(email).trim()
        if (!existing.phone && cleanPhone) existing.phone = cleanPhone
      }
    }

    for (const u of uRes.rows) {
      const fullName = `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.username
      upsert(fullName, u.phone, u.email, 'Account')
    }
    for (const a of aRes.rows) upsert(a.recipient_name, a.recipient_phone, '', 'Saved Address')
    for (const o of oRes.rows) upsert(o.customer_name, o.customer_phone, o.customer_email, 'Online Order')
    for (const b of bRes.rows) upsert(b.customer_name, b.customer_phone, b.customer_email, 'POS Bill')

    let list = Array.from(map.values())
    if (q) {
      const qDigits = q.replace(/\D/g, '')
      list = list.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        (qDigits && c.phone.replace(/\D/g, '').includes(qDigits))
      )
    }
    res.json({ results: list.slice(0, 50) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── POS Products (with category) ─────────────────────────────────────────────
router.get('/products', auth, async (req: Request, res: Response) => {
  try {
    const { search = '', category_id, page_size = 200 } = req.query as any
    let sql = `
      SELECT p.id, p.name, p.name_tamil, p.base_price_value AS unit_price,
             p.base_price_unit AS unit, p.stock_kg AS stock_units,
             p.pos_number, p.display_quantity, p.display_unit,
             c.id AS category_id, c.name AS category_name, c.pos_key AS category_key,
             COALESCE((SELECT pi.image_url FROM product_images pi WHERE pi.product_id=p.id AND pi.is_primary=true LIMIT 1), p.image_url) AS image_url
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.is_active = true`
    const params: any[] = []
    if (search) {
      params.push(`%${search}%`)
      sql += ` AND (p.name ILIKE $${params.length} OR p.name_tamil ILIKE $${params.length} OR p.pos_number ILIKE $${params.length})`
    }
    if (category_id && category_id !== 'all') {
      params.push(category_id)
      sql += ` AND p.category_id = $${params.length}`
    }
    sql += ` ORDER BY p.name LIMIT $${params.length + 1}`
    params.push(page_size)
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/pos/codes/check - audit of category keys and product POS codes
router.get('/codes/check', auth, async (req: Request, res: Response) => {
  try { res.json(await checkPosCodes()) } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Cart ──────────────────────────────────────────────────────────────────────
router.get('/cart', auth, (req: Request, res: Response) => {
  res.json(cartTotals(getCart((req as any).user.id)))
})

router.post('/cart/add', auth, async (req: Request, res: Response) => {
  try {
    const { product_id, quantity = 1, pos_number } = req.body
    let product: any
    if (pos_number) {
      const { rows } = await query(
        `SELECT id, name, base_price_value AS unit_price, base_price_unit AS unit, pos_number FROM products WHERE pos_number=$1 AND is_active=true LIMIT 1`,
        [pos_number]
      )
      product = rows[0]
    } else {
      const { rows } = await query(
        `SELECT id, name, base_price_value AS unit_price, base_price_unit AS unit, pos_number FROM products WHERE id=$1 AND is_active=true LIMIT 1`,
        [product_id]
      )
      product = rows[0]
    }
    if (!product) return res.status(404).json({ error: 'Product not found' })

    const cart = getCart((req as any).user.id)
    const existing = cart.items.find((i: any) => i.product_id === product.id)
    if (existing) {
      existing.quantity = Number(existing.quantity) + Number(quantity)
    } else {
      cart.items.push({
        product_id: product.id,
        product_name: product.name,
        unit_price: product.unit_price,
        unit: product.unit,
        pos_number: product.pos_number,
        quantity: Number(quantity),
      })
    }
    res.json({ success: true, cart: cartTotals(cart) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/cart/update', auth, (req: Request, res: Response) => {
  const { product_id, quantity } = req.body
  const cart = getCart((req as any).user.id)
  if (quantity <= 0) {
    cart.items = cart.items.filter((i: any) => i.product_id !== product_id)
  } else {
    const item = cart.items.find((i: any) => i.product_id === product_id)
    if (item) item.quantity = quantity
  }
  res.json({ success: true, cart: cartTotals(cart) })
})

router.post('/cart/remove', auth, (req: Request, res: Response) => {
  const { product_id } = req.body
  const cart = getCart((req as any).user.id)
  cart.items = cart.items.filter((i: any) => i.product_id !== product_id)
  res.json({ success: true, cart: cartTotals(cart) })
})

router.post('/cart/clear', auth, (req: Request, res: Response) => {
  carts[(req as any).user.id] = { items: [] }
  res.json({ success: true, cart: cartTotals(getCart((req as any).user.id)) })
})

// ── Checkout (supports both server-side cart AND offline-first client items) ──
router.post('/checkout', auth, async (req: Request, res: Response) => {
  try {
    const {
      customer_name = '',
      customer_phone,
      customer_email = '',
      payment_method = 'cash',
      discount = 0,
      notes = '',
      items: bodyItems,
      bill_number: clientBillNumber,
    } = req.body

    const cart = getCart((req as any).user.id)
    const items = Array.isArray(bodyItems) && bodyItems.length > 0 ? bodyItems : cart.items
    if (!items.length) return res.status(400).json({ error: 'Cart is empty' })

    const subtotalNum = items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
    const finalTotal = Math.max(subtotalNum - Number(discount), 0).toFixed(2)
    const billNumber = clientBillNumber || `CDF-POS-${Date.now()}`

    // Idempotent duplicate check for offline-synced bills
    const existing = await query('SELECT * FROM billing_bills WHERE bill_number=$1 LIMIT 1', [billNumber])
    if (existing.rows.length > 0) {
      return res.status(200).json({ success: true, bill: existing.rows[0], duplicate: true })
    }

    const { rows: [bill] } = await dualWrite(`
      INSERT INTO billing_bills
        (bill_number, customer_name, customer_phone, customer_email, subtotal, discount, total, payment_method, notes, status)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'completed') RETURNING *`,
      [billNumber, customer_name, customer_phone || '', customer_email,
       subtotalNum.toFixed(2), discount, finalTotal, payment_method, notes]
    )

    for (const item of items) {
      await dualWrite(`
        INSERT INTO billing_bill_items (bill_id, product_id, quantity, unit, unit_price, total_price)
        VALUES ($1,$2,$3,$4,$5,$6)`,
        [bill.id, item.product_id, item.quantity, item.unit || 'kg', item.unit_price,
         (Number(item.unit_price) * Number(item.quantity)).toFixed(2)]
      )
      // ── Deduct stock after POS sale ───────────────────────────────────────
      await dualWrite(
        'UPDATE products SET stock_kg = GREATEST(stock_kg - $1, 0), total_sold = COALESCE(total_sold, 0) + $1, updated_at=NOW() WHERE id=$2',
        [item.quantity, item.product_id]
      ).catch(() => {})
    }

    // Clear server-side cart after checkout
    carts[(req as any).user.id] = { items: [] }

    res.status(201).json({ success: true, bill })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Offline Sync Endpoint (batch or single offline bills) ─────────────────────
router.post('/sync-offline', auth, async (req: Request, res: Response) => {
  try {
    const bills = Array.isArray(req.body.bills) ? req.body.bills : [req.body]
    const synced: string[] = []
    for (const b of bills) {
      if (!b || !Array.isArray(b.items) || !b.items.length) continue
      const billNumber = b.bill_number || `CDF-OFF-${Date.now()}`
      const existing = await query('SELECT id FROM billing_bills WHERE bill_number=$1 LIMIT 1', [billNumber])
      if (existing.rows.length > 0) {
        synced.push(billNumber)
        continue
      }
      const subtotalNum = b.items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
      const disc = Number(b.discount || 0)
      const finalTotal = Math.max(subtotalNum - disc, 0).toFixed(2)
      const { rows: [bill] } = await dualWrite(`
        INSERT INTO billing_bills
          (bill_number, customer_name, customer_phone, customer_email, subtotal, discount, total, payment_method, notes, status)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'completed') RETURNING *`,
        [billNumber, b.customer_name || '', b.customer_phone || '', b.customer_email || '',
         subtotalNum.toFixed(2), disc, finalTotal, b.payment_method || 'cash', b.notes || 'Synced from Offline POS']
      )
      for (const item of b.items) {
        await dualWrite(`
          INSERT INTO billing_bill_items (bill_id, product_id, quantity, unit, unit_price, total_price)
          VALUES ($1,$2,$3,$4,$5,$6)`,
          [bill.id, item.product_id, item.quantity, item.unit || 'kg', item.unit_price,
           (Number(item.unit_price) * Number(item.quantity)).toFixed(2)]
        )
        await dualWrite(
          'UPDATE products SET stock_kg = GREATEST(stock_kg - $1, 0), total_sold = COALESCE(total_sold, 0) + $1, updated_at=NOW() WHERE id=$2',
          [item.quantity, item.product_id]
        ).catch(() => {})
      }
      synced.push(billNumber)
    }
    res.json({ success: true, synced })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Billing ───────────────────────────────────────────────────────────────────
router.get('/bills', auth, async (req: Request, res: Response) => {
  try {
    const { search = '', today = '', page = 1, page_size = 50 } = req.query as any
    const offset = (page - 1) * page_size
    let sql = 'SELECT * FROM billing_bills WHERE 1=1'
    const params: any[] = []
    if (today === '1' || today === 'true') {
      sql += " AND created_at >= CURRENT_DATE"
    }
    if (search) {
      params.push(`%${search}%`)
      sql += ` AND (bill_number ILIKE $${params.length} OR customer_name ILIKE $${params.length} OR customer_phone ILIKE $${params.length})`
    }
    sql += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(page_size, offset)
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/bills/:id', auth, async (req: Request, res: Response) => {
  try {
    const { rows: [bill] } = await query('SELECT * FROM billing_bills WHERE id=$1', [req.params.id])
    if (!bill) return res.status(404).json({ error: 'Not found' })
    const { rows: items } = await query(`
      SELECT bi.*, p.name AS product_name
      FROM billing_bill_items bi
      LEFT JOIN products p ON p.id = bi.product_id
      WHERE bi.bill_id=$1`, [req.params.id])
    res.json({ ...bill, items })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/bills', auth, async (req: Request, res: Response) => {
  try {
    const { customer_name = '', customer_phone, customer_email = '', items = [] } = req.body
    const subtotal = items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
    const billNumber = `CDF-BILL-${Date.now()}`
    const { rows: [bill] } = await dualWrite(`
      INSERT INTO billing_bills
        (bill_number, customer_name, customer_phone, customer_email, subtotal, total, status)
      VALUES ($1,$2,$3,$4,$5,$5,'completed') RETURNING *`,
      [billNumber, customer_name, customer_phone, customer_email, subtotal.toFixed(2)]
    )
    for (const item of items) {
      await dualWrite(`
        INSERT INTO billing_bill_items (bill_id, product_id, quantity, unit, unit_price, total_price)
        VALUES ($1,$2,$3,$4,$5,$6)`,
        [bill.id, item.product_id || item.product, item.quantity, item.unit, item.unit_price,
         (Number(item.unit_price) * Number(item.quantity)).toFixed(2)]
      )
    }
    res.status(201).json(bill)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Hold / Park Bills ─────────────────────────────────────────────────────────
// In-memory parked bills per staff user
const parkedBills: Record<number, any[]> = {}

router.post('/park', auth, (req: Request, res: Response) => {
  const userId = (req as any).user.id
  const cart = getCart(userId)
  if (!cart.items.length) return res.status(400).json({ error: 'Cart is empty' })
  const { label } = req.body
  if (!parkedBills[userId]) parkedBills[userId] = []
  const parked = {
    id: Date.now(),
    label: label || `Parked ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`,
    items: [...cart.items],
    subtotal: cartTotals(cart).subtotal,
    created_at: new Date().toISOString(),
  }
  parkedBills[userId].push(parked)
  carts[userId] = { items: [] }  // clear current cart
  res.json({ ok: true, parked, parked_count: parkedBills[userId].length })
})

router.get('/parked', auth, (req: Request, res: Response) => {
  const userId = (req as any).user.id
  res.json({ results: parkedBills[userId] || [] })
})

router.post('/recall/:id', auth, (req: Request, res: Response) => {
  const userId = (req as any).user.id
  const billId = parseInt(String(req.params.id))
  const bills = parkedBills[userId] || []
  const bill = bills.find((b: any) => b.id === billId)
  if (!bill) return res.status(404).json({ error: 'Parked bill not found' })
  carts[userId] = { items: bill.items }
  parkedBills[userId] = bills.filter((b: any) => b.id !== billId)
  res.json({ ok: true, cart: cartTotals(carts[userId]) })
})

router.delete('/parked/:id', auth, (req: Request, res: Response) => {
  const userId = (req as any).user.id
  const billId = parseInt(String(req.params.id))
  parkedBills[userId] = (parkedBills[userId] || []).filter((b: any) => b.id !== billId)
  res.json({ ok: true })
})

// ── Day-End Summary ────────────────────────────────────────────────────────────
router.get('/day-summary', auth, async (req: Request, res: Response) => {
  try {
    const { date } = req.query as any
    const targetDate = date || new Date().toISOString().split('T')[0]
    const { rows } = await query(`
      SELECT
        COUNT(*) AS total_bills,
        COALESCE(SUM(total), 0) AS total_revenue,
        COALESCE(SUM(discount), 0) AS total_discount,
        COALESCE(SUM(CASE WHEN payment_method='cash' THEN total ELSE 0 END), 0) AS cash,
        COALESCE(SUM(CASE WHEN payment_method='upi' THEN total ELSE 0 END), 0) AS upi,
        COALESCE(SUM(CASE WHEN payment_method='card' THEN total ELSE 0 END), 0) AS card,
        COUNT(CASE WHEN payment_method='cash' THEN 1 END) AS cash_bills,
        COUNT(CASE WHEN payment_method='upi' THEN 1 END) AS upi_bills,
        COUNT(CASE WHEN payment_method='card' THEN 1 END) AS card_bills
      FROM billing_bills
      WHERE DATE(created_at) = $1 AND status='completed'
    `, [targetDate])

    // Top products sold today
    const { rows: topProducts } = await query(`
      SELECT p.name, SUM(bi.quantity) AS total_qty, bi.unit, SUM(bi.total_price) AS revenue
      FROM billing_bill_items bi
      JOIN billing_bills bb ON bb.id = bi.bill_id
      JOIN products p ON p.id = bi.product_id
      WHERE DATE(bb.created_at) = $1 AND bb.status='completed'
      GROUP BY p.name, bi.unit
      ORDER BY revenue DESC
      LIMIT 10
    `, [targetDate])

    res.json({ ...rows[0], date: targetDate, top_products: topProducts })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Return / Refund a Bill ─────────────────────────────────────────────────────
router.post('/bills/:id/return', auth, async (req: Request, res: Response) => {
  try {
    const { rows: [bill] } = await query('SELECT * FROM billing_bills WHERE id=$1', [req.params.id])
    if (!bill) return res.status(404).json({ error: 'Bill not found' })
    if (bill.status === 'returned') return res.status(400).json({ error: 'Bill already returned' })

    const { rows: items } = await query(
      'SELECT * FROM billing_bill_items WHERE bill_id=$1', [req.params.id]
    )

    // Restore stock
    for (const item of items) {
      await dualWrite(
        'UPDATE products SET stock_kg = stock_kg + $1, total_sold = GREATEST(COALESCE(total_sold,0) - $1, 0), updated_at=NOW() WHERE id=$2',
        [item.quantity, item.product_id]
      ).catch(() => {})
    }

    await dualWrite('UPDATE billing_bills SET status=$1, updated_at=NOW() WHERE id=$2', ['returned', req.params.id])

    res.json({ ok: true, message: 'Bill returned. Stock restored.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Edit / Update an Existing Bill (restores old stock, deducts new stock) ───
router.put('/bills/:id', auth, async (req: Request, res: Response) => {
  try {
    const { rows: [bill] } = await query('SELECT * FROM billing_bills WHERE id=$1', [req.params.id])
    if (!bill) return res.status(404).json({ error: 'Bill not found' })
    if (bill.status === 'returned') return res.status(400).json({ error: 'Cannot edit a returned bill' })

    const { customer_name = '', customer_phone = '', customer_email = '', payment_method = 'cash', discount = 0, items = [] } = req.body
    if (!Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Cart is empty' })

    // Restore stock for old items
    const { rows: oldItems } = await query('SELECT * FROM billing_bill_items WHERE bill_id=$1', [req.params.id])
    for (const oi of oldItems) {
      await dualWrite(
        'UPDATE products SET stock_kg = stock_kg + $1, total_sold = GREATEST(COALESCE(total_sold,0) - $1, 0), updated_at=NOW() WHERE id=$2',
        [oi.quantity, oi.product_id]
      ).catch(() => {})
    }
    await dualWrite('DELETE FROM billing_bill_items WHERE bill_id=$1', [req.params.id])

    const subtotal = items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
    const disc = Number(discount || 0)
    const total = Math.max(subtotal - disc, 0)

    const { rows: [updated] } = await dualWrite(
      `UPDATE billing_bills SET customer_name=$1, customer_phone=$2, customer_email=$3,
       subtotal=$4, discount=$5, total=$6, payment_method=$7, updated_at=NOW()
       WHERE id=$8 RETURNING *`,
      [customer_name, customer_phone, customer_email, subtotal.toFixed(2), disc.toFixed(2), total.toFixed(2), payment_method, req.params.id]
    )

    for (const item of items) {
      const lineTotal = Number(item.unit_price) * Number(item.quantity)
      await dualWrite(
        `INSERT INTO billing_bill_items (bill_id, product_id, product_name, quantity, unit_price, line_total)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [req.params.id, item.product_id, item.product_name, item.quantity, item.unit_price, lineTotal.toFixed(2)]
      )
      await dualWrite(
        'UPDATE products SET stock_kg = GREATEST(stock_kg - $1, 0), total_sold = COALESCE(total_sold,0) + $1, updated_at=NOW() WHERE id=$2',
        [item.quantity, item.product_id]
      ).catch(() => {})
    }

    res.json({ success: true, bill: updated })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
