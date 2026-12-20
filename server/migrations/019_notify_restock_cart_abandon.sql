-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 019: Restock notifications + cart abandonment + birthday fields
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. Restock notification requests ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS restock_notifications (
  id         BIGSERIAL PRIMARY KEY,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  user_id    BIGINT REFERENCES users(id) ON DELETE CASCADE,
  email      VARCHAR(254),
  phone      VARCHAR(20),
  notified   BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_restock_product ON restock_notifications(product_id);

-- ── 2. Abandoned cart table (already created in 017) — add session support ───
ALTER TABLE abandoned_carts ADD COLUMN IF NOT EXISTS total_value NUMERIC(10,2) DEFAULT 0;

-- ── 3. Users birthday field ───────────────────────────────────────────────────
ALTER TABLE users ADD COLUMN IF NOT EXISTS date_of_birth DATE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS anniversary_date DATE;
