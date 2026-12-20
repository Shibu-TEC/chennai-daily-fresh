-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 016: Improvements — wishlist, stock tracking, tracking links
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. wishlists table (for server-side wishlist in future) ──────────────────
CREATE TABLE IF NOT EXISTS wishlists (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT REFERENCES users(id) ON DELETE CASCADE,
  product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
CREATE INDEX IF NOT EXISTS idx_wishlists_user ON wishlists(user_id);

-- ── 2. stock_movements — audit log for stock changes ─────────────────────────
CREATE TABLE IF NOT EXISTS stock_movements (
  id          BIGSERIAL PRIMARY KEY,
  product_id  BIGINT REFERENCES products(id) ON DELETE CASCADE,
  change_kg   NUMERIC(10,2) NOT NULL,
  reason      VARCHAR(50) DEFAULT 'adjustment',  -- order, cancel, manual, import
  reference   VARCHAR(100),                       -- order_number or 'admin'
  before_kg   NUMERIC(10,2),
  after_kg    NUMERIC(10,2),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_date ON stock_movements(created_at);

-- ── 3. orders — ensure tracking fields exist (already in 012 but be safe) ────
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_link   TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100) DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_date   DATE;

-- ── 4. products — total_sold counter for analytics ───────────────────────────
ALTER TABLE products ADD COLUMN IF NOT EXISTS total_sold BIGINT DEFAULT 0;
