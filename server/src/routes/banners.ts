import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

const uploadsDir = path.join(__dirname, '../../uploads/banners')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
const upload = multer({ dest: uploadsDir })

// ── PROMOTIONAL BANNERS ───────────────────────────────────────────────────────
router.get('/', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM promotional_banners ORDER BY id ASC')
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { title, subtitle, eyebrow, highlight, button_text, link_url, background_color, is_active } = req.body
    const image = req.file ? `/uploads/banners/${req.file.filename}` : null
    const { rows } = await dualWrite(
      `INSERT INTO promotional_banners (title, subtitle, eyebrow, highlight, button_text, link_url, background_color, image, is_active)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [title, subtitle, eyebrow || '', highlight || '', button_text || 'Shop Now', link_url, background_color || '#3B007A', image, is_active !== 'false']
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/:id', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { title, subtitle, eyebrow, highlight, button_text, link_url, background_color, is_active } = req.body
    const image = req.file ? '/uploads/banners/' + req.file.filename : null
    let sql: string, params: any[]
    if (image) {
      sql = 'UPDATE promotional_banners SET title=$1, subtitle=$2, eyebrow=$3, highlight=$4, button_text=$5, link_url=$6, background_color=$7, is_active=$8, image=$9 WHERE id=$10 RETURNING *'
      params = [title, subtitle, eyebrow || '', highlight || '', button_text, link_url, background_color, is_active !== 'false', image, req.params.id]
    } else {
      sql = 'UPDATE promotional_banners SET title=$1, subtitle=$2, eyebrow=$3, highlight=$4, button_text=$5, link_url=$6, background_color=$7, is_active=$8 WHERE id=$9 RETURNING *'
      params = [title, subtitle, eyebrow || '', highlight || '', button_text, link_url, background_color, is_active !== 'false', req.params.id]
    }
    const { rows } = await dualWrite(sql, params)
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM promotional_banners WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── OFFER STRIP BANNERS ───────────────────────────────────────────────────────
router.get('/offer-strips', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM offer_strip_banners ORDER BY created_at DESC')
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.post('/offer-strips', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { title, subtitle, link_url, is_active } = req.body
    const image = req.file ? `/uploads/banners/${req.file.filename}` : null
    const { rows } = await dualWrite(
      `INSERT INTO offer_strip_banners (title, subtitle, link_url, image, is_active)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [title, subtitle, link_url, image, is_active !== 'false']
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/offer-strips/:id', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { title, subtitle, link_url, is_active } = req.body
    const image = req.file ? '/uploads/banners/' + req.file.filename : null
    let sql: string, params: any[]
    if (image) {
      sql = 'UPDATE offer_strip_banners SET title=$1, subtitle=$2, link_url=$3, is_active=$4, image=$5 WHERE id=$6 RETURNING *'
      params = [title, subtitle, link_url, is_active !== 'false', image, req.params.id]
    } else {
      sql = 'UPDATE offer_strip_banners SET title=$1, subtitle=$2, link_url=$3, is_active=$4 WHERE id=$5 RETURNING *'
      params = [title, subtitle, link_url, is_active !== 'false', req.params.id]
    }
    const { rows } = await dualWrite(sql, params)
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/offer-strips/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM offer_strip_banners WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
