-- Subscription payment flow: require payment proof before activation
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_proof VARCHAR(500) DEFAULT '';
ALTER TABLE customer_subscriptions ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) DEFAULT 'pending';

-- Milk subscriptions: also require payment/admin approval
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS payment_proof VARCHAR(500) DEFAULT '';
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS payment_status VARCHAR(30) DEFAULT 'pending';
