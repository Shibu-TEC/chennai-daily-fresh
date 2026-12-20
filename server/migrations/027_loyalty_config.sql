ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS points_per_100 INT DEFAULT 1;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS point_value NUMERIC(10,4) DEFAULT 0.10;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS min_redeem_points INT DEFAULT 10;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS referral_referrer_points INT DEFAULT 100;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS referral_new_user_points INT DEFAULT 50;
ALTER TABLE referral_codes ADD COLUMN IF NOT EXISTS reward_points INT DEFAULT 100;
ALTER TABLE users ADD COLUMN IF NOT EXISTS referred_by VARCHAR(50) DEFAULT '';
ALTER TABLE referral_uses ADD COLUMN IF NOT EXISTS referred_user INT;
ALTER TABLE referral_uses DROP CONSTRAINT IF EXISTS referral_uses_referral_id_fkey;
