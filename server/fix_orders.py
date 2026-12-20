path = r'c:\Users\ZEKE\Downloads\thavaram-react-full\thavaram-server\src\routes\orders.js'
content = """const router = require('express').Router()
const { query, dualWrite } = require('../db')
const { auth } = require('../middleware/auth')

router.get('/dashboard-stats', auth, async (req, res) => {
  try {
    const [orders, revenue, pending, products, customers] = await Promise.all([
      query('SELECT COUNT(*) FROM orders'),
      query("SELECT COALESCE(SUM(total_amount),0) AS total FROM orders WHERE payment_status='success'"),
      query("SELECT COUNT(*) FROM orders WHERE status='pending'"),
      query('SELECT COUNT(*) FROM products WHERE is_active=true'),
      query("SELECT COUNT(*) FROM users WHERE role='buyer'"),
    ])
    res.json({ total_orders: Number(orders.rows[0].count), total_revenue: Number(revenue.rows[0].total).toFixed(2), pending_orders: Number(pending.rows[0].count), total_products: Number(products.rows[0].count), total_customers: Number(customers.rows[0].count) })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.get('/', auth, async (req, res) => {
  try {
    const { status = '', search = '', page = 1, page_size = 50, date_from = '', date_to = '', today = '' } = req.query
    const offset = (page - 1) * page_size
    let sql, params
    if (req.user.role === 'admin') { sql = 'SELECT * FROM orders WHERE 1=1'; params = [] }
    else { sql = 'SELECT * FROM orders WHERE user_id=\'; params = [req.user.id] }
    if (status) { params.push(status); sql +=  AND status=\ }
    if (search) { params.push('%'+search+'%'); sql +=  AND (order_number ILIKE \ OR customer_name ILIKE \) }
    if (date_from) { params.push(date_from); sql +=  AND DATE(created_at) >= \ }
    if (date_to) { params.push(date_to); sql +=  AND DATE(created_at) <= \ }
    if (today === 'true') { sql += ' AND DATE(created_at) = CURRENT_DATE' }
    sql +=  ORDER BY created_at DESC LIMIT \ OFFSET \
    params.push(page_size, offset)
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const { rows: [order] } = await query('SELECT * FROM orders WHERE id=\', [req.params.id])
    if (!order) return res.status(404).json({ error: 'Not found' })
    const { rows: items } = await query('SELECT oi.*, p.name AS product_name FROM order_items oi JOIN products p ON p.id = oi.product_id WHERE oi.order_id = \', [req.params.id])
    res.json({ ...order, items })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.patch('/:id', auth, async (req, res) => {
  try {
    const { status } = req.body
    const { rows } = await dualWrite('UPDATE orders SET status=\, updated_at=NOW() WHERE id=\ RETURNING *', [status, req.params.id])
    res.json(rows[0])
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/', auth, async (req, res) => {
  try {
    const { items, total_amount, subtotal, promo_code, promo_discount, subscription_discount, payment_method, shipping_address, notes } = req.body
    if (!items || !items.length) return res.status(400).json({ error: 'No items in order' })
    const orderNum = 'TH' + Date.now().toString().slice(-8)
    const { rows: [order] } = await dualWrite(
      INSERT INTO orders (order_number, user_id, customer_name, customer_email, customer_phone, total_amount, subtotal, promo_code, promo_discount, subscription_discount, status, payment_method, payment_status, shipping_address, notes, created_at, updated_at)
       VALUES (\,\,\,\,\,\,\,\,\,\,'pending',\,'pending',\,\,NOW(),NOW()) RETURNING *,
      [orderNum, req.user.id, req.user.first_name || req.user.username, req.user.email || '', req.user.phone || '',
       total_amount, subtotal || total_amount, promo_code || '', parseFloat(promo_discount || 0),
       parseFloat(subscription_discount || 0), payment_method || 'cod', shipping_address || '', notes || '']
    )
    for (const item of items) {
      let skuId = item.sku_id
      if (!skuId) {
        const { rows: skus } = await query('SELECT id FROM skus WHERE product_id=\ AND is_active=true LIMIT 1', [item.product_id])
        if (skus.length) skuId = skus[0].id
      }
      if (!skuId) {
        const skuCode = (item.name||'PROD').toUpperCase().replace(/[^A-Z0-9]/g,'_').substring(0,15)+'_'+item.product_id
        const { rows: ns } = await dualWrite("INSERT INTO skus (product_id,sku_code,weight_kg,unit,price,stock_units,is_active) VALUES (\,\,1,'kg',\,0,true) ON CONFLICT (sku_code) DO UPDATE SET price=\ RETURNING id", [item.product_id, skuCode, item.price])
        skuId = ns[0].id
      }
      await dualWrite('INSERT INTO order_items (order_id,product_id,sku_id,quantity,unit_price,subtotal) VALUES (\,\,\,\,\,\)', [order.id, item.product_id, skuId, item.qty, item.price, item.price * item.qty])
    }
    sendOrderEmail(order, items, req.user).catch(() => {})
    res.status(201).json({ ok: true, order_id: order.id, order_number: order.order_number })
  } catch (e) { res.status(500).json({ error: e.message }) }
})

async function sendOrderEmail(order, items, user) {
  try {
    const nodemailer = require('nodemailer')
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return
    const t = nodemailer.createTransport({ host: process.env.EMAIL_HOST||'smtp.gmail.com', port: parseInt(process.env.EMAIL_PORT||'587'), secure: false, auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } })
    const list = items.map(i => i.name+' x'+i.qty+' - Rs.'+(i.price*i.qty).toFixed(2)).join(', ')
    await t.sendMail({ from: '"Thavaram Organics" <'+process.env.EMAIL_USER+'>', to: user.email, subject: 'Order Confirmed #'+order.order_number, text: 'Hi '+(user.first_name||user.username)+',\\n\\nOrder #'+order.order_number+' placed!\\n\\nItems: '+list+'\\n\\nTotal: Rs.'+order.total_amount+'\\n\\nThank you!\\nTeam Thavaram' })
  } catch(e) { console.error('Email error:', e.message) }
}

module.exports = router
"""
with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print('Done')
