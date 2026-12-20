import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const router = Router()

const uploadsDir = path.join(__dirname, '../../uploads/packages')
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })
const upload = multer({ dest: uploadsDir })

// ── PACKAGE DEALS ─────────────────────────────────────────────────────────────
router.get('/', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT p.*, 
        ROUND(p.base_price * (1 - p.discount_percentage / 100.0), 2) AS final_price,
        ROUND(p.base_price * p.discount_percentage / 100.0, 2) AS discount_amount
      FROM package_deals p WHERE p.is_active=true ORDER BY p.display_order, p.created_at DESC
    `)
    // Get allowed products for each package
    for (const pkg of rows) {
      const { rows: prods } = await query(
        `SELECT p.id, p.name, p.name_tamil, p.image_url, p.price FROM package_deal_products pdp
         JOIN products p ON p.id = pdp.product_id WHERE pdp.package_id = $1`,
        [pkg.id]
      )
      pkg.allowed_products = prods
    }
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/all', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT p.*,
        ROUND(p.base_price * (1 - p.discount_percentage / 100.0), 2) AS final_price,
        ROUND(p.base_price * p.discount_percentage / 100.0, 2) AS discount_amount
      FROM package_deals p ORDER BY p.display_order, p.created_at DESC
    `)
    for (const pkg of rows) {
      const { rows: prods } = await query(
        `SELECT p.id, p.name, p.name_tamil, p.image_url, p.price FROM package_deal_products pdp
         JOIN products p ON p.id = pdp.product_id WHERE pdp.package_id = $1`,
        [pkg.id]
      )
      pkg.allowed_products = prods
    }
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.get('/my', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows } = await query(
      `SELECT pp.*, pd.name AS package_name, pd.description, pd.min_weight_kg, pd.max_weight_kg
       FROM package_purchases pp
       JOIN package_deals pd ON pd.id = pp.package_id
       WHERE pp.customer_id=$1
       ORDER BY pp.purchase_date DESC`,
      [userId]
    )
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { rows: [pkg] } = await query(
      `SELECT *, ROUND(base_price*(1-discount_percentage/100.0),2) AS final_price,
       ROUND(base_price*discount_percentage/100.0,2) AS discount_amount
       FROM package_deals WHERE id=$1`, [req.params.id]
    )
    if (!pkg) return res.status(404).json({ error: 'Not found' })
    const { rows: prods } = await query(
      `SELECT p.* FROM package_deal_products pdp JOIN products p ON p.id=pdp.product_id WHERE pdp.package_id=$1`,
      [pkg.id]
    )
    pkg.allowed_products = prods
    res.json(pkg)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, description, base_price, discount_percentage = 0, min_weight_kg = 0, max_weight_kg,
      free_delivery = false, is_active = true, display_order = 0, allowed_product_ids } = req.body
    const image = (req as any).file ? `/uploads/packages/${(req as any).file.filename}` : null
    const { rows } = await dualWrite(
      `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg,
       max_weight_kg, free_delivery, is_active, display_order, image)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg || null,
       free_delivery === 'true' || free_delivery === true,
       is_active !== 'false' && is_active !== false, display_order, image]
    )
    const pkg = rows[0]
    // Save allowed products
    const ids = Array.isArray(allowed_product_ids) ? allowed_product_ids : allowed_product_ids ? [allowed_product_ids] : []
    for (const pid of ids) {
      await dualWrite('INSERT INTO package_deal_products (package_id, product_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [pkg.id, pid])
    }
    res.json(pkg)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/:id', auth, upload.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, description, base_price, discount_percentage = 0, min_weight_kg = 0, max_weight_kg,
      free_delivery, is_active, display_order = 0, allowed_product_ids } = req.body
    const image = (req as any).file ? '/uploads/packages/' + (req as any).file.filename : null
    let sql: string, params: any[]
    if (image) {
      sql = 'UPDATE package_deals SET name=$1, description=$2, base_price=$3, discount_percentage=$4, min_weight_kg=$5, max_weight_kg=$6, free_delivery=$7, is_active=$8, display_order=$9, image=$10 WHERE id=$11 RETURNING *'
      params = [name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg || null, free_delivery === 'true' || free_delivery === true, is_active !== 'false' && is_active !== false, display_order, image, req.params.id]
    } else {
      sql = 'UPDATE package_deals SET name=$1, description=$2, base_price=$3, discount_percentage=$4, min_weight_kg=$5, max_weight_kg=$6, free_delivery=$7, is_active=$8, display_order=$9 WHERE id=$10 RETURNING *'
      params = [name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg || null, free_delivery === 'true' || free_delivery === true, is_active !== 'false' && is_active !== false, display_order, req.params.id]
    }
    await dualWrite(sql, params)
    // Update allowed products
    await dualWrite('DELETE FROM package_deal_products WHERE package_id=$1', [req.params.id])
    const ids = Array.isArray(allowed_product_ids) ? allowed_product_ids : allowed_product_ids ? [allowed_product_ids] : []
    for (const pid of ids) {
      await dualWrite('INSERT INTO package_deal_products (package_id, product_id) VALUES ($1,$2) ON CONFLICT DO NOTHING', [req.params.id, pid])
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM package_deals WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── PACKAGE PURCHASES ─────────────────────────────────────────────────────────
router.get('/purchases/all', auth, async (req: Request, res: Response) => {
  try {
    const { status = '' } = req.query as any
    let sql = `SELECT pp.*, u.username AS customer_name, pd.name AS package_name
               FROM package_purchases pp
               JOIN users u ON u.id = pp.customer_id
               JOIN package_deals pd ON pd.id = pp.package_id WHERE 1=1`
    const params: any[] = []
    if (status) { params.push(status); sql += ` AND pp.status=$${params.length}` }
    sql += ' ORDER BY pp.purchase_date DESC'
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.json({ results: [] }) }
})

router.patch('/purchases/:id', auth, async (req: Request, res: Response) => {
  try {
    const { status } = req.body
    const { rows } = await dualWrite(
      'UPDATE package_purchases SET status=$1 WHERE id=$2 RETURNING *', [status, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
