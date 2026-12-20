-- Delivery Settings
CREATE TABLE IF NOT EXISTS delivery_settings (
  id            SERIAL PRIMARY KEY,
  delivery_days VARCHAR(20) DEFAULT '2,5',  -- comma-separated day numbers (0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat)
  delivery_time_start VARCHAR(10) DEFAULT '06:00',
  delivery_time_end VARCHAR(10) DEFAULT '09:00',
  cutoff_time VARCHAR(10) DEFAULT '20:00',  -- orders before this time get next delivery
  cutoff_message TEXT DEFAULT 'Order before 8 PM to get next delivery',
  holiday_dates TEXT DEFAULT '',  -- comma-separated dates YYYY-MM-DD
  is_active     BOOLEAN DEFAULT true,
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default: Tuesday and Friday deliveries, 6am-9am window
INSERT INTO delivery_settings (delivery_days, delivery_time_start, delivery_time_end, cutoff_time)
VALUES ('2,5', '06:00', '09:00', '20:00')
ON CONFLICT DO NOTHING;

-- Add delivery_days_needed to products (for items that need preparation time)
ALTER TABLE products ADD COLUMN IF NOT EXISTS delivery_days_needed INT DEFAULT 0;
