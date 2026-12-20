-- Promo codes
CREATE TABLE IF NOT EXISTS promo_codes (
  id bigserial PRIMARY KEY,
  code varchar(50) UNIQUE NOT NULL,
  discount_type varchar(20) DEFAULT 'percentage',
  discount_value numeric(10,2) NOT NULL,
  min_order_amount numeric(10,2) DEFAULT 0,
  max_uses integer,
  used_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  valid_until timestamptz,
  created_at timestamptz DEFAULT NOW()
);

-- Site settings
CREATE TABLE IF NOT EXISTS site_settings (
  id bigserial PRIMARY KEY,
  site_name varchar(100) DEFAULT 'Thavaram',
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

-- SEO settings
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

-- Payment settings
CREATE TABLE IF NOT EXISTS payment_settings (
  id bigserial PRIMARY KEY,
  razorpay_key_id varchar(100) DEFAULT '',
  razorpay_key_secret varchar(100) DEFAULT '',
  cod_enabled boolean DEFAULT true,
  online_payment_enabled boolean DEFAULT true,
  upi_id varchar(100) DEFAULT '',
  bank_name varchar(100) DEFAULT '',
  account_number varchar(50) DEFAULT '',
  ifsc_code varchar(20) DEFAULT ''
);

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id bigserial PRIMARY KEY,
  name varchar(100) NOT NULL,
  designation varchar(100) DEFAULT '',
  message text NOT NULL,
  rating integer DEFAULT 5,
  photo varchar(200),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT NOW()
);

-- Legal pages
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

-- Email config
CREATE TABLE IF NOT EXISTS email_config (
  id bigserial PRIMARY KEY,
  email_host varchar(100) DEFAULT '',
  email_port integer DEFAULT 587,
  email_host_user varchar(100) DEFAULT '',
  email_host_password varchar(200) DEFAULT '',
  email_use_tls boolean DEFAULT true,
  default_from_email varchar(200) DEFAULT '',
  email_subject_prefix varchar(50) DEFAULT '[Thavaram] ',
  order_confirmation_enabled boolean DEFAULT true,
  shipping_notification_enabled boolean DEFAULT true,
  delivery_notification_enabled boolean DEFAULT true,
  welcome_email_enabled boolean DEFAULT true
);

-- Email send log
CREATE TABLE IF NOT EXISTS email_send_log (
  id bigserial PRIMARY KEY,
  recipient_type varchar(50),
  subject text,
  message text,
  sent_count integer DEFAULT 0,
  sent_at timestamptz DEFAULT NOW()
);

-- WhatsApp config
CREATE TABLE IF NOT EXISTS whatsapp_config (
  id bigserial PRIMARY KEY,
  api_key text DEFAULT '',
  phone_number_id varchar(100) DEFAULT '',
  business_account_id varchar(100) DEFAULT '',
  verify_token varchar(100) DEFAULT '',
  is_active boolean DEFAULT false
);

-- Security tables
CREATE TABLE IF NOT EXISTS admin_access_logs (
  id bigserial PRIMARY KEY,
  username varchar(100),
  ip_address varchar(45),
  action varchar(200),
  path varchar(500),
  created_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ip_blacklist (
  id bigserial PRIMARY KEY,
  ip_address varchar(45) UNIQUE NOT NULL,
  reason text DEFAULT '',
  created_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS security_alerts (
  id bigserial PRIMARY KEY,
  alert_type varchar(100),
  message text,
  severity varchar(20) DEFAULT 'low',
  ip_address varchar(45),
  is_resolved boolean DEFAULT false,
  created_at timestamptz DEFAULT NOW()
);

-- Sourcing requests
CREATE TABLE IF NOT EXISTS product_sourcing_requests (
  id bigserial PRIMARY KEY,
  customer_id bigint REFERENCES users(id) ON DELETE SET NULL,
  product_name varchar(200) NOT NULL,
  description text DEFAULT '',
  quantity_kg numeric(10,2),
  delivery_days integer,
  status varchar(50) DEFAULT 'pending',
  admin_notes text DEFAULT '',
  estimated_price numeric(10,2),
  created_at timestamptz DEFAULT NOW(),
  updated_at timestamptz DEFAULT NOW()
);

-- Support sessions & messages
CREATE TABLE IF NOT EXISTS support_sessions (
  id bigserial PRIMARY KEY,
  customer_id bigint REFERENCES users(id) ON DELETE SET NULL,
  status varchar(50) DEFAULT 'open',
  created_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS support_chat_messages (
  id bigserial PRIMARY KEY,
  session_id bigint REFERENCES support_sessions(id) ON DELETE CASCADE,
  role varchar(20) DEFAULT 'customer',
  message text NOT NULL,
  created_at timestamptz DEFAULT NOW()
);

-- Banners (if not exists)
CREATE TABLE IF NOT EXISTS promotional_banners (
  id bigserial PRIMARY KEY,
  title varchar(200) NOT NULL,
  subtitle text DEFAULT '',
  button_text varchar(100) DEFAULT 'Shop Now',
  link_url text DEFAULT '',
  background_color varchar(20) DEFAULT '#2e7d32',
  image varchar(200),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offer_strip_banners (
  id bigserial PRIMARY KEY,
  title varchar(200) DEFAULT '',
  subtitle text DEFAULT '',
  link_url text DEFAULT '',
  image varchar(200),
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT NOW()
);
