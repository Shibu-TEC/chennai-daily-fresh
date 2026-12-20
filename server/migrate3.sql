-- Package Deals
CREATE TABLE IF NOT EXISTS package_deals (
  id bigserial PRIMARY KEY,
  name varchar(200) NOT NULL,
  description text DEFAULT '',
  image varchar(300),
  base_price numeric(10,2) NOT NULL DEFAULT 0,
  discount_percentage numeric(5,2) DEFAULT 0,
  min_weight_kg numeric(10,2) DEFAULT 0,
  max_weight_kg numeric(10,2),
  free_delivery boolean DEFAULT false,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT NOW()
);

-- Package Deal allowed products (many-to-many)
CREATE TABLE IF NOT EXISTS package_deal_products (
  id bigserial PRIMARY KEY,
  package_id bigint REFERENCES package_deals(id) ON DELETE CASCADE,
  product_id bigint REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE(package_id, product_id)
);

-- Package Purchases
CREATE TABLE IF NOT EXISTS package_purchases (
  id bigserial PRIMARY KEY,
  customer_id bigint REFERENCES users(id) ON DELETE SET NULL,
  package_id bigint REFERENCES package_deals(id) ON DELETE SET NULL,
  status varchar(50) DEFAULT 'pending',
  amount_paid numeric(10,2) DEFAULT 0,
  purchase_date timestamptz DEFAULT NOW(),
  expiry_date timestamptz,
  times_used integer DEFAULT 0,
  max_uses integer
);

CREATE INDEX IF NOT EXISTS idx_package_purchases_customer ON package_purchases(customer_id);
CREATE INDEX IF NOT EXISTS idx_package_purchases_status ON package_purchases(status);
