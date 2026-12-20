-- Migration 022: Ensure all tables exist that may have been missed
-- Safe to re-run — all use IF NOT EXISTS

-- ── promo_codes ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS promo_codes (
  id              BIGSERIAL PRIMARY KEY,
  code            VARCHAR(50) UNIQUE NOT NULL,
  discount_type   VARCHAR(20) DEFAULT 'percentage',
  discount_value  NUMERIC(10,2) NOT NULL DEFAULT 0,
  min_order_amount NUMERIC(10,2) DEFAULT 0,
  max_uses        INTEGER,
  used_count      INTEGER DEFAULT 0,
  max_uses_per_user INTEGER DEFAULT 0,
  is_active       BOOLEAN DEFAULT true,
  valid_from      TIMESTAMPTZ DEFAULT NOW(),
  valid_until     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── order_promo_usage ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS order_promo_usage (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT REFERENCES users(id) ON DELETE CASCADE,
  promo_code VARCHAR(50) NOT NULL,
  order_id   BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  used_at    TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_order_promo_usage_user ON order_promo_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_order_promo_usage_code ON order_promo_usage(promo_code);

-- ── promotional_banners ───────────────────────────────────────────────────────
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

-- ── offer_strip_banners ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS offer_strip_banners (
  id         BIGSERIAL PRIMARY KEY,
  title      VARCHAR(200) DEFAULT '',
  subtitle   TEXT DEFAULT '',
  link_url   TEXT DEFAULT '',
  image      VARCHAR(300),
  is_active  BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ── billing_bills missing columns ─────────────────────────────────────────────
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'cash';
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS notes          TEXT DEFAULT '';
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS discount       NUMERIC(10,2) DEFAULT 0;

-- ── orders missing columns ────────────────────────────────────────────────────
ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancel_reason    TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancelled_at     TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_link    TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number  VARCHAR(100) DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof    TEXT DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_date    DATE;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS auto_cancel_at   TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS slot_id          BIGINT;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subtotal         NUMERIC(10,2) DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS promo_code       VARCHAR(50) DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS promo_discount   NUMERIC(10,2) DEFAULT 0;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS subscription_discount NUMERIC(10,2) DEFAULT 0;

-- ── products missing columns ──────────────────────────────────────────────────
ALTER TABLE products ADD COLUMN IF NOT EXISTS sourced_from      VARCHAR(200);
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_unit        VARCHAR(20) DEFAULT 'kg';
ALTER TABLE products ADD COLUMN IF NOT EXISTS avg_rating        NUMERIC(3,2) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count      INT DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS total_sold        BIGINT DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS delivery_days_needed INT DEFAULT 0;

-- ── categories missing columns ────────────────────────────────────────────────
ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_tamil  VARCHAR(200);
ALTER TABLE categories ADD COLUMN IF NOT EXISTS is_active   BOOLEAN DEFAULT true;

-- ── users missing columns ─────────────────────────────────────────────────────
ALTER TABLE users ADD COLUMN IF NOT EXISTS referred_by             VARCHAR(20);
ALTER TABLE users ADD COLUMN IF NOT EXISTS loyalty_points_balance  INT DEFAULT 0;
ALTER TABLE users ADD COLUMN IF NOT EXISTS date_of_birth           DATE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS anniversary_date        DATE;

-- ── site_settings missing columns ────────────────────────────────────────────
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS whatsapp_checkout_enabled BOOLEAN DEFAULT true;

-- ── payment_settings missing columns ─────────────────────────────────────────
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS upi_name        VARCHAR(100) DEFAULT '';
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS payment_qr_code TEXT DEFAULT '';

-- ── subscription_plans missing columns ───────────────────────────────────────
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS duration_months   INT DEFAULT 1;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS duration_days      INT DEFAULT 30;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS display_order      INT DEFAULT 0;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS free_delivery      BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS priority_support   BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS early_access       BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS badge_color        VARCHAR(7) DEFAULT '#FFD700';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS description        TEXT DEFAULT '';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS image_url          TEXT;

-- ── customer_subscriptions missing columns ────────────────────────────────────
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_status    VARCHAR(30) DEFAULT 'pending';
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_proof     TEXT DEFAULT '';
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_reference VARCHAR(200) DEFAULT '';

-- ── skus missing column ───────────────────────────────────────────────────────
ALTER TABLE skus ADD COLUMN IF NOT EXISTS unit VARCHAR(10) DEFAULT 'kg';
