-- Remove leftover meat promotional banners
DELETE FROM promotional_banners
WHERE title ILIKE '%meat%'
   OR title ILIKE '%mutton%'
   OR title ILIKE '%chicken%'
   OR title ILIKE '%broiler%'
   OR title ILIKE '%quail%'
   OR subtitle ILIKE '%meat%'
   OR subtitle ILIKE '%mutton%'
   OR subtitle ILIKE '%broiler%'
   OR subtitle ILIKE '%quail%';

-- Seed 4 editable Vegetables & Fruits banners if fewer than 2 active banners exist
INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, image, is_active)
SELECT 'Fresh Produce in 15 Mins',
       'Farm-fresh vegetables, crisp keerai, and naturally ripened fruits delivered at your doorstep.',
       'Shop Fresh Now', '/categories', '#3B007A', NULL, true
WHERE NOT EXISTS (SELECT 1 FROM promotional_banners WHERE title = 'Fresh Produce in 15 Mins');

INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, image, is_active)
SELECT 'Koyambedu & Hosur Morning Harvest',
       'Harvested at dawn, delivered 6:00 AM - 10:00 PM daily. Triple-checked for crispness and zero chemicals.',
       'Browse Vegetables', '/search?q=Tomato', '#064E3B', NULL, true
WHERE NOT EXISTS (SELECT 1 FROM promotional_banners WHERE title = 'Koyambedu & Hosur Morning Harvest');

INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, image, is_active)
SELECT '100% Carbide-Free Sweet Fruits',
       'Banganapalli mangoes, Yelakki bananas, pomegranates, broccoli & avocados - up to 30% OFF today.',
       'Explore Fruits', '/search?q=Banana', '#831843', NULL, true
WHERE NOT EXISTS (SELECT 1 FROM promotional_banners WHERE title = '100% Carbide-Free Sweet Fruits');

INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, image, is_active)
SELECT 'Free Delivery Above ₹299',
       '15-min express delivery across Chennai on all fresh vegetables, greens & fruit combos.',
       'View Combos', '/packages', '#1E1B4B', NULL, true
WHERE NOT EXISTS (SELECT 1 FROM promotional_banners WHERE title = 'Free Delivery Above ₹299');
