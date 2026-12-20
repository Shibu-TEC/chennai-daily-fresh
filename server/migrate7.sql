-- Package Deals tables
CREATE TABLE IF NOT EXISTS package_deals (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(200) NOT NULL,
  description   TEXT DEFAULT '',
  base_price    NUMERIC(10,2) NOT NULL DEFAULT 0,
  discount_percentage NUMERIC(5,2) DEFAULT 0,
  min_weight_kg NUMERIC(6,2) DEFAULT 0,
  max_weight_kg NUMERIC(6,2),
  free_delivery BOOLEAN DEFAULT true,
  is_active     BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  image         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS package_deal_products (
  id            SERIAL PRIMARY KEY,
  package_id    INT NOT NULL REFERENCES package_deals(id) ON DELETE CASCADE,
  product_id    INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE(package_id, product_id)
);

CREATE TABLE IF NOT EXISTS package_purchases (
  id            SERIAL PRIMARY KEY,
  package_id    INT NOT NULL REFERENCES package_deals(id),
  customer_id   INT NOT NULL REFERENCES users(id),
  total_weight  NUMERIC(6,2) DEFAULT 0,
  total_price   NUMERIC(10,2) DEFAULT 0,
  status        VARCHAR(20) DEFAULT 'pending',
  purchase_date TIMESTAMPTZ DEFAULT NOW(),
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Seed example package deals
INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order) VALUES
  ('Weekly Veggie Box', 'Fresh assorted vegetables for the week. Pick any veggies up to 5kg — we deliver free!', 299, 10, 3, 5, true, 1),
  ('Family Fruit Pack', 'Mixed seasonal fruits for the whole family. Choose up to 8kg of fresh fruits with free delivery.', 499, 15, 5, 8, true, 2),
  ('Organic Staples Bundle', 'Rice, millets, pulses and oils. Stock up your pantry with natural products up to 10kg.', 799, 12, 5, 10, true, 3),
  ('Breakfast Starter Kit', 'Dosa mixes, idli rice, chutneys — everything for healthy traditional breakfasts. Up to 3kg.', 349, 20, 1, 3, true, 4)
ON CONFLICT DO NOTHING;
