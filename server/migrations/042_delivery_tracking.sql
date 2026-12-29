-- Delivery riders, live GPS tracking and rider assignment.
-- Idempotent: safe to run on every server start.

-- 1) Allow a 'rider' login role (drop + re-add so the check always includes it)
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('buyer','seller','admin','rider'));

-- 2) Latest GPS position of each rider (updated from the rider's phone/browser)
ALTER TABLE users ADD COLUMN IF NOT EXISTS rider_lat NUMERIC(9,6);
ALTER TABLE users ADD COLUMN IF NOT EXISTS rider_lng NUMERIC(9,6);
ALTER TABLE users ADD COLUMN IF NOT EXISTS rider_loc_at TIMESTAMPTZ;

-- 3) Which rider owns an order, and when it left the shop / was delivered
ALTER TABLE orders ADD COLUMN IF NOT EXISTS rider_id INT REFERENCES users(id) ON DELETE SET NULL;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS out_for_delivery_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivered_at TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS idx_orders_rider_id ON orders(rider_id);
