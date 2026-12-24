import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import crypto from 'crypto'

const router = Router()

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET
  if (!keyId || !keySecret) return null
  try {
    const Razorpay = require('razorpay')
    return new Razorpay({ key_id: keyId, key_secret: keySecret })
  } catch { return null }
}

// ── Create Razorpay Order ──────────────────────────────────────────────────────
// POST /api/payments/create-razorpay-order
// Called by frontend before showing Razorpay checkout dialog
router.post('/create-razorpay-order', auth, async (req: Request, res: Response) => {
  try {
    const { order_id } = req.body
    if (!order_id) return res.status(400).json({ error: 'order_id required' })

    // Amount is ALWAYS read from the stored order, never trusted from the client
    const { rows: orderRows } = await query('SELECT id, user_id, total_amount, payment_status FROM orders WHERE id=$1', [order_id])
    const order = orderRows[0]
    if (!order) return res.status(404).json({ error: 'Order not found' })
    if ((req as any).user.role !== 'admin' && String(order.user_id) !== String((req as any).user.id)) {
      return res.status(403).json({ error: 'Not your order' })
    }
    if (order.payment_status === 'success') return res.status(400).json({ error: 'Order already paid' })
    const amount = Number(order.total_amount)
    if (!(amount > 0)) return res.status(400).json({ error: 'Invalid order amount' })

    const rzp = getRazorpay()
    if (!rzp) {
      return res.status(400).json({ error: 'Razorpay not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env' })
    }

    const rzpOrder = await rzp.orders.create({
      amount: Math.round(amount * 100),  // in paise, from the stored order
      currency: 'INR',
      receipt: `order_${order_id}`,
    })

    // Save the Razorpay order ID against our order
    await dualWrite('UPDATE orders SET payment_status=$1 WHERE id=$2', ['razorpay_pending', order_id])

    // Log in payments table
    await dualWrite(
      'INSERT INTO payments (order_id, razorpay_order_id, amount, status) VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING',
      [order_id, rzpOrder.id, amount, 'pending']
    ).catch(() => {})

    res.json({
      ok: true,
      razorpay_order_id: rzpOrder.id,
      key_id: process.env.RAZORPAY_KEY_ID,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Verify Razorpay Payment ───────────────────────────────────────────────────
// POST /api/payments/verify-razorpay
// Called after customer completes payment in Razorpay dialog
router.post('/verify-razorpay', auth, async (req: Request, res: Response) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id } = req.body

    const keySecret = process.env.RAZORPAY_KEY_SECRET
    if (!keySecret) return res.status(400).json({ error: 'Razorpay not configured' })

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(body)
      .digest('hex')

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: 'Payment verification failed — invalid signature' })
    }

    // Make sure this Razorpay payment was created for THIS order, and that the caller owns it
    const { rows: linkRows } = await query('SELECT order_id FROM payments WHERE razorpay_order_id=$1', [razorpay_order_id])
    if (!linkRows[0] || String(linkRows[0].order_id) !== String(order_id)) {
      return res.status(400).json({ error: 'Payment does not belong to this order' })
    }
    const { rows: ownRows } = await query('SELECT user_id FROM orders WHERE id=$1', [order_id])
    if (!ownRows[0]) return res.status(404).json({ error: 'Order not found' })
    if ((req as any).user.role !== 'admin' && String(ownRows[0].user_id) !== String((req as any).user.id)) {
      return res.status(403).json({ error: 'Not your order' })
    }

    // Update payment record
    await dualWrite(
      `UPDATE payments SET razorpay_payment_id=$1, razorpay_signature=$2, status='success' WHERE razorpay_order_id=$3`,
      [razorpay_payment_id, razorpay_signature, razorpay_order_id]
    ).catch(() => {})

    // Confirm the order
    await dualWrite(
      `UPDATE orders SET payment_status='success', status='confirmed', updated_at=NOW() WHERE id=$1`,
      [order_id]
    )

    res.json({ ok: true, message: 'Payment verified successfully. Order confirmed!' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Get Razorpay Key (public — needed by frontend) ───────────────────────────
router.get('/razorpay-key', (req: Request, res: Response) => {
  res.json({ key_id: process.env.RAZORPAY_KEY_ID || null, configured: !!process.env.RAZORPAY_KEY_ID })
})

export default router
