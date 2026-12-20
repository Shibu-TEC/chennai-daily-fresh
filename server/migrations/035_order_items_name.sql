-- Store item_name on order_items so packages, subscriptions, and veggie boxes show in Order Details
ALTER TABLE order_items ADD COLUMN IF NOT EXISTS item_name TEXT;
