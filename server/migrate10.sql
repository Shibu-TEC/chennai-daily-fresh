ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lat NUMERIC(10,7) DEFAULT 13.0827;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lng NUMERIC(10,7) DEFAULT 80.2707;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS max_delivery_km NUMERIC(5,1) DEFAULT 5.0;
ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS out_of_range_message TEXT DEFAULT 'Sorry, we currently deliver only within 5km of our store. Please check back soon!';
