-- User addresses table
CREATE TABLE IF NOT EXISTS user_addresses (
  id            SERIAL PRIMARY KEY,
  user_id       INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label         VARCHAR(50) DEFAULT 'Home',
  full_address  TEXT NOT NULL,
  city          VARCHAR(100) DEFAULT '',
  state         VARCHAR(100) DEFAULT '',
  pincode       VARCHAR(10) DEFAULT '',
  is_default    BOOLEAN DEFAULT false,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_addresses_user ON user_addresses(user_id);

-- Support sessions table
CREATE TABLE IF NOT EXISTS support_sessions (
  id            SERIAL PRIMARY KEY,
  customer_id   INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status        VARCHAR(20) DEFAULT 'open',
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_support_sessions_customer ON support_sessions(customer_id);

-- Support chat messages
CREATE TABLE IF NOT EXISTS support_chat_messages (
  id            SERIAL PRIMARY KEY,
  session_id    INT NOT NULL REFERENCES support_sessions(id) ON DELETE CASCADE,
  role          VARCHAR(20) NOT NULL DEFAULT 'customer',
  message       TEXT NOT NULL,
  image_url     TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_support_msgs_session ON support_chat_messages(session_id);

-- Product sourcing requests
CREATE TABLE IF NOT EXISTS product_sourcing_requests (
  id              SERIAL PRIMARY KEY,
  customer_id     INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_name    VARCHAR(200) NOT NULL,
  description     TEXT DEFAULT '',
  quantity_kg     NUMERIC(10,2),
  delivery_days   INT,
  status          VARCHAR(20) DEFAULT 'pending',
  admin_notes     TEXT DEFAULT '',
  estimated_price NUMERIC(10,2),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sourcing_customer ON product_sourcing_requests(customer_id);

-- Support chat settings
CREATE TABLE IF NOT EXISTS support_chat_settings (
  id              SERIAL PRIMARY KEY,
  welcome_message TEXT DEFAULT 'Hey! Welcome to Thavaram Support. How can we help you today?',
  auto_replies    JSONB DEFAULT '["What are your delivery hours?", "I need help with my order", "I want to source a product"]',
  auto_close_hours INT DEFAULT 24,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Add is_banned column to users if not exists
ALTER TABLE users ADD COLUMN IF NOT EXISTS is_banned BOOLEAN DEFAULT false;
