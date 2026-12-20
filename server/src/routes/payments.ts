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
    const { order_id, amount } = req.body  // amount in rupees
    if (!order_id || !amount) return res.status(400).json({ error: 'order_id and amount required' })

    const rzp = getRazorpay()
    if (!rzp) {
      return res.status(400).json({ error: 'Razorpay not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env' })
    }

    const rzpOrder = await rzp.orders.create({
      amount: Math.round(parseFloat(amount) * 100),  // in paise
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
