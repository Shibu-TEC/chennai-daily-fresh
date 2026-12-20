-- Subscription plan enhancements — image, milk price, delivery time, subscription discount
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS image_url VARCHAR(500) DEFAULT '';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS milk_price NUMERIC(10,2) DEFAULT 0;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS delivery_time VARCHAR(50) DEFAULT 'morning';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS subscription_discount NUMERIC(5,2) DEFAULT 0;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS description TEXT DEFAULT '';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS duration_days INT DEFAULT 30;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS features JSONB DEFAULT '[]';
