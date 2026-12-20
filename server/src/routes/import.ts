import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { ensureProductCode } from '../utils/posCodes'

const router = Router()

const upload = multer({ dest: path.join(__dirname, '../../uploads/tmp') })

// Parse CSV line handling quoted fields with commas and newlines
function parseCSV(text: string): string[][] {
  const lines: string[][] = []
  let cur = '', inQuote = false, row: string[] = []

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (ch === '"') {
      if (inQuote && text[i + 1] === '"') { cur += '"'; i++ }
      else inQuote = !inQuote
    } else if (ch === ',' && !inQuote) {
      row.push(cur.trim()); cur = ''
    } else if ((ch === '\n' || ch === '\r') && !inQuote) {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(cur.trim()); cur = ''
      if (row.some(c => c)) lines.push(row)
      row = []
    } else {
      cur += ch
    }
  }
  if (cur || row.length) { row.push(cur.trim()); if (row.some(c => c)) lines.push(row) }
  return lines
}

// Clean BOM and invisible chars from product name
function cleanName(s: string): string {
  return s.replace(/^\uFEFF/, '').replace(/^[\u200B\u200C\u200D\uFEFF\s]+/, '').trim()
}

// POST /api/import/products — parse CSV and bulk upsert
router.post('/products', auth, upload.single('file'), async (req: Request, res: Response) => {
  if (!(req as any).file) return res.status(400).json({ error: 'No file uploaded' })

  try {
    const raw = fs.readFileSync((req as any).file.path, 'utf-8')
    fs.unlinkSync((req as any).file.path)

    const rows = parseCSV(raw)
    if (rows.length < 2) return res.status(400).json({ error: 'CSV is empty or invalid' })

    // Header: Product Name,Category,Description,Base Price,Base Unit,Offer Price,Offer Unit,Discount %,Display Quantity,Display Unit,Stock (kg),Featured,Active
    const headers = rows[0].map(h => cleanName(h).toLowerCase().replace(/[^a-z0-9]/g, '_'))
    const dataRows = rows.slice(1)

    // Get or create categories
    const catCache: Record<string, number> = {}
    const getCatId = async (name: string): Promise<number | null> => {
      if (!name) return null
      if (catCache[name]) return catCache[name]
      const { rows: existing } = await query('SELECT id FROM categories WHERE name=$1', [name])
      if (existing.length) { catCache[name] = existing[0].id; return existing[0].id }
      const { rows: created } = await dualWrite(
            'INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name=EXCLUDED.name RETURNING id',
            [name]
          )
      catCache[name] = created[0].id
      return created[0].id
    }

    const results: { inserted: number; updated: number; skipped: number; errors: any[] } = { inserted: 0, updated: 0, skipped: 0, errors: [] }

    for (const row of dataRows) {
      try {
        const get = (key: string): string => {
          const idx = headers.indexOf(key)
          return idx >= 0 ? (row[idx] || '').trim() : ''
        }

        const name = cleanName(get('product_name'))
        if (!name) { results.skipped++; continue }

        const categoryName = get('category')
        const description = get('description')
        const sourcedFrom = get('sourced_from') || null
        const basePrice = parseFloat(get('base_price')) || 0
        const baseUnit = get('base_unit') || 'kg'
        const offerPrice = parseFloat(get('offer_price')) || null
        const offerUnit = get('offer_unit') || baseUnit
        const displayQty = parseFloat(get('display_quantity')) || null
        const displayUnit = get('display_unit') || baseUnit
        const stockKg = parseFloat(get('stock__kg_')) || parseFloat(get('stock_kg')) || 0
        const featured = get('featured').toLowerCase() === 'yes'
        const isActive = get('active').toLowerCase() !== 'no'

        // Calculate price — user gives base + offer, we store both
        // price = offer price (what customer pays), base_price_value = base price
        const price = offerPrice || basePrice

        const categoryId = await getCatId(categoryName)

        // Check if product exists
        const { rows: existing } = await query('SELECT id FROM products WHERE LOWER(name)=LOWER($1)', [name])

        if (existing.length) {
          // Update
          await dualWrite(`
            UPDATE products SET
              description=$1, category_id=$2,
              price=$3, base_price_value=$4, base_price_unit=$5,
              offer_price=$6, offer_unit=$7,
              display_quantity=$8, display_unit=$9,
              stock_kg=$10, featured=$11, is_active=$12,
              sourced_from=$13,
              updated_at=NOW()
            WHERE id=$14`,
            [description, categoryId, price, basePrice, baseUnit,
             offerPrice, offerUnit, displayQty, displayUnit,
             stockKg, featured, isActive, sourcedFrom, existing[0].id]
          )
          await ensureProductCode(existing[0].id, categoryId)
          results.updated++
          // Auto-create/update SKU for POS
          const skuCode = name.toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 15)
          const skuPrice = offerPrice || basePrice
          const skuWeight = displayQty || 1
          const skuUnit = displayUnit || baseUnit || 'kg'
          const { rows: existingSku } = await query('SELECT id FROM skus WHERE product_id=$1 LIMIT 1', [existing[0].id])
          if (existingSku.length) {
            await dualWrite('UPDATE skus SET price=$1, weight_kg=$2, unit=$3, stock_units=$4 WHERE id=$5',
              [skuPrice, skuWeight, skuUnit, Math.round(stockKg * 10), existingSku[0].id])
          } else {
            await dualWrite('INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, stock_units, is_active) VALUES ($1,$2,$3,$4,$5,$6,true) ON CONFLICT (sku_code) DO NOTHING',
              [existing[0].id, skuCode + '_' + existing[0].id, skuWeight, skuUnit, skuPrice, Math.round(stockKg * 10)])
          }
        } else {
          // Insert
          await dualWrite(`
            INSERT INTO products
              (name, description, category_id, price, base_price_value, base_price_unit,
               offer_price, offer_unit, display_quantity, display_unit,
               stock_kg, featured, is_active, sourced_from)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
            [name, description, categoryId, price, basePrice, baseUnit,
             offerPrice, offerUnit, displayQty, displayUnit,
             stockKg, featured, isActive, sourcedFrom]
          )
          results.inserted++
          // Auto-create SKU for POS
          const { rows: newProd } = await query('SELECT id FROM products WHERE LOWER(name)=LOWER($1)', [name])
          if (newProd.length) {
            await ensureProductCode(newProd[0].id, categoryId)
            const skuCode = name.toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 15)
            const skuPrice = offerPrice || basePrice
            const skuWeight = displayQty || 1
            const skuUnit = displayUnit || baseUnit || 'kg'
            await dualWrite('INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, stock_units, is_active) VALUES ($1,$2,$3,$4,$5,$6,true) ON CONFLICT (sku_code) DO NOTHING',
              [newProd[0].id, skuCode + '_' + newProd[0].id, skuWeight, skuUnit, skuPrice, Math.round(stockKg * 10)])
          }
        }
      } catch (rowErr: any) {
        results.errors.push({ row: row[0], error: rowErr.message })
      }
    }

    res.json({ ok: true, ...results, total: dataRows.length })
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

// GET /api/import/template — download blank CSV template
router.get('/template', auth, (req: Request, res: Response) => {
  const header = 'Product Name,Category,Description,Sourced From,Base Price,Base Unit,Offer Price,Offer Unit,Discount %,Display Quantity,Display Unit,Stock (kg),Featured,Active'
  const example = 'Tomato,Vegetables & Greens,Fresh organic tomatoes,Ooty,80.00,kg,65.00,kg,18.75,0.500,kg,100.00,No,Yes'
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename="products_template.csv"')
  res.send(header + '\n' + example + '\n')
})


// GET /api/import/export — download all products as CSV for editing
router.get('/export', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(`
      SELECT p.name, c.name AS category, p.description,
        p.sourced_from,
        p.base_price_value AS base_price, p.base_price_unit AS base_unit,
        COALESCE(p.offer_price, p.base_price_value) AS offer_price,
        p.base_price_unit AS offer_unit,
        COALESCE(p.discount_percentage, 0) AS discount_pct,
        p.display_quantity, p.display_unit,
        p.stock_kg,
        CASE WHEN p.featured THEN 'Yes' ELSE 'No' END AS featured,
        CASE WHEN p.is_active THEN 'Yes' ELSE 'No' END AS active
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      ORDER BY c.name, p.name
    `)
    const header = 'Product Name,Category,Description,Sourced From,Base Price,Base Unit,Offer Price,Offer Unit,Discount %,Display Quantity,Display Unit,Stock (kg),Featured,Active'
    const csvRows = rows.map((r: any) => {
      const esc = (v: any) => {
        const s = String(v == null ? '' : v)
        return s.includes(',') || s.includes('"') || s.includes('\n') ? '"' + s.replace(/"/g, '""') + '"' : s
      }
      return [r.name, r.category, r.description, r.sourced_from || '',
        r.base_price, r.base_unit, r.offer_price, r.offer_unit, r.discount_pct,
        r.display_quantity, r.display_unit, r.stock_kg, r.featured, r.active].map(esc).join(',')
    })
    res.setHeader('Content-Type', 'text/csv; charset=utf-8')
    res.setHeader('Content-Disposition', 'attachment; filename="products_export.csv"')
    res.send('\uFEFF' + header + '\n' + csvRows.join('\n'))
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
