import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// GET /api/reviews/product/:id — public, get reviews for a product
router.get('/product/:id', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT pr.*, u.first_name, u.username,
        CONCAT(LEFT(COALESCE(u.first_name, u.username), 1), '***') AS display_name
      FROM product_reviews pr
      JOIN users u ON u.id = pr.user_id
      WHERE pr.product_id=$1 AND pr.is_approved=true
      ORDER BY pr.created_at DESC LIMIT 50`,
      [req.params.id]
    )
    const stats = rows.length ? {
      avg_rating: (rows.reduce((s: number, r: any) => s + r.rating, 0) / rows.length).toFixed(1),
      total: rows.length,
      distribution: [5,4,3,2,1].map(n => ({ rating: n, count: rows.filter((r: any) => r.rating === n).length }))
    } : { avg_rating: '0.0', total: 0, distribution: [] }
    res.json({ results: rows, stats })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/reviews — create review (user must have ordered the product)
router.post('/', auth, async (req: Request, res: Response) => {
  try {
    const { product_id, rating, title, body, order_id } = req.body
    const userId = (req as any).user.id
    if (!product_id || !rating) return res.status(400).json({ error: 'product_id and rating required' })
    if (rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be 1-5' })

    // Check if user has ordered this product
    const { rows: ordered } = await query(`
      SELECT oi.id FROM order_items oi
      JOIN orders o ON o.id = oi.order_id
      WHERE o.user_id=$1 AND oi.product_id=$2 AND o.status='delivered'
      LIMIT 1`, [userId, product_id]
    )
    if (!ordered.length) return res.status(400).json({ error: 'You can only review products you have received' })

    const { rows } = await dualWrite(`
      INSERT INTO product_reviews (product_id, user_id, order_id, rating, title, body)
      VALUES ($1,$2,$3,$4,$5,$6)
      ON CONFLICT (product_id, user_id, order_id) DO UPDATE SET rating=$4, title=$5, body=$6
      RETURNING *`,
      [product_id, userId, order_id || null, rating, title || '', body || '']
    )

    // Update product avg_rating in products table
    await dualWrite(`
      UPDATE products SET
        avg_rating = (SELECT AVG(rating) FROM product_reviews WHERE product_id=$1 AND is_approved=true),
        review_count = (SELECT COUNT(*) FROM product_reviews WHERE product_id=$1 AND is_approved=true)
      WHERE id=$1`, [product_id]
    ).catch(() => {})

    res.json({ ok: true, review: rows[0] })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/reviews/my — get my reviews
router.get('/my', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT pr.*, p.name AS product_name FROM product_reviews pr
      JOIN products p ON p.id = pr.product_id
      WHERE pr.user_id=$1 ORDER BY pr.created_at DESC`,
      [(req as any).user.id]
    )
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: GET /api/reviews/admin/all — list all reviews
router.get('/admin/all', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows } = await query(`
      SELECT pr.*, p.name AS product_name, u.username AS customer_name
      FROM product_reviews pr
      JOIN products p ON p.id = pr.product_id
      JOIN users u ON u.id = pr.user_id
      ORDER BY pr.created_at DESC LIMIT 200`)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: approve/reject review
router.patch('/admin/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { is_approved } = req.body
    const { rows } = await dualWrite(
      'UPDATE product_reviews SET is_approved=$1 WHERE id=$2 RETURNING *',
      [is_approved, req.params.id]
    )
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// Admin: delete review
router.delete('/admin/:id', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    await dualWrite('DELETE FROM product_reviews WHERE id=$1', [req.params.id])
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
