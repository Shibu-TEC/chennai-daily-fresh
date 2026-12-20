-- Add payment_status and payment_proof to customer_subscriptions for upgrade flow
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) DEFAULT 'pending';
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_proof TEXT DEFAULT '';

-- Add payment_status and payment_proof to milk_subscriptions
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) DEFAULT 'pending';
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS payment_proof TEXT DEFAULT '';
