-- ─────────────────────────────────────────────────────────────────────────────
-- Thavaram DB Schema
-- Run on LOCAL PostgreSQL first, then paste same SQL into Neon SQL editor
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  username      VARCHAR(150) UNIQUE NOT NULL,
  email         VARCHAR(254) UNIQUE NOT NULL,
  password      VARCHAR(255) NOT NULL,
  first_name    VARCHAR(150) DEFAULT '',
  last_name     VARCHAR(150) DEFAULT '',
  phone         VARCHAR(20),
  address       TEXT,
  role          VARCHAR(10) DEFAULT 'buyer' CHECK (role IN ('buyer','seller','admin')),
  can_comment   BOOLEAN DEFAULT true,
  is_active     BOOLEAN DEFAULT true,
  is_staff      BOOLEAN DEFAULT false,
  is_superuser  BOOLEAN DEFAULT false,
  is_banned     BOOLEAN DEFAULT false,
  date_joined   TIMESTAMPTZ DEFAULT NOW(),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categories (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) UNIQUE NOT NULL,
  description   TEXT DEFAULT '',
  image_url           TEXT,          -- local path
  image_local_path    TEXT,
  cloudinary_url      TEXT,
  cloudinary_public_id TEXT,
  display_order INT DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id                  SERIAL PRIMARY KEY,
  name                VARCHAR(200) NOT NULL,
  name_tamil          VARCHAR(200),
  description         TEXT DEFAULT '',
  category_id         INT REFERENCES categories(id) ON DELETE SET NULL,
  base_price_value    NUMERIC(10,2) NOT NULL DEFAULT 0,
  base_price_unit     VARCHAR(10) DEFAULT 'kg',
  offer_price_value   NUMERIC(10,2),
  display_price       NUMERIC(10,2),
  display_quantity    NUMERIC(10,3),
  display_unit        VARCHAR(10) DEFAULT 'kg',
  stock_kg            NUMERIC(10,2) DEFAULT 0,
  pos_number          VARCHAR(50) UNIQUE,
  image_url           TEXT,          -- local path e.g. /uploads/products/xxx.jpg
  image_local_path    TEXT,          -- same as image_url (explicit alias)
  cloudinary_url      TEXT,          -- backup URL (populated async)
  cloudinary_public_id TEXT,         -- backup public_id for deletion
  is_active           BOOLEAN DEFAULT true,
  featured            BOOLEAN DEFAULT false,
  discount_percentage NUMERIC(5,2),
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS skus (
  id            SERIAL PRIMARY KEY,
  product_id    INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku_code      VARCHAR(50) UNIQUE NOT NULL,
  weight_kg     NUMERIC(4,2) NOT NULL,
  unit          VARCHAR(10) DEFAULT 'kg',
  price         NUMERIC(10,2) DEFAULT 0,
  offer_price   NUMERIC(10,2),
  stock_units   INT DEFAULT 0,
  is_active     BOOLEAN DEFAULT true,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id                    SERIAL PRIMARY KEY,
  order_number          VARCHAR(50) UNIQUE NOT NULL,
  user_id               INT REFERENCES users(id) ON DELETE CASCADE,
  customer_name         VARCHAR(200) NOT NULL,
  customer_phone        VARCHAR(20) NOT NULL,
  customer_email        VARCHAR(254),
  shipping_address      TEXT NOT NULL,
  subtotal              NUMERIC(10,2) DEFAULT 0,
  promo_code            VARCHAR(50),
  promo_discount        NUMERIC(10,2) DEFAULT 0,
  subscription_discount NUMERIC(10,2) DEFAULT 0,
  total_amount          NUMERIC(10,2) NOT NULL,
  status                VARCHAR(30) DEFAULT 'pending',
  payment_method        VARCHAR(50),
  payment_status        VARCHAR(20) DEFAULT 'pending',
  notes                 TEXT DEFAULT '',
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id  INT NOT NULL REFERENCES products(id),
  sku_id      INT NOT NULL REFERENCES skus(id),
  quantity    INT NOT NULL,
  unit_price  NUMERIC(10,2) NOT NULL,
  subtotal    NUMERIC(10,2) NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS billing_bills (
  id              SERIAL PRIMARY KEY,
  bill_number     VARCHAR(50) UNIQUE NOT NULL,
  customer_name   VARCHAR(255) DEFAULT '',
  customer_phone  VARCHAR(20) NOT NULL,
  customer_email  VARCHAR(254) DEFAULT '',
  subtotal        NUMERIC(10,2) DEFAULT 0,
  tax_percentage  NUMERIC(5,2) DEFAULT 0,
  tax_amount      NUMERIC(10,2) DEFAULT 0,
  discount        NUMERIC(10,2) DEFAULT 0,
  total           NUMERIC(10,2) DEFAULT 0,
  status          VARCHAR(20) DEFAULT 'draft',
  notes           TEXT DEFAULT '',
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS billing_bill_items (
  id          SERIAL PRIMARY KEY,
  bill_id     INT NOT NULL REFERENCES billing_bills(id) ON DELETE CASCADE,
  product_id  INT NOT NULL REFERENCES products(id),
  quantity    NUMERIC(10,2) NOT NULL,
  unit        VARCHAR(20) NOT NULL,
  unit_price  NUMERIC(10,2) NOT NULL,
  total_price NUMERIC(10,2) NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS subscription_plans (
  id                  SERIAL PRIMARY KEY,
  name                VARCHAR(100) NOT NULL,
  duration_months     INT DEFAULT 1,
  price               NUMERIC(10,2) NOT NULL,
  free_delivery       BOOLEAN DEFAULT false,
  discount_percentage INT DEFAULT 0,
  priority_support    BOOLEAN DEFAULT false,
  early_access        BOOLEAN DEFAULT false,
  badge_color         VARCHAR(7) DEFAULT '#FFD700',
  is_active           BOOLEAN DEFAULT true,
  display_order       INT DEFAULT 0,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS customer_subscriptions (
  id               SERIAL PRIMARY KEY,
  customer_id      INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  plan_id          INT NOT NULL REFERENCES subscription_plans(id),
  start_date       TIMESTAMPTZ DEFAULT NOW(),
  end_date         TIMESTAMPTZ NOT NULL,
  status           VARCHAR(20) DEFAULT 'pending',
  amount_paid      NUMERIC(10,2) DEFAULT 0,
  payment_method   VARCHAR(50) DEFAULT '',
  payment_reference VARCHAR(200) DEFAULT '',
  admin_notes      TEXT DEFAULT '',
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── Indexes ───────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- ── Default admin user (password: admin123 — change immediately!) ─────────────
INSERT INTO users (username, email, password, role, first_name)
VALUES (
  'admin',
  'admin@thavaram.local',
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- admin123
  'admin',
  'Admin'
) ON CONFLICT (username) DO NOTHING;

-- ── Promo codes (added to base schema to ensure it always exists) ─────────────
CREATE TABLE IF NOT EXISTS promo_codes (
  id               BIGSERIAL PRIMARY KEY,
  code             VARCHAR(50) UNIQUE NOT NULL,
  discount_type    VARCHAR(20) DEFAULT 'percentage',
  discount_value   NUMERIC(10,2) NOT NULL DEFAULT 0,
  min_order_amount NUMERIC(10,2) DEFAULT 0,
  max_uses         INTEGER,
  used_count       INTEGER DEFAULT 0,
  max_uses_per_user INTEGER DEFAULT 0,
  is_active        BOOLEAN DEFAULT true,
  valid_from       TIMESTAMPTZ DEFAULT NOW(),
  valid_until      TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ── Order promo usage ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS order_promo_usage (
  id         BIGSERIAL PRIMARY KEY,
  user_id    BIGINT REFERENCES users(id) ON DELETE CASCADE,
  promo_code VARCHAR(50) NOT NULL,
  order_id   BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  used_at    TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_opu_user ON order_promo_usage(user_id);
CREATE INDEX IF NOT EXISTS idx_opu_code ON order_promo_usage(promo_code);

-- ── Promotional banners ───────────────────────────────────────────────────────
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
