-- Add payment_proof to orders
ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof TEXT DEFAULT '';

-- Add upi_name and payment_qr_code to payment_settings
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS upi_name VARCHAR(100) DEFAULT '';
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS payment_qr_code TEXT DEFAULT '';
