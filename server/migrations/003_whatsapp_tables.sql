-- WhatsApp message log (incoming/outgoing)
CREATE TABLE IF NOT EXISTS whatsapp_messages (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(20),
  name VARCHAR(255),
  message TEXT,
  direction VARCHAR(10) DEFAULT 'incoming', -- incoming, outgoing
  message_sid VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- WhatsApp template send log
CREATE TABLE IF NOT EXISTS whatsapp_log (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(20),
  template VARCHAR(50),
  order_id INTEGER REFERENCES orders(id),
  status VARCHAR(20) DEFAULT 'sent',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_whatsapp_messages_phone ON whatsapp_messages(phone);
CREATE INDEX IF NOT EXISTS idx_whatsapp_messages_created ON whatsapp_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_whatsapp_log_order ON whatsapp_log(order_id);
