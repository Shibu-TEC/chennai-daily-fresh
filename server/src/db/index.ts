import { Pool, QueryResult } from 'pg'
import path from 'path'
import fs from 'fs'
import dotenv from 'dotenv'

dotenv.config()

// ── Embedded PGlite fallback (used automatically when LOCAL_PG_URL is not set) ─
let pgliteInstance: any = null
let pgliteReady: Promise<any> | null = null

async function getPglite() {
  if (pgliteInstance) return pgliteInstance
  if (!pgliteReady) {
    pgliteReady = (async () => {
      const { PGlite } = await import('@electric-sql/pglite')
      const dataDir = path.resolve(__dirname, '../../data/village_meat_db')
      fs.mkdirSync(dataDir, { recursive: true })
      const db = new PGlite(dataDir)
      await db.waitReady
      pgliteInstance = db
      console.log(`[DB] Embedded PostgreSQL (PGlite) ready at ${dataDir}`)
      return db
    })()
  }
  return pgliteReady
}

const useExternalPg = Boolean(process.env.LOCAL_PG_URL && process.env.USE_EMBEDDED_PG !== 'true')

// ── Local PostgreSQL pool (used when LOCAL_PG_URL is configured) ──────────────
const externalPool = useExternalPg
  ? new Pool({
      connectionString: process.env.LOCAL_PG_URL,
      ssl: process.env.LOCAL_PG_URL?.includes('neon.tech') ? { rejectUnauthorized: false } : false,
    })
  : null

// ── Unified local adapter with pg-compatible .query() interface ───────────────
const local = {
  async query(sql: string, params: any[] = []): Promise<QueryResult> {
    if (externalPool) {
      return externalPool.query(sql, params)
    }
    const db = await getPglite()
    const res = await db.query(sql, params)
    return {
      rows: res.rows || [],
      rowCount: res.affectedRows ?? (res.rows ? res.rows.length : 0),
      fields: res.fields || [],
      command: '',
      oid: 0,
    } as QueryResult
  },
  async exec(sql: string): Promise<void> {
    if (externalPool) {
      await externalPool.query(sql)
      return
    }
    const db = await getPglite()
    await db.exec(sql)
  },
}

// ── Neon pool (cloud sync — used async, never blocks a request) ───────────────
let neon: Pool | null = null
if (process.env.NEON_PG_URL) {
  neon = new Pool({
    connectionString: process.env.NEON_PG_URL,
    ssl: { rejectUnauthorized: false },
    max: 3,
    idleTimeoutMillis: 10000,
    connectionTimeoutMillis: 5000,
  })
}

/**
 * query(sql, params)
 * Reads and writes always go to local first.
 */
async function query(sql: string, params: any[] = []): Promise<QueryResult> {
  return local.query(sql, params)
}

/**
 * dualWrite(sql, params)
 * Use this for INSERT / UPDATE / DELETE.
 * Writes local synchronously, then queues Neon write in background.
 */
async function dualWrite(sql: string, params: any[] = []): Promise<QueryResult> {
  const result = await local.query(sql, params)

  if (neon) {
    neon.query(sql, params).catch((err: any) => {
      console.warn('[Neon sync failed]', err.message, '| SQL:', sql.slice(0, 80))
    })
  }

  return result
}

async function syncToNeon(sql: string, params: any[] = []): Promise<QueryResult | null> {
  if (!neon) return null
  return neon.query(sql, params)
}

export { query, dualWrite, syncToNeon, local, neon }
