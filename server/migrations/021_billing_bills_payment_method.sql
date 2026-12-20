-- Migration 021: Ensure billing_bills has all required columns for POS
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'cash';
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS notes         TEXT DEFAULT '';
ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS discount      NUMERIC(10,2) DEFAULT 0;
