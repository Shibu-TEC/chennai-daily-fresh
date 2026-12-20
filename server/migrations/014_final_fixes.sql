-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 014: Final fixes — schema gaps, defaults, missing columns
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. milk_subscriptions — make product_id optional (plan_id may be used instead)
ALTER TABLE milk_subscriptions ALTER COLUMN product_id DROP NOT NULL;
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS plan_id        INT REFERENCES milk_subscription_plans(id) ON DELETE SET NULL;
ALTER TABLE milk_subscriptions ADD COLUMN IF NOT EXISTS monthly_amount NUMERIC(10,2) DEFAULT 0;

-- ── 2. site_settings — seed default row if missing ───────────────────────────
INSERT INTO site_settings (site_name, tagline, phone, email, delivery_charge, free_delivery_above)
SELECT 'Thavaram', 'Fresh Organic Produce Delivered', '', '', 40, 500
WHERE NOT EXISTS (SELECT 1 FROM site_settings LIMIT 1);

-- ── 3. payment_settings — seed default row if missing ────────────────────────
INSERT INTO payment_settings (cod_enabled, online_payment_enabled, upi_id)
SELECT true, true, ''
WHERE NOT EXISTS (SELECT 1 FROM payment_settings LIMIT 1);

-- ── 4. seo_settings — seed default row if missing ────────────────────────────
INSERT INTO seo_settings (meta_title, meta_description)
SELECT 'Thavaram Organics', 'Fresh organic produce delivered from Tamil Nadu farms'
WHERE NOT EXISTS (SELECT 1 FROM seo_settings LIMIT 1);

-- ── 5. email_config — seed default row if missing ────────────────────────────
INSERT INTO email_config (email_host, email_port, email_host_user, email_host_password)
SELECT 'smtp.gmail.com', 587, '', ''
WHERE NOT EXISTS (SELECT 1 FROM email_config LIMIT 1);

-- ── 6. whatsapp_config — seed default row if missing ─────────────────────────
INSERT INTO whatsapp_config (is_active) 
SELECT false
WHERE NOT EXISTS (SELECT 1 FROM whatsapp_config LIMIT 1);

-- ── 7. promotional_banners — seed 3 default banners if empty ─────────────────
INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, is_active)
SELECT v.title, v.subtitle, v.button_text, v.link_url, v.background_color, v.is_active FROM (VALUES
  ('Fresh Mangoes',  'Farm-picked, naturally ripened',      'Shop now', '/products/category/1', '#1b5e20', true),
  ('Summer Fruits',  'Cool & refreshing, direct from farm', 'Shop now', '/products/category/1', '#4a148c', true),
  ('Exotic Fruits',  'Rare varieties, chemical free',       'Shop now', '/products/category/1', '#880e4f', true)
) AS v(title, subtitle, button_text, link_url, background_color, is_active)
WHERE NOT EXISTS (SELECT 1 FROM promotional_banners LIMIT 1);

-- ── 8. collections — seed defaults if empty ──────────────────────────────────
INSERT INTO collections (name, slug, subtitle, color_from, color_to, border_color, icon, display_order, is_active) VALUES
  ('Breakfast Hub', 'breakfast-hub', 'Healthy morning meals',  'from-amber-50',  'to-orange-50',  'border-amber-100',  '🥣', 1, true),
  ('No Palm Oil',   'no-palm-oil',   'Clean snacking',         'from-green-50',  'to-emerald-50', 'border-green-100',  '🌿', 2, true),
  ('High Protein',  'high-protein',  'Muscle & health',        'from-blue-50',   'to-indigo-50',  'border-blue-100',   '💪', 3, true),
  ('Raw Honey',     'raw-honey',     'Forest fresh',           'from-yellow-50', 'to-amber-50',   'border-yellow-100', '🍯', 4, true)
ON CONFLICT (slug) DO NOTHING;

-- ── 9. subscription_plans — seed defaults if empty ───────────────────────────
INSERT INTO subscription_plans (name, price, duration_months, duration_days, discount_percentage, free_delivery, priority_support, early_access, badge_color, display_order, is_active, description)
SELECT 'Silver', 99,  1, 30,  5, false, false, false, '#C0C0C0', 1, true, '5% off on all orders'
WHERE NOT EXISTS (SELECT 1 FROM subscription_plans WHERE name='Silver');

INSERT INTO subscription_plans (name, price, duration_months, duration_days, discount_percentage, free_delivery, priority_support, early_access, badge_color, display_order, is_active, description)
SELECT 'Gold', 199, 1, 30, 10, true, false, false, '#FFD700', 2, true, '10% off + free delivery on all orders'
WHERE NOT EXISTS (SELECT 1 FROM subscription_plans WHERE name='Gold');

INSERT INTO subscription_plans (name, price, duration_months, duration_days, discount_percentage, free_delivery, priority_support, early_access, badge_color, display_order, is_active, description)
SELECT 'Platinum', 399, 3, 90, 15, true, true, true, '#E5E4E2', 3, true, '15% off + free delivery + priority support for 3 months'
WHERE NOT EXISTS (SELECT 1 FROM subscription_plans WHERE name='Platinum');
