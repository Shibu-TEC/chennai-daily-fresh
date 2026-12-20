-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 012: Fix all missing tables and columns
-- Covers: promo_codes columns, order_promo_usage, orders columns,
--         promotional_banners, collections, package_deals schema alignment,
--         product_images column alias, delivery_settings geo columns
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. promo_codes — add missing columns ─────────────────────────────────────
ALTER TABLE promo_codes ADD COLUMN IF NOT EXISTS valid_from      TIMESTAMPTZ DEFAULT NOW();
ALTER TABLE promo_codes ADD COLUMN IF NOT EXISTS max_uses_per_user INTEGER DEFAULT 0;

-- ── 2. order_promo_usage — per-user promo tracking ───────────────────────────
CREATE TABLE IF NOT EXISTS order_promo_usage (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT REFERENCES users(id) ON DELETE CASCADE,
  promo_code VARCHAR(50) NOT NULL,
  order_id   BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  used_at    TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_order_promo_usage_user ON order_promo_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_order_promo_usage_code ON order_promo_usage(promo_code);

-- ── 3. orders — add missing columns ──────────────────────────────────────────
ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancel_reason   TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancelled_at    TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_link   TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100) DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof   TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_date   DATE;

-- ── 4. promotional_banners — ensure exists (migrate2 already has it, but ensure) ─
CREATE TABLE IF NOT EXISTS promotional_banners (
  id               BIGSERIAL PRIMARY KEY,
  title            VARCHAR(200) NOT NULL,
  subtitle         TEXT DEFAULT '',
  button_text      VARCHAR(100) DEFAULT 'Shop Now',
  link_url         TEXT DEFAULT '',
  background_color VARCHAR(20) DEFAULT '#2e7d32',
  image            VARCHAR(300),
  is_active        BOOLEAN DEFAULT true,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offer_strip_banners (
  id         BIGSERIAL PRIMARY KEY,
  title      VARCHAR(200) DEFAULT '',
  subtitle   TEXT DEFAULT '',
  link_url   TEXT DEFAULT '',
  image      VARCHAR(300),
  is_active  BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. collections — ensure exists (migrate6 already has it, but ensure) ─────
CREATE TABLE IF NOT EXISTS collections (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  slug          VARCHAR(100) UNIQUE NOT NULL,
  subtitle      VARCHAR(200) DEFAULT '',
  description   TEXT DEFAULT '',
  color_from    VARCHAR(30) DEFAULT 'from-green-50',
  color_to      VARCHAR(30) DEFAULT 'to-emerald-50',
  border_color  VARCHAR(30) DEFAULT 'border-green-100',
  icon          VARCHAR(10) DEFAULT '🍽️',
  display_order INT DEFAULT 0,
  is_active     BOOLEAN DEFAULT true,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS collection_products (
  id            SERIAL PRIMARY KEY,
  collection_id INT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
  product_id    INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  display_order INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(collection_id, product_id)
);

CREATE INDEX IF NOT EXISTS idx_collection_products_coll ON collection_products(collection_id);
CREATE INDEX IF NOT EXISTS idx_collection_products_prod ON collection_products(product_id);

-- Seed default collections if empty
INSERT INTO collections (name, slug, subtitle, color_from, color_to, border_color, icon, display_order) VALUES
  ('Breakfast Hub',  'breakfast-hub', 'Healthy morning meals',  'from-amber-50',  'to-orange-50',  'border-amber-100',  '🥣', 1),
  ('No Palm Oil',    'no-palm-oil',   'Clean snacking',         'from-green-50',  'to-emerald-50', 'border-green-100',  '🌿', 2),
  ('High Protein',   'high-protein',  'Muscle & health',        'from-blue-50',   'to-indigo-50',  'border-blue-100',   '💪', 3),
  ('Raw Honey',      'raw-honey',     'Forest fresh',           'from-yellow-50', 'to-amber-50',   'border-yellow-100', '🍯', 4)
ON CONFLICT (slug) DO NOTHING;

-- ── 6. package_deals — ensure bigint version (reconcile migrate3 vs migrate7) ─
CREATE TABLE IF NOT EXISTS package_deals (
  id                  BIGSERIAL PRIMARY KEY,
  name                VARCHAR(200) NOT NULL,
  description         TEXT DEFAULT '',
  image               TEXT,
  base_price          NUMERIC(10,2) NOT NULL DEFAULT 0,
  discount_percentage NUMERIC(5,2) DEFAULT 0,
  min_weight_kg       NUMERIC(10,2) DEFAULT 0,
  max_weight_kg       NUMERIC(10,2),
  free_delivery       BOOLEAN DEFAULT false,
  is_active           BOOLEAN DEFAULT true,
  display_order       INTEGER DEFAULT 0,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS package_deal_products (
  id         BIGSERIAL PRIMARY KEY,
  package_id BIGINT NOT NULL REFERENCES package_deals(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE(package_id, product_id)
);

CREATE TABLE IF NOT EXISTS package_purchases (
  id            BIGSERIAL PRIMARY KEY,
  customer_id   BIGINT REFERENCES users(id) ON DELETE SET NULL,
  package_id    BIGINT REFERENCES package_deals(id) ON DELETE SET NULL,
  status        VARCHAR(50) DEFAULT 'pending',
  amount_paid   NUMERIC(10,2) DEFAULT 0,
  purchase_date TIMESTAMPTZ DEFAULT NOW(),
  expiry_date   TIMESTAMPTZ,
  times_used    INTEGER DEFAULT 0,
  max_uses      INTEGER,
  total_weight  NUMERIC(6,2) DEFAULT 0,
  total_price   NUMERIC(10,2) DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_package_purchases_customer ON package_purchases(customer_id);
CREATE INDEX IF NOT EXISTS idx_package_purchases_status   ON package_purchases(status);

-- ── 7. product_images — add "image" column alias for posAndBilling compatibility ─
ALTER TABLE product_images ADD COLUMN IF NOT EXISTS image TEXT
  GENERATED ALWAYS AS (image_url) STORED;

-- ── 8. delivery_settings — add geo + range columns ───────────────────────────
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lat           NUMERIC(10,7) DEFAULT 13.0827;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lng           NUMERIC(10,7) DEFAULT 80.2707;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS max_delivery_km     NUMERIC(5,2) DEFAULT 5;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS out_of_range_message TEXT DEFAULT '';

-- ── 9. billing_bills — ensure payment_method column exists (used in POS) ─────
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'cash';

-- ── 10. categories — add name_tamil column ───────────────────────────────────
ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_tamil VARCHAR(200);
