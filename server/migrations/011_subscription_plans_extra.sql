-- Add missing columns to subscription_plans (needed by seed data)
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS plan_type VARCHAR(50) DEFAULT 'premium';
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS milk_price NUMERIC(10,2);
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS delivery_time VARCHAR(50);
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS subscription_discount NUMERIC(5,2);
ALTER TABLE subscription_plans ADD COLUMN IF NOT EXISTS description TEXT DEFAULT '';
