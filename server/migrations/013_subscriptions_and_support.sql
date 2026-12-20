-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 013: Fix subscription plans schema + support/chat tables
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. subscription_plans — add all missing columns used by store/routes ──────
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS duration_months   INT DEFAULT 1;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS duration_days      INT DEFAULT 30;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS display_order      INT DEFAULT 0;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS free_delivery      BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS priority_support   BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS early_access       BOOLEAN DEFAULT false;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS badge_color        VARCHAR(7) DEFAULT '#FFD700';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS description        TEXT DEFAULT '';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS image_url          TEXT;

-- Sync duration_months from duration_days for any existing plans
UPDATE subscription_plans SET duration_months = GREATEST(1, ROUND(duration_days / 30.0))
  WHERE duration_months IS NULL OR duration_months = 0 OR duration_months = 1 AND duration_days > 30;

-- Seed default plans, one per name, only if that name is missing (re-runs must not add copies)
INSERT INTO subscription_plans (name, price, duration_months, duration_days, discount_percentage, free_delivery, priority_support, early_access, badge_color, display_order, is_active, description)
SELECT v.name, v.price, v.duration_months, v.duration_days, v.discount_percentage, v.free_delivery, v.priority_support, v.early_access, v.badge_color, v.display_order, v.is_active, v.description
FROM (VALUES
  ('Silver', 99,  1, 30,  5, false, false, false, '#C0C0C0', 1, true, '5% off on all orders'),
  ('Gold',   199, 1, 30, 10, true,  false, false, '#FFD700', 2, true, '10% off + free delivery on all orders'),
  ('Platinum',399, 3, 90, 15, true, true,  true,  '#E5E4E2', 3, true, '15% off + free delivery + priority support for 3 months')
) AS v(name, price, duration_months, duration_days, discount_percentage, free_delivery, priority_support, early_access, badge_color, display_order, is_active, description)
WHERE NOT EXISTS (SELECT 1 FROM subscription_plans s WHERE s.name = v.name);

-- ── 2. milk_subscription_plans — ensure table exists ─────────────────────────
CREATE TABLE IF NOT EXISTS milk_subscription_plans (
  id                  SERIAL PRIMARY KEY,
  name                VARCHAR(100) NOT NULL,
  description         TEXT DEFAULT '',
  image_url           TEXT DEFAULT '',
  base_price_per_day  NUMERIC(10,2) NOT NULL DEFAULT 0,
  monthly_price       NUMERIC(10,2) NOT NULL DEFAULT 0,
  discount_percentage NUMERIC(5,2) DEFAULT 0,
  duration_months     INT DEFAULT 1,
  quantity_options    JSONB DEFAULT '[250,500,1000]',
  frequency_options   JSONB DEFAULT '["daily","alternate","weekdays","custom"]',
  delivery_times      JSONB DEFAULT '["morning","evening"]',
  is_active           BOOLEAN DEFAULT true,
  display_order       INT DEFAULT 0,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Seed one default milk plan so the store tab isn't empty
INSERT INTO milk_subscription_plans (name, description, base_price_per_day, monthly_price, discount_percentage, duration_months, display_order, is_active)
SELECT 'Daily Fresh Milk', 'Fresh cow milk delivered to your door every morning', 18, 499, 5, 1, 1, true
WHERE NOT EXISTS (SELECT 1 FROM milk_subscription_plans WHERE name = 'Daily Fresh Milk');

-- ── 3. milk_subscriptions — ensure table and columns exist ───────────────────
CREATE TABLE IF NOT EXISTS milk_subscriptions (
  id               SERIAL PRIMARY KEY,
  customer_id      INT REFERENCES users(id) ON DELETE CASCADE,
  product_id       INT REFERENCES products(id) ON DELETE SET NULL,
  plan_id          INT REFERENCES milk_subscription_plans(id) ON DELETE SET NULL,
  quantity_ml      INT DEFAULT 500,
  frequency        VARCHAR(20) DEFAULT 'daily',
  custom_days      JSONB DEFAULT '[]',
  delivery_address TEXT DEFAULT '',
  delivery_time    VARCHAR(20) DEFAULT 'morning',
  start_date       DATE,
  end_date         DATE,
  status           VARCHAR(20) DEFAULT 'pending',
  price_per_unit   NUMERIC(10,2) DEFAULT 0,
  monthly_amount   NUMERIC(10,2) DEFAULT 0,
  payment_proof    TEXT DEFAULT '',
  payment_status   VARCHAR(30) DEFAULT 'pending',
  pause_from       DATE,
  pause_until      DATE,
  notes            TEXT DEFAULT '',
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS milk_delivery_log (
  id              SERIAL PRIMARY KEY,
  subscription_id INT REFERENCES milk_subscriptions(id) ON DELETE CASCADE,
  customer_id     INT REFERENCES users(id) ON DELETE CASCADE,
  delivery_date   DATE NOT NULL,
  status          VARCHAR(20) DEFAULT 'delivered',
  quantity_ml     INT,
  amount          NUMERIC(10,2),
  delivered_by    VARCHAR(100) DEFAULT '',
  notes           TEXT DEFAULT '',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── 4. support_chat_settings — needed by AdminChatSettings ───────────────────
CREATE TABLE IF NOT EXISTS support_chat_settings (
  id              SERIAL PRIMARY KEY,
  welcome_message TEXT DEFAULT 'Hey! Welcome to Thavaram Support. How can we help you today?',
  auto_replies    JSONB DEFAULT '[]',
  auto_close_hours INT DEFAULT 24,
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. support_chat_messages — ensure image_url column exists ─────────────────
ALTER TABLE support_chat_messages ADD COLUMN IF NOT EXISTS image_url TEXT DEFAULT '';

-- ── 6. customer_subscriptions — ensure duration_months referenced in activate ─
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_reference VARCHAR(200) DEFAULT '';

-- ── 7. delivery_settings — seed a default row if missing ─────────────────────
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM delivery_settings LIMIT 1) THEN
    INSERT INTO delivery_settings (delivery_days, delivery_time_start, delivery_time_end, cutoff_time, cutoff_message)
    VALUES ('2,5', '06:00', '09:00', '20:00', 'Order before 8 PM to get next delivery');
  END IF;
END $$;
