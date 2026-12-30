-- Messages between customer, rider and admin.
--   order_id set  -> chat about one order (customer <-> assigned rider; admin can join)
--   order_id NULL -> direct admin <-> rider thread, keyed by rider_id
-- Idempotent: safe to run on every server start.

CREATE TABLE IF NOT EXISTS order_messages (
  id           SERIAL PRIMARY KEY,
  order_id     INT REFERENCES orders(id) ON DELETE CASCADE,
  rider_id     INT REFERENCES users(id) ON DELETE SET NULL,
  sender_id    INT REFERENCES users(id) ON DELETE SET NULL,
  sender_role  TEXT NOT NULL,
  body         TEXT NOT NULL,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_order_messages_order ON order_messages(order_id, id);
CREATE INDEX IF NOT EXISTS idx_order_messages_rider ON order_messages(rider_id, id);
