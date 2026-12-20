-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 017: New features — reviews, loyalty points, referrals, slots, auto-cancel
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. Product Reviews ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS product_reviews (
  id          BIGSERIAL PRIMARY KEY,
  product_id  BIGINT REFERENCES products(id) ON DELETE CASCADE,
  user_id     BIGINT REFERENCES users(id) ON DELETE CASCADE,
  order_id    BIGINT REFERENCES orders(id) ON DELETE SET NULL,
  rating      INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title       VARCHAR(200) DEFAULT '',
  body        TEXT DEFAULT '',
  is_approved BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, user_id, order_id)
);
CREATE INDEX IF NOT EXISTS idx_reviews_product ON product_reviews(product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user    ON product_reviews(user_id);

-- ── 2. Loyalty Points ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS loyalty_points (
  id          BIGSERIAL PRIMARY KEY,
  user_id     BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  points      INT NOT NULL DEFAULT 0,
  reason      VARCHAR(100) DEFAULT 'order',   -- order, referral, bonus, redeem
  reference   VARCHAR(100),                    -- order_number or promo_code
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_loyalty_user ON loyalty_points(user_id);

-- loyalty balance view
CREATE OR REPLACE VIEW loyalty_balances AS
  SELECT user_id, COALESCE(SUM(points), 0) AS balance
  FROM loyalty_points GROUP BY user_id;

-- ── 3. Referral Codes ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS referral_codes (
  id            BIGSERIAL PRIMARY KEY,
  user_id       BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  code          VARCHAR(20) UNIQUE NOT NULL,
  times_used    INT DEFAULT 0,
  reward_points INT DEFAULT 100,   -- points given to referrer per use
  created_at    TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_referral_user ON referral_codes(user_id);
CREATE INDEX IF NOT EXISTS idx_referral_code ON referral_codes(code);

CREATE TABLE IF NOT EXISTS referral_uses (
  id             BIGSERIAL PRIMARY KEY,
  referral_id    BIGINT REFERENCES referral_codes(id) ON DELETE CASCADE,
  referred_user  BIGINT REFERENCES users(id) ON DELETE CASCADE,
  rewarded       BOOLEAN DEFAULT false,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

-- ── 4. Delivery Slots with Capacity ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS delivery_slots (
  id           BIGSERIAL PRIMARY KEY,
  slot_date    DATE NOT NULL,
  slot_time    VARCHAR(20) DEFAULT 'morning',   -- morning | evening
  max_orders   INT DEFAULT 50,
  booked_count INT DEFAULT 0,
  is_active    BOOLEAN DEFAULT true,
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(slot_date, slot_time)
);
CREATE INDEX IF NOT EXISTS idx_slots_date ON delivery_slots(slot_date);

-- ── 5. Abandoned cart tracking ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS abandoned_carts (
  id           BIGSERIAL PRIMARY KEY,
  user_id      BIGINT REFERENCES users(id) ON DELETE CASCADE,
  cart_data    JSONB NOT NULL DEFAULT '[]',
  reminder_sent BOOLEAN DEFAULT false,
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  created_at   TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- ── 6. Payments table for Razorpay tracking ───────────────────────────────────
CREATE TABLE IF NOT EXISTS payments (
  id              BIGSERIAL PRIMARY KEY,
  order_id        BIGINT REFERENCES orders(id) ON DELETE SET NULL,
  razorpay_order_id   VARCHAR(100),
  razorpay_payment_id VARCHAR(100),
  razorpay_signature  VARCHAR(300),
  amount          NUMERIC(10,2),
  currency        VARCHAR(10) DEFAULT 'INR',
  status          VARCHAR(30) DEFAULT 'pending',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_id);
CREATE INDEX IF NOT EXISTS idx_payments_rzp   ON payments(razorpay_payment_id);

-- ── 7. Add referral_code column to users ──────────────────────────────────────
ALTER TABLE users ADD COLUMN IF NOT EXISTS referred_by VARCHAR(20);
ALTER TABLE users ADD COLUMN IF NOT EXISTS loyalty_points_balance INT DEFAULT 0;

-- ── 8. Add slot_id + auto_cancel_at to orders ────────────────────────────────
ALTER TABLE orders ADD COLUMN IF NOT EXISTS slot_id        BIGINT REFERENCES delivery_slots(id) ON DELETE SET NULL;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS auto_cancel_at TIMESTAMPTZ;

-- ── 9. Add review stats columns to products ───────────────────────────────────
ALTER TABLE products ADD COLUMN IF NOT EXISTS avg_rating   NUMERIC(3,2) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS review_count INT DEFAULT 0;
