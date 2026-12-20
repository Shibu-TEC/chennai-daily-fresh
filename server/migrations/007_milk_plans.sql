-- Milk Subscription Plans (admin-managed catalog)
CREATE TABLE IF NOT EXISTS milk_subscription_plans (
  id                  SERIAL PRIMARY KEY,
  name                VARCHAR(150) NOT NULL,           -- "Cow Milk 500ml - Daily"
  description         TEXT DEFAULT '',
  image_url           TEXT DEFAULT '',
  base_price_per_day  NUMERIC(10,2) NOT NULL,          -- ₹25/day retail
  monthly_price       NUMERIC(10,2) NOT NULL,          -- ₹675/month (what subscriber pays)
  discount_percentage INT DEFAULT 0,                   -- 10% off vs daily buying
  duration_months     INT DEFAULT 1,                   -- 1, 3, 6 months
  quantity_options    JSONB DEFAULT '[250, 500, 1000]', -- ml options
  frequency_options   JSONB DEFAULT '["daily","alternate","weekdays","custom"]',
  delivery_times      JSONB DEFAULT '["morning","evening"]',
  is_active           BOOLEAN DEFAULT true,
  display_order       INT DEFAULT 0,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

-- Link milk_subscriptions to a plan (optional, for new subscriptions)
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS plan_id INT REFERENCES milk_subscription_plans(id);
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS monthly_amount NUMERIC(10,2) DEFAULT 0;
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS end_date DATE;
