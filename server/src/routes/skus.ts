import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// GET /api/skus
router.get('/', auth, async (req: Request, res: Response) => {
  try {
    const { search = '', page_size = 100 } = req.query as any
    let sql = `SELECT s.*, p.name AS product_name FROM skus s LEFT JOIN products p ON p.id = s.product_id WHERE 1=1`
    const params: any[] = []
    if (search) { params.push(`%${search}%`); sql += ` AND (s.sku_code ILIKE $${params.length} OR p.name ILIKE $${params.length})` }
    sql += ` ORDER BY s.created_at DESC LIMIT $${params.length + 1}`
    params.push(page_size)
    const { rows } = await query(sql, params)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/skus
router.post('/', auth, async (req: Request, res: Response) => {
  try {
    const { product_id, sku_code, weight_kg, price, stock_units = 0, unit = 'kg', is_active = true } = req.body
    const { rows } = await dualWrite(
      `INSERT INTO skus (product_id, sku_code, weight_kg, price, stock_units, unit, is_active) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [product_id, sku_code, weight_kg, price, stock_units, unit, is_active]
    )
    res.status(201).json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PUT /api/skus/:id
router.put('/:id', auth, async (req: Request, res: Response) => {
  try {
    const { product_id, sku_code, weight_kg, price, stock_units, unit, is_active } = req.body
    const { rows } = await dualWrite(
      `UPDATE skus SET product_id=$1, sku_code=$2, weight_kg=$3, price=$4, stock_units=$5, unit=$6, is_active=$7 WHERE id=$8 RETURNING *`,
      [product_id, sku_code, weight_kg, price, stock_units, unit, is_active, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/skus/:id
router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite('DELETE FROM skus WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
