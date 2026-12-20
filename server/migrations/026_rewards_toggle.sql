ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS rewards_enabled BOOLEAN DEFAULT true;
