import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

const uploadsDir = path.join(__dirname, '../../uploads/settings')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
const upload = multer({ dest: uploadsDir })

// Public — site info (name, phone, etc.) for store frontend
router.get('/site-public', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT site_name, tagline, phone, whatsapp, email, delivery_charge, free_delivery_above, COALESCE(rewards_enabled, true) AS rewards_enabled FROM site_settings LIMIT 1')
    res.json(rows[0] || { site_name: 'Chennai Daily Fresh', delivery_charge: 40, free_delivery_above: 500, rewards_enabled: true })
  } catch { res.json({ site_name: 'Chennai Daily Fresh', delivery_charge: 40, free_delivery_above: 500, rewards_enabled: true }) }
})

// Admin — full site settings
router.get('/site', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM site_settings LIMIT 1')
    res.json(rows[0] || {})
  } catch (e: any) { res.json({}) }
})

// Public — used by checkout to check if WhatsApp step is enabled
router.get('/whatsapp-checkout', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT whatsapp_checkout_enabled FROM site_settings LIMIT 1')
    res.json({ enabled: rows[0]?.whatsapp_checkout_enabled ?? true })
  } catch { res.json({ enabled: true }) }
})

router.post('/site', auth, upload.single('logo'), async (req: Request, res: Response) => {
  try {
    const d = req.body
    const existing = await query('SELECT id FROM site_settings LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE site_settings SET site_name=$1, tagline=$2, phone=$3, email=$4, address=$5,
         whatsapp=$6, facebook_url=$7, instagram_url=$8, delivery_charge=$9,
         free_delivery_above=$10, gst_percentage=$11, maintenance_mode=$12,
         whatsapp_checkout_enabled=$13, rewards_enabled=$14 WHERE id=$15`,
        [d.site_name, d.tagline, d.phone, d.email, d.address, d.whatsapp,
         d.facebook_url, d.instagram_url, d.delivery_charge || 0,
         d.free_delivery_above || 0, d.gst_percentage || 0,
         d.maintenance_mode === 'true' || d.maintenance_mode === true,
         d.whatsapp_checkout_enabled !== 'false' && d.whatsapp_checkout_enabled !== false,
         d.rewards_enabled !== 'false' && d.rewards_enabled !== false,
         existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO site_settings (site_name, tagline, phone, email, address, whatsapp,
         facebook_url, instagram_url, delivery_charge, free_delivery_above, gst_percentage,
         maintenance_mode, whatsapp_checkout_enabled, rewards_enabled)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
        [d.site_name, d.tagline, d.phone, d.email, d.address, d.whatsapp,
         d.facebook_url, d.instagram_url, d.delivery_charge || 0,
         d.free_delivery_above || 0, d.gst_percentage || 0,
         d.maintenance_mode === 'true' || d.maintenance_mode === true,
         d.whatsapp_checkout_enabled !== 'false' && d.whatsapp_checkout_enabled !== false,
         d.rewards_enabled !== 'false' && d.rewards_enabled !== false]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── SEO SETTINGS ──────────────────────────────────────────────────────────────
// Public — for frontend meta tags injection
router.get('/seo-public', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT meta_title, meta_description, meta_keywords, og_title, og_description, google_analytics_id FROM seo_settings LIMIT 1')
    res.json(rows[0] || {})
  } catch { res.json({}) }
})

router.get('/seo', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM seo_settings LIMIT 1')
    res.json(rows[0] || {})
  } catch (e: any) { res.json({}) }
})

router.post('/seo', auth, async (req: Request, res: Response) => {
  try {
    const d = req.body
    const existing = await query('SELECT id FROM seo_settings LIMIT 1')
    if (existing.rows.length) {
      await dualWrite(
        `UPDATE seo_settings SET meta_title=$1, meta_description=$2, meta_keywords=$3,
         og_title=$4, og_description=$5, google_analytics_id=$6, google_search_console=$7 WHERE id=$8`,
        [d.meta_title, d.meta_description, d.meta_keywords, d.og_title,
         d.og_description, d.google_analytics_id, d.google_search_console, existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO seo_settings (meta_title, meta_description, meta_keywords, og_title, og_description, google_analytics_id, google_search_console)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [d.meta_title, d.meta_description, d.meta_keywords, d.og_title,
         d.og_description, d.google_analytics_id, d.google_search_console]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── PAYMENT SETTINGS (public — for order detail UPI display) ─────────────────
router.get('/payment-public', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT upi_id, upi_name, payment_qr_code FROM payment_settings LIMIT 1')
    const row = rows[0] || {}
    res.json({
      upi_id: row.upi_id || 'chennaidailyfresh@upi',
      upi_name: row.upi_name || 'Chennai Daily Fresh',
      payment_qr_code: row.payment_qr_code || '',
    })
  } catch (e: any) {
    res.json({ upi_id: 'chennaidailyfresh@upi', upi_name: 'Chennai Daily Fresh', payment_qr_code: '' })
  }
})

// ── PAYMENT SETTINGS ──────────────────────────────────────────────────────────
import { encryptSecret, decryptSecret, encryptionReady } from '../utils/pqSecretBox'

router.get('/payment', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM payment_settings LIMIT 1')
    const row: any = rows[0] || {}
    if (row.razorpay_key_secret) {
      try { row.razorpay_key_secret = decryptSecret(row.razorpay_key_secret) } catch (e: any) { console.error('[payment] could not decrypt Razorpay secret:', e.message); row.razorpay_key_secret = '' }
    }
    res.json(row)
  } catch (e: any) { res.json({}) }
})

router.post('/payment', auth, upload.single('payment_qr_code'), async (req: Request, res: Response) => {
  try {
    const d = { ...req.body }
    if (d.razorpay_key_secret) {
      if (encryptionReady()) d.razorpay_key_secret = encryptSecret(d.razorpay_key_secret)
      else console.warn('[payment] ENCRYPTION_KEY / ENCRYPTION_PQ_PRIVATE_KEY not set: Razorpay secret stored unencrypted')
    }
    const qrPath = (req as any).file ? `/uploads/settings/${(req as any).file.filename}` : null
    const existing = await query('SELECT id, payment_qr_code FROM payment_settings LIMIT 1')
    if (existing.rows.length) {
      const currentQr = qrPath || existing.rows[0].payment_qr_code || ''
      await dualWrite(
        `UPDATE payment_settings SET razorpay_key_id=$1, razorpay_key_secret=$2,
         cod_enabled=$3, online_payment_enabled=$4, upi_id=$5, upi_name=$6,
         payment_qr_code=$7, bank_name=$8, account_number=$9, ifsc_code=$10 WHERE id=$11`,
        [d.razorpay_key_id, d.razorpay_key_secret, d.cod_enabled !== 'false' && d.cod_enabled !== false,
         d.online_payment_enabled !== 'false' && d.online_payment_enabled !== false,
         d.upi_id, d.upi_name || '', currentQr,
         d.bank_name, d.account_number, d.ifsc_code, existing.rows[0].id]
      )
    } else {
      await dualWrite(
        `INSERT INTO payment_settings (razorpay_key_id, razorpay_key_secret, cod_enabled, online_payment_enabled, upi_id, upi_name, payment_qr_code, bank_name, account_number, ifsc_code)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
        [d.razorpay_key_id, d.razorpay_key_secret, d.cod_enabled !== 'false' && d.cod_enabled !== false,
         d.online_payment_enabled !== 'false' && d.online_payment_enabled !== false,
         d.upi_id, d.upi_name || '', qrPath || '',
         d.bank_name, d.account_number, d.ifsc_code]
      )
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
// Public — for store homepage
router.get('/testimonials/public', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT name, designation, message, rating, photo FROM testimonials WHERE is_active=true ORDER BY created_at DESC LIMIT 12'
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

// Admin
router.get('/testimonials', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM testimonials ORDER BY created_at DESC')
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/testimonials', auth, upload.single('photo'), async (req: Request, res: Response) => {
  try {
    const { name, designation, message, rating = 5, is_active = true } = req.body
    const photo = (req as any).file ? `/uploads/settings/${(req as any).file.filename}` : null
    const { rows } = await dualWrite(
      `INSERT INTO testimonials (name, designation, message, rating, photo, is_active)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, designation, message, rating, photo, is_active === 'true' || is_active === true]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/testimonials/:id', auth, upload.single('photo'), async (req: Request, res: Response) => {
  try {
    const { name, designation, message, rating = 5, is_active = true } = req.body
    const photo = (req as any).file ? '/uploads/settings/' + (req as any).file.filename : null
    let sql: string, params: any[]
    if (photo) {
      sql = 'UPDATE testimonials SET name=$1, designation=$2, message=$3, rating=$4, is_active=$5, photo=$6 WHERE id=$7 RETURNING *'
      params = [name, designation, message, rating, is_active === 'true' || is_active === true, photo, req.params.id]
    } else {
      sql = 'UPDATE testimonials SET name=$1, designation=$2, message=$3, rating=$4, is_active=$5 WHERE id=$6 RETURNING *'
      params = [name, designation, message, rating, is_active === 'true' || is_active === true, req.params.id]
    }
    const { rows } = await dualWrite(sql, params)
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/testimonials/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM testimonials WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── LEGAL PAGES ───────────────────────────────────────────────────────────────
// Public — for store frontend
router.get('/legal-pages/public/:slug', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT title, slug, content, meta_description, updated_at FROM legal_pages WHERE slug=$1 AND is_published=true LIMIT 1',
      [req.params.slug]
    )
    if (!rows.length) return res.status(404).json({ error: 'Page not found' })
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Public — list published pages (for footer links)
router.get('/legal-pages/public', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT title, slug FROM legal_pages WHERE is_published=true ORDER BY title'
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

// Admin — full CRUD
router.get('/legal-pages', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT id, title, slug, meta_description, is_published, updated_at FROM legal_pages ORDER BY title')
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/legal-pages', auth, async (req: Request, res: Response) => {
  try {
    const { title, slug, content, meta_description, is_published = true } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO legal_pages (title, slug, content, meta_description, is_published)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [title, slug, content, meta_description, is_published]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/legal-pages/:id', auth, async (req: Request, res: Response) => {
  try {
    const { title, slug, content, meta_description, is_published } = req.body
    const { rows } = await dualWrite(
      `UPDATE legal_pages SET title=$1, slug=$2, content=$3, meta_description=$4,
       is_published=$5, updated_at=NOW() WHERE id=$6 RETURNING *`,
      [title, slug, content, meta_description, is_published, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/legal-pages/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM legal_pages WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
