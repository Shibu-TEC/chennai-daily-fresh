-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 018: whatsapp_log table + misc fixes
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. WhatsApp message log (was referenced in code but never created) ────────
CREATE TABLE IF NOT EXISTS whatsapp_log (
  id          BIGSERIAL PRIMARY KEY,
  phone       VARCHAR(30),
  template    VARCHAR(100),
  order_id    BIGINT REFERENCES orders(id) ON DELETE SET NULL,
  status      VARCHAR(50) DEFAULT 'sent',
  message_sid VARCHAR(100),
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_wa_log_order ON whatsapp_log(order_id);
CREATE INDEX IF NOT EXISTS idx_wa_log_date  ON whatsapp_log(created_at);

-- ── 2. page_views table (referenced in analytics but never created) ───────────
CREATE TABLE IF NOT EXISTS page_views (
  id        BIGSERIAL PRIMARY KEY,
  path      VARCHAR(300) NOT NULL,
  views     INT DEFAULT 1,
  date      DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(path, date)
);
