import express from 'express'
import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import path from 'path'
import fs from 'fs'
import multer from 'multer'
import { fetchAllTables, restoreTables, restoreUploads, readDatabaseFromZip } from '../services/backupService'
// eslint-disable-next-line @typescript-eslint/no-var-requires
const AdmZip = require('adm-zip')

// File-name stamp in India time, e.g. 2026-12-26_14-05-09
function istStamp(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date())
  const p = (t: string) => parts.find((x) => x.type === t)?.value ?? '00'
  return `${p('year')}-${p('month')}-${p('day')}_${p('hour')}-${p('minute')}-${p('second')}`
}

// Backup ZIPs are read in memory; up to 1 GB
const backupUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 * 1024 * 1024 } })
// eslint-disable-next-line @typescript-eslint/no-var-requires
const archiverLib = require('archiver')
const archiver: typeof archiverLib = archiverLib.default || archiverLib

const router = Router()

const UPLOADS_DIR = path.join(__dirname, '../../uploads')

// Whitelist of allowed table names (prevents SQL injection via string concatenation)
const ALLOWED_TABLES = [
  'users', 'categories', 'products', 'skus', 'orders', 'order_items',
  'billing_bills', 'billing_bill_items', 'collections', 'collection_products',
  'site_settings', 'subscription_plans', 'customer_subscriptions'
]

function isAllowedTable(name: string): boolean {
  return ALLOWED_TABLES.includes(name)
}

// GET /api/backup/download — Download full backup as ZIP (JSON data + images)
router.get('/download', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })

    // Every table in the database, same as the hourly backup
    const data: any = await fetchAllTables()

    // Create ZIP
    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', 'attachment; filename=chennaidailyfresh_backup_' + istStamp() + '.zip')

    const archive = archiver('zip', { zlib: { level: 5 } })
    archive.on('error', (err: any) => { throw err })
    archive.pipe(res)

    // Add JSON data
    archive.append(JSON.stringify(data, null, 2), { name: 'data/database.json' })

    // Add individual table JSONs for easier restore
    for (const [table, rows] of Object.entries(data)) {
      if ((rows as any[]).length > 0) {
        archive.append(JSON.stringify(rows, null, 2), { name: `data/tables/${table}.json` })
      }
    }

    // Add uploads folder (images)
    if (fs.existsSync(UPLOADS_DIR)) {
      archive.directory(UPLOADS_DIR, 'uploads')
    }

    // Add metadata
    const meta = {
      created_at: new Date().toISOString(),
      version: '1.0',
      tables: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, (v as any[]).length])),
      total_records: Object.values(data).reduce((s: number, r: any) => s + r.length, 0),
    }
    archive.append(JSON.stringify(meta, null, 2), { name: 'backup_meta.json' })

    await archive.finalize()
  } catch (e: any) {
    if (!res.headersSent) res.status(500).json({ error: e.message })
  }
})

// GET /api/backup/data-only — Download just the JSON data (no images, smaller)
router.get('/data-only', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })

    // Every table in the database, same as the hourly backup
    const data: any = await fetchAllTables()

    const backup = {
      meta: {
        created_at: new Date().toISOString(),
        version: '1.0',
        tables: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, (v as any[]).length])),
      },
      data
    }

    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Content-Disposition', 'attachment; filename=chennaidailyfresh_data_' + istStamp() + '.json')
    res.json(backup)
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/backup/restore — Restore from JSON backup
// Pre-defined column schemas per table — no dynamic SQL construction
const TABLE_RESTORE_SCHEMAS: any = {
  categories: { cols: ['id','name','image','display_order','created_at','updated_at'], conflict: 'ON CONFLICT (name) DO NOTHING' },
  products: { cols: ['id','name','name_tamil','description','base_price','base_price_value','offer_price','offer_price_value','unit','stock','image_url','category_id','is_active','is_featured','display_order','created_at','updated_at'], conflict: 'ON CONFLICT (id) DO NOTHING' },
  skus: { cols: ['id','product_id','sku_code','weight_kg','unit','price','stock_units','is_active','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  collections: { cols: ['id','name','slug','description','image','is_active','display_order','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  collection_products: { cols: ['id','collection_id','product_id','display_order'], conflict: 'ON CONFLICT DO NOTHING' },
  users: { cols: ['id','username','email','password_hash','first_name','last_name','phone','role','is_active','created_at','updated_at'], conflict: 'ON CONFLICT (username) DO NOTHING' },
  orders: { cols: ['id','order_number','customer_id','status','total_amount','delivery_date','delivery_slot','payment_method','payment_status','notes','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  order_items: { cols: ['id','order_id','product_id','sku_id','name','qty','price','unit','created_at'], conflict: 'ON CONFLICT DO NOTHING' },
  billing_bills: { cols: ['id','bill_number','customer_id','status','total_amount','payment_method','notes','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  billing_bill_items: { cols: ['id','bill_id','product_id','name','qty','price','unit','created_at'], conflict: 'ON CONFLICT DO NOTHING' },
  subscription_plans: { cols: ['id','name','description','price','duration_days','is_active','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  customer_subscriptions: { cols: ['id','customer_id','plan_id','status','start_date','end_date','created_at','updated_at'], conflict: 'ON CONFLICT DO NOTHING' },
  site_settings: { cols: ['id','site_name','tagline','phone','email','address','whatsapp','facebook_url','instagram_url','delivery_charge','free_delivery_above','gst_percentage','maintenance_mode','rewards_enabled','vip_plans_enabled','whatsapp_checkout_enabled'], conflict: 'ON CONFLICT (id) DO NOTHING' },
}

// Pre-build static SQL for each table
const TABLE_RESTORE_SQL: any = {}
for (const [tbl, schema] of Object.entries(TABLE_RESTORE_SCHEMAS)) {
  const quotedCols = (schema as any).cols.map((c: string) => '"' + c + '"').join(',')
  const placeholders = (schema as any).cols.map((_: string, i: number) => '$' + (i + 1)).join(',')
  TABLE_RESTORE_SQL[tbl] = 'INSERT INTO "' + tbl + '" (' + quotedCols + ') VALUES (' + placeholders + ') ' + (schema as any).conflict
}

router.post('/restore', express.json({ limit: '50mb' }), auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })

    const { data } = req.body
    if (!data) return res.status(400).json({ error: 'No data provided. Upload the JSON backup file.' })

    // Every table in the backup, not just a fixed list
    const out = await restoreTables(data)
    res.json({ ok: true, message: 'Restore completed', ...out })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/backup/restore-zip — Restore a full backup ZIP: all tables AND all pictures (uploads/)
router.post('/restore-zip', auth, backupUpload.single('file'), async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    if (!req.file) return res.status(400).json({ error: 'Upload the backup .zip file.' })

    const zip = new AdmZip(req.file.buffer)
    const data = readDatabaseFromZip(zip)
    if (!data) return res.status(400).json({ error: 'This ZIP has no database.json. Use a backup ZIP from this site.' })

    const tables = await restoreTables(data)
    const images = restoreUploads(zip)
    res.json({ ok: true, message: 'Restore completed', images_restored: images, ...tables })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
