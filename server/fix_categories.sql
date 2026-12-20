-- Clear old categories and insert the real ones from thavaram.in
TRUNCATE categories CASCADE;

INSERT INTO categories (id, name, description, image, category_type, display_order, name_tamil) VALUES
(91, 'Vegetables & Greens', 'Fresh organic vegetables and greens', 'categories/cat_91_vegetables_greens.webp', 'vegetables', 1, 'காய்கறிகள் & கீரைகள்'),
(92, 'Spices & Masalas', 'Pure flavorful authentic spices', 'categories/cat_92_spices_masala.webp', 'others', 2, 'மசாலா வகைகள்'),
(93, 'Fruits', 'Nature''s goodness in every bite', 'categories/cat_93_fruits.webp', 'fruits', 3, 'பழங்கள்'),
(94, 'Rice & Millets', 'Traditional rice and millet varieties', 'categories/cat_94_rice_millets.webp', 'others', 4, 'அரிசி & தினைகள்'),
(95, 'Pulses & Nuts', 'Organic pulses and dry fruits', 'categories/cat_95_pulses_nuts.webp', 'others', 5, 'பருப்பு & கொட்டைகள்'),
(96, 'Ready to Eat', 'Healthy ready to eat products', 'categories/cat_96_ready_to_eat.webp', 'others', 6, 'ரெடி டு ஈட்'),
(97, 'Oils & Ghee', 'Pure cold pressed oils and ghee', '_thumbs/148x148/categories/oils_ghee_Zl5HZmZ.webp', 'others', 7, 'எண்ணெய் & நெய்'),
(98, 'Healthy Breakfast Series', 'Nutritious breakfast mixes and cereals', '_thumbs/148x148/categories/cat_4_fruits_1776598917.webp', 'others', 8, 'காலை உணவு');

-- Reset sequence
SELECT setval('categories_id_seq', 200);
