import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

let columnsEnsured = false
async function ensureHomepageColumns() {
  if (columnsEnsured) return
  try {
    await dualWrite("ALTER TABLE collections ADD COLUMN IF NOT EXISTS home_section VARCHAR(40) DEFAULT 'general'", [])
    await dualWrite("ALTER TABLE collections ADD COLUMN IF NOT EXISTS badge VARCHAR(30) DEFAULT ''", [])
    columnsEnsured = true
  } catch {
    // Ignore if already exists or read-only
  }
}

const DEFAULT_HOMEPAGE_COLLECTIONS = [
  { name: 'Daily Kitchen Essentials', slug: 'daily-kitchen-essentials', subtitle: 'Tomatoes, onions, potatoes & carrots', description: 'Everyday cooking staples harvested fresh every morning.', color_from: 'from-emerald-50', color_to: 'to-green-50', border_color: 'border-emerald-200', icon: 'leaf', display_order: 1, home_section: 'general', badge: '' },
  { name: 'Morning Leafy & Herbs', slug: 'morning-leafy-herbs', subtitle: 'Coriander, curry leaves, palak & mint', description: 'Crisp farm-picked greens and aromatic herbs.', color_from: 'from-green-50', color_to: 'to-teal-50', border_color: 'border-green-200', icon: 'sprout', display_order: 2, home_section: 'general', badge: '' },
  { name: 'Seasonal Sweet Fruits', slug: 'seasonal-sweet-fruits', subtitle: 'Mangoes, bananas, apples & pomegranates', description: 'Naturally ripened, juicy fruits for the whole family.', color_from: 'from-amber-50', color_to: 'to-orange-50', border_color: 'border-amber-200', icon: 'sun', display_order: 3, home_section: 'general', badge: '' },
  { name: 'Exotic & Salad Bar', slug: 'exotic-salad-bar', subtitle: 'Broccoli, bell peppers & avocados', description: 'Fresh salad greens and exotic produce for healthy meals.', color_from: 'from-purple-50', color_to: 'to-pink-50', border_color: 'border-purple-200', icon: 'sparkles', display_order: 4, home_section: 'general', badge: '' },
]

// GET /api/collections — public, returns all active collections
router.get('/', async (req: Request, res: Response) => {
  try {
    await ensureHomepageColumns()
    const { rows } = await query('SELECT * FROM collections WHERE is_active=true ORDER BY display_order, name')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/collections/all — admin, returns all collections including inactive
router.get('/all', auth, async (req: Request, res: Response) => {
  try {
    await ensureHomepageColumns()
    const { rows } = await query('SELECT * FROM collections ORDER BY home_section, display_order, name')
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/collections/seed-defaults — admin, seeds default Age Groups & Shop by Need tiles
router.post('/seed-defaults', auth, async (req: Request, res: Response) => {
  try {
    await ensureHomepageColumns()
    let inserted = 0
    for (const c of DEFAULT_HOMEPAGE_COLLECTIONS) {
      const { rowCount } = await dualWrite(
        `INSERT INTO collections (name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,true,$10,$11)
         ON CONFLICT (slug) DO NOTHING`,
        [c.name, c.slug, c.subtitle, c.description, c.color_from, c.color_to, c.border_color, c.icon, c.display_order, c.home_section, c.badge]
      )
      if (rowCount) inserted += rowCount
    }
    res.json({ ok: true, inserted })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/collections/:slug — public, returns collection with its products
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { rows: colls } = await query('SELECT * FROM collections WHERE slug=$1 AND is_active=true', [req.params.slug])
    if (!colls.length) return res.status(404).json({ error: 'Collection not found' })
    const coll = colls[0]

    const { rows: products } = await query(`
      SELECT p.*, c.name AS category_name
      FROM collection_products cp
      JOIN products p ON p.id = cp.product_id
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE cp.collection_id = $1 AND p.is_active = true
      ORDER BY cp.display_order, p.name
    `, [coll.id])

    // Build image URLs
    const results = products.map((p: any) => ({
      ...p,
      image_url: p.image_local_path || p.image_url || `/uploads/products/${p.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, '_').trim()}.webp`
    }))

    res.json({ ...coll, products: results })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/collections — admin, create collection
router.post('/', auth, async (req: Request, res: Response) => {
  try {
    await ensureHomepageColumns()
    const {
      name, subtitle = '', description = '',
      color_from = 'from-green-50', color_to = 'to-emerald-50', border_color = 'border-green-100',
      icon = 'leaf', display_order = 0, is_active = true,
      home_section = 'general', badge = ''
    } = req.body
    const slug = (req.body.slug || name).toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-')
    const { rows } = await dualWrite(
      `INSERT INTO collections (name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge]
    )
    res.status(201).json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PUT /api/collections/:id — admin, update collection
router.put('/:id', auth, async (req: Request, res: Response) => {
  try {
    await ensureHomepageColumns()
    const {
      name, subtitle, description, color_from, color_to, border_color,
      icon, display_order, is_active, home_section = 'general', badge = ''
    } = req.body
    const slug = (req.body.slug || name).toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-')
    const { rows } = await dualWrite(
      `UPDATE collections SET name=$1, slug=$2, subtitle=$3, description=$4, color_from=$5, color_to=$6, border_color=$7, icon=$8, display_order=$9, is_active=$10, home_section=$11, badge=$12, updated_at=NOW()
       WHERE id=$13 RETURNING *`,
      [name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/collections/:id — admin
router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM collections WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Collection Products Management ───────────────────────────────────────────

// GET /api/collections/:id/products — admin, get products in collection
router.get('/:id/products', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT cp.id AS cp_id, cp.display_order, p.id, p.name, p.name_tamil, p.base_price_value, p.offer_price_value, p.image_url, p.image_local_path
      FROM collection_products cp
      JOIN products p ON p.id = cp.product_id
      WHERE cp.collection_id = $1
      ORDER BY cp.display_order, p.name
    `, [req.params.id])
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/collections/:id/products — admin, add product to collection
router.post('/:id/products', auth, async (req: Request, res: Response) => {
  try {
    const { product_id, display_order = 0 } = req.body
    await dualWrite(
      'INSERT INTO collection_products (collection_id, product_id, display_order) VALUES ($1,$2,$3) ON CONFLICT (collection_id, product_id) DO UPDATE SET display_order=$3',
      [req.params.id, product_id, display_order]
    )
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/collections/:id/products/:productId — admin, remove product from collection
router.delete('/:id/products/:productId', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM collection_products WHERE collection_id=$1 AND product_id=$2', [req.params.id, req.params.productId])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
