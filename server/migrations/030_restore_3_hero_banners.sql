-- Restore only the exact 3 original Chennai Daily Fresh hero banners so Admin -> Banners edits them directly
DELETE FROM promotional_banners
WHERE title IN (
  'Fresh Produce in 15 Mins',
  'Koyambedu & Hosur Morning Harvest',
  '100% Carbide-Free Sweet Fruits',
  'Free Delivery Above ₹299',
  'Fresh Vegetables & Fruits in 15 Mins!'
);

INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, image, is_active)
VALUES
  (
    'FRESH PRODUCE IN 15 mins',
    'Farm-fresh vegetables, crisp keerai, and naturally ripened fruits at your doorstep.',
    'Shop Fresh Now',
    '/categories',
    '#3B007A',
    NULL,
    true
  ),
  (
    'HARVESTED AT DAWN, DELIVERED FRESH',
    'Direct from Tamil Nadu farms (6:00 AM – 10:00 PM Daily). Triple-checked for crispness and zero chemicals.',
    'Browse Vegetables',
    '/search?q=Tomato',
    '#064E3B',
    NULL,
    true
  ),
  (
    'Sweet Seasonal Fruits & Exotic Salads',
    'Banganapalli mangoes, Yelakki bananas, pomegranates, broccoli & avocados — Up to 30% OFF Today.',
    'Explore Fruits',
    '/search?q=Banana',
    '#831843',
    NULL,
    true
  );
