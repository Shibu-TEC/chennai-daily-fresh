-- Milk Subscriptions & Delivery Log
CREATE TABLE IF NOT EXISTS milk_subscriptions (
  id                SERIAL PRIMARY KEY,
  customer_id       INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id        INT NOT NULL REFERENCES products(id),
  quantity_ml       INT NOT NULL DEFAULT 500,
  frequency         VARCHAR(20) NOT NULL DEFAULT 'daily',  -- daily, alternate, weekdays, custom
  custom_days       JSONB DEFAULT '[]',  -- e.g. ["mon","wed","fri"]
  delivery_address  TEXT NOT NULL DEFAULT '',
  delivery_time     VARCHAR(20) DEFAULT 'morning',  -- morning, evening
  start_date        DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date          DATE,
  status            VARCHAR(20) DEFAULT 'active',  -- active, paused, cancelled, expired
  pause_from        DATE,
  pause_until       DATE,
  price_per_unit    NUMERIC(10,2) NOT NULL DEFAULT 0,
  notes             TEXT DEFAULT '',
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS milk_delivery_log (
  id                  SERIAL PRIMARY KEY,
  subscription_id     INT NOT NULL REFERENCES milk_subscriptions(id) ON DELETE CASCADE,
  customer_id         INT NOT NULL REFERENCES users(id),
  delivery_date       DATE NOT NULL,
  status              VARCHAR(20) DEFAULT 'delivered',  -- delivered, skipped, cancelled, pending
  quantity_ml         INT NOT NULL,
  amount              NUMERIC(10,2) DEFAULT 0,
  delivered_by        VARCHAR(100) DEFAULT '',
  notes               TEXT DEFAULT '',
  created_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_milk_sub_customer ON milk_subscriptions(customer_id);
CREATE INDEX IF NOT EXISTS idx_milk_sub_status ON milk_subscriptions(status);
CREATE INDEX IF NOT EXISTS idx_milk_delivery_date ON milk_delivery_log(delivery_date);
CREATE INDEX IF NOT EXISTS idx_milk_delivery_sub ON milk_delivery_log(subscription_id);
