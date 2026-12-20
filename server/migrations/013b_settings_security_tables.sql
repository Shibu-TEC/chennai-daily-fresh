-- Tables that migrations 014/015/022 seed or alter, but which were only defined in
-- server/migrate2.sql (never run at startup). Idempotent: safe on existing databases.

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

CREATE TABLE IF NOT EXISTS whatsapp_config (
  id bigserial PRIMARY KEY,
  api_key text DEFAULT '',
  phone_number_id varchar(100) DEFAULT '',
  business_account_id varchar(100) DEFAULT '',
  verify_token varchar(100) DEFAULT '',
  is_active boolean DEFAULT false
);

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
