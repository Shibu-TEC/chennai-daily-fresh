import { local, neon } from '../db'

interface SyncTableSchema {
  select: string
  selectAll: string
  upsert: string
  cols: string[]
}

// Pre-built static SQL statements — zero runtime string building
const SYNC_QUERIES: Record<string, SyncTableSchema> = {
  categories: {
    select: 'SELECT * FROM "categories" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "categories"',
    upsert: 'INSERT INTO "categories" ("id","name","image","display_order","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6) ON CONFLICT (id) DO UPDATE SET "name"=$2,"image"=$3,"display_order"=$4,"created_at"=$5,"updated_at"=$6',
    cols: ['id','name','image','display_order','created_at','updated_at'],
  },
  products: {
    select: 'SELECT * FROM "products" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "products"',
    upsert: 'INSERT INTO "products" ("id","name","name_tamil","description","base_price","base_price_value","offer_price","offer_price_value","unit","stock","image_url","category_id","is_active","is_featured","display_order","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17) ON CONFLICT (id) DO UPDATE SET "name"=$2,"name_tamil"=$3,"description"=$4,"base_price"=$5,"base_price_value"=$6,"offer_price"=$7,"offer_price_value"=$8,"unit"=$9,"stock"=$10,"image_url"=$11,"category_id"=$12,"is_active"=$13,"is_featured"=$14,"display_order"=$15,"created_at"=$16,"updated_at"=$17',
    cols: ['id','name','name_tamil','description','base_price','base_price_value','offer_price','offer_price_value','unit','stock','image_url','category_id','is_active','is_featured','display_order','created_at','updated_at'],
  },
  users: {
    select: 'SELECT * FROM "users" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "users"',
    upsert: 'INSERT INTO "users" ("id","username","email","password_hash","first_name","last_name","phone","role","is_active","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) ON CONFLICT (id) DO UPDATE SET "username"=$2,"email"=$3,"password_hash"=$4,"first_name"=$5,"last_name"=$6,"phone"=$7,"role"=$8,"is_active"=$9,"created_at"=$10,"updated_at"=$11',
    cols: ['id','username','email','password_hash','first_name','last_name','phone','role','is_active','created_at','updated_at'],
  },
  orders: {
    select: 'SELECT * FROM "orders" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "orders"',
    upsert: 'INSERT INTO "orders" ("id","order_number","customer_id","status","total_amount","delivery_date","delivery_slot","payment_method","payment_status","notes","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT (id) DO UPDATE SET "order_number"=$2,"customer_id"=$3,"status"=$4,"total_amount"=$5,"delivery_date"=$6,"delivery_slot"=$7,"payment_method"=$8,"payment_status"=$9,"notes"=$10,"created_at"=$11,"updated_at"=$12',
    cols: ['id','order_number','customer_id','status','total_amount','delivery_date','delivery_slot','payment_method','payment_status','notes','created_at','updated_at'],
  },
  order_items: {
    select: 'SELECT * FROM "order_items" WHERE created_at >= $1',
    selectAll: 'SELECT * FROM "order_items"',
    upsert: 'INSERT INTO "order_items" ("id","order_id","product_id","name","qty","price","unit","created_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO UPDATE SET "order_id"=$2,"product_id"=$3,"name"=$4,"qty"=$5,"price"=$6,"unit"=$7,"created_at"=$8',
    cols: ['id','order_id','product_id','name','qty','price','unit','created_at'],
  },
  billing_bills: {
    select: 'SELECT * FROM "billing_bills" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "billing_bills"',
    upsert: 'INSERT INTO "billing_bills" ("id","bill_number","customer_id","status","total_amount","payment_method","notes","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (id) DO UPDATE SET "bill_number"=$2,"customer_id"=$3,"status"=$4,"total_amount"=$5,"payment_method"=$6,"notes"=$7,"created_at"=$8,"updated_at"=$9',
    cols: ['id','bill_number','customer_id','status','total_amount','payment_method','notes','created_at','updated_at'],
  },
  billing_bill_items: {
    select: 'SELECT * FROM "billing_bill_items" WHERE created_at >= $1',
    selectAll: 'SELECT * FROM "billing_bill_items"',
    upsert: 'INSERT INTO "billing_bill_items" ("id","bill_id","product_id","name","qty","price","unit","created_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO UPDATE SET "bill_id"=$2,"product_id"=$3,"name"=$4,"qty"=$5,"price"=$6,"unit"=$7,"created_at"=$8',
    cols: ['id','bill_id','product_id','name','qty','price','unit','created_at'],
  },
  subscription_plans: {
    select: 'SELECT * FROM "subscription_plans" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "subscription_plans"',
    upsert: 'INSERT INTO "subscription_plans" ("id","name","description","price","duration_days","is_active","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO UPDATE SET "name"=$2,"description"=$3,"price"=$4,"duration_days"=$5,"is_active"=$6,"created_at"=$7,"updated_at"=$8',
    cols: ['id','name','description','price','duration_days','is_active','created_at','updated_at'],
  },
  customer_subscriptions: {
    select: 'SELECT * FROM "customer_subscriptions" WHERE updated_at >= $1 OR created_at >= $1',
    selectAll: 'SELECT * FROM "customer_subscriptions"',
    upsert: 'INSERT INTO "customer_subscriptions" ("id","customer_id","plan_id","status","start_date","end_date","created_at","updated_at") VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (id) DO UPDATE SET "customer_id"=$2,"plan_id"=$3,"status"=$4,"start_date"=$5,"end_date"=$6,"created_at"=$7,"updated_at"=$8',
    cols: ['id','customer_id','plan_id','status','start_date','end_date','created_at','updated_at'],
  },
}

async function syncTable(tableName: string): Promise<void> {
  if (!neon) return
  const schema = SYNC_QUERIES[tableName]
  if (!schema) return

  const cutoff = new Date(Date.now() - 10 * 60 * 1000).toISOString()
  let rows: any[]
  try {
    const result = await local.query(schema.select, [cutoff])
    rows = result.rows
  } catch {
    const result = await local.query(schema.selectAll)
    rows = result.rows
  }

  if (!rows.length) return

  for (const row of rows) {
    const vals = schema.cols.map((c: string) => row[c] !== undefined ? row[c] : null)
    try {
      await neon.query(schema.upsert, vals)
    } catch (e: any) {
      console.warn('[Neon sync] ' + tableName + ' row ' + row.id + ' failed:', e.message)
    }
  }

  console.log('[Neon sync] ' + tableName + ': synced ' + rows.length + ' rows')
}

async function runSync(): Promise<void> {
  if (!neon) {
    console.log('[Neon sync] No NEON_PG_URL configured — skipping')
    return
  }

  // First-boot: if local DB is empty, pull FROM Neon (one-time seed)
  try {
    const { rows: [{ count }] } = await local.query('SELECT COUNT(*) FROM products')
    if (parseInt(count) === 0) {
      console.log('[Neon sync] Local DB empty — pulling data from Neon cloud...')
      await pullFromNeon()
    }
  } catch (e: any) {
    console.warn('[Neon sync] First-boot check failed:', e.message)
  }

  console.log('[Neon sync] Starting background sync (local → Neon)...')
  for (const tableName of Object.keys(SYNC_QUERIES)) {
    await syncTable(tableName).catch((e: any) => console.warn('[Neon sync] ' + tableName + ' error:', e.message))
  }
  console.log('[Neon sync] Done')
}

// Pull data FROM Neon into local DB (used on first boot when local is empty)
async function pullFromNeon(): Promise<void> {
  if (!neon) return
  const pullOrder = ['categories', 'products', 'users', 'subscription_plans', 'orders', 'order_items']
  for (const tableName of pullOrder) {
    const schema = SYNC_QUERIES[tableName]
    if (!schema) continue
    try {
      const { rows } = await neon.query(schema.selectAll)
      if (!rows.length) continue
      for (const row of rows) {
        const vals = schema.cols.map((c: string) => row[c] !== undefined ? row[c] : null)
        try {
          await local.query(schema.upsert, vals)
        } catch {}
      }
      console.log('[Neon pull] ' + tableName + ': pulled ' + rows.length + ' rows')
    } catch (e: any) {
      console.warn('[Neon pull] ' + tableName + ' failed:', e.message)
    }
  }
  // Reset sequences to avoid ID conflicts
  try {
    for (const t of pullOrder) {
      await local.query(`SELECT setval(pg_get_serial_sequence('${t}', 'id'), COALESCE((SELECT MAX(id) FROM ${t}), 1))`)
    }
  } catch {}
  console.log('[Neon pull] First-boot pull complete!')
}

function startSyncJob(): void {
  runSync()
  setInterval(runSync, 5 * 60 * 1000)
}

export { startSyncJob, runSync }
