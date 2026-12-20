-- Remove leftover baby-food / honey / palm-oil collections unrelated to Chennai Daily Fresh produce
DELETE FROM collections
WHERE home_section IN ('age_group', 'shop_by_need')
   OR slug IN (
     'breakfast-hub', 'no-palm-oil', 'high-protein', 'raw-honey',
     '6-months', '12-months', '18-months', '24-months',
     'breakfast-tiffin-snacks', 'immunity-booster', 'roti-cheela-dosa-mixes',
     'pure-cooking-fats', 'natural-sweeteners', 'guilt-free-mithais'
   );
