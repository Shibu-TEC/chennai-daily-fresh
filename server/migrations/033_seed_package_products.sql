-- Seed package_deal_products for the 5 curated Chennai Daily Fresh package deals
INSERT INTO package_deal_products (package_id, product_id)
SELECT pd.id, p.id
FROM package_deals pd
JOIN products p ON (
  (pd.name = 'Daily Sambar & Curry Veggie Box' AND p.name IN (
    'Nattu Thakkali (Country Tomato)',
    'Sambar Chinna Vengayam (Shallots)',
    'Ooty Sweet Carrot',
    'French Green Beans',
    'Fresh Coriander & Curry Leaves Combo'
  )) OR
  (pd.name = 'Weekly Family Fruit Basket' AND p.name IN (
    'Yelakki Banana (Small Sweet)',
    'Royal Gala / Shimla Apple',
    'Ruby Pomegranate (Mathulai)',
    'Banganapalli Mango (Sweet)'
  )) OR
  (pd.name = 'Exotic Salad & Green Box' AND p.name IN (
    'Fresh Green Broccoli',
    'Red & Yellow Bell Peppers',
    'Hass Avocado (Ready to Eat)',
    'Fresh Palak (Spinach Bunch)',
    'Garden Fresh Mint (Pudina)'
  )) OR
  (pd.name = 'Express Cut & Ready Prep Pack' AND p.name IN (
    'Fresh Sambar Vegetable Cut Pack',
    'Fresh Coriander & Curry Leaves Combo',
    'Ooty Sweet Carrot'
  )) OR
  (pd.name = 'Organic Farm Harvest Box' AND p.name IN (
    'Big Red Onion (Bellary)',
    'Ooty Fresh Potato',
    'Fresh Beetroot',
    'Tender Bitter Gourd (Pavakkai)',
    'Fresh Yellow Lemon (Elumichai)',
    'Kiran Watermelon (Sweet Red)'
  ))
)
WHERE NOT EXISTS (
  SELECT 1 FROM package_deal_products existing
  WHERE existing.package_id = pd.id AND existing.product_id = p.id
);
