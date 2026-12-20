ALTER TABLE promotional_banners ADD COLUMN IF NOT EXISTS eyebrow VARCHAR(150) DEFAULT '';
ALTER TABLE promotional_banners ADD COLUMN IF NOT EXISTS highlight VARCHAR(150) DEFAULT '';

UPDATE promotional_banners
SET eyebrow = 'CHENNAI DAILY FRESH · EXPRESS',
    title = 'FRESH PRODUCE IN',
    highlight = '15 mins'
WHERE title = 'FRESH PRODUCE IN 15 mins';

UPDATE promotional_banners
SET eyebrow = 'KOYAMBEDU & HOSUR MORNING HARVEST',
    highlight = '6:00 AM – 10:00 PM Daily'
WHERE title = 'HARVESTED AT DAWN, DELIVERED FRESH'
  AND COALESCE(eyebrow, '') = '';

UPDATE promotional_banners
SET eyebrow = '100% CARBIDE-FREE FRUITS',
    highlight = 'Up to 30% OFF Today'
WHERE title = 'Sweet Seasonal Fruits & Exotic Salads'
  AND COALESCE(eyebrow, '') = '';
