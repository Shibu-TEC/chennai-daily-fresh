import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'

const router = Router()

// GET /api/community - Public: approved posts, or ?status=PENDING for admin
router.get('/', async (req: Request, res: Response) => {
  const { status = 'APPROVED', page = 1, limit = 20 } = req.query as any
  const offset = (page - 1) * limit
  try {
    const where = status === 'ALL' ? '' : `WHERE status = $1`
    const params: any[] = status === 'ALL' ? [] : [status]

    const { rows: posts } = await query(
      `SELECT * FROM community_posts ${where} ORDER BY is_pinned DESC, created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    )
    const { rows: [{ count }] } = await query(
      `SELECT COUNT(*) FROM community_posts ${where}`, params
    )
    const { rows: [{ count: pendingCount }] } = await query(
      `SELECT COUNT(*) FROM community_posts WHERE status = 'PENDING'`
    )

    res.json({ posts, total: parseInt(count), pendingCount: parseInt(pendingCount), page: parseInt(page), totalPages: Math.ceil(count / limit) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/community - Submit a new post (PENDING)
router.post('/', async (req: Request, res: Response) => {
  const { authorName, authorEmail, authorPhone, type, title, content, images, tags } = req.body
  if (!authorName || !title || !content) {
    return res.status(400).json({ error: 'Name, title, and content are required' })
  }
  try {
    const { rows } = await dualWrite(
      `INSERT INTO community_posts (author_name, author_email, author_phone, type, title, content, images, tags, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'PENDING') RETURNING *`,
      [authorName, authorEmail || null, authorPhone || null, type || 'tip', title, content, images || '{}', tags || '{}']
    )
    res.status(201).json({ post: rows[0], message: 'Post submitted! It will appear after admin approval.' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PATCH /api/community/:id - Moderate a post (admin only)
router.patch('/:id', auth, async (req: Request, res: Response) => {
  if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
  const { id } = req.params
  const { action, rejectReason } = req.body
  if (!action) return res.status(400).json({ error: 'action required' })

  try {
    let sql: string, params: any[]
    switch (action) {
      case 'approve':
        sql = `UPDATE community_posts SET status = 'APPROVED', updated_at = NOW() WHERE id = $1 RETURNING *`
        params = [id]
        break
      case 'reject':
        sql = `UPDATE community_posts SET status = 'REJECTED', reject_reason = $2, updated_at = NOW() WHERE id = $1 RETURNING *`
        params = [id, rejectReason || '']
        break
      case 'pin':
        sql = `UPDATE community_posts SET is_pinned = true, updated_at = NOW() WHERE id = $1 RETURNING *`
        params = [id]
        break
      case 'unpin':
        sql = `UPDATE community_posts SET is_pinned = false, updated_at = NOW() WHERE id = $1 RETURNING *`
        params = [id]
        break
      case 'delete':
        await dualWrite(`DELETE FROM community_posts WHERE id = $1`, [id])
        return res.json({ message: 'Post deleted' })
      default:
        return res.status(400).json({ error: 'Invalid action' })
    }
    const { rows } = await dualWrite(sql, params)
    res.json({ post: rows[0], message: `Post ${action}d successfully` })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
