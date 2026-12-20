-- Run this in your local Postgres to add missing columns
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS discount NUMERIC(10,2) DEFAULT 0;
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'cash';
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS notes TEXT DEFAULT '';

-- Also run on Neon (paste in Neon SQL editor)
