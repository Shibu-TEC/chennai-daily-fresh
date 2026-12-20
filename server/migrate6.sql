-- Community Collections (Breakfast Hub, No Palm Oil, High Protein, Raw Honey, etc.)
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

-- Seed default collections
INSERT INTO collections (name, slug, subtitle, color_from, color_to, border_color, icon, display_order) VALUES
  ('Breakfast Hub', 'breakfast-hub', 'Healthy morning meals', 'from-amber-50', 'to-orange-50', 'border-amber-100', '🥣', 1),
  ('No Palm Oil', 'no-palm-oil', 'Clean snacking', 'from-green-50', 'to-emerald-50', 'border-green-100', '🌿', 2),
  ('High Protein', 'high-protein', 'Muscle & health', 'from-blue-50', 'to-indigo-50', 'border-blue-100', '💪', 3),
  ('Raw Honey', 'raw-honey', 'Forest fresh', 'from-yellow-50', 'to-amber-50', 'border-yellow-100', '🍯', 4)
ON CONFLICT (slug) DO NOTHING;
