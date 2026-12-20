-- Add missing columns to products table (needed by seed data)
ALTER TABLE products ADD COLUMN IF NOT EXISTS price NUMERIC(10,2);
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_price NUMERIC(10,2);
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_unit VARCHAR(20);
ALTER TABLE products ADD COLUMN IF NOT EXISTS sourced_from VARCHAR(200);
ALTER TABLE products ADD COLUMN IF NOT EXISTS delivery_days_needed INT;
