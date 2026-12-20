/**
 * Thavaram-APP - DB upgrade migration
 * Adds missing columns to match Django Thavaram-main feature parity
 */
require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL || process.env.NEON_PG_URL, ssl: { rejectUnauthorized: false } });

async function run() {
  const migrations = [
    // promo_codes: add per-user limit and valid_from
    `ALTER TABLE promo_codes ADD COLUMN IF NOT EXISTS max_uses_per_user INT DEFAULT 0`,
    `ALTER TABLE promo_codes ADD COLUMN IF NOT EXISTS valid_from TIMESTAMPTZ DEFAULT NOW()`,

    // orders: add tracking_link and cancellation fields
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_link TEXT`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number TEXT`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancel_reason TEXT`,

    // Create order_promo_usage table for per-user promo tracking
    `CREATE TABLE IF NOT EXISTS order_promo_usage (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      promo_code VARCHAR(50) NOT NULL,
      order_id INTEGER REFERENCES orders(id) ON DELETE SET NULL,
      used_at TIMESTAMPTZ DEFAULT NOW()
    )`,
    `CREATE INDEX IF NOT EXISTS idx_order_promo_usage_user_code ON order_promo_usage(user_id, promo_code)`,
  ];

  for (const sql of migrations) {
    try {
      await pool.query(sql);
      console.log('✅', sql.substring(0, 60) + '...');
    } catch (e) {
      console.error('❌', e.message);
    }
  }
  console.log('\nMigration complete.');
  pool.end();
}

run();
