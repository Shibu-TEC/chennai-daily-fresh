import express, { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// ── Shared phone formatter (E.164) ────────────────────────────────────────────
function formatPhone(raw: string): string | null {
  if (!raw) return null
  const digits = raw.replace(/\D/g, '')
  if (digits.length < 10) return null
  if (raw.startsWith('+')) return digits.length >= 10 ? '+' + digits : null
  if (digits.startsWith('91') && digits.length === 12) return '+' + digits
  if (digits.length === 10) return '+91' + digits
  const last10 = digits.slice(-10)
  return last10.length === 10 ? '+91' + last10 : null
}

// ── Shared contentVariables formatter ────────────────────────────────────────
// Twilio requires {"1": "val1", "2": "val2"} — numeric string keys, no empty values
function fmtVars(vars: Record<string, string>): string | null {
  if (!vars || !Object.keys(vars).length) return null
  const keys = Object.keys(vars)
  const allNumeric = keys.every(k => /^\d+$/.test(k))
  if (allNumeric) {
    const filtered = Object.fromEntries(Object.entries(vars).filter(([, v]) => v && String(v).trim()))
    return Object.keys(filtered).length ? JSON.stringify(filtered) : null
  }
  const reindexed: Record<string, string> = {}
  let idx = 1
  for (const [, v] of Object.entries(vars)) {
    if (v && String(v).trim()) reindexed[String(idx++)] = String(v)
  }
  return Object.keys(reindexed).length ? JSON.stringify(reindexed) : null
}

function getTwilioClient(): any {
  const sid = process.env.TWILIO_ACCOUNT_SID
  const token = process.env.TWILIO_AUTH_TOKEN
  if (!sid || !token) return null
  return require('twilio')(sid, token)
}

const FROM_WHATSAPP = () => {
  const num = process.env.TWILIO_WHATSAPP_NUMBER || '+918825503279'
  const digits = num.replace(/\D/g, '')
  return `whatsapp:+${digits}`
}

// ── Send WhatsApp using Content Template ──────────────────────────────────────
async function sendWhatsAppTemplate(to: string, contentSid: string, variables: Record<string, string> = {}): Promise<any> {
  const client = getTwilioClient()
  if (!client) { console.log('[WhatsApp] Twilio not configured, skipping'); return null }

  const phone = formatPhone(to)
  if (!phone) { console.error(`[WhatsApp] Invalid phone: ${to}`); return null }

  const opts: any = {
    from: FROM_WHATSAPP(),
    to: `whatsapp:${phone}`,
    contentSid,
  }

  const cv = fmtVars(variables)
  if (cv) opts.contentVariables = cv

  try {
    const msg = await client.messages.create(opts)
    console.log(`[WhatsApp] Sent template ${contentSid} to ${phone} | SID: ${msg.sid}`)
    return msg
  } catch (e: any) {
    console.error(`[WhatsApp] Failed to send to ${phone}:`, e.message)
    return null
  }
}

// ── Template SIDs — fetched live from Twilio on startup ───────────────────────
// Falls back to env vars, then hardcoded defaults if live fetch fails.
// Matched by friendlyName (case-insensitive partial match).
const TEMPLATES: Record<string, string> = {
  ORDER_CONFIRMED:   process.env.TWILIO_TMPL_ORDER_CONFIRMED   || 'HX63f9c94ade27ae42337f583079c62d95',
  DELIVERY_REMINDER: process.env.TWILIO_TMPL_DELIVERY_REMINDER || 'HX47db48560ac5629bc6689bcfd6f9543d',
  OUT_FOR_DELIVERY:  process.env.TWILIO_TMPL_OUT_FOR_DELIVERY  || 'HXad82cba18d2fb8bb32beb32f6fca1f8d',
  WELCOME:           process.env.TWILIO_TMPL_WELCOME           || 'HX4521ea4a4590a8bccbb19742a405a576',
  PROMO:             process.env.TWILIO_TMPL_PROMO             || 'HXfc3304e1f391726d5e82c6fcc38aad7d',
}

// Name patterns to match against Twilio friendlyName
const TEMPLATE_NAME_MAP: Record<string, string[]> = {
  ORDER_CONFIRMED:   ['order_confirmed', 'order confirmed', 'order_confirmation', 'order confirmation'],
  DELIVERY_REMINDER: ['delivery_reminder', 'delivery reminder'],
  OUT_FOR_DELIVERY:  ['out_for_delivery', 'out for delivery', 'out_delivery'],
  WELCOME:           ['welcome', 'welcome_customer', 'welcome customer'],
  PROMO:             ['promo_offer', 'promo offer', 'promo', 'promotional'],
}

export async function loadTemplateSIDs(): Promise<void> {
  const client = getTwilioClient()
  if (!client) return
  try {
    const contents = await client.content.v1.contents.list({ limit: 50 })
    if (!contents?.length) return
    let updated = 0
    for (const [key, patterns] of Object.entries(TEMPLATE_NAME_MAP)) {
      const match = contents.find((c: any) =>
        patterns.some(p => c.friendlyName?.toLowerCase().includes(p))
      )
      if (match) {
        TEMPLATES[key] = match.sid
        updated++
      }
    }
    console.log(`[WhatsApp] Loaded ${updated} template SIDs from Twilio ✓`)
    console.log('[WhatsApp] Templates:', JSON.stringify(TEMPLATES, null, 2))
  } catch (e: any) {
    console.warn('[WhatsApp] Could not fetch template SIDs from Twilio:', e.message)
  }
}

// ── Auto-send on Order Events ─────────────────────────────────────────────────
export async function onOrderConfirmed(order: any): Promise<void> {
  // Notify customer
  if (order.customer_phone) {
    await sendWhatsAppTemplate(order.customer_phone, TEMPLATES.ORDER_CONFIRMED, {
      '1': order.customer_name || 'Customer',
      '2': order.order_number,
      '3': String(order.total_amount),
    })
    await dualWrite(
      'INSERT INTO whatsapp_log (phone, template, order_id, status, created_at) VALUES ($1,$2,$3,$4,NOW())',
      [order.customer_phone, 'order_confirmed', order.id, 'sent']
    ).catch(() => {})
  }

  // Notify admin via plain WhatsApp message
  await notifyAdmin(
    `🛒 *New Order Received!*\n\n` +
    `Order: #${order.order_number}\n` +
    `Customer: ${order.customer_name || 'Unknown'}\n` +
    `Phone: ${order.customer_phone || '—'}\n` +
    `Amount: ₹${order.total_amount}\n` +
    `Payment: ${order.payment_method?.toUpperCase() || 'COD'}\n\n` +
    `View: https://chennaifresh.in/admin/orders`
  ).catch(() => {})
}

// Send a plain text WhatsApp message to admin
async function notifyAdmin(message: string): Promise<void> {
  const client = getTwilioClient()
  if (!client) return

  // Get admin WhatsApp from site_settings
  const { rows } = await query('SELECT whatsapp FROM site_settings LIMIT 1').catch(() => ({ rows: [] }))
  const adminPhone = rows[0]?.whatsapp
  if (!adminPhone) { console.log('[WhatsApp] No admin phone in site_settings, skipping admin notify'); return }

  const phone = formatPhone(adminPhone)
  if (!phone) { console.log('[WhatsApp] Invalid admin phone in site_settings'); return }
  try {
    await client.messages.create({
      from: FROM_WHATSAPP(),
      to: `whatsapp:${phone}`,
      body: message,
    })
    console.log(`[WhatsApp] Admin notified at ${phone}`)
  } catch (e: any) {
    console.error(`[WhatsApp] Failed to notify admin:`, e.message)
  }
}

export async function onOutForDelivery(order: any): Promise<void> {
  if (!order.customer_phone) return
  await sendWhatsAppTemplate(order.customer_phone, TEMPLATES.OUT_FOR_DELIVERY, {
    '1': order.customer_name || 'Customer',
    '2': order.order_number,
  })
}

export async function onDeliveryReminder(order: any): Promise<void> {
  if (!order.customer_phone) return
  await sendWhatsAppTemplate(order.customer_phone, TEMPLATES.DELIVERY_REMINDER, {
    '1': order.customer_name || 'Customer',
    '2': order.order_number,
  })
}

export async function onNewCustomer(user: any): Promise<void> {
  if (!user.phone) return
  await sendWhatsAppTemplate(user.phone, TEMPLATES.WELCOME, {
    '1': user.first_name || user.username || 'Friend',
  })
}

// ── Incoming Webhook (Twilio sends messages here) ─────────────────────────────
// Twilio webhooks: accept only requests signed with our auth token (the signature covers the form fields)
function twilioSignatureValid(req: Request): boolean {
  const token = process.env.TWILIO_AUTH_TOKEN
  const sig = req.headers['x-twilio-signature']
  if (!token || typeof sig !== 'string') return false
  const url = `https://${req.headers.host}${req.originalUrl}`
  return require('twilio').validateRequest(token, sig, url, req.body || {})
}

router.post('/incoming', express.urlencoded({ extended: false }), async (req: Request, res: Response) => {
  if (!twilioSignatureValid(req)) return res.status(403).json({ error: 'Invalid signature' })
  try {
    const { From, Body, ProfileName, MessageSid } = req.body
    const phone = (From || '').replace('whatsapp:', '')
    const message = Body || ''
    const name = ProfileName || ''

    console.log(`[WhatsApp Incoming] ${name} (${phone}): ${message}`)

    // Store in DB for admin to see
    await dualWrite(
      'INSERT INTO whatsapp_messages (phone, name, message, direction, message_sid, created_at) VALUES ($1,$2,$3,$4,$5,NOW())',
      [phone, name, message, 'incoming', MessageSid || '']
    ).catch(() => {})

    // Auto-reply within 24h window
    const client = getTwilioClient()
    if (client) {
      const reply = getAutoReply(message)
      if (reply) {
        await client.messages.create({
          from: FROM_WHATSAPP(),
          to: From,
          body: reply,
        })
      }
    }

    // Twilio expects TwiML or 200
    res.status(200).send('<Response></Response>')
  } catch (e: any) {
    console.error('[WhatsApp Incoming Error]:', e)
    res.status(200).send('<Response></Response>')
  }
})

// ── Status Callback ───────────────────────────────────────────────────────────
router.post('/status', express.urlencoded({ extended: false }), async (req: Request, res: Response) => {
  if (!twilioSignatureValid(req)) return res.status(403).json({ error: 'Invalid signature' })
  try {
    const { MessageSid, MessageStatus, To } = req.body
    console.log(`[WhatsApp Status] ${MessageSid}: ${MessageStatus} → ${To}`)
    // Update log
    await dualWrite(
      'UPDATE whatsapp_log SET status=$1 WHERE phone=$2 ORDER BY created_at DESC LIMIT 1',
      [MessageStatus, (To || '').replace('whatsapp:', '')]
    ).catch(() => {})
  } catch (e: any) {}
  res.sendStatus(200)
})

// ── Get Messages (for admin panel) ───────────────────────────────────────────
router.get('/messages', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM whatsapp_messages ORDER BY created_at DESC LIMIT 100')
    res.json({ ok: true, data: rows })
  } catch (e: any) { res.json({ ok: true, data: [] }) }
})

// ── Simple Auto-Reply Logic ──────────────────────────────────────────────────
function getAutoReply(message: string): string | null {
  const msg = (message || '').toLowerCase().trim()
  if (msg === 'hi' || msg === 'hello' || msg === 'hey') {
    return 'Hello! 🌿 Welcome to Chennai Daily Fresh. You can browse our fresh groceries at chennaifresh.in\n\nType "order" to check your last order status, or "help" for more options.'
  }
  if (msg === 'help' || msg === 'menu') {
    return '🌿 *Chennai Daily Fresh* - How can we help?\n\n1️⃣ Type "order" - Check order status\n2️⃣ Type "delivery" - Delivery schedule info\n3️⃣ Type "contact" - Speak to us\n4️⃣ Visit chennaifresh.in to shop'
  }
  if (msg === 'order' || msg === 'status') {
    return 'To check your order status, please visit:\n👉 chennaifresh.in/account\n\nOr reply with your order number (e.g. TH12345678)'
  }
  if (msg === 'delivery') {
    return '🚚 *Delivery Schedule*\nWe deliver Tuesday to Saturday, 6 AM - 9 AM.\n\nOrders placed before 8 PM are delivered next delivery day.'
  }
  if (msg === 'contact' || msg === 'call' || msg === 'speak') {
    return '📞 You can reach us at:\nWhatsApp: This chat!\nEmail: buildinblocz@gmail.com\n\nWe usually reply within a few hours.'
  }
  // No auto-reply for other messages (admin will handle)
  return null
}

// ── Marketing Broadcast ───────────────────────────────────────────────────────
// POST /api/whatsapp/broadcast
// Sends a free-form or template WhatsApp message to all/filtered customers
// NOTE: Free-form only works within 24h window. For cold outreach use a template.
router.post('/broadcast', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })

    const { message, template_sid, template_vars, recipient_type = 'all', segment } = req.body
    if (!message && !template_sid) return res.status(400).json({ error: 'message or template_sid required' })

    const client = getTwilioClient()
    if (!client) return res.status(400).json({ error: 'Twilio not configured. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_WHATSAPP_NUMBER to .env' })

    // Build recipient query based on segment
    let sql = "SELECT DISTINCT phone FROM users WHERE phone IS NOT NULL AND phone != '' AND role='buyer' AND is_active=true AND is_banned=false"
    const params: any[] = []

    if (segment === 'active') {
      sql += " AND id IN (SELECT DISTINCT user_id FROM orders WHERE created_at > NOW() - INTERVAL '30 days')"
    } else if (segment === 'inactive') {
      sql += " AND id NOT IN (SELECT DISTINCT user_id FROM orders WHERE created_at > NOW() - INTERVAL '30 days')"
    } else if (segment === 'subscribers') {
      sql += " AND id IN (SELECT customer_id FROM customer_subscriptions WHERE status='active' AND end_date > NOW())"
    }

    const { rows } = await query(sql, params)
    if (!rows.length) return res.status(400).json({ error: 'No recipients found with phone numbers' })

    let sent = 0, failed = 0, skipped = 0
    const errors: string[] = []

    // Send in batches of 5 with 1 second delay to avoid rate limits
    const BATCH_SIZE = 5
    for (let i = 0; i < rows.length; i++) {
      const phone = rows[i].phone
      if (!phone) { skipped++; continue }

      const formatted = formatPhone(phone)
      if (!formatted) { skipped++; continue }

      try {
        const opts: any = {
          from: FROM_WHATSAPP(),
          to: `whatsapp:${formatted}`,
        }

        if (template_sid) {
          opts.contentSid = template_sid
          const cv = fmtVars(template_vars || {})
          if (cv) opts.contentVariables = cv
        } else {
          opts.body = message
        }

        await client.messages.create(opts)
        sent++
      } catch (e: any) {
        failed++
        if (errors.length < 5) errors.push(`${phone}: ${e.message}`)
      }

      // Batch delay — avoid Twilio rate limits
      if ((i + 1) % BATCH_SIZE === 0 && i < rows.length - 1) {
        await new Promise(r => setTimeout(r, 1000))
      }
    }

    // Log the broadcast
    await dualWrite(
      `INSERT INTO whatsapp_log (phone, template, status, created_at) VALUES ($1,$2,$3,NOW())`,
      ['BROADCAST', template_sid || 'free_form', `sent:${sent} failed:${failed}`]
    ).catch(() => {})

    res.json({
      ok: true,
      sent, failed, skipped,
      total: rows.length,
      message: `WhatsApp sent to ${sent} customers${failed ? `, ${failed} failed` : ''}`,
      errors: errors.length ? errors : undefined
    })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export { sendWhatsAppTemplate, TEMPLATES }
export default router
