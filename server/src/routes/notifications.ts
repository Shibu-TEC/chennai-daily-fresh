import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// ── SHARED PHONE FORMATTER ────────────────────────────────────────────────────
// Returns E.164 format (+91XXXXXXXXXX) or null if invalid
function formatIndianPhone(raw: string): string | null {
  if (!raw) return null
  const digits = raw.replace(/\D/g, '')
  if (digits.length < 10) return null
  if (raw.startsWith('+')) {
    // Already has country code
    return digits.length >= 10 ? '+' + digits : null
  }
  if (digits.startsWith('91') && digits.length === 12) return '+' + digits
  if (digits.length === 10) return '+91' + digits
  // Last 10 digits fallback
  const last10 = digits.slice(-10)
  return last10.length === 10 ? '+91' + last10 : null
}

// ── SHARED CONTENT VARIABLES FORMATTER ───────────────────────────────────────
// Twilio contentVariables must be {"1": "val1", "2": "val2", ...}
// Keys must be numeric strings in order.
function formatContentVariables(vars: Record<string, string>): string | null {
  if (!vars || !Object.keys(vars).length) return null
  const keys = Object.keys(vars)
  // If keys are already numeric strings ("1","2","3") use them directly
  const allNumeric = keys.every(k => /^\d+$/.test(k))
  if (allNumeric) {
    // Filter out empty values
    const filtered = Object.fromEntries(Object.entries(vars).filter(([, v]) => v && String(v).trim()))
    if (!Object.keys(filtered).length) return null
    return JSON.stringify(filtered)
  }
  // Otherwise re-index as 1,2,3...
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
  const twilio = require('twilio')
  return twilio(sid, token)
}

// ── EMAIL CONFIG ──────────────────────────────────────────────────────────────
router.get('/email-config', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM email_config LIMIT 1')
    res.json(rows[0] || {})
  } catch (e: any) { res.json({}) }
})

router.post('/email-config', auth, async (req: Request, res: Response) => {
  try {
    const d = req.body
    const existing = await query('SELECT id FROM email_config LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE email_config SET email_host=$1, email_port=$2, email_host_user=$3,
         email_host_password=$4, email_use_tls=$5, default_from_email=$6,
         email_subject_prefix=$7, order_confirmation_enabled=$8,
         shipping_notification_enabled=$9, delivery_notification_enabled=$10,
         welcome_email_enabled=$11 WHERE id=$12`,
        [d.email_host, d.email_port || 587, d.email_host_user, d.email_host_password,
         d.email_use_tls !== false, d.default_from_email, d.email_subject_prefix,
         d.order_confirmation_enabled !== false, d.shipping_notification_enabled !== false,
         d.delivery_notification_enabled !== false, d.welcome_email_enabled !== false,
         existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO email_config (email_host, email_port, email_host_user, email_host_password,
         email_use_tls, default_from_email, email_subject_prefix, order_confirmation_enabled,
         shipping_notification_enabled, delivery_notification_enabled, welcome_email_enabled)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
        [d.email_host, d.email_port || 587, d.email_host_user, d.email_host_password,
         d.email_use_tls !== false, d.default_from_email, d.email_subject_prefix,
         d.order_confirmation_enabled !== false, d.shipping_notification_enabled !== false,
         d.delivery_notification_enabled !== false, d.welcome_email_enabled !== false]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SEND EMAIL ────────────────────────────────────────────────────────────────
router.post('/send-email', auth, async (req: Request, res: Response) => {
  try {
    const { recipient_type, subject, message, specific_email } = req.body
    if (!subject || !message) return res.status(400).json({ error: 'Subject and message are required' })

    // Load SMTP config — from DB first, fall back to env vars
    const { rows: cfgRows } = await query('SELECT * FROM email_config LIMIT 1')
    const cfg = cfgRows[0]
    const smtpHost = cfg?.email_host || process.env.SMTP_HOST || 'smtp.gmail.com'
    const smtpPort = parseInt(cfg?.email_port || process.env.SMTP_PORT || '587')
    const smtpUser = cfg?.email_host_user || process.env.SMTP_USER || ''
    const smtpPass = cfg?.email_host_password || process.env.SMTP_PASS || ''
    const fromEmail = cfg?.default_from_email || smtpUser
    const subjectPrefix = cfg?.email_subject_prefix || ''

    if (!smtpUser || !smtpPass) {
      return res.status(400).json({ error: 'Email not configured. Go to Settings → Email Config and save your SMTP credentials.' })
    }

    const ALLOWED_SMTP_HOSTS = ['smtp.gmail.com', 'smtp.office365.com', 'smtp.zoho.com', 'smtp-relay.gmail.com', 'smtp.mail.yahoo.com']
    if (!ALLOWED_SMTP_HOSTS.includes(smtpHost)) {
      return res.status(400).json({ error: `SMTP host "${smtpHost}" is not allowed` })
    }

    const nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    })

    // Build recipient list
    let recipients: string[] = []
    if (recipient_type === 'specific' && specific_email) {
      recipients = [specific_email]
    } else if (recipient_type === 'all') {
      const { rows } = await query("SELECT email FROM users WHERE email IS NOT NULL AND email != '' AND is_active=true")
      recipients = rows.map((r: any) => r.email)
    } else if (recipient_type === 'active') {
      const { rows } = await query(`SELECT DISTINCT u.email FROM users u
        JOIN orders o ON o.user_id = u.id
        WHERE u.email IS NOT NULL AND u.email != '' AND u.is_active=true
          AND o.created_at >= NOW() - INTERVAL '30 days'`)
      recipients = rows.map((r: any) => r.email)
    } else if (recipient_type === 'inactive') {
      const { rows } = await query(`SELECT u.email FROM users u
        WHERE u.email IS NOT NULL AND u.email != '' AND u.is_active=true AND u.role='buyer'
          AND u.id NOT IN (
            SELECT DISTINCT user_id FROM orders WHERE created_at >= NOW() - INTERVAL '30 days'
          )`)
      recipients = rows.map((r: any) => r.email)
    } else if (recipient_type === 'subscribers') {
      const { rows } = await query(`SELECT DISTINCT u.email FROM users u
        JOIN customer_subscriptions cs ON cs.customer_id = u.id
        WHERE u.email IS NOT NULL AND u.email != '' AND u.is_active=true
          AND cs.status='active' AND cs.end_date > NOW()`)
      recipients = rows.map((r: any) => r.email)
    } else {
      // buyers (default)
      const { rows } = await query("SELECT email FROM users WHERE role='buyer' AND email IS NOT NULL AND email != '' AND is_active=true")
      recipients = rows.map((r: any) => r.email)
    }

    if (!recipients.length) {
      return res.status(400).json({ error: 'No recipients found' })
    }

    const htmlBody = `
      <div style="font-family:sans-serif;max-width:520px;margin:auto;background:#fff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden">
        <div style="background:#15803d;padding:20px 24px">
          <h2 style="margin:0;color:white;font-size:18px">The Village Fresh Meat Shop</h2>
        </div>
        <div style="padding:24px;font-size:14px;color:#374151;line-height:1.7">
          ${message.replace(/\n/g, '<br>')}
        </div>
        <div style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 24px;font-size:12px;color:#9ca3af;text-align:center">
          🌿 Chennai Daily Fresh · chennaifresh.in
        </div>
      </div>`

    // Send in batches of 50 to avoid SMTP rate limits
    let sent = 0, failed = 0
    const BATCH = 50
    for (let i = 0; i < recipients.length; i += BATCH) {
      const batch = recipients.slice(i, i + BATCH)
      for (const to of batch) {
        try {
          await transporter.sendMail({
            from: `"The Village Fresh Meat Shop 🌿" <${fromEmail}>`,
            to,
            subject: `${subjectPrefix}${subject}`,
            html: htmlBody,
            text: message,
          })
          sent++
        } catch (err: any) {
          console.warn(`[Email] Failed to send to ${to}:`, err.message)
          failed++
        }
      }
    }

    // Log the send
    await dualWrite(
      `INSERT INTO email_send_log (recipient_type, subject, message, sent_count, sent_at)
       VALUES ($1,$2,$3,$4,NOW())`,
      [recipient_type, subject, message, sent]
    ).catch(() => {})

    res.json({
      ok: true,
      message: `Email sent to ${sent} recipient(s)${failed ? `, ${failed} failed` : ''}`,
      sent,
      failed
    })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// ── TEST EMAIL ────────────────────────────────────────────────────────────────
router.post('/email-config/test', auth, async (req: Request, res: Response) => {
  try {
    const { email } = req.body
    if (!email) return res.status(400).json({ error: 'Email address required' })

    const { rows: cfgRows } = await query('SELECT * FROM email_config LIMIT 1')
    const cfg = cfgRows[0]
    const smtpHost = cfg?.email_host || process.env.SMTP_HOST || 'smtp.gmail.com'
    const smtpPort = parseInt(cfg?.email_port || process.env.SMTP_PORT || '587')
    const smtpUser = cfg?.email_host_user || process.env.SMTP_USER || ''
    const smtpPass = cfg?.email_host_password || process.env.SMTP_PASS || ''

    if (!smtpUser || !smtpPass) {
      return res.status(400).json({ error: 'Email not configured. Save your SMTP credentials first.' })
    }

    const ALLOWED_SMTP_HOSTS = ['smtp.gmail.com', 'smtp.office365.com', 'smtp.zoho.com', 'smtp-relay.gmail.com', 'smtp.mail.yahoo.com']
    if (!ALLOWED_SMTP_HOSTS.includes(smtpHost)) {
      return res.status(400).json({ error: `SMTP host not allowed` })
    }

    const nodemailer = require('nodemailer')
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    })

    await transporter.sendMail({
      from: `"The Village Fresh Meat Shop 🌿" <${smtpUser}>`,
      to: email,
      subject: `Test Email — The Village Fresh Meat`,
      html: `<div style="font-family:sans-serif;padding:24px;max-width:480px">
        <h2 style="color:#15803d">✅ Test Email Working!</h2>
        <p>Your The Village Fresh Meat email configuration is working correctly.</p>
        <p style="color:#6b7280;font-size:13px">SMTP: ${smtpHost}:${smtpPort} · User: ${smtpUser}</p>
      </div>`,
      text: 'Test email from The Village Fresh Meat Shop. Your email configuration is working!'
    })

    res.json({ ok: true, message: `Test email sent to ${email}` })
  } catch (e: any) {
    res.status(500).json({ error: `SMTP error: ${e.message}` })
  }
})

// ── WHATSAPP CONFIG ───────────────────────────────────────────────────────────
router.get('/whatsapp-config', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM whatsapp_config LIMIT 1')
    res.json(rows[0] || {})
  } catch (e: any) { res.json({}) }
})

router.post('/whatsapp-config', auth, async (req: Request, res: Response) => {
  try {
    const d = req.body
    const existing = await query('SELECT id FROM whatsapp_config LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE whatsapp_config SET api_key=$1, phone_number_id=$2,
         business_account_id=$3, verify_token=$4, is_active=$5 WHERE id=$6`,
        [d.api_key, d.phone_number_id, d.business_account_id, d.verify_token, d.is_active !== false, existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO whatsapp_config (api_key, phone_number_id, business_account_id, verify_token, is_active)
         VALUES ($1,$2,$3,$4,$5)`,
        [d.api_key, d.phone_number_id, d.business_account_id, d.verify_token, d.is_active !== false]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SEND WHATSAPP ─────────────────────────────────────────────────────────────
router.post('/send-whatsapp', auth, async (req: Request, res: Response) => {
  try {
    const { recipient_type, phone, message, template_name, template_vars } = req.body
    const client = getTwilioClient()
    const fromWhatsapp = process.env.TWILIO_WHATSAPP_NUMBER || process.env.TWILIO_PHONE_NUMBER

    if (!client || !fromWhatsapp) {
      return res.status(400).json({ error: 'Twilio not configured' })
    }

    // Build message options with properly formatted phone
    const buildMsg = (rawPhone: string): any | null => {
      const formatted = formatIndianPhone(rawPhone)
      if (!formatted) return null
      const opts: any = {
        from: `whatsapp:${fromWhatsapp.startsWith('+') ? fromWhatsapp : '+' + fromWhatsapp.replace(/\D/g,'')}`,
        to: `whatsapp:${formatted}`
      }
      if (template_name && template_name.startsWith('HX')) {
        opts.contentSid = template_name
        const cv = formatContentVariables(template_vars || {})
        if (cv) opts.contentVariables = cv
      } else {
        opts.body = message || 'Hello from The Village Fresh Meat!'
      }
      return opts
    }

    if (recipient_type === 'specific' && phone) {
      const opts = buildMsg(phone)
      if (!opts) return res.status(400).json({ error: `Invalid phone number: ${phone}` })
      await client.messages.create(opts)
      return res.json({ ok: true, message: `WhatsApp sent to ${phone}` })
    }

    // Bulk send
    const { rows } = await query("SELECT phone FROM users WHERE phone IS NOT NULL AND phone != ''")
    let sent = 0, failed = 0, skipped = 0
    for (const user of rows) {
      const opts = buildMsg(user.phone)
      if (!opts) { skipped++; continue }
      try {
        await client.messages.create(opts)
        sent++
      } catch (e: any) { failed++ }
    }
    res.json({ ok: true, message: `WhatsApp sent to ${sent} users (${failed} failed, ${skipped} skipped)`, count: sent })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── WHATSAPP TEMPLATES ────────────────────────────────────────────────────────
// Returns actual Twilio Content Templates from your account (live fetch)
router.get('/whatsapp-templates', auth, async (req: Request, res: Response) => {
  try {
    const client = getTwilioClient()
    if (!client) {
      // Return hardcoded fallback if Twilio not configured
      return res.json({ templates: STATIC_TEMPLATES, source: 'static' })
    }
    // Fetch live from Twilio Content API
    const contents = await client.content.v1.contents.list({ limit: 50 })
    if (!contents || !contents.length) {
      return res.json({ templates: STATIC_TEMPLATES, source: 'static' })
    }
    const templates = contents.map((c: any) => ({
      id: c.sid,
      name: c.friendlyName,
      description: c.types ? Object.keys(c.types).join(', ') : '',
      variables: c.variables ? Object.keys(c.variables) : [],
      sample: c.types?.['twilio/text']?.body || c.types?.['twilio/media']?.body || '',
      approval_status: c.approvalRequests?.whatsapp?.status || 'unknown',
    }))
    res.json({ templates, source: 'live' })
  } catch (e: any) {
    console.warn('[Templates] Live fetch failed, using static:', e.message)
    res.json({ templates: STATIC_TEMPLATES, source: 'static', warning: e.message })
  }
})

const STATIC_TEMPLATES = [
  { id: 'HX63f9c94ade27ae42337f583079c62d95', name: 'Order Confirmed', description: 'Sent when order is placed', variables: ['customer_name', 'order_number', 'amount'], sample: 'Hi {{1}}, your The Village Fresh Meat order #{{2}} for ₹{{3}} has been confirmed! We\'ll deliver on the next delivery day. Track at thevillagefreshmeat.in', approval_status: 'approved' },
  { id: 'HX47db48560ac5629bc6689bcfd6f9543d', name: 'Delivery Reminder', description: 'Reminder day before delivery', variables: ['customer_name', 'order_number'], sample: 'Hi {{1}}, your order #{{2}} will be delivered tomorrow between 6 AM - 9 AM. Please ensure someone is available. - The Village Fresh Meat.in', approval_status: 'approved' },
  { id: 'HXad82cba18d2fb8bb32beb32f6fca1f8d', name: 'Out for Delivery', description: 'When delivery starts', variables: ['customer_name', 'order_number'], sample: 'Hi {{1}}, your The Village Fresh Meat order #{{2}} is out for delivery! Our delivery partner is on the way. - The Village Fresh Meat.in', approval_status: 'approved' },
  { id: 'HX4521ea4a4590a8bccbb19742a405a576', name: 'Welcome Customer', description: 'New customer signup', variables: ['customer_name'], sample: 'Welcome to The Village Fresh Meat, {{1}}! Fresh organic produce from Tamil Nadu farms, delivered to your door. Shop at thevillagefreshmeat.in', approval_status: 'approved' },
  { id: 'HXfc3304e1f391726d5e82c6fcc38aad7d', name: 'Promo Offer', description: 'Special deals and offers — approved for cold outreach', variables: ['customer_name', 'offer_details', 'promo_code'], sample: 'Hi {{1}}, {{2}}. Use code {{3}} at checkout on thevillagefreshmeat.in', approval_status: 'approved' },
]

// ── SEND SMS (via Twilio) ─────────────────────────────────────────────────────
router.post('/send-sms', auth, async (req: Request, res: Response) => {
  try {
    const { recipient_type, phone, message } = req.body
    const client = getTwilioClient()
    const fromPhone = process.env.TWILIO_PHONE_NUMBER

    if (!client || !fromPhone) {
      return res.status(400).json({ error: 'Twilio not configured. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, and TWILIO_PHONE_NUMBER to .env' })
    }

    if (recipient_type === 'specific' && phone) {
      await client.messages.create({ body: message, from: fromPhone, to: phone })
      return res.json({ ok: true, message: `SMS sent to ${phone}` })
    }

    // Bulk send
    const { rows } = await query("SELECT phone FROM users WHERE phone IS NOT NULL AND phone != ''")
    let sent = 0
    for (const user of rows) {
      try {
        await client.messages.create({ body: message, from: fromPhone, to: user.phone })
        sent++
      } catch (e: any) { /* skip failed */ }
    }
    res.json({ ok: true, message: `SMS sent to ${sent} of ${rows.length} users`, count: sent })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SEND PUSH NOTIFICATION (to all or specific user) ─────────────────────────
router.post('/send-push', auth, async (req: Request, res: Response) => {
  try {
    const { recipient_type, user_id, title, body, url } = req.body
    if (!title || !body) return res.status(400).json({ error: 'title and body required' })

    const { broadcastPush, sendPushToUser } = require('./push')
    const { sendFcmToUser, broadcastFcm } = require('../fcm')

    if (recipient_type === 'specific' && user_id) {
      await sendPushToUser(String(user_id), {
        title, body,
        icon: '/images/chennai-daily-fresh-logo.jpg',
        url: url || '/',
        tag: 'admin-push',
        kind: 'admin',
        app: 'chennaidailyfresh',
      })
      // Firebase: the user's app devices (no-op if FIREBASE_SERVICE_ACCOUNT_JSON is not set)
      const fcm = await sendFcmToUser(String(user_id), { title, body, url: url || '/', tag: 'admin-push', kind: 'admin' })
      return res.json({ ok: true, message: `Push sent to user ${user_id} (app devices: ${fcm.sent})` })
    }

    // Broadcast to all Chennai Daily Fresh web subscribers and app devices
    await broadcastPush({ title, body, icon: '/images/chennai-daily-fresh-logo.jpg', url: url || '/', tag: 'admin-broadcast', kind: 'admin', app: 'chennaidailyfresh' })
    const fcm = await broadcastFcm('chennaidailyfresh', { title, body, url: url || '/', tag: 'admin-broadcast', kind: 'admin' })
    const { rows } = await query('SELECT COUNT(*) FROM push_subscriptions WHERE app=$1', ['chennaidailyfresh'])
    const count = Number(rows[0]?.count || 0)
    res.json({ ok: true, message: `Push sent to ${count} web subscribers and ${fcm.sent} app devices`, count, app_devices: fcm.sent })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── TWILIO CONFIG ─────────────────────────────────────────────────────────────
router.get('/twilio-config', auth, (req: Request, res: Response) => {
  res.json({
    account_sid: process.env.TWILIO_ACCOUNT_SID ? '***' + process.env.TWILIO_ACCOUNT_SID.slice(-4) : '',
    phone_number: process.env.TWILIO_PHONE_NUMBER || '',
    whatsapp_number: process.env.TWILIO_WHATSAPP_NUMBER || '',
    configured: !!(process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN),
    webhook_url: 'https://chennaifresh.in/api/whatsapp/incoming',
    status_url: 'https://chennaifresh.in/api/whatsapp/status',
  })
})

// ── AUTO-CONFIGURE TWILIO WHATSAPP WEBHOOK ────────────────────────────────────
// POST /api/notifications/configure-webhook
// Sets the incoming webhook URL on your Twilio WhatsApp sender automatically
router.post('/configure-webhook', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const client = getTwilioClient()
    if (!client) return res.status(400).json({ error: 'Twilio not configured' })

    const whatsappNumber = process.env.TWILIO_WHATSAPP_NUMBER || '+918825503279'
    const incomingUrl = 'https://chennaifresh.in/api/whatsapp/incoming'
    const statusUrl   = 'https://chennaifresh.in/api/whatsapp/status'

    // Find the phone number SID for our WhatsApp number
    const digits = whatsappNumber.replace(/\D/g, '')
    const e164 = '+' + digits
    const numbers = await client.incomingPhoneNumbers.list({ phoneNumber: e164 })

    if (!numbers.length) {
      return res.status(404).json({
        error: `Phone number ${e164} not found in your Twilio account. Configure webhooks manually in Twilio Console → Messaging → Senders → WhatsApp Senders → Edit.`,
        manual_url: 'https://console.twilio.com/us1/develop/phone-numbers/manage/incoming',
        incoming_webhook: incomingUrl,
        status_webhook: statusUrl,
      })
    }

    await client.incomingPhoneNumbers(numbers[0].sid).update({
      smsUrl: incomingUrl,
      smsMethod: 'POST',
      statusCallback: statusUrl,
      statusCallbackMethod: 'POST',
    })

    res.json({
      ok: true,
      message: `Webhook configured for ${e164}`,
      incoming_webhook: incomingUrl,
      status_webhook: statusUrl,
    })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

export default router
