-- Add offer price columns to products (base_price_value already exists)
ALTER TABLE products ADD COLUMN IF NOT EXISTS price NUMERIC(10,2) DEFAULT 0;
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_price NUMERIC(10,2);
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_unit VARCHAR(20) DEFAULT 'kg';
ALTER TABLE products ADD COLUMN IF NOT EXISTS display_quantity NUMERIC(10,3);
ALTER TABLE products ADD COLUMN IF NOT EXISTS display_unit VARCHAR(20) DEFAULT 'kg';

-- Update price from base_price_value if price is 0
UPDATE products SET price = base_price_value WHERE price = 0 AND base_price_value > 0;

-- Create tmp uploads dir marker
SELECT 1;
