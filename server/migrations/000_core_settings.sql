-- Core settings tables and columns that the app needs on a fresh database.
-- Every statement is idempotent, so this is safe on the live database too.

CREATE TABLE IF NOT EXISTS site_settings (
  id bigserial PRIMARY KEY,
  site_name varchar(100) DEFAULT 'Chennai Daily Fresh',
  tagline text DEFAULT '',
  phone varchar(20) DEFAULT '',
  email varchar(100) DEFAULT '',
  address text DEFAULT '',
  whatsapp varchar(20) DEFAULT '',
  facebook_url text DEFAULT '',
  instagram_url text DEFAULT '',
  delivery_charge numeric(10,2) DEFAULT 0,
  free_delivery_above numeric(10,2) DEFAULT 0,
  gst_percentage numeric(5,2) DEFAULT 0,
  maintenance_mode boolean DEFAULT false
);

CREATE TABLE IF NOT EXISTS seo_settings (
  id bigserial PRIMARY KEY,
  meta_title varchar(200) DEFAULT '',
  meta_description text DEFAULT '',
  meta_keywords text DEFAULT '',
  og_title varchar(200) DEFAULT '',
  og_description text DEFAULT '',
  google_analytics_id varchar(50) DEFAULT '',
  google_search_console varchar(200) DEFAULT ''
);

CREATE TABLE IF NOT EXISTS legal_pages (
  id bigserial PRIMARY KEY,
  title varchar(200) NOT NULL,
  slug varchar(100) UNIQUE NOT NULL,
  content text DEFAULT '',
  meta_description text DEFAULT '',
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT NOW(),
  updated_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS email_config (
  id bigserial PRIMARY KEY,
  email_host varchar(100) DEFAULT '',
  email_port integer DEFAULT 587,
  email_host_user varchar(100) DEFAULT '',
  email_host_password varchar(200) DEFAULT '',
  email_use_tls boolean DEFAULT true,
  default_from_email varchar(200) DEFAULT '',
  email_subject_prefix varchar(50) DEFAULT '[Chennai Daily Fresh] ',
  order_confirmation_enabled boolean DEFAULT true,
  shipping_notification_enabled boolean DEFAULT true,
  delivery_notification_enabled boolean DEFAULT true,
  welcome_email_enabled boolean DEFAULT true
);

ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS rewards_enabled BOOLEAN DEFAULT true;
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS vip_plans_enabled BOOLEAN DEFAULT true;

ALTER TABLE categories ADD COLUMN IF NOT EXISTS pos_key VARCHAR(10);

INSERT INTO site_settings (site_name, delivery_charge, free_delivery_above)
SELECT 'Chennai Daily Fresh', 40, 500
WHERE NOT EXISTS (SELECT 1 FROM site_settings);

