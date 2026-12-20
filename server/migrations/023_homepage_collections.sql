-- Add homepage section classification and badge support to collections
ALTER TABLE collections ADD COLUMN IF NOT EXISTS home_section VARCHAR(40) DEFAULT 'general';
ALTER TABLE collections ADD COLUMN IF NOT EXISTS badge VARCHAR(30) DEFAULT '';

-- Seed default Age Group collections (WHO-guided safe food introduction)
INSERT INTO collections (name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge)
VALUES
  ('First foods', '6-months', 'Soft · single ingredient · gentle', 'Gentle, single-ingredient first foods crafted for babies starting solids at 6 months.', 'from-amber-50', 'to-orange-50', 'border-amber-200', 'sprout', 1, true, 'age_group', '6m+'),
  ('Toddler foods', '12-months', 'More variety · growing appetite', 'Wholesome, nutrient-dense variety for growing toddlers 12 months and above.', 'from-green-50', 'to-emerald-50', 'border-green-200', 'leaf', 2, true, 'age_group', '12m+'),
  ('Active toddler', '18-months', 'Bold flavours · tiffin ready', 'Tasty, tiffin-ready everyday meals for active toddlers 18 months and above.', 'from-sky-50', 'to-blue-50', 'border-sky-200', 'sparkles', 3, true, 'age_group', '18m+'),
  ('Pre-schooler', '24-months', 'School tiffin · family meals', 'Clean, homemade-style school tiffins and family favourites for 24 months and above.', 'from-purple-50', 'to-pink-50', 'border-purple-200', 'sun', 4, true, 'age_group', '24m+')
ON CONFLICT (slug) DO NOTHING;

-- Seed default Shop by Need / Most Loved category collections
INSERT INTO collections (name, slug, subtitle, description, color_from, color_to, border_color, icon, display_order, is_active, home_section, badge)
VALUES
  ('Breakfast, tiffin & snacks', 'breakfast-tiffin-snacks', 'Pancakes · idlis · bites', 'Quick, clean-label breakfast mixes and tiffin snacks with zero maida.', 'from-amber-50', 'to-orange-50', 'border-amber-100', 'utensils', 1, true, 'shop_by_need', ''),
  ('Immunity boosters', 'immunity-booster', 'Herbs · superfoods', 'Traditional herbal blends and nutrient-rich superfoods for everyday immunity.', 'from-green-50', 'to-emerald-50', 'border-green-100', 'shield', 2, true, 'shop_by_need', ''),
  ('Millet Flours & Dosa Mixes', 'roti-cheela-dosa-mixes', 'Meal-prep mixes', 'Sprouted millet flours and instant dosa, roti, and cheela meal-prep mixes.', 'from-lime-50', 'to-green-50', 'border-lime-100', 'wheat', 3, true, 'shop_by_need', ''),
  ('Pure cooking fats', 'pure-cooking-fats', 'A2 ghee · oils soon', 'Traditional bilona A2 cow ghee and pure cold-pressed cooking fats.', 'from-yellow-50', 'to-amber-50', 'border-yellow-100', 'droplet', 4, true, 'shop_by_need', ''),
  ('Natural sweeteners', 'natural-sweeteners', 'Dates · jaggery · banana', 'Unrefined natural sweeteners made from dates, palm jaggery, and real banana.', 'from-purple-50', 'to-indigo-50', 'border-purple-100', 'candy-off', 5, true, 'shop_by_need', ''),
  ('Guilt-free mithais', 'guilt-free-mithais', 'Laddus · no refined sugar', 'Traditional handmade laddus and festive sweets with zero refined sugar.', 'from-rose-50', 'to-pink-50', 'border-rose-100', 'heart', 6, true, 'shop_by_need', '')
ON CONFLICT (slug) DO NOTHING;
