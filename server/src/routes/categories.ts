import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { uploadCategory, deleteLocalImage, deleteCloudinaryBackup } from '../middleware/images'
import { ensureCategoryKey } from '../utils/posCodes'

const router = Router()

const CAT_IMAGES: any = {
  'Mutton': '/images/categories/mutton.jpg',
  'Country Chicken': '/images/categories/country-chicken.jpg',
  'Broiler': '/images/categories/broiler.jpg',
  'Quail': '/images/categories/quail.jpg',
  'Rabbit': '/images/categories/rabbit.jpg',
  'Duck': '/images/categories/duck.jpg',
  'Turkey': '/images/categories/turkey.jpg',
}

function getCatImage(row: any): string | null {
  // Prefer uploaded image over hardcoded thumbnail
  if (row.image_local_path) return row.image_local_path
  if (row.image_url) return row.image_url
  // Fall back to hardcoded thumbnails
  if (CAT_IMAGES[row.name]) return CAT_IMAGES[row.name]
  if (row.image) return `/uploads/categories/${row.image}`
  return null
}

router.get('/', async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT * FROM categories ORDER BY display_order, name')
    res.json({ results: rows.map((c: any) => ({ ...c, image: getCatImage(c) })) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.post('/', auth, uploadCategory.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, name_tamil = '', description = '', display_order = 0 } = req.body
    const img = req.file ? `/uploads/categories/${req.file.filename}` : null
    const { rows } = await dualWrite(
      'INSERT INTO categories (name, name_tamil, description, display_order, image_url, image_local_path) VALUES ($1,$2,$3,$4,$5,$5) RETURNING *',
      [name, name_tamil, description, display_order, img]
    )
    const posKey = await ensureCategoryKey(rows[0].id)
    res.status(201).json({ ...rows[0], pos_key: posKey, image: getCatImage(rows[0]) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.put('/:id', auth, uploadCategory.single('image'), async (req: Request, res: Response) => {
  try {
    const { name, name_tamil = '', description = '', display_order = 0 } = req.body
    const { rows: old } = await query('SELECT image_local_path, cloudinary_public_id FROM categories WHERE id=$1', [req.params.id])
    let img = old[0] ? old[0].image_local_path : null
    if (req.file) {
      if (old[0] && old[0].image_local_path) deleteLocalImage(old[0].image_local_path, 'categories')
      if (old[0] && old[0].cloudinary_public_id) deleteCloudinaryBackup(old[0].cloudinary_public_id)
      img = `/uploads/categories/${req.file.filename}`
    }
    let sql: string, params: any[]
    if (req.file) {
      sql = 'UPDATE categories SET name=$1, name_tamil=$2, description=$3, display_order=$4, image_url=$5, image_local_path=$5 WHERE id=$6 RETURNING *'
      params = [name, name_tamil, description, display_order, img, req.params.id]
    } else {
      sql = 'UPDATE categories SET name=$1, name_tamil=$2, description=$3, display_order=$4 WHERE id=$5 RETURNING *'
      params = [name, name_tamil, description, display_order, req.params.id]
    }
    const { rows } = await dualWrite(sql, params)
    res.json({ ...rows[0], image: getCatImage(rows[0]) })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT image_local_path, cloudinary_public_id FROM categories WHERE id=$1', [req.params.id])
    if (rows[0] && rows[0].image_local_path) deleteLocalImage(rows[0].image_local_path, 'categories')
    if (rows[0] && rows[0].cloudinary_public_id) deleteCloudinaryBackup(rows[0].cloudinary_public_id)
    await dualWrite('DELETE FROM categories WHERE id=$1', [req.params.id])
    res.json({ detail: 'Deleted' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
