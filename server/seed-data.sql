-- Thavaram Seed Data
-- Generated: 2026-07-31T21:07:06.496Z

-- categories (9 rows)
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (1,E'Vegetables & Greens',E'',E'/uploads/_thumbs/148x148/categories/cat_91_vegetables_greens.webp',E'/uploads/_thumbs/148x148/categories/cat_91_vegetables_greens.webp',NULL,NULL,0,'2026-07-28T17:03:12.139Z','2026-07-28T17:03:12.139Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (2,E'Fruits',E'',E'/uploads/_thumbs/148x148/categories/cat_4_fruits.webp',E'/uploads/_thumbs/148x148/categories/cat_4_fruits.webp',NULL,NULL,0,'2026-07-28T17:03:12.211Z','2026-07-28T17:03:12.211Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (3,E'Spices & Masalas',E'',E'/uploads/_thumbs/148x148/categories/cat_92_spices_masala.webp',E'/uploads/_thumbs/148x148/categories/cat_92_spices_masala.webp',NULL,NULL,0,'2026-07-28T17:03:12.212Z','2026-07-28T17:03:12.212Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (4,E'Rice & Millets',E'',E'/uploads/_thumbs/148x148/categories/cat_94_rice_millets.webp',E'/uploads/_thumbs/148x148/categories/cat_94_rice_millets.webp',NULL,NULL,0,'2026-07-28T17:03:12.213Z','2026-07-28T17:03:12.213Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (5,E'Pulses & Nuts',E'',E'/uploads/_thumbs/148x148/categories/cat_95_pulses_nuts.webp',E'/uploads/_thumbs/148x148/categories/cat_95_pulses_nuts.webp',NULL,NULL,0,'2026-07-28T17:03:12.214Z','2026-07-28T17:03:12.214Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (6,E'Ready to Eat',E'',E'/uploads/_thumbs/148x148/categories/cat_96_ready_to_eat.webp',E'/uploads/_thumbs/148x148/categories/cat_96_ready_to_eat.webp',NULL,NULL,0,'2026-07-28T17:03:12.214Z','2026-07-28T17:03:12.214Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (7,E'Oils & Ghee',E'',E'/uploads/_thumbs/148x148/categories/oils_ghee_Zl5HZmZ.webp',E'/uploads/_thumbs/148x148/categories/oils_ghee_Zl5HZmZ.webp',NULL,NULL,0,'2026-07-28T17:03:12.215Z','2026-07-28T17:03:12.215Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (8,E'Healthy Breakfast Series',E'',E'/uploads/_thumbs/148x148/categories/healthy_breakfast_series.webp',E'/uploads/_thumbs/148x148/categories/healthy_breakfast_series.webp',NULL,NULL,0,'2026-07-28T17:03:12.216Z','2026-07-28T17:03:12.216Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
INSERT INTO categories ("id","name","description","image_url","image_local_path","cloudinary_url","cloudinary_public_id","display_order","created_at","updated_at") VALUES (9,E'Dairy',E'Butter, Milk & Ghee',E'/uploads/categories/categories_1785416677508.jpg',E'/uploads/categories/categories_1785416677508.jpg',NULL,NULL,0,'2026-07-30T13:04:37.713Z','2026-07-30T13:04:37.713Z') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","description"=EXCLUDED."description","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at";
SELECT setval(pg_get_serial_sequence('categories', 'id'), COALESCE((SELECT MAX(id) FROM categories), 1));

-- products (186 rows)
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (1,E'Coriander leaves',NULL,E'Fresh organic product',1,E'60.00',E'pack',E'40.00',NULL,E'1.000',E'pack',E'50.00',NULL,E'/uploads/products/coriander_leaves.webp',E'/uploads/products/coriander_leaves.webp',NULL,NULL,true,true,E'33.33','2026-07-28T17:03:12.248Z','2026-07-30T19:10:22.639Z',E'60.00',E'60.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (2,E'Pineapple',NULL,E'"Savor the vibrant taste of our Organic Pineapple‚??fresh, juicy, and naturally sweet. Grown without harmful chemicals and harvested at perfect ripeness, every slice bursts with tropical flavor and refreshing goodness. Carefully selected for quality, this pineapple offers a perfect balance of sweetness and tang, making it ideal for juices, smoothies, desserts, or enjoying on its own. Why you‚??ll love it: 100% organic & chemical-free, naturally sweet, juicy, and refreshing, rich in vitamin C & antioxidants, perfect for snacking, juices, and recipes. Bring home a slice of the tropics‚??fresh, flavorful, and full of natural goodness!
Storage:
Refrigerate for longer freshness‚??keep whole pineapple in the fridge to extend shelf life up to 4‚??5 days. After cutting‚??store pieces in an airtight container in the refrigerator. Keep it dry‚??avoid excess moisture to prevent spoilage. Consume within 2‚??3 days (cut fruit) for best taste and nutrition.
Health Benefits:
Rich in Vitamin C‚??strengthens immunity and helps fight infections. Aids digestion‚??contains bromelain, an enzyme that supports better digestion. Anti-inflammatory properties‚??helps reduce swelling and supports recovery. Boosts hydration‚??high water content keeps you refreshed and energized."',2,E'120.00',E'kg',E'100.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/pineapple.webp',E'/uploads/products/pineapple.webp',NULL,NULL,true,true,E'16.67','2026-07-28T17:03:12.251Z','2026-07-30T19:10:21.104Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (3,E'pepper',NULL,E'Once upon a time, in the tangled forests of the tropics, there was a tiny rebel called pepper.
Unlike its polite fruit cousins, pepper loved mischief. It clung to tree trunks like a rowdy acrobat, surprising anyone who underestimated its size. One small bead could slip into a simple stew and turn a calm meal into a bold, fiery experience.
For those who understood it, pepper was a companion that brought warmth, depth, and a lively touch to every dish. It quietly proved that even the smallest ingredient can make the biggest difference.
Benefits:
Boosts immunity and helps fight infections
Supports digestion and stimulates appetite
Rich in antioxidants, promotes overall wellness
Adds warmth and may support metabolism
Storage:
Keep in a cool and dry place away from sunlight
Store in an airtight container to retain aroma and flavor
Use within 6 to 12 months for best quality',3,E'1300.00',E'kg',E'1200.00',NULL,E'120.000',E'g',E'99.96',NULL,E'/uploads/products/pepper.webp',E'/uploads/products/pepper.webp',NULL,NULL,true,true,E'7.69','2026-07-28T17:03:12.252Z','2026-07-30T19:10:22.562Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (4,E'Brinjal Vari',NULL,E'Organic Brinjal Vari (Baby Eggplant)Experience the rich taste of tradition with our Organic Brinjal Vari (Baby Eggplant) grown with care, love, and absolutely no chemicals or pesticides.
Each brinjal comes straight from natural farms, bringing you freshness you can see, taste, and feel. The aroma as it cooks is earthy, homely, and full of authentic flavor that makes every dish special.
Soft, tender, and perfectly ripe, these brinjals are not just delicious but also packed with nutrients and fiber to keep you feeling light and healthy.
Nutritional Benefits:
Organic Brinjal is packed with nutrients that support a healthy lifestyle.
Antioxidant Power Rich in nasunin helps protect cells from damage and supports healthy aging.
Heart Friendly Naturally low in cholesterol and supports healthy blood flow.
Fiber Rich Aids smooth digestion and keeps you full longer.
Brain Support Phytonutrients help protect brain cells and support cognitive function.
Blood Sugar Balance Low glycemic index helps manage sugar levels and slows glucose absorption.
Storage Tips:
Organic baby brinjal is more delicate than regular vegetables because of its tender skin and high moisture content.
Best Storage Practices
Store in a cool place Keep in a dry airy spot or vegetable basket.
Refrigerate for freshness Place in the fridge crisper drawer to last 4 to 7 days.
Use paper or cloth bags Avoid plastic to prevent moisture buildup.
Do not wash before storing Wash only before cooking to avoid spoilage.
Store cut pieces properly Keep in an airtight container and use quickly.
Keep away from heat and sunlight Helps retain freshness and flavor.',1,E'140.00',E'kg',E'120.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/brinjal_vari.webp',E'/uploads/products/brinjal_vari.webp',NULL,NULL,true,true,E'14.29','2026-07-28T17:03:12.253Z','2026-07-30T19:10:22.624Z',E'140.00',E'140.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (5,E'Knol Khol',NULL,E'Organic Knol Khol ‚?? Fresh, Crunchy and Naturally Grown
Fresh, crunchy, and naturally grown, our organic knol khol is cultivated without synthetic pesticides, chemicals, or GMOs. Grown with care and harvested at the right time, it offers a mild, slightly sweet flavor with a crisp texture that adds a refreshing touch to your meals. Whether enjoyed raw in salads, stir-fried, or cooked in curries, this versatile vegetable blends easily into everyday cooking. With its farm-fresh quality and natural goodness, knol khol brings wholesome nutrition straight to your kitchen.
Nutritional Benefits:
Rich in Vitamins ‚?? Packed with Vitamin C and B-complex to support immunity and overall health
Supports Immunity ‚?? High in antioxidants that help fight infections
Good for Digestion ‚?? Contains dietary fiber that promotes gut health
Supports Bone Health ‚?? Provides calcium and magnesium for strong bones and teeth
Heart Friendly ‚?? Helps maintain healthy cholesterol levels
Hydration Support ‚?? High water content helps keep the body refreshed
Low-Calorie Nutrition ‚?? Light and filling, suitable for a balanced diet
Storage Tips:
Refrigerate promptly to keep it fresh and crisp
Keep it dry to prevent rotting
Store in breathable bags such as paper or cloth instead of plastic
After cutting, store in an airtight container and use within 2 to 3 days
Do not wash before storing; wash only before use
Check freshness regularly and use quickly if it softens',1,E'119.00',E'kg',E'96.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/knol_khol.webp',E'/uploads/products/knol_khol.webp',NULL,NULL,true,true,E'19.33','2026-07-28T17:03:12.254Z','2026-07-30T19:10:22.656Z',E'119.00',E'119.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (6,E'White Radish',NULL,E'Fresh organic product',1,E'93.50',E'bunch',E'70.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/white_radish.webp',E'/uploads/products/white_radish.webp',NULL,NULL,true,true,E'25.13','2026-07-28T17:03:12.254Z','2026-07-30T19:10:22.681Z',E'93.50',E'93.50',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (7,E'White Pumpkin',NULL,E'????Organic Fresh Ash Gourd (Winter Melon / Poosanikai) ????????
Our organic ash gourd is naturally grown ???? without synthetic pesticides or harmful chemicals ????????, ensuring fresh, safe, and nutritious produce straight from the farm ????????. Carefully selected and harvested, it has a firm texture, mild taste, and high water content that makes it refreshing and easy to cook ????.
Widely used in traditional recipes ????, ash gourd is perfect for curries ????, kootu ????, soups ????, and juices ????. Its light and cooling properties make it an excellent choice for a healthy and balanced diet ???????.
Why you\'ll Love our Organic ash Gourd ??? 
Ultimate Coolant: It???s nature???s way of beating the heat! Consuming it (especially as juice) helps cool your body from the inside out. ?????????????????
Pure Energy Boost: Known in Ayurveda as a "Pranic" food, it???s famous for giving you a sharp, calm mind and steady energy throughout the day. ???????
Weight Loss Hero: Since it???s mostly water and super low in calories, it???s the perfect buddy for staying fit and hydrated! ?????????????????
No Chemicals, Just Goodness: Because it???s organic, you get 100% of the nutrients without any nasty pesticides or synthetic fertilizers. Pure farm-to-table love! ??????????


????Nutritional Benefits of Organic Ash Gourd (Winter Melon / Poosanikai) ???????
High water content ???? ??? Keeps the body hydrated and cool.
Supports digestion ??????????? ??? Light and easy on the stomach.
Aids weight management ???? ??? Low in calories and filling.
Boosts immunity ??????????? ??? Contains Vitamin C and antioxidants.
Supports heart health ?????? ??? Helps maintain healthy blood pressure.
Rich in vitamins & minerals ???????? ??? Includes Vitamin B, C, calcium, and iron.
Detoxifying properties ??????? ??? Helps cleanse the body naturally.
Good for skin health ????????????? ??? Hydrating and refreshing for healthy skin.

???? Storage Tips for Organic Ash Gourd 
If it???s Whole (Uncut) 
Cool & Dry Spot: You don\'t even need a fridge! Keep it in a cool, dark, and well-ventilated corner of your kitchen or pantry. ???????????
If it???s Cut (Sliced)??????????
Remove the Seeds: If you aren\'t using the whole thing, scoop out the pith and seeds from the remaining portion. This area holds the most moisture and spoils first. ????????
Fridge is Best: Store the wrapped piece in the refrigerator. It will stay crisp and fresh for about 4 to 5 days. ????????
For Juicing 
Cube & Chill: You can peel and cube the gourd, then store the pieces in an airtight glass container in the fridge for 2 days. This makes your morning routine super fast! ?????????????????',1,E'88.40',E'kg',E'80.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/white_pumpkin.webp',E'/uploads/products/white_pumpkin.webp',NULL,NULL,true,true,E'9.50','2026-07-28T17:03:12.255Z','2026-07-30T19:10:22.680Z',E'88.40',E'88.40',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (8,E'Tapiaco',NULL,E'Fresh organic product',1,E'80.00',E'kg',E'70.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/tapiaco.webp',E'/uploads/products/tapiaco.webp',NULL,NULL,true,true,E'12.50','2026-07-28T17:03:12.257Z','2026-07-30T19:10:22.677Z',E'80.00',E'80.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (9,E'Green Amaranthus',NULL,E'Fresh organic product',1,E'60.00',E'bunch',E'45.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/green_amaranthus.webp',E'/uploads/products/green_amaranthus.webp',NULL,NULL,true,true,E'25.00','2026-07-28T17:03:12.258Z','2026-07-30T19:10:22.651Z',E'60.00',E'60.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (10,E'Banana Raw',NULL,E'Wholesome, crisp, and naturally earthy, our Organic Raw Banana is grown with care completely free from chemicals and pesticides. With its subtle sweetness and fresh, firm texture, it brings a comforting, traditional touch to your cooking.
From crunchy stir fries to crispy fries and hearty curries, raw banana blends beautifully into everyday meals, adding both taste and nutrition. Carefully harvested and delivered farm to table, it reaches your kitchen in its purest, freshest form.
Nutritional Benefits:
Sustained Energy Provides 121 kcal and 31 g carbs for long lasting energy.
Gut Health Support Rich in fiber and resistant starch that act as prebiotics improving digestion and reducing bloating.
Blood Sugar Control Low glycemic index helps maintain stable sugar levels.
Heart Health High potassium 486 mg supports blood pressure and heart function.
Brain and Immunity Boost Vitamin B6 aids metabolism and brain health while Vitamin C strengthens immunity.
Electrolyte Balance Potassium and magnesium help maintain hydration and muscle function.
Clean Nutrition Low fat 0.45 g with plant based protein 1.48 g for a healthy diet.
Weight Management Fiber 3.54 g keeps you full longer and supports healthy weight.
Storage Tips:
Store at room temperature Keep in a cool dry place away from sunlight.
Avoid refrigeration unripe Can affect texture and flavor.
Keep separate from ripe fruits Prevents early ripening.
After cutting Store in water or airtight container to avoid discoloration.
For longer storage Refrigerate only after cutting and use within 1 to 2 days.
Use while firm Best taste and texture when fresh and green.',1,E'25.00',E'piece',E'20.00',NULL,E'0.250',E'kg',E'99.75',NULL,E'/uploads/products/banana_raw.webp',E'/uploads/products/banana_raw.webp',NULL,NULL,true,true,E'20.00','2026-07-28T17:03:12.259Z','2026-07-30T19:10:22.609Z',E'25.00',E'25.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (11,E'Fenugreek Methi',NULL,E'Fresh Fenugreek Methi',1,E'50.00',E'bunch',E'45.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/fenugreek_methi.webp',E'/uploads/products/fenugreek_methi.webp',NULL,NULL,true,true,E'10.00','2026-07-28T17:03:12.261Z','2026-07-30T19:10:22.645Z',E'50.00',E'50.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (12,E'Brinjal Long Purple',NULL,E'Organic Long Purple BrinjalLike a royal jewel hanging gracefully in nature‚??s garden, our Organic Long Purple Brinjal brings beauty, flavor, and nourishment together in one elegant form. Grown slowly in rich organic soil without any chemicals or artificial treatments, each brinjal is handpicked with care soft, glossy, and full of life.
Its silky texture and mildly sweet, earthy taste make it a true kitchen favorite. Whether it is a smoky roasted dish, a flavorful curry, crispy fry, or a comforting bharta this brinjal absorbs spices like magic and turns every meal into a delightful experience.
Nutritional Benefits:
Nature‚??s Protective Power Rich in nasunin a powerful antioxidant that protects cells and keeps your body balanced.
Heart Loving Goodness Cholesterol free and light supports healthy blood flow and heart wellness.
Calm and Active Mind Nutrients that support brain health helping you stay focused and relaxed.
Light and Balanced Living Low in calories yet filling perfect for healthy mindful eating.
Digestive Harmony Good fiber content supports smooth digestion and gut comfort.
Steady Energy Support Helps maintain healthy circulation and natural energy levels.
Hydration Boost High water content keeps you refreshed and cool.
Skin Glow Support Antioxidants help maintain healthy radiant skin.
Storage Tips:
Store in refrigerator Keep in vegetable section for longer freshness.
Keep it dry and breathable Use a cloth bag or perforated cover.
Avoid cutting before storage Prevents browning and nutrient loss.
Wash just before cooking Maintains freshness and texture.
Use within 3 to 4 days Best taste when fresh and tender.
Handle gently Avoid pressure to keep its soft texture intact.',1,E'110.00',E'kg',E'90.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/brinjal_long_purple.webp',E'/uploads/products/brinjal_long_purple.webp',NULL,NULL,true,true,E'18.18','2026-07-28T17:03:12.261Z','2026-07-30T19:10:22.623Z',E'110.00',E'110.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (13,E'Bitter Gourd',NULL,E'Our organic bitter gourd is naturally grown without synthetic pesticides or harmful chemicals, ensuring fresh, safe, and nutritious produce straight from the farm. Carefully harvested, each gourd is firm, fresh, and known for its distinct bitter taste that adds depth to your dishes.
A staple in traditional cooking, bitter gourd is perfect for curries, stir fries, and fries. Valued for its health benefits, it is especially popular in balanced and wellness focused diets.
Nutritional Benefits:
Helps control blood sugar Supports healthy glucose levels and is beneficial for diabetics.
Rich in antioxidants Fights free radicals and supports overall health.
Boosts immunity Contains Vitamin C and essential nutrients.
Supports digestion Aids in better digestion and gut health.
Good for liver health Helps detoxify and support liver function.
Low in calories Ideal for weight management.
Rich in vitamins and minerals Includes Vitamin A, C, iron, and potassium.
Anti inflammatory Helps reduce inflammation naturally.
Storage Tips:
Dry is important Always ensure the bitter gourds are completely dry before storing in the fridge to prevent mold.
Wrap in paper towel Wrap each gourd in a paper towel to absorb moisture and maintain freshness.
Give them space Do not overcrowd them allow air circulation in the crisper drawer.
Keep away from fruits Store away from bananas and apples to prevent early ripening.
Check freshness If they develop a sweet or fermented smell use them immediately.',1,E'100.00',E'kg',E'80.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/bitter_gourd.webp',E'/uploads/products/bitter_gourd.webp',NULL,NULL,true,true,E'20.00','2026-07-28T17:03:12.262Z','2026-07-30T19:10:22.618Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (14,E'Beans Cowpea',NULL,E'Organic Cowpea Beans
Like little strands of green goodness woven by nature itself, our Organic Cowpea Beans are a beautiful blend of freshness, nutrition, and tradition. Grown naturally in rich, chemical free soil, each pod is handpicked with care tender, crisp, and full of life.
With their slightly earthy taste and satisfying bite, these beans bring warmth to every meal. From homely poriyal and comforting curries to stir fries and wholesome salads they add both flavor and nourishment in the most simple, soulful way.
Nutritional Benefits:
High Protein and Fiber Power Rich in plant protein approximately 13 g and fiber keeping you full, satisfied, and supporting smooth digestion.
Heart Health Support Helps reduce bad cholesterol and supports healthy blood pressure with its natural potassium balance.
Folate Rich Goodness Packed with Vitamin B9 essential for overall wellness and important for healthy development.
Antioxidant Boost Loaded with polyphenols and vitamins A and C helps fight inflammation and protect your body from damage.
Supports Blood Sugar Balance Low glycemic index helps manage sugar levels and prevents sudden spikes.
Skin and Hair Nourishment Rich in zinc and vitamins supports glowing skin and healthy strong hair.
Storage:
Refrigerate promptly Keeps them fresh and crisp.
Store unwashed Avoid moisture to prevent spoilage.
Use breathable cover Cloth bag or perforated cover works best.
Wash before use only Retains freshness and texture.
Use within 3 to 4 days Best taste when fresh and tender.
Keep away from excess moisture Prevents softening and decay.',1,E'155.00',E'kg',E'135.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/beans_cowpea.webp',E'/uploads/products/beans_cowpea.webp',NULL,NULL,true,true,E'12.90','2026-07-28T17:03:12.263Z','2026-07-30T19:10:22.611Z',E'155.00',E'155.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (15,E'Beans French',NULL,E'Organic French Beans
Fresh, vibrant, and full of life, our Organic French Beans are the kind of ingredient that quietly elevates every meal. Straight from naturally nourished farms, these beans are grown with care and harvested young to lock in their crisp texture and bright green freshness.
Snap one open and you will feel that gentle crunch a sign of real freshness and quality. Their clean, mild flavor makes them incredibly versatile, blending beautifully into quick stir fries, traditional poriyal, comforting curries, or even simple sauteed sides.
Nutritional Benefits:
Weight Management Support Low in calories and rich in fiber keeps you full and helps manage weight naturally.
Blood Sugar Balance Low glycemic index slows sugar absorption and helps maintain stable glucose levels.
Heart Healthy Choice Low in fat, sodium and cholesterol supports blood pressure, reduces LDL, and improves circulation.
Stronger Bones Rich in calcium, magnesium and Vitamin K supports bone strength and better calcium absorption.
Cancer Protection Support Contains chlorophyll and antioxidants helps fight harmful toxins and supports cell health.
Mood and Mental Wellness Folate Vitamin B9 helps support brain chemicals and promotes a balanced mood.
Immunity Booster High in Vitamin C and A strengthens immunity and protects against oxidative stress.
Iron for Energy Good source of iron supports RBC production and helps reduce fatigue and weakness.
Storage:
Refrigerate soon after purchase Keeps them crisp and fresh.
Store unwashed Avoid moisture to prevent spoilage.
Use breathable bag Cloth or perforated cover works best.
Wash before cooking only Retains crunch and freshness.
Best used within 3 to 5 days Enjoy maximum taste and nutrition.
Keep away from excess moisture Prevents softening and decay.',1,E'100.00',E'kg',E'90.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/beans_french.webp',E'/uploads/products/beans_french.webp',NULL,NULL,true,true,E'10.00','2026-07-28T17:03:12.264Z','2026-07-30T19:10:22.613Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (16,E'Red Radish',NULL,E'Organic Red Radish Bright and fresh from the soil, our organic red radish brings a crisp texture and natural goodness to your plate. Grown in clean chemical free farms, each radish is carefully harvested to preserve its vibrant color and peppery freshness.Slice into one and enjoy a satisfying crunch with a mild spicy and juicy flavor that enhances any dish. Whether added to salads, paired with curd rice, included in sambar, or served as a crunchy side, these radishes add a refreshing touch to everyday meals.
Nutritional Benefits of Organic Red Radish:
Vitamin C and antioxidant support Helps support immunity skin health and protection against free radicals
Digestive and weight support High in fiber helps improve digestion reduce constipation and promote fullness
Heart health support Contains potassium that helps maintain healthy blood pressure
Blood sugar balance Natural compounds help support glucose regulation
Nutrient rich Provides vitamins and minerals including Vitamin C potassium calcium magnesium and folate
Supports natural detox Traditionally known to support liver and kidney function
Antimicrobial properties Contains natural compounds that help protect against microbes
Storage Tips for Organic Red Radish:
Refrigerate immediately to keep them fresh and crisp
Remove leafy tops to prevent moisture loss and maintain firmness
Store in a breathable or loose bag avoid airtight containers
Wash only before use to maintain freshness
Use within 3 to 5 days for best flavor
Keep away from excess moisture to prevent softening',1,E'89.90',E'kg',E'70.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/red_radish.webp',E'/uploads/products/red_radish.webp',NULL,NULL,true,true,E'22.14','2026-07-28T17:03:12.265Z','2026-07-30T19:10:22.669Z',E'89.90',E'89.90',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (17,E'Baby Corn Peeled',NULL,E'Health Benefits:
Low in calories, suitable for weight management
Good source of fiber, supports digestion
Contains vitamins like B and C, supports overall health
Provides antioxidants that help protect the body
Supports heart health with its nutrient content
Light and easy to digest
Storage Tips:
Store in the refrigerator to maintain freshness
Keep in an airtight container or sealed cover
Do not wash before storing to avoid moisture buildup
Use within 2 to 3 days for best quality
Keep away from excess moisture to prevent spoilage',1,E'85.00',E'pack',E'65.00',NULL,E'0.250',E'kg',E'99.75',NULL,E'/uploads/products/baby_corn_peeled.webp',E'/uploads/products/baby_corn_peeled.webp',NULL,NULL,true,true,E'23.53','2026-07-28T17:03:12.265Z','2026-07-30T19:10:22.605Z',E'85.00',E'85.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (18,E'Baby Potato',NULL,E'Our Organic Baby Potatoes are like little bundles of warmth straight from the soil. Grown naturally in rich, chemical-free farms, each potato is carefully harvested young, holding onto its tender skin, soft texture, and naturally creamy tasteThere is something truly comforting about baby potatoes their smooth bite, their ability to soak up flavors, and the way they turn simple dishes into soulful meals. Whether roasted to golden perfection, tossed in a spicy curry, added to biryani, or simply sauteed with herbs they bring a homely richness to every plate.
Nutritional Benefits:
Rich in Potassium Supports heart health, muscle function, and helps maintain healthy blood pressure.
Vitamin C Boost Strengthens immunity, protects cells, and supports healthy skin through collagen.
Fiber Rich Goodness Especially in the skin supports digestion and keeps you full longer.
Vitamin B6 Support Helps boost metabolism and supports brain function.
Antioxidant Power Contains carotenoids and anthocyanins helps reduce inflammation and fight free radicals.
Sustained Energy Source Rich in complex carbs provides steady energy without sudden sugar spikes.
Mineral Rich Skin Packed with iron, phosphorus and essential minerals especially when eaten whole.
Naturally Gluten Free A safe and wholesome option for gluten sensitive diets.
Storage tips:
Keep Them in the Dark Store in a dark corner or pantry light can turn them green and slightly bitter.
Let Them Breathe Naturally Avoid plastic bags use a basket, jute, or paper bag so they stay fresh longer.
Keep Away from Fruits Do not store near onions or fruits like apples they release gases that speed up spoilage.
Spread Do Not Pile Give them space instead of stacking this prevents bruising and keeps them firm.
Cool Not Cold Room temperature is best refrigeration can affect taste and texture.
Check Occasionally Remove any sprouting or soft potatoes early keeps the rest fresh and healthy.',1,E'110.00',E'kg',E'90.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/baby_potato.webp',E'/uploads/products/baby_potato.webp',NULL,NULL,true,true,E'18.18','2026-07-28T17:03:12.266Z','2026-07-30T19:10:22.606Z',E'110.00',E'110.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (19,E'Banana Flower',NULL,E'Like unwrapping a gift from nature, every layer of our Organic Banana Flower reveals fresh, tender florets packed with natural goodness. Grown without chemicals or artificial treatments, each flower is carefully handled and cleaned to bring authentic taste straight to your kitchen.
With its unique texture and mildly earthy flavor, banana flower transforms everyday dishes into something special from traditional poriyal and vadai to rich curries and healthy salads. It is not just food, it is a wholesome, nourishing experience rooted in tradition.
Nutritional Benefits:
Fights Infections Natural compounds help prevent harmful bacterial growth.
Womens Health Support Helps reduce menstrual discomfort and supports hormonal balance.
Blood Sugar Control Supports better glucose uptake and helps manage sugar levels.
Mood Booster Rich in magnesium to reduce stress and promote a positive mood.
Heart Health Antioxidants help reduce oxidative stress and support heart wellness.
Supports Lactation Natural galactagogue that may help improve breast milk production.
Anti Aging Support Vitamin C and antioxidants help reduce cellular damage and aging effects.
Kidney Health Supports kidney function and may help reduce risk of stones.
Improves Iron Levels Helps reduce anemia and boosts energy levels.
Digestive Health Alkaline nature relieves acidity, improves digestion and prevents constipation.
Storage:
Store whole and uncut Retains freshness and prevents drying.
After cutting Soak florets in buttermilk or turmeric water to avoid discoloration.
Use airtight container Keeps prepared florets fresh.
Use within 2 to 3 days Best taste and nutrition when fresh.
Avoid exposure to air Prevents darkening and bitterness.',1,E'45.00',E'piece',E'30.00',NULL,E'0.250',E'piece',E'99.75',NULL,E'/uploads/products/banana_flower.webp',E'/uploads/products/banana_flower.webp',NULL,NULL,true,true,E'33.33','2026-07-28T17:03:12.267Z','2026-07-30T19:10:22.608Z',E'45.00',E'45.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (20,E'Beetroot',NULL,E'Health Benefits:
Rich in iron, supports hemoglobin and blood health
Contains antioxidants, supports overall wellness
High in fiber, aids digestion
Supports heart health and healthy blood circulation
May help improve stamina and energy levels
Good source of vitamins and minerals
Storage Tips:
Store in the refrigerator to maintain freshness
Keep unwashed in a breathable or loose container
Remove leafy tops before storing to prevent moisture loss
Use within 5 to 7 days for best quality
Wash only before use to avoid spoilage',1,E'160.00',E'kg',E'144.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/beetroot.webp',E'/uploads/products/beetroot.webp',NULL,NULL,true,true,E'10.00','2026-07-28T17:03:12.268Z','2026-07-30T19:10:22.615Z',E'160.00',E'160.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (21,E'Mango sendura',NULL,E'Health Benefits:
Rich in vitamin C, supports immunity
Contains vitamin A, good for eye health
Provides antioxidants that support overall wellness
Aids digestion with natural enzymes
Gives quick natural energy from fruit sugars
Supports skin health and glow
Storage Tips:
Keep unripe mangoes at room temperature to ripen
Store in a cool, dry place away from sunlight
Refrigerate once ripe to extend freshness
Do not stack heavily to avoid bruising
Consume within a few days after ripening for best taste',2,E'200.00',E'kg',E'180.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mango_sendura.webp',E'/uploads/products/mango_sendura.webp',NULL,NULL,true,true,E'10.00','2026-07-28T17:03:12.268Z','2026-07-30T19:10:21.096Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (22,E'Mango thotapuri',NULL,E'Health benefits:                                                                                                                                                                                                                                                                                                                                                                          Rich in vitamin C, supports immunity
Contains vitamin A, supports eye health
Aids digestion due to natural enzymes and slight acidity
Low in sugar compared to sweeter mango varieties
Provides antioxidants that support overall wellness
Helps refresh the body and stimulates appetite
Storage Tips:
Keep unripe mangoes at room temperature until they ripen
Store in a cool and dry place away from direct sunlight
Refrigerate once ripe to maintain freshness
Avoid stacking to prevent bruising
Consume within a few days after ripening for best quality',2,E'120.00',E'kg',E'90.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mango_thotapuri.webp',E'/uploads/products/mango_thotapuri.webp',NULL,NULL,true,true,E'25.00','2026-07-28T17:03:12.269Z','2026-07-30T19:10:21.098Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (23,E'Mango alphonsa',NULL,E'Health Benefits:
Rich in vitamin C, supports immunity
High in vitamin A, promotes eye health
Contains antioxidants that support overall wellness
Provides natural energy from its rich fruit sugars
Supports skin health and glow
Aids digestion with natural enzymes
Storage Tips:
Keep unripe mangoes at room temperature to ripen
Store in a cool and dry place away from sunlight
Refrigerate once ripe to extend freshness
Handle gently to avoid bruising
Consume within a few days after ripening for best taste and quality',2,E'280.00',E'kg',E'240.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mango_alphonsa.webp',E'/uploads/products/mango_alphonsa.webp',NULL,NULL,true,true,E'14.29','2026-07-28T17:03:12.270Z','2026-07-30T19:10:21.092Z',E'280.00',E'280.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (24,E'Mango banganapalli',NULL,E'Health Benefits:
Rich in vitamin C, supports immunity
High in vitamin A, promotes eye health
Provides antioxidants that support overall wellness
Gives natural energy from fruit sugars
Supports skin health and glow
Aids digestion with natural enzymes

Storage Tips:
Keep unripe mangoes at room temperature until they ripen
Store in a cool and dry place away from direct sunlight
Refrigerate once ripe to extend freshness
Handle carefully to avoid bruising
Consume within a few days after ripening for best quality and taste',2,E'250.00',E'kg',E'210.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/mango_banganapalli.webp',E'/uploads/products/mango_banganapalli.webp',NULL,NULL,true,true,E'16.00','2026-07-28T17:03:12.271Z','2026-07-30T19:10:21.093Z',E'250.00',E'250.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (25,E'Mango himampasand',NULL,E'A delicious way to enjoy both taste and nutrition! Organic Imam Pasand Mango ‚?? Royal Taste, Naturally Sweet
Indulge in the luxurious flavor of Organic Imam Pasand Mango‚??renowned for its rich aroma, buttery texture, and exceptional sweetness. Grown naturally without chemicals, this premium variety offers a melt-in-the-mouth experience like no other. Handpicked at perfect ripeness, each mango delivers a unique blend of sweetness with a hint of tang, making it a true delicacy for mango lovers. Why you‚??ll love it: 100% organic & chemical-free, rich aroma with exquisite sweetness, soft buttery melt-in-mouth texture, perfect for desserts, smoothies, or enjoying fresh. A royal mango experience‚??pure, flavorful, and irresistibly delicious!
Storage Tips:
Ripen naturally‚??keep at room temperature until soft and fragrant. Refrigerate when ripe‚??extends freshness for 3‚??5 days. Keep dry & ventilated‚??avoid moisture buildup. After cutting‚??store in an airtight container in the fridge. Consume cut fruit within 1‚??2 days for best taste.
Benefits:
Rich in Vitamin C & A‚??supports immunity and eye health. Boosts digestion‚??contains natural enzymes for better digestion. Good for skin‚??promotes a healthy glow. Natural energy booster‚??packed with natural sugars. Antioxidant-rich‚??helps protect overall health.',2,E'380.00',E'kg',E'345.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/imampasand.webp',E'/uploads/products/imampasand.webp',NULL,NULL,true,true,E'9.21','2026-07-28T17:03:12.271Z','2026-07-30T19:10:21.095Z',E'380.00',E'380.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (26,E'Banana red',NULL,E'Health Benefits:
Rich in vitamin C, supports immunity
Contains vitamin B6, supports energy and brain health
High in fiber, aids digestion and prevents constipation
Provides antioxidants that support overall wellness
Good source of potassium, supports heart health
Gives natural energy and helps maintain stamina
Storage Tips:
Keep at room temperature until fully ripe
Store in a cool and dry place away from sunlight
Do not refrigerate when unripe as it slows ripening
Refrigerate once ripe to extend freshness
Consume within a few days after ripening for best taste and quality',2,E'180.00',E'kg',E'150.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/banana_red.webp',E'/uploads/products/banana_red.webp',NULL,NULL,true,true,E'16.67','2026-07-28T17:03:12.272Z','2026-07-30T19:10:21.065Z',E'180.00',E'180.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (27,E'Banana nendram',NULL,E'Health Benefits:
Rich in fiber, supports digestion and gut health
Provides sustained energy from complex carbohydrates
Good source of potassium, supports heart health and muscle function
Contains vitamin A, supports eye health
Helps in healthy weight gain when included in a balanced diet
Supports overall strength and stamina

Storage Tips:
Keep at room temperature until ripe
Store in a cool and dry place away from direct sunlight
Do not refrigerate when unripe as it affects ripening
Refrigerate once ripe to slow down spoilage
Consume within a few days after ripening for best taste and quality',2,E'145.00',E'kg',E'145.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/banana_nendram.webp',E'/uploads/products/banana_nendram.webp',E'https://res.cloudinary.com/ditswwprz/image/upload/v1785418099/thavaram/products/products_1785418098662.webp',E'thavaram/products/products_1785418098662',true,true,E'21.62','2026-07-28T17:03:12.272Z','2026-07-30T19:16:59.419Z',E'145.00',E'145.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (28,E'strawberry',NULL,E'Health Benefits:
Rich in vitamin C, supports immunity and skin health
High in antioxidants, supports overall wellness
Good source of fiber, aids digestion
Supports heart health and healthy blood circulation
Low in calories, suitable for weight management
May help improve skin glow and reduce inflammation

Storage Tips:
Store in the refrigerator to maintain freshness
Do not wash before storing to prevent spoilage
Keep in a breathable container or lined box
Wash only before consumption
Consume within 2 to 3 days for best taste and quality',2,E'250.00',E'pack',E'195.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/strawberry.webp',E'/uploads/products/strawberry.webp',NULL,NULL,true,true,E'22.00','2026-07-28T17:03:12.273Z','2026-07-30T19:10:21.110Z',E'250.00',E'250.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (29,E'Avacado',NULL,E'Health Benefits:
Rich in healthy fats, supports heart health
Good source of fiber, aids digestion
Contains potassium, helps regulate blood pressure
Provides vitamins E and C, supports skin health
Supports brain function with healthy fats
Helps in nutrient absorption from other foods

Storage Tips:
Keep unripe avocados at room temperature to ripen
Store in a cool and dry place away from sunlight
Refrigerate once ripe to extend freshness
If cut, cover with lemon juice and store in an airtight container
Consume within 1 to 2 days after cutting for best quality',2,E'340.00',E'kg',E'290.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/avacado.webp',E'/uploads/products/avacado.webp',NULL,NULL,true,true,E'14.71','2026-07-28T17:03:12.274Z','2026-07-30T19:10:21.060Z',E'340.00',E'340.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (30,E'coconut',NULL,E'Organic CoconutFresh, naturally grown, and full of goodness, our organic coconuts are cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Harvested at the right maturity, they offer rich, flavorful flesh and refreshing natural water perfect for everyday use.Packed with essential nutrients, organic coconut is a great source of healthy fats, fiber, and minerals that support energy, digestion, and overall wellness. Whether used for cooking, baking, making chutneys, or enjoying fresh coconut water, it adds taste and nutrition to every meal.With its natural freshness and farm direct quality, this coconut brings pure, tropical goodness straight from organic farms to your kitchen.
Nutritional Benefits:
Healthy Fats (MCTs) MCTs are quickly used as instant energy or converted into ketones for brain fuel.
Hydration Support Coconut water is rich in potassium, magnesium, and calcium to maintain electrolyte balance.
Heart Health Helps support healthy HDL cholesterol levels and cardiovascular function.
Immune Support Contains lauric acid with antibacterial and antiviral properties that support immunity.
Blood Sugar Support Fiber and healthy fats help slow sugar absorption and maintain steady energy levels.
Storage Tips:
Whole brown coconuts Store in a cool dry place like a pantry. They can last 2 to 4 months at room temperature.
Young green coconuts Refrigerate immediately and use within 1 to 2 weeks.
Fresh coconut meat After opening, store in an airtight container in the fridge and consume within 4 to 5 days.',1,E'65.00',E'piece',E'70.00',NULL,E'1.000',E'piece',E'99.00',NULL,NULL,NULL,E'https://res.cloudinary.com/ditswwprz/image/upload/v1785418356/thavaram/products/products_1785418355340.webp',E'thavaram/products/products_1785418355340',true,false,E'12.50','2026-07-28T17:03:12.274Z','2026-07-30T19:10:22.637Z',E'65.00',E'65.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (31,E'Broccoli',NULL,E'Organic Broccoli
Fresh, vibrant, and naturally grown, our organic broccoli is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Carefully harvested at peak freshness, it offers a crisp texture and a mildly earthy, slightly sweet flavor perfect for healthy everyday meals.
Loaded with essential nutrients, organic broccoli is rich in fiber, vitamin C, vitamin K, and powerful antioxidants that support immunity and overall wellness. Its versatility makes it ideal for stir fries, curries, steaming, roasting, or adding to salads.With its deep green florets and farm fresh quality, this broccoli brings clean, wholesome goodness straight from organic farms to your kitchen.
Why you will love our Organic Broccoli
Pure and chemical free
Fresh and crunchy
Packed with nutrients
Easy to cook
Farm fresh quality
Healthy, simple, and delicious
Nutritional Benefits:
Boosts Immunity High in vitamin C to help fight infections.
Supports Digestion Rich in fiber for a healthy gut.
Heart Health Antioxidants help reduce inflammation.
Bone Strength Contains vitamin K and calcium.
Detox Support Natural compounds help cleanse the body.
Low in Calories Great for weight management.
Storage Tips:
Refrigerate quickly Keep it in the fridge to stay fresh.
Do not wash before storing Wash only before use to avoid moisture buildup.
Use a loose or perforated bag Allows airflow and keeps it crisp.
Store in crisper drawer Helps maintain freshness and texture.
Wrap cut pieces Keep in an airtight container after cutting.
Use within 3 to 5 days Best taste and nutrition.',1,E'225.00',E'kg',E'198.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/broccoli.webp',E'/uploads/products/broccoli.webp',NULL,NULL,true,false,E'12.00','2026-07-28T17:03:12.275Z','2026-07-30T19:10:22.625Z',E'225.00',E'225.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (32,E'Cabbage',NULL,E'Organic CabbageFresh, crisp, and naturally grown, our organic cabbage is cultivated without the use of synthetic pesticides, chemical fertilizers, or genetically modified organisms. Carefully harvested at peak maturity, it delivers a mild, slightly sweet flavor and a satisfying crunch perfect for a wide variety of dishes.
Rich in essential nutrients, organic cabbage is an excellent source of dietary fiber, vitamin C, vitamin K, and antioxidants that support overall health and immunity. Its versatility makes it ideal for salads, stir fries, curries, soups, and traditional dishes like coleslaw or fermented foods such as sauerkraut.
Why you will love our Organic Cabbage
Pure and chemical free
Fresh and super crunchy
Rich in nutrients
Easy for any dish
Farm fresh quality
Healthy, simple, and delicious
Nutritional Benefits:
Boosts Immunity Rich in vitamin C to help your body fight infections.
Good for Digestion High in fiber supports a healthy gut and smooth digestion.
Supports Heart Health Contains antioxidants that help reduce inflammation.
Low in Calories Perfect for weight management and healthy eating.
Strong Bones Packed with vitamin K for bone strength.
Detox Support Natural compounds help cleanse the body.
Storage Tips:
Refrigerate immediately Keep it in the fridge to stay fresh longer.
Do not wash before storing Moisture can cause spoilage wash only before use.
Use a loose bag Store in a perforated or loosely closed bag to maintain airflow.
Keep in crisper drawer Helps retain freshness and crunch.
Wrap cut cabbage Cover cut portions with cling wrap or store in an airtight containe',1,E'100.00',E'kg',E'65.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/cabbage.webp',E'/uploads/products/cabbage.webp',NULL,NULL,true,false,E'35.00','2026-07-28T17:03:12.275Z','2026-07-30T19:10:22.626Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (33,E'Potato',NULL,E'Our organic potatoes are naturally grown without the use of synthetic pesticides or chemicals, ensuring safe, wholesome, and farm-fresh quality. Carefully selected and harvested, these potatoes have a smooth texture, earthy flavor, and excellent cooking versatility.Perfect for everyday meals, they can be used in curries, fries, mashed dishes, and snacks. Packed with natural nutrients and energy, organic potatoes are a staple for every kitchen.
Why you will love our Organic Potatoes100 percent organically grownFresh, firm, and naturally flavorfulFree from harmful chemicalsRich in nutrients and energyIdeal for a variety of dishes
Nutritional Benefits of Organic Potatoes:
Good source of energy Rich in carbohydrates for daily energy
High in fiber Supports digestion and gut health
Supports heart health Contains potassium that helps regulate blood pressure
Boosts immunity Provides Vitamin C and antioxidants
Low in fat Naturally fat free and suitable for balanced diets
Rich in vitamins and minerals Includes Vitamin B6 potassium and iron
Good for brain function Nutrients help support nerve and brain health
Naturally gluten free Safe option for gluten sensitive diets
Storage Tips:
Store in a cool dark place Keep away from sunlight to prevent sprouting
Keep dry Moisture can cause rotting
Use breathable storage Store in paper bags mesh bags or baskets for airflow
Avoid refrigeration Can affect taste and texture
Keep away from onions They may spoil faster when stored together
Remove sprouts if any Cut off before use if still firm
Use within 1 to 2 weeks for best taste and freshness',1,E'100.00',E'kg',E'80.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/potato.webp',E'/uploads/products/potato.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.276Z','2026-07-30T19:10:22.667Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (34,E'Papaya',NULL,E'Organic papaya (papaya) is a naturally grown tropical fruit cultivated without synthetic chemicals or fertilizers . Its smooth, golden-orange flesh is juicy, sweet, and delightfully fragrant , making every bite a refreshing tropical experience.
Ideal for fresh consumption, smoothies, fruit salads, or gourmet desserts , papaya combines naturally luscious flavor with wholesome nutrition. Rich in vitamins A and C, antioxidants, and digestive enzymes , it supports immunity, skin health, digestion, and overall wellness.
Organic papaya is a perfect blend of tropical indulgence and natural vitality‚??vibrant, flavorful, and nourishing .

 Storage Tips for Papaya:
1. Let it ripen naturally 
 Keep unripe papayas at room temperature until they soften slightly and emit a sweet aroma .
2. Refrigerate when ripe 
 Once softened, store in the fridge to preserve freshness and flavor for 2‚??3 days .
3. Handle gently 
 Papaya flesh is delicate‚??cut or scoop carefully to maintain its creamy texture .
4. Store cut pieces properly 
 Use an airtight container for cut fruit and consume within a day for optimal taste and juiciness .

 Health Benefits of Organic Papaya:
 Digestive support
 Contains natural enzymes like papain to aid smooth digestion .
 Immunity booster
 Vitamin C and antioxidants help strengthen the body‚??s defenses .
 Skin & glow magic
 Vitamins A and C promote radiant, healthy skin .
 Natural energy & hydration
 Juicy, sweet flesh replenishes fluids and provides a gentle energy boost .
 Naturally sweet & nourishing
 Satisfies cravings while supporting overall wellness .',2,E'90.00',E'kg',E'80.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/papaya.webp',E'/uploads/products/papaya.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.277Z','2026-07-30T19:10:21.101Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (35,E'Ragi Flour',NULL,E'Health Benefits:
High in calcium, supports strong bones and teeth
Low glycemic index, helps control blood sugar levels
Rich in fiber, improves digestion and keeps you full
Good source of iron, supports energy and hemoglobin
Naturally gluten-free, suitable for gluten intolerance
Supports heart health by helping manage cholesterol

How to Cook:

Ragi Porridge
Mix ragi flour with water to avoid lumps
Cook on low heat, stirring until thick
Add milk and jaggery for sweet or buttermilk and salt for savory


Ragi Roti
Mix ragi flour with warm water and salt
Knead into a soft dough
Pat into flatbread and cook on a hot pan',8,E'210.00',E'kg',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ragi_flour.webp',E'/uploads/products/ragi_flour.webp',NULL,NULL,true,false,E'7.14','2026-07-28T17:03:12.278Z','2026-07-30T19:10:21.640Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (36,E'Ooty Carrot',NULL,E'From the cool mist kissed hills of Ooty comes our Organic Ooty Carrot crisp sweet and naturally vibrant orange Grown slowly in rich mountain soil without chemicals each carrot develops a naturally rich flavor firm texture and refreshing sweetness that comes from high altitude farming Every bite feels fresh whether eaten raw as a crunchy snack blended into juice grated into salads or cooked into comforting dishes It adds both taste and freshness to everyday meals
Key Nutritional Benefits of Carrots:
Supports eye health Rich in beta carotene vitamin A and antioxidants like lutein and zeaxanthin which help maintain good vision and protect the retina
Boosts immunity Vitamins A and C help strengthen body defenses and support protection against infections
Supports heart health Contains potassium which helps regulate blood pressure and antioxidants that support circulation
Helps manage weight Low in calories and high in fiber helping you feel full and support balanced eating
Balances blood sugar Low glycemic index with fiber that helps maintain stable glucose levels
Supports brain health Antioxidants and anti inflammatory compounds help support memory and focus
May reduce cancer risk Contains beta carotene and other antioxidants that help protect cells
Improves digestion Fiber supports smooth digestion and gut health
Supports healthy skin Vitamin A helps maintain skin repair and overall skin health
Storage Tips:
Refrigerate immediately to keep carrots fresh and crisp
Remove green tops to prevent moisture loss
Store in breathable bags such as cloth or perforated covers
Do not wash before storing to maintain freshness
Use within 5 to 7 days for best taste and quality
Avoid excess moisture to prevent softening and spoilage',1,E'150.00',E'kg',E'125.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ooty_carrot.webp',E'/uploads/products/ooty_carrot.webp',NULL,NULL,true,false,E'16.67','2026-07-28T17:03:12.279Z','2026-07-30T19:10:22.664Z',E'150.00',E'150.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (37,E'Ladys Finger',NULL,E'Organic Fresh Ladies Finger (Okra) ‚?? Tender, Nutritious and Naturally Grown
Our organic ladies finger is naturally grown without synthetic pesticides or chemicals, bringing you fresh, safe, and nutritious produce straight from the farm. Carefully harvested at the right stage, each pod is tender, vibrant, and full of natural flavor. Perfect for a variety of dishes such as curries, stir-fries, and fries, it adds both taste and nutrition to your meals. Its soft texture and rich nutrients make it an essential ingredient in a healthy kitchen.
Why You Will Love Our Organic Ladies Finger
Pesticide-Free ‚?? Grown using natural farming methods
Tender Texture ‚?? Harvested young to ensure soft, non-woody pods
Nutrient Dense ‚?? Rich in folate and Vitamin K
Eco-Friendly ‚?? Better for you and the environment
Nutritional Benefits:
Rich in Fiber ‚?? Supports digestion and gut health
Good for Heart Health ‚?? Helps manage cholesterol levels
Supports Blood Sugar Control ‚?? Slows sugar absorption
Boosts Immunity ‚?? Contains Vitamin C and antioxidants
Low in Calories ‚?? Suitable for weight management
Rich in Vitamins and Minerals ‚?? Source of Vitamins A, C, K, folate, and magnesium
Good for Skin and Hair ‚?? Nutrients support healthy skin and hair
Anti-inflammatory ‚?? Helps reduce inflammation naturally
Storage Tips:
Keep it dry and avoid washing before storing
Refrigerate properly in a paper bag or breathable cover
Use perforated bags to allow air circulation
Avoid excess moisture to prevent sliminess
Handle gently to prevent bruising
Use within 2 to 3 days for best taste and nutrition',1,E'120.00',E'kg',E'90.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ladys_finger.webp',E'/uploads/products/ladys_finger.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.280Z','2026-07-30T19:10:22.657Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (38,E'Sweet Corn',NULL,E'naturally sweet, our organic sweet corn is grown without chemicals pesticides or GMOs. Harvested at peak ripeness, each cob is filled with golden kernels that are tender flavorful and full of freshness.Perfect for a variety of dishes, it can be enjoyed boiled roasted or added to salads soups and stir fries, bringing natural sweetness and crunch to every meal.
Nutritional Benefits of Organic Sweet Corn:
Energy booster Rich in natural carbohydrates that provide steady energy
Rich in fiber Supports healthy digestion and helps you feel full
Supports eye health Contains antioxidants like lutein that support vision
Immune support Provides vitamins such as Vitamin C that help strengthen immunity
Heart friendly Helps support healthy cholesterol levels
Supports skin health Antioxidants help protect cells and promote healthy skin
B complex vitamins Supports metabolism and overall body function
Storage Tips for Organic Sweet Corn:
Refrigerate immediately to keep kernels fresh
Keep husk on to retain moisture and natural sweetness
Do not wash before storing wash only before use
After husking store in an airtight container and use within 2 to 3 days
For long storage blanch and freeze kernels
Best consumed fresh for maximum sweetness and flavor',1,E'54.40',E'piece',E'42.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/sweet_corn.webp',E'/uploads/products/sweet_corn.webp',NULL,NULL,true,false,E'22.79','2026-07-28T17:03:12.281Z','2026-07-30T19:10:22.674Z',E'54.40',E'54.40',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (39,E'Pasalai Keerai',NULL,E'Fresh organic product',1,E'55.00',E'bunch',E'40.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/pasalai_keerai.webp',E'/uploads/products/pasalai_keerai.webp',NULL,NULL,true,false,E'27.27','2026-07-28T17:03:12.282Z','2026-07-30T19:10:22.666Z',E'55.00',E'55.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (40,E'Mango Raw',NULL,E'Our organic raw mango is fresh, firm, and naturally grown without chemicals or pesticides. Carefully harvested at the right unripe stage, it delivers a sharp tangy flavor and crisp texture that enhances traditional recipes.
Ideal for making pickles, chutneys, curries, salads, and refreshing summer drinks like aam panna, it adds a delicious sour twist to your cooking.
Packed with natural nutrients, antioxidants, and fiber, raw mango supports digestion and overall wellness. Enjoy this farm-fresh raw mango for a tangy, healthy, and flavorful experience.
Nutritional Benefits of Organic Raw Mango:
Rich in Vitamin C Boosts immunity and helps protect against infections
Aids Digestion Contains natural acids and fiber that support healthy digestion and reduce constipation
Supports Hydration High water content helps keep the body cool and refreshed in hot weather
Good for Skin Health Antioxidants help promote clear healthy skin
Boosts Metabolism Helps support metabolism and energy levels
Rich in Antioxidants Helps protect cells from damage and supports overall wellness
Supports Liver Health Traditionally associated with supporting liver function
Storage Tips for Organic Raw Mango:
Keep your organic raw mangoes firm and fresh
To keep them raw store in the refrigerator in a breathable or paper bag to slow ripening and keep them crisp for up to 2 weeks
To ripen keep at room temperature in a cool dark place wrap in newspaper or place in rice to speed up ripening
Avoid plastic bags sealed plastic traps moisture and causes quick spoilage
For long storage peel slice or grate and freeze in an airtight container for up to 6 months
Pickling prep add salt and turmeric to cut pieces to reduce moisture and preserve freshness
Keep dry wash only before use to prevent spoilage',1,E'170.00',E'kg',E'150.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mango_raw.webp',E'/uploads/products/mango_raw.webp',NULL,NULL,true,false,E'11.76','2026-07-28T17:03:12.283Z','2026-07-30T19:10:22.660Z',E'170.00',E'170.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (41,E'Green Chilli',NULL,E'Organic Green Chillies Our organic green chillies are freshly harvested from chemical free farms, delivering a vibrant color, crisp texture, and natural pungency. Grown without pesticides or synthetic fertilizers, they bring pure, authentic flavor to your kitchen.These chillies add the perfect spicy kick to your dishes, whether it is curries, chutneys, stir fries, or salads. Their fresh aroma and sharp taste enhance every recipe effortlessly.Rich in natural nutrients and antioxidants, organic green chillies not only spice up your meals but also support overall health.Add a burst of freshness and heat to your cooking with these farm fresh organic green chillies.
Nutritional Benefits:
Rich in Vitamin C Boosts immunity and helps fight infections.
Good for Metabolism Helps improve metabolism and supports fat burning.
Packed with Antioxidants Protects the body from harmful free radicals.
Supports Eye Health Contains Vitamin A that supports better vision.
Improves Digestion Stimulates digestive juices and enhances appetite.
Heart Friendly Helps improve blood circulation and supports heart health.
Natural Pain Relief Contains capsaicin that helps reduce pain and inflammation.
Storage Tips:
Remove stems Helps prevent spoilage and keeps chillies fresh longer.
Keep dry Always wipe off moisture to avoid mold and rotting.
Wrap and store Use a paper towel inside an airtight container or bag to absorb moisture.
Refrigerate Store in the vegetable drawer to maintain freshness and color.
Freeze extra Suitable for long term storage and can be used directly while cooking.
Make paste Grind with salt and oil if they soften to extend shelf life.',1,E'170.00',E'kg',E'150.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/green_chilli.webp',E'/uploads/products/green_chilli.webp',NULL,NULL,true,false,E'11.76','2026-07-28T17:03:12.284Z','2026-07-30T19:10:22.652Z',E'170.00',E'170.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (42,E'Garlic Local',NULL,E'Organic Local Garlic

Simple, powerful, and full of traditional goodness, our organic local garlic is grown naturally without chemicals, pesticides, or artificial enhancers. With its strong aroma and bold, earthy flavor, this native variety adds depth and richness to every dish.Carefully harvested and naturally cured, each clove carries the essence of farm fresh purity. Whether it is used in tadka, blended into chutneys, or included in home remedies, local garlic brings warmth, taste, and health to your everyday cooking. Straight from organic farms to your kitchen, it is a staple you can trust.
Nutritional Benefits:
Metabolism Booster Helps stimulate metabolism and supports better digestion and nutrient absorption.
Daily Immunity Shield Strengthens the body‚??s natural defense system to fight seasonal illnesses.
Blood Purifier Supports natural cleansing of the blood and promotes overall wellness.
Circulation Support Improves blood flow and helps efficient delivery of oxygen and nutrients.
Respiratory Relief Traditionally used to ease cold, cough, and congestion.
Natural Vitality Boost Helps reduce fatigue and maintain steady energy levels.
Gut Friendly Encourages healthy gut bacteria and supports digestive balance.
Skin Wellness Antioxidants help maintain clear and healthy looking skin.
Storage Tips:
Air storage Keep in a ventilated basket or mesh bag.
Cool and dark Store in a dry shaded place away from heat.
Keep whole Do not separate cloves until use.
Avoid refrigeration Prevents sprouting and preserves flavor.
Peeled storage Store peeled cloves in an airtight container in the refrigerator and use quickly.
Check regularly Remove soft or sprouting cloves early.',1,E'320.00',E'kg',E'275.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/garlic_local.webp',E'/uploads/products/garlic_local.webp',NULL,NULL,true,false,E'14.06','2026-07-28T17:03:12.285Z','2026-07-30T19:10:22.647Z',E'320.00',E'320.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (43,E'Garlic Hill',NULL,E'Organic Hill Garlic Strong, aromatic, and packed with natural goodness, our organic hill garlic is grown in pristine hill regions free from chemicals, pesticides, and artificial treatments. Smaller in size but richer in flavor, each clove carries an intense aroma and a bold taste that elevates every dish.Carefully harvested and sun cured, this traditional variety is known for its medicinal value and purity. Whether added to curries, chutneys, rasam, or home remedies, hill garlic brings warmth, depth, and authentic flavor to your cooking. Straight from the hills to your kitchen, it is nature‚??s powerful ingredient in its purest form.
Nutritional Benefits:
Immunity Booster Rich in allicin that helps fight infections and strengthen immunity.
Heart Health Supports healthy cholesterol levels and improves blood circulation.
Natural Antibiotic Known for antibacterial and antiviral properties.
Detox Support Helps cleanse the body and remove toxins.
Blood Pressure Control Helps regulate blood pressure levels naturally.
Anti Inflammatory Helps reduce inflammation and supports overall wellness.
Brain Health Antioxidants help protect brain cells and support brain function.
Storage Tips:
Let it breathe Store in a well ventilated basket or mesh bag to keep it dry and fresh.
Hang for longevity Tie in small bunches and hang in a cool airy place.
Keep bulbs intact Avoid separating cloves until use to maintain flavor and shelf life.
Store in dark Keep in a dark pantry or corner to preserve aroma and nutrients.
Use clay pot Can be stored in an earthen pot for natural moisture control.
Avoid refrigeration Refrigeration may cause sprouting and reduce flavor.
After peeling Store peeled cloves in an airtight container in the refrigerator and use soon.',1,E'527.00',E'kg',E'480.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/garlic_hill.webp',E'/uploads/products/garlic_hill.webp',NULL,NULL,true,false,E'8.92','2026-07-28T17:03:12.285Z','2026-07-30T19:10:22.646Z',E'527.00',E'527.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (44,E'Curry Leaves',NULL,E'Fresh organic product',1,E'20.00',E'bunch',E'15.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/curry_leaves.webp',E'/uploads/products/curry_leaves.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.286Z','2026-07-30T19:10:22.642Z',E'20.00',E'20.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (45,E'Chilli Bajji',NULL,E'Fresh organic product',1,E'150.00',E'kg',E'130.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/chilli_bajji.webp',E'/uploads/products/chilli_bajji.webp',NULL,NULL,true,false,E'13.33','2026-07-28T17:03:12.287Z','2026-07-30T19:10:22.632Z',E'150.00',E'150.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (46,E'Mushroom Button',NULL,E'Organic Button Mushrooms are grown with care patience and purity Freshly harvested from organic farms each mushroom is soft tender and naturally wholesome untouched by chemicals or artificial treatments With their delicate texture and mild earthy flavor these mushrooms blend effortlessly into everyday cooking from comforting curries and creamy soups to stir fries and fresh salads Every bite brings a touch of natural simplicity and nourishment to your plate It is not just an ingredient it is a fresh healthy experience from farm to home
Nutritional Benefits:
Natural immunity support Rich in antioxidants these mushrooms help support the body in handling everyday stress and maintaining overall health
Heart friendly goodness Low in fat and cholesterol free they support heart health and balanced nutrition
Vitamin D source Provides a natural source of Vitamin D which supports bone strength and immunity
Clean energy source Contains B vitamins that help maintain steady energy levels
Supports weight management Low in calories yet filling making them suitable for balanced eating
Boosts overall wellness Contains minerals like selenium and potassium that support body balance and nerve function
Supports digestion Light and easy to digest helping meals feel comfortable
Storage:
Refrigerate immediately to keep them fresh and firm
Use breathable packaging such as a paper bag or original pack and avoid airtight containers
Do not wash before storing to prevent moisture buildup
Clean before use by gently rinsing or wiping
Use within 3 to 5 days for best taste and quality
Keep away from excess moisture to maintain texture and flavor',1,E'100.00',E'kg',E'95.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mushroom_button.webp',E'/uploads/products/mushroom_button.webp',NULL,NULL,true,false,E'5.00','2026-07-28T17:03:12.287Z','2026-07-30T19:10:22.662Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (47,E'Mint Leaves',NULL,E'Fresh Mint Leaves',1,E'50.00',E'bunch',E'40.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/mint_leaves.webp',E'/uploads/products/mint_leaves.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.288Z','2026-07-30T19:10:22.661Z',E'50.00',E'50.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (48,E'Grape paneer',NULL,E'Indulge in farm-fresh Organic Paneer Grapes‚??juicy, soft, and naturally sweet. Grown without chemicals and handpicked at peak ripeness, every bite delivers clean flavor and wholesome nutrition. Why you‚??ll love it: 100% organic & chemical-free, naturally sweet, juicy, and fresh, soft premium texture, rich in antioxidants & nutrients. Perfect for snacking, salads, or gourmet platters‚??freshness you can taste in every bite.
Storage:
Keep your grapes fresh, juicy, and flavorful with these simple tips: Refrigerate immediately‚??store in the fridge at 0‚??4¬∞C to maintain freshness. Consume within 3‚??5 days‚??best enjoyed fresh for optimal taste and nutrition. A little care goes a long way in preserving their natural sweetness and quality.
Health benefits
Rich in antioxidants‚??helps fight free radicals and supports overall wellness. Boosts immunity‚??loaded with vitamin C to strengthen your immune system. Heart-friendly‚??supports healthy blood flow and heart function. Hydrating & refreshing‚??high water content keeps you cool and energized. Aids digestion‚??contains natural fiber for better gut health. Supports skin health‚??antioxidants promote a natural glow.',2,E'225.00',E'pack',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/grape_paneer.webp',E'/uploads/products/grape_paneer.webp',NULL,NULL,true,false,E'13.33','2026-07-28T17:03:12.289Z','2026-07-30T19:10:21.087Z',E'225.00',E'225.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (49,E'Carrot',NULL,E'Organic Country CarrotsFresh from naturally enriched soil, our Organic Country Carrots are vibrant, crunchy, and packed with earthy sweetness. Grown without synthetic pesticides, these traditional desi carrots (often deep red or rich orange) carry higher natural nutrition and a bold, authentic taste that feels close to nature.Every bite is crisp, juicy, and naturally energizing perfect for salads, fresh juice, halwa, curries, or simple raw snacking.
Nutritional Benefits:
High Vitamin A and Beta Carotene Power Rich in beta carotene converted into Vitamin A for strong vision, night vision support, immunity, and healthy skin.
Superior Nutrient Density Organic Advantage Naturally richer in antioxidants like Vitamin C, Vitamin E and calcium due to chemical free farming.
Digestive Wellness Support High fiber helps improve digestion, prevents constipation, and supports gut health.
Heart Health Support Potassium acts as a natural regulator helps maintain blood pressure and supports heart function.
Antioxidant Protection Contains lutein, polyacetylenes and Vitamin C helps fight oxidative stress and supports immunity.
Weight Management Friendly Low in calories around 41 kcal per 100g, high fiber and water keeps you full and supports healthy weight control.
Storage Tips:
Refrigerate immediately Keeps freshness, crunch and sweetness.
Remove green tops Prevents moisture loss and wilting.
Store in breathable bag Cloth or perforated cover works best.
Do not wash before storing Avoids early spoilage.
Wash only before use Maintains natural texture and nutrients.
Use within 5 to 7 days Best taste and nutrition when fresh.
Keep away from excess moisture Prevents softness and decay.',1,E'150.00',E'kg',E'140.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/carrot.webp',E'/uploads/products/carrot.webp',NULL,NULL,true,false,E'6.67','2026-07-28T17:03:12.289Z','2026-07-30T19:10:22.630Z',E'150.00',E'150.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (50,E'Brinjal Long Green',NULL,E'Organic Long Green Brinjal
Like a fresh gift from the fields, our Organic Long Green Brinjal comes with a story of purity, care, and natural goodness. Grown in healthy soil without harmful chemicals, each brinjal is tender, glossy, and full of life.
Carefully harvested at the right time, its smooth skin and soft flesh bring a mild, earthy flavor that beautifully absorbs spices and seasonings. Whether it is a comforting poriyal, smoky fry, stuffed curry, or sambar this humble vegetable transforms everyday meals into something warm, homely, and satisfying.
Nutritional Benefits:
Natural Body Protection Brinjal is rich in antioxidants that help protect your body from everyday stress.
Supports Heart Wellness Low in fat and rich in fiber helps maintain healthy cholesterol levels and supports heart health.
Nourishes Brain Health Contains natural compounds that support brain function helping you stay sharp, calm, and focused.
Helps in Weight Management Light, filling, and low in calories keeps you satisfied without heaviness.
Digestive Comfort Rich in dietary fiber supports smooth digestion and gut health.
Supports Blood Health Contains essential nutrients that help maintain healthy blood flow and energy levels.
Hydration and Freshness High water content helps keep the body refreshed and naturally hydrated.
Storage Tips:
Refrigerate gently Store in vegetable section to keep it fresh.
Keep it dry Avoid moisture to prevent spoilage.
Do not cut before storing Prevents browning and loss of freshness.
Wash before use only Maintains texture and taste.
Use within 3 to 4 days Best flavor when fresh and tender.
Store in open or perforated cover Allows air circulation and keeps it fresh longer.',1,E'100.00',E'kg',E'75.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/brinjal_long_green.webp',E'/uploads/products/brinjal_long_green.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.290Z','2026-07-30T19:10:22.622Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (51,E'Bottle Gourd',NULL,E'Storage Tips  store them at room temperature stemside down , donot refrigerate unripe tomatoes as it amy affect the color and falvour : refrigerate it after riped,  store in a perforated bags dont seal it in a plastic bag

Nutritional content :
"Nutrition in Organic Tomatoes:
Calories: 22.5
Fat: 0.25 grams (g), or 0.32% of the Daily Value (DV)
Sodium: 6.25 milligrams (mg), or 0.27% of the DV 
Carbohydrates: 4.86 g, or 1.77% of the DV 
Fibre: 1.5 g, or 5.36% of the DV 
Added sugars: 0 g, or 0% of the DV 
Protein: 1.1 g, or 2.2% of the DV, Daily recommended dosage of lycopene 15-45 mg / 4-10gm of lycopene in 130gms of tomatoes"
(Anticancer, protects heart, lowers risk for type 2 diabetes Antioxidant property ;riped tomato contains lycopene (fat soluble) which is an antioxidant help protect against cancer, and its bioavailability increases when consumed with little  amount of oil / Chlorogenic Acid: A potent antioxidant that may help lower blood pressure.
 
Anti inflamatory Naringenin: 
A flavonoid found in the skin that may reduce inflammation. vitamin profile:  Rich in vitC a powerful antioxidant/ vit K helps in blood clotting and calcium absorption/ vit A essential for vision/ vit b9 folate/ Fibre : A good source of insoluble fibre which regulates your bowel movements',1,E'90.00',E'kg',E'78.00',NULL,E'0.250',E'kg',E'80.00',NULL,E'/uploads/products/bottle_gourd.webp',E'/uploads/products/bottle_gourd.webp',NULL,NULL,true,false,E'13.33','2026-07-28T17:03:12.291Z','2026-07-30T19:10:22.619Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (52,E'Banana Stem',NULL,E'Crisp, refreshing, and incredibly wholesome, our Organic Banana Stem is harvested from naturally grown banana plants free from chemicals, artificial whitening, or preservatives. With its clean white texture and mild flavor, this humble ingredient is often overlooked, yet it holds powerful health benefits.
From cooling banana stem juice to light buttermilk drinks, comforting poriyal, kootu, and even crunchy salads it adds a unique texture and nourishment to your everyday meals. Straight from farm to your kitchen, it brings purity, freshness, and traditional goodness in every bite.
Nutritional Benefits:
Supports Weight Management High fiber keeps you full longer and helps reduce appetite.
Natural Detoxifier Helps cleanse the body by flushing out toxins.
Urinary Health Support Diuretic properties help prevent UTIs by improving urine flow.
Kidney Health Traditionally known to help prevent and manage kidney stones.
Digestive Health Rich in fiber supports smooth digestion and gut wellness.
Immunity Boost Contains Vitamin B6, Vitamin C and antioxidants for overall health.
Heart and Electrolyte Balance Potassium helps regulate blood pressure and body balance.
Storage:
Refrigerate immediately Keeps it fresh and crisp for longer.
Store in water after cutting Prevents discoloration and keeps freshness.
Keep uncut in fridge Wrap or store in container to avoid drying.
Do not wash before storing Wash only before use to extend shelf life.
Use soon after cutting Best consumed within 1 to 2 days.
Check freshness If it becomes dry or discolored use quickly.',1,E'40.00',E'piece',E'30.00',NULL,E'1.000',E'piece',E'100.00',NULL,E'/uploads/products/banana_stem.webp',E'/uploads/products/banana_stem.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.291Z','2026-07-30T19:10:22.610Z',E'40.00',E'40.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (53,E'Banana Yelaki',NULL,E'Enjoy the rich taste of Organic Yelaki Bananas‚??small in size, big on flavor. Grown naturally without chemicals, these premium bananas are known for their sweet aroma, soft texture, and delightful taste.
Carefully harvested at the right stage, they offer a perfect balance of sweetness and nutrition, making them ideal for everyday snacking or adding to your favorite dishes.
Why you‚??ll love it:
100% organic & chemical-free
Naturally sweet with a rich aroma
Soft, creamy texture
Rich in potassium, fiber & energy
Perfect for a quick snack, kids‚?? lunchboxes, smoothies, or desserts‚??healthy, tasty, and naturally satisfying! ‚?®
Storage:
Store at room temperature: Keep in a cool, dry place away from direct sunlight
Allow natural ripening: Do not refrigerate raw bananas‚??they ripen best outside
Refrigerate when ripe: Once fully ripe, you can refrigerate to slow further ripening (peel may darken, but fruit stays fresh)
Health Benefits:
Rich in potassium: Supports heart health and muscle function
Instant energy boost: Natural sugars make it a perfect quick snack
Good for digestion: Contains fiber that aids gut health
Supports immunity: Provides essential vitamins and nutrients',2,E'165.00',E'kg',E'145.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/banana_yelaki.webp',E'/uploads/products/banana_yelaki.webp',NULL,NULL,true,false,E'12.12','2026-07-28T17:03:12.292Z','2026-07-30T19:10:21.068Z',E'165.00',E'165.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (54,E'Beans Ring',NULL,E'Organic Beetroot

Deep ruby red, earthy, and naturally sweet, our Organic Beetroot is a vibrant root vegetable grown in clean, chemical free soil. Each beetroot is carefully harvested to preserve its rich color, firm texture, and powerful natural nutrition.
When you slice it open, it reveals a stunning crimson heart a true gift from nature that brings both beauty and wellness to your plate. Whether enjoyed in fresh juice, salads, curries, soups, or roasted dishes it adds color, sweetness, and nourishment to every meal.
Nutritional Benefits:
Blood Health and Energy Boost Rich in iron, folate and nitrates supports red blood cell production and helps reduce fatigue.
Heart Health Support Nitrates improve blood flow help regulate blood pressure and support cardiovascular wellness.
Natural Stamina Booster Improves oxygen use in the body enhances endurance, strength, and energy levels.
Strong Immunity Support Vitamin C and antioxidants help strengthen immunity and protect against infections.
Anti Inflammatory Action Betalains help reduce inflammation supporting overall body balance and recovery.
Brain and Focus Support Improves blood flow to the brain supports memory, focus, and mental clarity.
Digestive Wellness High fiber content supports smooth digestion and gut health.
Skin Glow and Detox Support Antioxidants help purify blood supporting naturally glowing and healthy skin.
Storage:
Refrigerate immediately Keeps freshness, firmness and color intact.
Remove leafy tops Prevents moisture loss from the root.
Store unwashed Helps extend shelf life naturally.
Use breathable bag Cloth or perforated cover works best.
Wash only before use Maintains texture and nutrients.
Use within 5 to 7 days Best taste and nutrition when fresh.
Avoid excess moisture Prevents softening and spoilage.',1,E'120.00',E'kg',E'99.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/beans_ring.webp',E'/uploads/products/beans_ring.webp',NULL,NULL,true,false,E'17.50','2026-07-28T17:03:12.292Z','2026-07-30T19:10:22.614Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (55,E'Yellow pumpkin',NULL,E':Health Benefits:
Rich in vitamin A, supports eye health
Contains antioxidants, supports overall wellness
Good source of fiber, aids digestion
Low in calories, suitable for weight management
Supports immunity with vitamins and minerals
Helps maintain healthy skin

Storage Tips:
Store whole pumpkin in a cool and dry place
Keep away from direct sunlight and moisture
Refrigerate after cutting and cover properly
Use cut pieces within 2 to 3 days
Do not wash before storing to prevent spoilage',1,E'90.00',E'kg',E'60.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/yellow_pumpkin.webp',E'/uploads/products/yellow_pumpkin.webp',NULL,NULL,true,false,E'33.33','2026-07-28T17:03:12.293Z','2026-07-30T19:10:22.682Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (56,E'Ooty Beetroot',NULL,E'Organic Ooty Beetroot comes from the cool misty hills of Ooty where it is grown in clean chemical free soil Each beetroot is naturally sweet earthy and rich in nutrients with a deep red color and firm texture When cut it reveals a vibrant interior and can be used in juices salads curries or roasted dishes bringing both flavor and nourishment to everyday meals
Nutritional Benefits:
Powerful antioxidant protection Rich in betalains which help fight inflammation and support cell health
Heart and blood pressure support Natural nitrates help improve circulation and support healthy blood pressure
Energy and stamina booster Supports better oxygen use in the body which may improve endurance
Blood and iron support Contains iron and folate which support healthy blood production
Digestive wellness High in fiber which supports digestion and gut health
Brain function support Helps improve blood flow which supports focus and cognitive function
Liver support Contains natural compounds that assist the body‚??s detox processes
Skin health support Provides nutrients like vitamin C that help maintain healthy skin
Low calorie nutrition Nutrient dense and suitable for balanced diets
Storage Tips:
Refrigerate immediately to keep it fresh and firm
Remove leafy tops to prevent moisture loss
Store unwashed to avoid early spoilage
Use breathable storage such as cloth or perforated bags
Wash only before use
Use within 5 to 7 days for best quality
Avoid excess moisture to prevent rotting',1,E'140.00',E'kg',E'125.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ooty_beetroot.webp',E'/uploads/products/ooty_beetroot.webp',NULL,NULL,true,false,E'10.71','2026-07-28T17:03:12.294Z','2026-07-30T19:10:22.663Z',E'140.00',E'140.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (57,E'Sweet potato',NULL,E'Organic Sweet Potato Naturally sweet wholesome and grown with care our organic sweet potatoes are cultivated without synthetic pesticides chemical fertilizers or GMOs Harvested at peak maturity they offer a rich flavor smooth texture and natural sweetness perfect for both savory and sweet dishesPacked with essential nutrients organic sweet potatoes are an excellent source of fiber Vitamin A Vitamin C and antioxidants that support immunity eye health and overall wellness Their versatility makes them ideal for roasting boiling baking or adding to curries and snacksWith their vibrant color and farm fresh quality these sweet potatoes bring natural goodness straight from organic farms to your kitchenWhy you will love our Organic Sweet Potatoes pure and chemical free
Naturally sweet and tastyRich in nutrients
Nutritional Benefits of Organic Sweet Potatoes:
Organic sweet potatoes are nutritional powerhouses for your gut eyes and energy levels Choosing organic means you get more antioxidants without synthetic pesticide residues
Rich in Vitamin A One potato provides high levels that support strong immunity and healthy vision
Gut health High in fiber which helps support digestion and gut balance
Steady energy Low glycemic index provides long lasting energy without sudden drops
Heart support Contains potassium that helps maintain healthy blood pressure
Skin health Vitamin C supports collagen production and healthy skin
Storage Tips:
Store in a cool dry and dark place like a pantry
Keep in a mesh bag wicker basket or paper bag to allow airflow
Do not refrigerate as cold temperatures can affect texture and taste
Do not wash before storing wash only before use',1,E'120.00',E'kg',E'70.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/sweet_potato.webp',E'/uploads/products/sweet_potato.webp',NULL,NULL,true,false,E'41.67','2026-07-28T17:03:12.295Z','2026-07-30T19:10:22.676Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (58,E'Watermelon kiran',NULL,E'Repeat',2,E'65.00',E'kg',E'55.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/watermelon_kiran.webp',E'/uploads/products/watermelon_kiran.webp',NULL,NULL,true,false,E'15.38','2026-07-28T17:03:12.296Z','2026-07-30T19:10:21.117Z',E'65.00',E'65.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (59,E'Chinese Savoy Cabbage',NULL,E'Organic Chinese Savoy Cabbage (Napa/Wombok Style)Soft, crinkled, and beautifully layered like green waves of freshness, our Organic Chinese Savoy Cabbage is a light, nourishing gift from nature. Grown organically without synthetic pesticides, each leaf is tender, juicy, and full of clean, natural goodness.With its mild sweetness and delicate crunch, it blends effortlessly into stir fries, soups, steamed dishes, wraps, and fresh salads, absorbing flavors beautifully while still keeping its own refreshing character.
Nutritional Benefits:
Immune System Support Rich in Vitamin C helps fight infections, boosts immunity, and protects cells from oxidative stress.
Bone Strength and Blood Health High in Vitamin K supports strong bones and healthy blood clotting.
Digestive Wellness Fiber rich goodness improves digestion, supports gut bacteria, and prevents constipation.
Heart Health Support Potassium and fiber together help regulate blood pressure and reduce bad cholesterol.
Antioxidant and Cell Protection Contains glucosinolates and beta carotene that help reduce inflammation and protect cells from damage.
Weight Management Friendly Very low in calories and high in water content keeps you full, light, and satisfied.
Storage Tips:
Refrigerate immediately Keeps leaves crisp and fresh.
Store unwashed Prevents moisture related spoilage.
Wrap loosely or use perforated bag Maintains airflow and freshness.
Avoid cutting before storage Helps retain texture and nutrients.
Wash only before use Preserves crunch and natural quality.
Use within 4 to 6 days Best flavor and nutrition when fresh.
Keep away from excess moisture Prevents wilting and decay.',1,E'230.00',E'kg',E'180.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/chinese_savoy_cabbage.webp',E'/uploads/products/chinese_savoy_cabbage.webp',NULL,NULL,true,false,E'21.74','2026-07-28T17:03:12.296Z','2026-07-30T19:10:22.635Z',E'230.00',E'230.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (60,E'Passion Fruit',NULL,E'Discover the bold, tropical taste of Organic Passion Fruit‚??naturally grown and bursting with sweet-tangy flavor. With its aromatic pulp and crunchy seeds, every spoonful delivers a refreshing and unique experience. Carefully cultivated without chemicals and harvested at peak ripeness, this nutrient-rich fruit is perfect for juices, desserts, smoothies, or enjoying fresh. Why you‚??ll love it: 100% organic & chemical-free, sweet, tangy, and highly aromatic, rich in vitamins, fiber & antioxidants, perfect for juices, desserts, and healthy snacking. A tropical delight that adds a burst of flavor and nutrition to your day!
Benefits:
Rich in antioxidants‚??helps protect cells and boost overall health. High in fiber‚??supports digestion and gut health. Boosts immunity‚??packed with vitamin C. Heart-friendly‚??contains potassium for healthy blood pressure.
Storage:
Unripe‚??store at room temperature until skin wrinkles (natural ripening). Ripe fruit‚??refrigerate to keep fresh for up to 5‚??7 days. Keep dry‚??avoid moisture to prevent spoilage. Pulp storage‚??scoop and store in an airtight container in the fridge.',2,E'55.00',E'piece',E'40.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/passion_fruit.webp',E'/uploads/products/passion_fruit.webp',NULL,NULL,true,false,E'27.27','2026-07-28T17:03:12.297Z','2026-07-30T19:10:21.103Z',E'55.00',E'55.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (61,E'Banana Karpooravalli',NULL,E'Traditional South Indian banana variety known for its unique aroma, sweetness, and medicinal value.
 Key Characteristics:
Appearance: Medium-sized fruits with thick green skin that turns yellow when ripe
Texture: Firm, slightly coarse flesh compared to Cavendish bananas
Taste: Sweet with a distinctive camphor-like aroma (hence the name ‚??Karpuravalli‚?ù)
Colo inside: Creamy white to pale yellow
Karpuravalli bananas are valued not just as a fruit but also for their traditional and cultural importance in South India.',2,E'100.00',E'kg',E'110.00',NULL,E'1.000',E'piece',E'100.00',NULL,E'/uploads/products/banana_karpooravalli.webp',E'/uploads/products/banana_karpooravalli.webp',NULL,NULL,true,false,E'-10.00','2026-07-28T17:03:12.298Z','2026-07-30T19:10:21.063Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (62,E'Kinnaur Apple Royal',NULL,E'Kinnaur Royal Organic Apple (often called Kinnauri Royal Apple) is a premium apple variety grown in the high-altitude Himalayan region of Kinnaur in Himachal Pradesh, India. It‚??s widely prized for its taste, appearance, and natural cultivation.Often considered among the best apples in India
Denser flesh and longer shelf life than many commercial apples
Naturally wax-free (unlike many imported apples)

Benefits:
Rich in fiber (pectin): Supports digestion and gut health
High vitamin C: Boosts immunity
Antioxidants: Helps fight oxidative stress
Heart-friendly: May support healthy cholesterol levels
Natural hydration: High water content, refreshing
 Storage Tips:
Refrigeration: Store in fridge (crisper drawer) ‚?? stays fresh for 2‚??4 weeks
Room temp: Keep outside only for 2‚??3 days
Keep dry: Moisture can cause spoilage
Separate storage: Don‚??',2,E'493.00',E'kg',E'380.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/kinnaur_apple_royal.webp',E'/uploads/products/kinnaur_apple_royal.webp',NULL,NULL,true,false,E'22.92','2026-07-28T17:03:12.299Z','2026-07-30T19:10:21.090Z',E'493.00',E'493.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (63,E'Thai Pink Guava',NULL,E'Appearance: Larger than standard varieties (often the size of a grapefruit), these guavas have bumpy, apple-green skin and dense white or pinkish flesh.
Taste & Aroma: They offer a subtle, refreshing sweetness with floral notes and very little fragrance compared to smaller, musky guavas.
Texture: Highly prized for its crisp, aqueous crunch. The small, pale yellow seeds in the center are hard but entirely edible. 
Storage tips:
Unripe/Firm: Keep at room temperature for 2‚??3 days if you want them to soften slightly.
Ripe: Once soft to the touch, store them in the refrigerator\'s crisper drawer for up to 7‚??10 days.
Cut Fruit: Store slices in an airtight container in the fridge for no more than 2‚??3 days to prevent them from becoming mushy.
Freezing: Peeled and halved guava can be frozen in airtight bags for up to 12 months, though they are best used for smoothies or jams after thawing. 
Health Benefits:
Thai guava is a "vitamin C powerhouse," containing 4‚??5 times more vitamin C than an orange. 
Immune Support: A single medium fruit provides over 200% of the daily requirement for Vitamin C, helping to fight infections.
Digestive Health: High in dietary fiber (about 5.4g per 100g), it aids regular bowel movements and prevents constipation.
Blood Sugar Management: It has a low glycemic index (GI), making it a safe and beneficial snack for those managing diabetes.
Heart & Brain Health: Potassium and soluble fiber help regulate blood pressure, while B vitamins (B3 and B6) support blood circulation to the brain.
Weight Management: Low in calories (approx. 68 per 100g) and high in fiber, it promotes a feeling of fullness.',2,E'220.00',E'kg',E'180.00',NULL,E'1.000',E'kg',E'100.00',NULL,E'/uploads/products/thai_guava.webp',E'/uploads/products/thai_guava.webp',NULL,NULL,false,false,E'18.18','2026-07-28T17:03:12.299Z','2026-07-30T19:10:21.115Z',E'220.00',E'220.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (64,E'Sweet Lime',NULL,E'Taste: Mildly sweet, low acidity, super refreshing
Look: Light green to yellow, smooth skin
Juice: Soft, soothing, and hydrating
 Organic
Naturally grown without chemicals
Clean, pure, and residue-free
 Benefits:
Boosts immunity (Vitamin C)
Aids digestion
Keeps you hydrated
 Light, gentle, and perfect for daily refreshment!',2,E'103.70',E'kg',E'85.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/sweet_lime.webp',E'/uploads/products/sweet_lime.webp',NULL,NULL,true,false,E'18.03','2026-07-28T17:03:12.300Z','2026-07-30T19:10:21.111Z',E'103.70',E'103.70',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (65,E'Star Fruit',NULL,E'Meet the organic starfruit (starfruit) ‚??the fruit that literally stars in every salad, smoothie, or fancy drink . Slice me, and voil√†‚??a perfect star every time. Who needs astronomy when you have me on your plate? 
Tangy, juicy, and a little sassy , I‚??m like citrus‚??s cooler, funnier cousin‚??sweet enough to tease your taste buds and tangy enough to keep you on your toes . Perfect for snacking, topping desserts, or just showing off at brunch .
Rich in vitamin C and antioxidants , I‚??m basically a tiny, star-shaped superhero for your body‚??saving the day, one crunchy bite at a time .
 Health Benefits :
 Immunity hero
 Packed with vitamin C‚??basically my superpower .
 Energy booster
 Tangy and juicy, I give your taste buds and body a mini pep talk .
 Digestive buddy
 Fiber-rich and easy-going‚??helps keep your gut as happy as your Instagram followers .
 Skin perks
 Antioxidants to keep you glowing‚??because even superheroes need good skin .
 Fun factor
 I turn any meal into a conversation starter‚??yes, I‚??m that cool .',2,E'99.00',E'kg',E'70.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/star_fruit.webp',E'/uploads/products/star_fruit.webp',NULL,NULL,true,false,E'29.29','2026-07-28T17:03:12.301Z','2026-07-30T19:10:21.109Z',E'99.00',E'99.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (66,E'Red Dragon Fruit',NULL,E'Organic dragon fruit (dragon fruit) is a stunning tropical fruit cultivated naturally, without chemicals, for pure, elegant flavor . Its vibrant pink or yellow skin, highlighted with delicate green scales, opens to reveal crisp, juicy white or magenta flesh dotted with tiny black seeds .
The taste is subtly sweet, light, and refreshingly delicate‚??perfect for enjoying fresh, in smoothies, salads, or gourmet desserts . Rich in antioxidants, vitamin C, fiber, and essential minerals , dragon fruit nourishes your body while offering a feast for the eyes.
Organic dragon fruit is the perfect balance of natural purity, sophisticated flavor, and visual elegance‚??a fruit that delights your palate and elevates any table .
Storage Tips for Organic Dragon Fruit:
1. Let it ripen naturally 
 Keep uncut dragon fruit at room temperature until it softens slightly‚??it will develop its full sweetness and flavor .
2. Chill once ripe 
 Refrigerate the fruit after it ripens, or store cut pieces in an airtight container. It will stay fresh and crisp for 2‚??3 days .
3. Handle with care 
 The delicate skin and scales bruise easily‚??treat your dragon fruit gently like the tropical gem it is .
4. Slice beautifully 
 Cut into cubes, scoop with a spoon, or present as an elegant garnish‚??dragon fruit‚??s vibrant color makes any dish Instagram-worthy .

 Health Benefits of Organic Dragon Fruit:
 Antioxidant-rich
 Protects your cells from damage and supports overall wellness .
 Immunity boost
 Vitamin C and natural compounds help your body stay strong and resilient .
 Digestive support
 High fiber content keeps your gut happy and digestion smooth .
 Heart-friendly
 Promotes healthy circulation and cardiovascular wellness 
 Skin & glow magic
 Nutrients help maintain radiant, fresh skin and overall vitality .
 Low-calorie energy
 Naturally sweet and hydrating, perfect for a refreshing, guilt-free treat .',2,E'345.00',E'kg',E'500.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/red_dragon_fruit.webp',E'/uploads/products/red_dragon_fruit.webp',NULL,NULL,false,false,E'-44.93','2026-07-28T17:03:12.301Z','2026-07-30T19:10:21.106Z',E'345.00',E'345.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (67,E'Orange Nagpur',NULL,E'Repeat',2,E'165.00',E'kg',E'165.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/orange_nagpur.webp',E'/uploads/products/orange_nagpur.webp',NULL,NULL,true,false,NULL,'2026-07-28T17:03:12.302Z','2026-07-30T19:10:21.100Z',E'165.00',E'165.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (68,E'Muskmelon',NULL,E'‚??Hello there! I‚??m your organic muskmelon ‚??grown naturally, without any chemicals, just sunshine, soil, and a lot of love. Peek past my netted rind, and you‚??ll find my vibrant orange flesh, juicy, sweet, and subtly fragrant .
I‚??m perfect for fresh snacking, blending into smoothies, or adding a splash of elegance to fruit salads . I‚??m packed with vitamins A and C, antioxidants, and minerals ‚??so while I taste like a treat, I‚??m quietly looking after your immunity, your skin, and your overall wellness.
Crisp, refreshing, and naturally indulgent ‚??I‚??m more than a fruit; I‚??m a little slice of sophistication from nature, ready to brighten your day.‚?ù
 Storage Tips (Muskmelon Speaks):
‚??Hi again! I like it cool, but I don‚??t need a freezer hug . Keep me at room temperature until I‚??m perfectly ripe‚??I‚??ll let you know when I‚??m ready with my sweet aroma .
Once I‚??m soft and fragrant, pop me in the fridge to stay fresh and juicy for a few more days . If you cut me into cubes or scoop me out, I love being in a sealed container‚??keeps me happy and my flavor intact .
Oh, and please handle me gently ‚??my netted rind is delicate, and I don‚??t like bruises!‚?ù

 Health Benefits (Muskmelon Speaks):
‚??I might look sweet, but I‚??m also full of goodness .
 Hydration hero: I‚??m 90% water, so I keep you refreshed and energized.
  Immunity support: My vitamin C helps your body stay strong .
  Skin & glow magic: Vitamins A and C keep your skin radiant while nourishing your body.
  Digestive friend: I‚??ve got fiber to keep your gut happy and digestion smooth.
  Natural energy boost: Sweet, juicy, and guilt-free‚??perfect anytime you need a refresh .‚?ù',2,E'120.00',E'kg',E'75.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/muskmelon.webp',E'/uploads/products/muskmelon.webp',NULL,NULL,true,false,E'37.50','2026-07-28T17:03:12.303Z','2026-07-30T19:10:21.099Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (69,E'Mango Ginger',NULL,E'Organic Mango Ginger (Curcuma amada) A rare aromatic rhizome that looks like ginger but has a gentle raw mango fragrance. Grown organically in clean soil, it offers a refreshing blend of earthy spice and fruity aroma, making it ideal for pickles, chutneys, herbal teas, and traditional recipes.
When sliced or crushed, it releases a bright mango-like scent with mild warmth, valued in both cooking and traditional wellness practices.
Key Benefits:
Digestive Support Traditionally used to support digestion and reduce bloating
Anti-inflammatory Properties Contains plant compounds that may help support the body‚??s response to inflammation
Respiratory Relief Traditionally used in remedies for cough and cold
Antioxidant Content Provides natural antioxidants that help protect cells from oxidative stress
Skin Support Known in traditional use for antimicrobial properties
Light and Natural Low in calories and used in small quantities as part of a balanced diet
Storage Tips:
Store in refrigerator to maintain freshness
Wrap in paper towel or cloth to prevent moisture buildup
Do not wash before storing
Keep whole for longer shelf life
Use within 7 to 10 days for best freshness
For longer storage freeze in pieces',1,E'200.00',E'kg',E'180.00',NULL,E'0.250',E'kg',E'99.75',NULL,E'/uploads/products/mango_ginger.webp',E'/uploads/products/mango_ginger.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.303Z','2026-07-30T19:10:22.659Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (70,E'Leek Bundles',NULL,E'Fresh organic product',1,E'65.00',E'bunch',E'50.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/leek_bundles.webp',E'/uploads/products/leek_bundles.webp',NULL,NULL,true,false,E'23.08','2026-07-28T17:03:12.304Z','2026-07-30T19:10:22.658Z',E'65.00',E'65.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (71,E'Groundnut Peeled',NULL,E'Our organic peeled groundnuts are carefully grown in chemical-free soil and gently harvested to preserve their natural oil, aroma, and nutty sweetness. Each kernel is clean, golden, and full of wholesome energy from nature itself. With their rich taste and satisfying crunch, these groundnuts are perfect for everyday cooking, snacks, chutneys, sweets, or roasted munching. Every bite brings warmth, comfort, and natural nourishment.
Nutritional Benefits:
High Protein Energy Source ‚?? Rich in plant protein supports muscle strength, energy, and daily vitality
Heart Health Support ‚?? Contains healthy fats that help maintain cholesterol balance and support heart wellness
Weight Management Friendly ‚?? Protein and fiber help keep you full longer and reduce unhealthy snacking
Brain and Focus Booster ‚?? Rich in Vitamin E and healthy fats that support memory, focus, and brain function
Blood Sugar Friendly ‚?? Low glycemic impact helps maintain stable energy and glucose levels
Digestive Support ‚?? Fiber content supports smooth digestion and gut health
Skin and Hair Nourishment ‚?? Vitamin E and antioxidants support healthy skin and hair
Energy Booster Snack ‚?? Natural nutrients provide long-lasting energy throughout the day
Storage Tips:
Store in an airtight container to maintain freshness and prevent moisture
Keep in a cool, dry place and avoid humidity to prevent spoilage
Avoid direct sunlight to protect natural oils and flavor
Do not store open to prevent insects or odor absorption
Refrigerate for longer storage to maintain freshness and crunch
Use within 2 to 3 months for best taste and nutrition
Keep completely dry as moisture reduces quality and shelf life',1,E'200.00',E'kg',E'170.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/groundnut_peeled.webp',E'/uploads/products/groundnut_peeled.webp',NULL,NULL,true,false,E'15.00','2026-07-28T17:03:12.304Z','2026-07-30T19:10:22.654Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (72,E'Custard Apple',NULL,E'Organic custard apple (custard apple) is a naturally grown, creamy tropical fruit cultivated without synthetic chemicals or fertilizers. Its rough green exterior hides soft, luscious pulp that is sweet, fragrant, and melt-in-your-mouth smooth.
The flavor is naturally indulgent, with rich notes reminiscent of caramel and tropical sweetness. Ideal for fresh consumption, smoothies, desserts, or chilled treats, it combines exquisite taste with wholesome nutrition.
Packed with vitamins, antioxidants, and essential minerals, custard apple supports immunity, digestion, and overall wellness. Creamy, naturally sweet, and refreshing‚??a fruit that elevates both flavor and nourishment.
Storage Tip:
Keep at room temperature first
Allow unripe custard apples to sit at room temperature until they soften slightly and develop their full aroma.
Refrigerate when ripe
Once ripe, store in the fridge to maintain freshness and creaminess for 2‚??3 days.
Handle gently
The soft, creamy pulp bruises easily‚??use care when cutting or scooping to preserve its texture.
Store cut fruit properly
Place cut pieces in an airtight container and consume within a day for maximum flavor and juiciness.
Health Benefits:
Naturally sweet energy
Provides a gentle, nourishing boost without added sugar.
Immune support
Rich in vitamin C and antioxidants to help protect the body.
High fiber content supports healthy digestion and gut comfort.
Nutrients promote radiant skin and overall well-being.
Soft, juicy flesh helps maintain hydration while satisfying sweet cravings.',2,E'161.50',E'kg',E'145.00',NULL,E'0.250',E'kg',E'99.75',NULL,E'/uploads/products/custard_apple.webp',E'/uploads/products/custard_apple.webp',NULL,NULL,true,false,E'10.22','2026-07-28T17:03:12.305Z','2026-07-30T19:10:21.073Z',E'161.50',E'161.50',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (73,E'Brahmi Leaves',NULL,E'Fresh organic product',1,E'37.40',E'bunch',E'30.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/brahmi_leaves.webp',E'/uploads/products/brahmi_leaves.webp',NULL,NULL,true,false,E'19.79','2026-07-28T17:03:12.306Z','2026-07-30T19:10:22.620Z',E'37.40',E'37.40',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (74,E'Blueberry',NULL,E'‚??Hello! I‚??m organic blueberry (blueberry)‚??small, refined, and naturally vibrant. My deep blue hue and smooth, juicy texture bring a delicate balance of sweetness and gentle tartness.
I fit effortlessly into your day‚??whether scattered over breakfast, blended into smoothies, or enjoyed as a simple, wholesome snack. My presence adds both flavor and a touch of elegance to every bite.
Rich in antioxidants, vitamins, and essential nutrients, I support your wellness, from boosting immunity to promoting brain and heart health.
Subtle, nourishing, and beautifully balanced‚??I‚??m a timeless classic in the world of healthy indulgence.‚?ù
Storage Tips:
‚??I prefer a cool, fresh space‚??the refrigerator keeps me firm and flavorful.
Please wait to wash me until just before enjoying, so I stay fresh longer.
I like a little breathing room‚??a ventilated container helps me stay at my best.
Handle me gently‚??I‚??m delicate and thrive with a little care.‚?ù
Health Benefits:
‚??I may be small, but I carry remarkable goodness!
Antioxidant-rich: I help protect your body from everyday stress.
Brain support: I contribute to memory and cognitive wellness.
Heart-friendly: I support healthy circulation and vitality.
Skin nourishment: I help maintain a fresh, radiant glow.
Light & energizing: Naturally refreshing and low in calories.‚?ù',2,E'476.00',E'pack',E'420.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/blueberry.webp',E'/uploads/products/blueberry.webp',NULL,NULL,true,false,E'11.76','2026-07-28T17:03:12.306Z','2026-07-30T19:10:21.072Z',E'476.00',E'476.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (75,E'Banana Robusta',NULL,E'repeat',2,E'190.00',E'kg',E'165.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/banana_robusta.webp',E'/uploads/products/banana_robusta.webp',NULL,NULL,true,false,E'13.16','2026-07-28T17:03:12.307Z','2026-07-30T19:10:21.067Z',E'190.00',E'190.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (76,E'Amla',NULL,E'Organic Amla (Amla) is a naturally grown superfruit, cultivated without synthetic chemicals or pesticides. These small, bright green berries are packed with a sharp, tangy flavor and a natural zing that refreshes the palate.
Rich in vitamin C, antioxidants, and essential nutrients, Amla supports immunity, skin health, digestion, and overall wellness. Perfect for fresh consumption, juices, smoothies, or as a wholesome addition to jams and preserves, Amla is a natural powerhouse of vitality.
Bright, tangy, and nourishing‚??organic Amla is nature‚??s little green jewel, elevating both flavor and health.
‚??I‚??m quite easy to care for! Keep me at room temperature for a few days if you plan to enjoy me soon.
For longer freshness, store me in the refrigerator‚??I stay firm and tangy for up to 1‚??2 weeks.
If you cut or juice me, keep me in an airtight container and enjoy me fresh for the best flavor.
Handle me gently‚??I may be small, but I like to stay fresh and firm!‚?ù
Health Benefits:
‚??I‚??m more than just tangy‚??I‚??m packed with goodness!
Immunity booster: I‚??m rich in vitamin C to keep your body strong.
Skin & hair care: I help you glow naturally and support healthy hair.
Digestive support: I keep your gut balanced and digestion smooth.
Natural detox: I help cleanse and refresh your system gently.
Overall wellness: I support your energy, vitality, and daily health.
With me, every bite is a little step toward a healthier, brighter you.',2,E'135.00',E'kg',E'110.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/amla.webp',E'/uploads/products/amla.webp',NULL,NULL,true,false,E'18.52','2026-07-28T17:03:12.307Z','2026-07-30T19:10:21.053Z',E'135.00',E'135.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (77,E'Ber Apple',NULL,E'Organic ber apple (jujube) carries the charm of simpler times ‚??a fruit that brings back memories of childhood afternoons, roadside stalls, and carefree snacking . With its smooth skin and crisp, juicy bite, it offers a gentle sweetness balanced with a light tang, familiar and comforting.
Often enjoyed fresh or lightly dried , ber apple has long been a part of traditional diets, valued not just for its taste but for the warmth of memories it evokes. Each bite feels like a return to those unhurried days, filled with laughter and simple pleasures .
Rich in vitamin C, antioxidants, and natural goodness , it supports immunity and overall wellness while delivering a taste that feels both timeless and heartfelt.
Crisp, refreshing, and deeply rooted in tradition ‚??organic ber apple is more than a fruit; it‚??s a sweet reminder of home and heritage.
 Storage Tips for Ber Apple:
 Keep it simple
 Just like the old days, ber apples stay fresh at room temperature for a few days‚??perfect for easy, everyday snacking .
 A little chill for longer life
 Store them in the refrigerator to enjoy that same crisp bite for up to a week .
 Handle with care
 Treat them gently to keep their smooth skin and natural freshness intact .
 Store traditionally
 Whether in a bowl on the table or a simple container, they‚??re best kept dry and clean‚??just the way they‚??ve always been.

 Health Benefits of Ber Apple:
 Immunity support
 Rich in vitamin C, just like the home remedies we grew up with .
 Digestive comfort
 Natural fiber helps keep digestion smooth‚??simple and effective, like traditional diets .
 Everyday energy
 Light, refreshing, and naturally energizing‚??perfect for long, playful days .
 Skin nourishment
 Supports a healthy glow, reflecting the natural goodness of fresh, seasonal fruits .
 Wholesome wellness
 A fruit that quietly supports overall health, just like the timeless foods passed down through generations.',2,E'136.00',E'kg',E'120.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/amla.webp',E'/uploads/products/amla.webp',NULL,NULL,true,false,E'11.76','2026-07-28T17:03:12.308Z','2026-07-30T19:10:21.069Z',E'136.00',E'136.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (78,E'Brinjal Bottle',NULL,E'Organic Bottle BrinjalGracefully shaped like a little purple bottle, our Organic Bottle Brinjal is a true garden gem grown in pure chemical free soil. Each brinjal is carefully nurtured and handpicked at the right stage smooth, tender, and naturally glossy.With its soft texture and ability to soak up spices beautifully, it transforms everyday cooking into comforting homely delights. From spicy curries, poriyal, and stuffed dishes to stir fries every bite feels earthy, warm, and satisfying.
Nutritional Benefits:
Heart Health Support Rich in potassium and fiber helps manage blood pressure and reduce LDL cholesterol.
Weight Management Friendly Low in calories and high in fiber keeps you full longer and supports healthy weight balance.
Blood Sugar Control Low glycemic index slows glucose absorption and supports stable blood sugar levels.
Brain Protection and Focus Contains nasunin an antioxidant that protects brain cells and supports cognitive health.
Digestive Wellness Fiber rich goodness supports smooth digestion and prevents constipation.
Skin and Hair Support Vitamin C and antioxidants support collagen formation, skin glow, and healthy hair growth.
Relaxation Support Contains magnesium and potassium helps calm the nervous system and supports better sleep quality.
Storage Tips:
Refrigerate immediately Keeps freshness and firmness intact.
Store unwashed Prevents moisture spoilage.
Use breathable bag Cloth or perforated cover is best.
Do not cut before storing Helps retain color and texture.
Wash before cooking only Maintains natural freshness.
Use within 3 to 5 days Best taste and nutrition when fresh.
Avoid excess moisture and pressure Prevents softening.',1,E'120.00',E'kg',E'99.00',NULL,E'1.000',E'kg',E'100.00',NULL,E'/uploads/products/brinjal_bottle.webp',E'/uploads/products/brinjal_bottle.webp',NULL,NULL,true,false,E'17.50','2026-07-28T17:03:12.308Z','2026-07-30T19:10:22.621Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (79,E'Capsicum Green',NULL,E'Organic Capsicum Fresh, vibrant, and naturally grown, our organic capsicum is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Carefully harvested at peak ripeness, it offers a crisp texture and a mildly sweet, refreshing flavor perfect for adding color and taste to your meals.Packed with essential nutrients, organic capsicum is rich in vitamin C, vitamin A, and antioxidants that support immunity and overall health. Its versatility makes it ideal for stir fries, salads, curries, grilling, and snacks.With its bright colors and farm fresh quality, this capsicum brings natural goodness straight from organic farms to your kitchen.
Nutritional Benefits:
Boosts Immunity Rich in vitamin C that helps strengthen the body‚??s defense system.
Supports Eye Health Contains vitamin A that supports good vision and eye function.
Rich in Antioxidants Helps protect cells from damage caused by free radicals.
Aids Digestion High fiber content supports smooth digestion and gut health.
Supports Weight Management Low in calories, making it ideal for healthy eating.
Heart Health Support Nutrients help support healthy blood circulation.
Storage Tips:
Keep unwashed Store capsicum unwashed in the refrigerator crisper drawer.
Use breathable bag Store in a paper bag or mesh bag to maintain airflow.
Avoid moisture Moisture can cause spoilage, so keep them dry.
Store cut pieces Keep cut capsicum in an airtight container with a paper towel and use within 1 to 2 days.
Freeze for later Chop and freeze for use in future cooking like stir fries.
Check freshness Use immediately if soft spots or wrinkles appear.',1,E'130.00',E'kg',E'110.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/capsicum_green.webp',E'/uploads/products/capsicum_green.webp',NULL,NULL,true,false,E'15.38','2026-07-28T17:03:12.309Z','2026-07-30T19:10:22.627Z',E'130.00',E'130.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (80,E'Capsicum Red',NULL,E'Organic Red Capsicum Bright, juicy, and naturally sweet, our organic red capsicum is grown without chemicals or pesticides. Carefully harvested at full ripeness, it offers a rich color, crisp texture, and delicious flavor.
Perfect for salads, stir fries, curries, and roasting, red capsicum adds a natural sweetness and vibrant look to your dishes. It blends beautifully into both Indian and continental recipes.
Packed with essential nutrients and antioxidants, it supports overall health while making your meals more colorful and tasty.
Bring home this farm fresh organic red capsicum and add a burst of flavor and color to your cooking.
Nutritional Benefits:
Vitamin C Supercharge One red capsicum has three times more vitamin C than an orange. Boosts immunity and keeps skin glowing.
Eye Health Rich in vitamin A, lutein and zeaxanthin to protect vision and prevent eye damage.
Rich in Antioxidants Contains capsanthin and quercetin that fight inflammation and protect cells.
Heart Friendly Vitamin B6 and folate support heart health and reduce risks.
Low Calorie High Fiber Keeps you full longer, supports digestion and helps in weight management.
Organic Bonus Grown without chemicals, giving cleaner nutrition and often higher nutrient levels.
Storage Tips:
Do not wash before storing Moisture causes mold and soft spots.
Crisper drawer Store in a mesh or loose bag in the vegetable drawer for airflow.
Paper towel method For cut pieces, wrap in a dry paper towel and store for 2 to 3 days.
Away from fruits Keep away from apples and bananas to prevent early softening.
Freezing for cooking Slice and freeze, stays good for up to 6 months.
Use within 1 week Being wax free, best freshness is within a week.',1,E'300.00',E'kg',E'280.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/capsicum_red.webp',E'/uploads/products/capsicum_red.webp',NULL,NULL,true,false,E'6.67','2026-07-28T17:03:12.309Z','2026-07-30T19:10:22.628Z',E'300.00',E'300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (81,E'Capsicum Yellow',NULL,E'Organic Yellow Capsicum Fresh, crisp, and naturally sweet, our organic yellow capsicum is grown without chemicals or pesticides. Harvested at peak ripeness, it offers a juicy crunch and mild flavor that brightens every dish.
Perfect for salads, stir fries, curries, and grilling, it adds vibrant color and a refreshing taste to your meals.Rich in vitamins and antioxidants, it supports immunity and overall wellness.
Enjoy this farm fresh capsicum for healthy, colorful, and delicious cooking.
Nutritional Benefits:
Rich in Vitamin C Helps boost immunity, supports collagen production, and keeps skin healthy and glowing.
Supports Eye Health Contains Vitamin A and carotenoids that help protect vision and reduce eye strain.
High in Antioxidants Fights free radicals, reduces inflammation, and supports overall wellness.
Good for Heart Nutrients help improve blood circulation and support cardiovascular health.
Aids Digestion Dietary fiber promotes smooth digestion and helps you feel full longer.
Low in Calories A great choice for weight management without compromising nutrition.
Organic Advantage Grown without chemicals, offering clean, natural, and wholesome nutrition.
Storage Tips:
Keep dry Avoid washing before storage to prevent mold and soft spots.
Use breathable bag Store in a mesh or paper bag in the vegetable drawer for airflow.
Store cut pieces Wrap in paper towel and keep in an airtight container, use within 3 days.
Avoid fruits Keeps them from softening due to ripening gases.
Freeze extra Slice and store for up to 6 months.
Use soon Best consumed within 5 to 7 days for freshness.',1,E'300.00',E'kg',E'280.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/capsicum_yellow.webp',E'/uploads/products/capsicum_yellow.webp',NULL,NULL,true,false,E'6.67','2026-07-28T17:03:12.310Z','2026-07-30T19:10:22.629Z',E'300.00',E'300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (82,E'Cauliflower',NULL,E'Organic Cauliflower Fresh, firm, and naturally grown, our organic cauliflower is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Carefully harvested at peak freshness, it features a mild, slightly nutty flavor and a tender yet crisp texture perfect for everyday cooking.
Packed with essential nutrients, organic cauliflower is rich in fiber, vitamin C, vitamin K, and antioxidants that support overall health and immunity. It is incredibly versatile ideal for curries, stir fries, roasting, soups, or even as a low carb rice or flour alternative.With its clean white florets and farm fresh quality, this cauliflower brings wholesome goodness straight from organic farms to your kitchen.Why you will love our Organic Cauliflower
Nutritional Benefits:
Boosts Immunity Rich in vitamin C to help fight infections.
Supports Digestion High in fiber supports a healthy gut.
Good for Heart Antioxidants help reduce inflammation.
Low in Calories Great for weight management.
Brain Health Contains nutrients that support brain function.
Detox Support Helps the body naturally cleanse.
Storage Tips:
Refrigerate quickly Store in the fridge to keep it fresh.
Avoid washing before storing Moisture can cause spoilage wash only before use.
Keep in perforated bag Allows airflow and prevents excess moisture.
Use crisper drawer Helps maintain freshness and firmness.
Wrap cut pieces Store in an airtight container after cutting.
Use within 4 to 7 days Best taste and quality.',1,E'68.00',E'piece',E'58.00',NULL,E'0.250',E'piece',E'100.00',NULL,E'/uploads/products/cauliflower.webp',E'/uploads/products/cauliflower.webp',NULL,NULL,true,false,E'14.71','2026-07-28T17:03:12.311Z','2026-07-30T19:10:22.631Z',E'68.00',E'68.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (83,E'Chilli Green',NULL,E'Organic Green Chillies
Our organic green chillies are freshly harvested from chemical free farms, delivering a vibrant color, crisp texture, and natural pungency. Grown without pesticides or synthetic fertilizers, they bring pure, authentic flavor to your kitchen.
These chillies add the perfect spicy kick to your dishes be it curries, chutneys, stir fries, or salads. Their fresh aroma and sharp taste enhance every recipe effortlessly.
Rich in natural nutrients and antioxidants, organic green chillies not only spice up your meals but also support overall health.Add a burst of freshness and heat to your cooking with these farm fresh organic green chillies.
Nutritional Benefits:
Rich in Vitamin C Boosts immunity and helps fight infections.
Good for Metabolism Speeds up metabolism and aids in fat burning.
Packed with Antioxidants Protects the body from harmful free radicals.
Supports Eye Health Contains Vitamin A for better vision.
Improves Digestion Stimulates digestive juices and enhances appetite.
Heart Friendly Helps improve blood circulation and supports heart health.
Natural Pain Relief Capsaicin helps reduce pain and inflammation.
Storage Tips
Remove stems Helps stop spoilage from spreading and keeps chillies fresh longer.
Keep dry Always wipe off moisture to avoid mold and rotting.
Wrap and store Use a paper towel inside an airtight box or zip bag to absorb excess moisture.
Refrigerate Store in the vegetable drawer to maintain freshness and color.
Freeze extra Ideal for long storage, use directly while cooking.
Make paste Grind with salt and oil if they soften to extend shelf life.',1,E'165.00',E'kg',E'150.00',NULL,E'0.250',E'kg',E'99.75',NULL,E'/uploads/products/chilli_green.webp',E'/uploads/products/chilli_green.webp',NULL,NULL,true,false,E'9.09','2026-07-28T17:03:12.312Z','2026-07-30T19:10:22.633Z',E'165.00',E'165.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (84,E'Chowchow',NULL,E'Organic Chow Chow Our organic chow chow is naturally grown without synthetic pesticides or harmful chemicals, ensuring fresh, safe, and nutritious produce straight from the farm. Carefully harvested, each piece is tender, crisp, and mildly sweet in taste.A staple in South Indian cooking, chow chow is perfect for kootu, curries, and stir fries. Its light texture and subtle flavor make it a versatile and healthy addition to your daily meals.
Nutritional Benefits:
Low in Calories Ideal for weight management.
Rich in Fiber Supports digestion and gut health.
Supports Heart Health Helps maintain healthy cholesterol levels.
Helps Control Blood Sugar Supports stable glucose levels.
Boosts Immunity Contains Vitamin C and antioxidants.
Rich in Vitamins and Minerals Includes Vitamin B, C, potassium, and folate.
Hydrating High water content helps keep the body refreshed.
Anti Inflammatory Helps reduce inflammation naturally.
Storage Tips:
At Room Temperature Best for 3 to 5 days
Keep in a cool airy place Store in a mesh basket away from direct sunlight.
Avoid heat Prevents sprouting and wrinkling.
In the Refrigerator Best for 2 to 3 weeks
Wrap in paper towel or paper bag Prevents drying and absorbs excess moisture.
Use perforated or slightly open bag Allows proper airflow in the crisper drawer.
Keep whole Do not peel or slice until ready to cook.',1,E'80.00',E'kg',E'60.00',NULL,E'1.000',E'kg',E'100.00',NULL,E'/uploads/products/chowchow.webp',E'/uploads/products/chowchow.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.312Z','2026-07-30T19:10:22.636Z',E'80.00',E'80.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (85,E'Coconut',NULL,E'Organic CoconutFresh, naturally grown, and full of goodness, our organic coconuts are cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Harvested at the right maturity, they offer rich, flavorful flesh and refreshing natural water perfect for everyday use.Packed with essential nutrients, organic coconut is a great source of healthy fats, fiber, and minerals that support energy, digestion, and overall wellness. Whether used for cooking, baking, making chutneys, or enjoying fresh coconut water, it adds taste and nutrition to every meal.With its natural freshness and farm direct quality, this coconut brings pure, tropical goodness straight from organic farms to your kitchen.
Nutritional Benefits:
Healthy Fats (MCTs) MCTs are quickly used as instant energy or converted into ketones for brain fuel.
Hydration Support Coconut water is rich in potassium, magnesium, and calcium to maintain electrolyte balance.
Heart Health Helps support healthy HDL cholesterol levels and cardiovascular function.
Immune Support Contains lauric acid with antibacterial and antiviral properties that support immunity.
Blood Sugar Support Fiber and healthy fats help slow sugar absorption and maintain steady energy levels.
Storage Tips:
Whole brown coconuts Store in a cool dry place like a pantry. They can last 2 to 4 months at room temperature.
Young green coconuts Refrigerate immediately and use within 1 to 2 weeks.
Fresh coconut meat After opening, store in an airtight container in the fridge and consume within 4 to 5 days.',1,E'65.00',E'piece',E'55.00',NULL,E'1.000',E'piece',E'99.00',NULL,E'/uploads/products/coconut.webp',E'/uploads/products/coconut.webp',NULL,NULL,true,false,E'15.38','2026-07-28T17:03:12.313Z','2026-07-30T14:56:40.371Z',E'65.00',E'65.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (86,E'Colocassia',NULL,E'Organic Colocasia (Taro Root)Fresh, earthy, and naturally grown, our organic colocasia (taro root) is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Carefully harvested at peak maturity, it offers a mildly nutty flavor and a smooth, creamy texture when cooked perfect for traditional and modern recipes.Rich in essential nutrients, organic colocasia is a great source of dietary fiber, vitamins, and minerals that support digestion and overall health. It is widely used in curries, fry dishes, snacks, and regional specialties, adding both taste and nourishment to your meals.With its natural freshness and farm direct quality, this colocasia brings wholesome goodness straight from organic farms to your kitchen.
Nutritional Benefits:
High Dietary Fiber Colocasia is an excellent source of fiber that aids smooth digestion and keeps you feeling full longer.
Heart Healthy Potassium Helps manage blood pressure and supports overall heart health.
Low Glycemic Index Provides steady energy as a complex carbohydrate and supports blood sugar management.
Immune Boosting Rich in Vitamin C and Vitamin E that help the body fight infections.
Essential Minerals Contains magnesium, iron, and copper that support bone health and red blood cell production.
Storage Tips:
Keep it dry Do not wash before storing as moisture can cause spoilage. Pat dry if damp.
Cool dark and airy Store in a well ventilated basket or mesh bag in a pantry.
Avoid the fridge Refrigeration can affect texture and cause faster spoilage.
Use paper bags instead of plastic Plastic traps moisture and causes rotting.',1,E'120.00',E'pack',E'90.00',NULL,E'0.500',E'pack',E'50.00',NULL,E'/uploads/products/colocassia.webp',E'/uploads/products/colocassia.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.314Z','2026-07-30T19:10:22.638Z',E'120.00',E'120.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (87,E'Dragon Fruit',NULL,E'Organic dragon fruit (dragon fruit) is a stunning tropical fruit cultivated naturally, without chemicals, for pure, elegant flavor. Its vibrant pink or yellow skin, highlighted with delicate green scales, opens to reveal crisp, juicy white or magenta flesh dotted with tiny black seeds. The taste is subtly sweet, light, and refreshingly delicate‚??perfect for enjoying fresh, in smoothies, salads, or gourmet desserts. Rich in antioxidants, vitamin C, fiber, and essential minerals, dragon fruit nourishes your body while offering a feast for the eyes. Organic dragon fruit is the perfect balance of natural purity, sophisticated flavor, and visual elegance‚??a fruit that delights your palate and elevates any table.
Storage Tips:
Let it ripen naturally
Keep uncut dragon fruit at room temperature until it softens slightly‚??it will develop its full sweetness and flavor.
Chill once ripe
Refrigerate the fruit after it ripens, or store cut pieces in an airtight container. It will stay fresh and crisp for 2‚??3 days.
Handle with care
The delicate skin and scales bruise easily‚??treat your dragon fruit gently like the tropical gem it is.
Slice beautifully
Cut into cubes, scoop with a spoon, or present as an elegant garnish‚??dragon fruit‚??s vibrant color makes any dish visually appealing.
Health Benefits:
Antioxidant-rich
Protects your cells from damage and supports overall wellness.
Immunity boost
Vitamin C and natural compounds help your body stay strong and resilient.
Digestive support
High fiber content keeps your gut happy and digestion smooth.
Heart-friendly
Promotes healthy circulation and cardiovascular wellness.
Skin and glow support
Nutrients help maintain radiant, fresh skin and overall vitality.
Low-calorie energy
Naturally sweet and hydrating, perfect for a refreshing, guilt-free treat.',2,E'279.00',E'kg',E'180.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/dragon_fruit.webp',E'/uploads/products/dragon_fruit.webp',NULL,NULL,true,false,E'35.48','2026-07-28T17:03:12.314Z','2026-07-30T19:10:21.074Z',E'279.00',E'279.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (88,E'Drumstick',NULL,E'Organic Drumsticks (Moringa) Our organic drumsticks are freshly harvested from naturally grown moringa trees, cultivated without the use of harmful chemicals or pesticides. Known for their tender texture and earthy flavor, these drumsticks are a staple in traditional South Indian cooking, especially in sambar, kuzhambu, and a variety of nutritious curries.
Carefully selected for quality and freshness, each drumstick is rich in essential nutrients and adds both taste and health benefits to your meals. Their unique flavor enhances the overall dish while delivering natural goodness straight from the farm to your kitchen.
Nutritional Benefits:
Organic drumsticks are a powerhouse of essential nutrients that support overall health and wellness. Grown naturally without chemicals, they retain their full nutritional value.
Key Benefits
Rich in Vitamins Packed with Vitamin A, C, and B complex that help boost immunity, improve vision, and support skin health.
High in Iron Helps increase hemoglobin levels and supports prevention of anemia.
Good Source of Calcium Supports strong bones and teeth.
Boosts Immunity Loaded with antioxidants that help fight infections and reduce inflammation.
Supports Digestion High fiber content aids smooth digestion and gut health.
Heart Health Friendly Helps regulate cholesterol levels and supports cardiovascular health.
Natural Energy Booster Provides essential nutrients that help reduce fatigue and improve vitality.
Storage Tips:
Chop and wrap Cut into 3 to 4 inch pieces and wrap tightly in dry paper before storing in a zip bag.
Refrigerate Store in the middle shelf of the fridge to maintain freshness and prevent becoming woody.
Keep dry Do not wash before storing as moisture can cause mold.
Revive texture Soak in cold water for 30 minutes before cooking if they become limp.',1,E'20.00',E'piece',E'15.00',NULL,E'0.250',E'piece',E'99.75',NULL,E'/uploads/products/drumstick.webp',E'/uploads/products/drumstick.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.315Z','2026-07-30T19:10:22.643Z',E'20.00',E'20.00',E'piece',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (89,E'Elephant Foot Yam',NULL,E'Organic Elephant Foot Yam (Suran)Fresh, hearty, and naturally grown, our organic elephant foot yam is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Harvested at peak maturity, it offers a rich, earthy flavor and a firm texture that turns soft and delicious when cooked.Packed with essential nutrients, this organic yam is a great source of dietary fiber, vitamins, and minerals that support digestion and overall wellness. It is perfect for traditional dishes like curries, fries, stir fries, and regional delicacies.With its farm fresh quality and natural goodness, this elephant foot yam brings authentic taste and nutrition straight from organic farms to your kitchen.
Nutritional Benefits:
Hormonal Balance Contains natural phytoestrogens that may help support hormonal balance, especially for women.
Weight Management High in glucomannan fiber that slows digestion and helps you feel full for longer.
Cooling Effect Has a natural cooling effect on the body and supports digestive balance.
Cholesterol Control Helps reduce LDL cholesterol and supports heart health.
Blood Sugar Friendly Low glycemic index provides steady energy without sudden spikes.
Storage Tips:
Keep it dry Do not wash before storing. Brush off soil with a dry cloth if needed.
Store in ventilated area Keep in a cool, dark, and airy place using a basket or mesh bag.
Avoid refrigeration Cold temperatures can affect texture and cause faster spoilage.
Traditional method Can be stored in dry sand to retain freshness for longer periods.',1,E'120.00',E'kg',E'85.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/elephant_foot_yam.webp',E'/uploads/products/elephant_foot_yam.webp',NULL,NULL,true,false,E'29.17','2026-07-28T17:03:12.316Z','2026-07-30T19:10:22.644Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (90,E'Ginger',NULL,E'Organic GingerFresh, aromatic, and naturally grown, our organic ginger is cultivated without synthetic chemicals or pesticides, ensuring purity in every bite. Carefully harvested and minimally processed, it retains its strong aroma, spicy flavor, and natural oils that make it a kitchen essential.Rich in traditional medicinal value, ginger is widely used to support digestion, boost immunity, and add warmth to the body. Perfect for teas, curries, juices, and home remedies, it enhances both taste and wellness in everyday meals.Pure, pungent, and full of natural goodness straight from farm to your kitchen.
Nutritional Benefits:
Boosts Immunity Rich in antioxidants that help the body fight infections and inflammation.
Improves Digestion Aids in reducing bloating, gas, and indigestion.
Relieves Nausea Effective for motion sickness, morning sickness, and general nausea.
Anti Inflammatory Power Contains gingerol, which helps reduce pain and inflammation.
Supports Heart Health May help lower cholesterol and improve blood circulation.
Regulates Blood Sugar Helps maintain stable blood sugar levels.
Cold and Cough Relief Natural remedy to soothe sore throat and respiratory issues.
A small root with powerful health benefits and a must have in your daily diet.
Storage Tips:
Wrap in paper towel Store in a dry paper towel inside a bag to prevent moisture buildup.
Freeze and grate Can be stored in the freezer and grated directly without peeling.
Keep it dry Ensure ginger is completely dry before storing to avoid spoilage.
Store peeled ginger Keep in a glass jar in the refrigerator and use within a week.
Traditional method Store in dry sand in a cool dark place to retain freshness longer',1,E'200.00',E'kg',E'160.00',NULL,E'1.000',E'kg',E'100.00',NULL,E'/uploads/products/ginger.webp',E'/uploads/products/ginger.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.317Z','2026-07-30T19:10:22.648Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (91,E'Gongura',NULL,E'Health Benefits:
Rich in iron, supports hemoglobin and blood health
High in vitamin C, boosts immunity
Contains antioxidants that support overall wellness
Aids digestion and stimulates appetite
Supports heart health with its nutrient content
Helps improve skin health

Storage Tips:
Store in the refrigerator to maintain freshness
Keep unwashed in a breathable bag or container
Wrap in a paper towel to absorb excess moisture
Use within 2 to 3 days for best quality
Wash only before use to prevent spoilage',1,E'46.50',E'bunch',E'40.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/gongura.webp',E'/uploads/products/gongura.webp',NULL,NULL,true,false,E'13.98','2026-07-28T17:03:12.317Z','2026-07-30T19:10:22.650Z',E'46.50',E'46.50',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (92,E'Ground Nut',NULL,E'Our organic groundnuts are naturally grown without chemicals or pesticides, ensuring purity, freshness, and rich taste. Carefully harvested and sun-dried, they retain their natural crunch, aroma, and nutritional value. These versatile nuts are perfect for everyday use. Enjoy them as a healthy snack or add them to chutneys, curries, stir-fries, and traditional dishes. They can also be used to make fresh peanut butter or groundnut oil at home. Rich in plant-based protein, healthy fats, fiber, and essential nutrients, organic groundnuts provide long-lasting energy and support overall wellness. Their naturally earthy flavor enhances both sweet and savory recipes. Sourced directly from trusted organic farms, each batch is carefully selected to ensure quality and authenticity. Add these wholesome, farm-fresh groundnuts to your pantry for a nutritious and tasty boost every day.
Nutritional Benefits:
High in Protein ‚?? Excellent plant-based protein source for muscle growth and repair
Rich in Healthy Fats ‚?? Contains good fats that support heart health and energy
Boosts Energy ‚?? Provides long-lasting energy, perfect for active lifestyles
Supports Heart Health ‚?? Helps manage cholesterol levels and improve circulation
Good for Brain Function ‚?? Packed with nutrients like niacin that support brain health
Rich in Fiber ‚?? Aids digestion and keeps you feeling full longer
Loaded with Vitamins and Minerals ‚?? Contains Vitamin E, magnesium, and potassium
Antioxidant Properties ‚?? Helps protect the body from oxidative stress
Storage Tips:
Airtight is Key: Store in glass jars or sealed containers to block out moisture and pests
Keep the Shells: If possible, leave them in their shells as it helps preserve freshness
Cool and Dark: Keep them in a pantry away from sunlight. For longer shelf life, store in the refrigerator
Freeze for Longevity: Shelled nuts stay fresh in the freezer for up to a year
Natural Pest Control: Add a few dried red chillies or bay leaves to repel insects
Stay Dry: Do not wash before storing, as moisture can lead to mold',1,E'155.00',E'kg',E'145.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/ground_nut.webp',E'/uploads/products/ground_nut.webp',NULL,NULL,true,false,E'6.45','2026-07-28T17:03:12.318Z','2026-07-30T19:10:22.653Z',E'155.00',E'155.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (93,E'Big Onion',NULL,E'Our organic onions are grown naturally without the use of synthetic pesticides, fertilizers, or harmful chemicals, giving you pure farm fresh goodness straight to your kitchen. Carefully harvested and sorted, these onions offer a rich aroma, firm texture, and a naturally bold yet balanced flavor that enhances every dish.
Perfect for everyday cooking, they add depth to curries, stir fries, salads, and sauces. Packed with natural nutrients and antioxidants, organic onions are a healthier and smarter choice for you and your family.
Nutritional Benefits:
Rich in antioxidants Helps fight free radicals and supports overall health.
Boosts immunity Strengthens the bodys natural defense system.
Supports heart health May help manage cholesterol and improve circulation.
Aids digestion Contains fiber and prebiotics for a healthy gut.
Helps control blood sugar Supports stable glucose levels.
Anti inflammatory Helps reduce inflammation in the body.
Low in calories Adds flavor without extra calories.
Rich in vitamins and minerals Source of Vitamin C, B6, and potassium.
Storage:
Whole onions unpeeled Store in a cool dark and well ventilated spot like a pantry or kitchen shelf. Organic onions can also be stored in the fridge if keeping for longer periods to prevent early sprouting.
Cut or peeled Refrigerate in an airtight container to prevent odor spread and contamination. Use within 7 to 10 days.
Green or spring onions Stand in a glass of water in the fridge or wrap in a damp cloth and store in the crisper drawer.
Pro Tips for Maximum Freshness
Airflow is key Remove from plastic bags and store in mesh bags or baskets to prevent moisture buildup and rotting.
Keep away from potatoes Potatoes release moisture and gases that cause onions to spoil faster.
Avoid direct light Store in a dark place to prevent sprouting and bitterness.
Check regularly Remove any spoiled onions to keep the rest fresh.',1,E'90.00',E'kg',E'65.00',NULL,E'0.500',E'kg',E'99.00',NULL,E'/uploads/products/big_onion.webp',E'/uploads/products/big_onion.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.318Z','2026-07-30T19:10:22.616Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (94,E'sambar onion',NULL,E'Organic Small Onions Tiny superfood bulbs packed with powerful wellness, our organic small onions are carefully grown in clean chemical free soil. Small in size but rich in nutrition, they bring strong flavor deep aroma and valuable health benefits to everyday cooking. Every bite adds both taste and nourishment.Nutritional Power and Health Benefits
High antioxidant strength Rich in quercetin and natural antioxidants that help reduce inflammation and protect cells from damage
Heart health support Contains natural sulfur compounds that help support healthy blood pressure and circulation
Digestive health support A natural source of prebiotic fiber that helps nourish good gut bacteria and improve digestion
Nutrient dense goodness Provides essential nutrients including Vitamin C Vitamin B6 potassium and manganese
Weight management friendly Low in calories and fat making them suitable for balanced diets
Immune support Contains Vitamin C and antioxidants that help strengthen the body‚??s natural defense system
Anti inflammatory properties Contains plant compounds that help support long term wellness

Storage Tips
Store in a cool dry and well ventilated place
Use mesh bags or baskets for proper air circulation
Avoid plastic storage to prevent moisture buildup
Keep away from direct sunlight to maintain freshness
Once peeled or chopped store in an airtight container in the refrigerator and use within 2 to 3 days',1,E'130.00',E'kg',E'115.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/sambar_onion.webp',E'/uploads/products/sambar_onion.webp',NULL,NULL,true,false,E'11.54','2026-07-28T17:03:12.319Z','2026-07-30T19:10:22.672Z',E'130.00',E'130.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (95,E'ivy guard',NULL,E'Organic Ivy Gourd ‚?? Fresh, Tender and Naturally Nutritious
Our organic ivy gourd is naturally grown without synthetic pesticides or harmful chemicals, ensuring fresh, safe, and nutritious produce straight from the farm. Handpicked at the right stage, each piece is tender, crisp, and full of natural flavor. A staple in many Indian kitchens, ivy gourd is perfect for stir-fries, curries, and side dishes. Its mild taste and crunchy texture make it a versatile and healthy addition to your daily meals.
Nutritional Benefits:
Rich in Fiber ‚?? Supports digestion and promotes gut health
Helps Control Blood Sugar ‚?? Beneficial for maintaining stable glucose levels
Boosts Immunity ‚?? Contains antioxidants and Vitamin C
Low in Calories ‚?? Suitable for weight management
Supports Heart Health ‚?? Helps maintain healthy cholesterol levels
Rich in Vitamins and Minerals ‚?? Source of Vitamin A, B, and essential nutrients
Good for Skin Health ‚?? Antioxidants help maintain healthy skin
Anti-inflammatory ‚?? Helps reduce inflammation naturally
Storage Tips:
Keep it dry and do not wash before storing to avoid spoilage
Refrigerate properly in a paper bag or breathable cover
Use perforated bags to maintain airflow and freshness
Avoid moisture to prevent softening and decay
Handle gently to avoid bruising and extend freshness
Use within 3 to 5 days for best taste and nutrition',1,E'100.00',E'kg',E'95.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ivy_guard.webp',E'/uploads/products/ivy_guard.webp',NULL,NULL,true,false,E'5.00','2026-07-28T17:03:12.320Z','2026-07-30T19:10:22.655Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (96,E'palak',NULL,E'Fresh organic product',1,E'50.00',E'bunch',E'45.00',NULL,E'1.000',E'bunch',E'100.00',NULL,E'/uploads/products/palak.webp',E'/uploads/products/palak.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.320Z','2026-07-30T19:10:22.665Z',E'50.00',E'50.00',E'bunch',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (97,E'Sapota',NULL,E'Organic sapota is basically nature‚??s version of dessert‚??no chef, no sugar overload, just pure fruity magic! 
Grown without chemicals, this little brown beauty may not win a ‚??looks competition,‚?ù but one bite and you‚??ll wonder why it isn‚??t world-famous. Inside that simple exterior is a soft, melt-in-your-mouth pulp that tastes like caramel decided to become a fruit.
Need a quick energy boost? Sapota‚??s natural sugars have your back‚??no energy drinks required. Feeling snacky? It‚??s sweet enough to crush your dessert cravings but healthy enough to keep your conscience calm.
Perfect for eating fresh, blending into milkshakes, or just showing off like, ‚??Yeah, I eat organic.‚?ù
Don‚??t judge it by its cover‚??sapota is proof that the funniest-looking fruits have the sweetest personalities! 
 Storage Tips (Keep it happy & tasty!):
1. Let it ripen first 
If your sapota is hard, leave it at room temperature for a few days. It‚??ll soften and sweeten naturally‚??patience = better taste!
2. Refrigerate once ripe 
When it turns soft (gentle squeeze test!), pop it in the fridge. It‚??ll stay fresh for 2‚??3 more days.
3. Keep it covered after cutting 
Cut sapota? Store it in an airtight container in the fridge and eat it within a day to enjoy the best flavor.
4. Don‚??t stack like a tower 
Sapotas bruise easily‚??treat them gently, not like cricket balls!

 Health Benefits (Small fruit, big power!)
 Instant energy booster
Packed with natural sugars, it‚??s like a quick recharge button‚??no caffeine needed!
 Great for digestion
Rich in fiber, it keeps your stomach happy and things‚?¶ moving smoothly 
 Immunity support
Contains vitamin C and antioxidants that help your body fight off illnesses.
 Good for heart health
Its nutrients support healthy blood circulation and overall heart function.
 Skin glow magic
Vitamins help keep your skin soft, fresh, and naturally glowing.
 Supports bones
Contains minerals like calcium and phosphorus for stronger bones.

Sapota is sweet, soft, slightly funny-looking‚??and secretly a health hero. Eat it, love it, and maybe don‚??t share it',2,E'160.00',E'kg',E'130.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/sapota.webp',E'/uploads/products/sapota.webp',NULL,NULL,true,false,E'18.75','2026-07-28T17:03:12.321Z','2026-07-30T19:10:21.108Z',E'160.00',E'160.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (98,E'Raw papaya',NULL,E'Organic Raw Papaya Fresh, firm, and naturally grown, our organic raw papaya is harvested at the perfect unripe stage to give you a mild flavor and crisp texture. Grown without chemicals or pesticides, it is a wholesome and safe choice for everyday cooking.Perfect for a variety of dishes from traditional curries and kootu to salads and stir-fries, raw papaya absorbs spices well and enhances taste. Its natural enzymes also help in digestion and make food tender and easy to cook.Bring home this versatile farm-fresh vegetable and add a healthy organic touch to your meals.
Nutritional Benefits of Organic Raw Papaya:
Rich in digestive enzymes Contains papain which helps improve digestion and reduce bloating
Supports gut health Aids smooth bowel movement and helps prevent constipation
Boosts immunity Loaded with Vitamin C and antioxidants to help fight infections
Good for weight management Low in calories and high in fiber keeping you full longer
Promotes healthy skin Antioxidants help maintain clear and glowing skin
Reduces inflammation Helps support overall wellness
Supports heart health Fiber and nutrients help maintain healthy cholesterol levels
Storage Tips for Organic Raw Papaya:
Whole and green Keep in the refrigerator to slow ripening and extend freshness up to 3 weeks
To ripen Leave at room temperature or place in a paper bag to speed up ripening
Cut pieces Remove seeds cube the flesh and store in an airtight container in the refrigerator for 5 to 7 days
Freezing Peel and cube then store in a freezer bag for up to 6 months
Do not wash before storage as moisture can cause mold',1,E'80.00',E'kg',E'60.00',NULL,E'0.500',E'kg',E'90.00',NULL,E'/uploads/products/raw_papaya.webp',E'/uploads/products/raw_papaya.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.322Z','2026-07-30T19:10:22.668Z',E'80.00',E'80.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (99,E'Watermelon Country',NULL,E'Organic watermelon is a naturally refreshing fruit, known for its sweet taste, juicy texture, and clean, chemical-free cultivation. With its vibrant red flesh and high water content, it is perfect for cooling the body and staying hydrated, especially in warm climates. Rich in essential vitamins and antioxidants, it offers both nourishment and refreshment in every bite. Whether eaten fresh, added to fruit bowls, or blended into drinks, it brings a light and satisfying sweetness to your diet.
Health Benefits:
Keeps the body hydrated due to its high water content
Rich in antioxidants like lycopene that support overall health
High in vitamin C, helps boost immunity
Supports heart health and healthy blood circulation
Good for skin and hair with vitamins A and C
Aids digestion with water and fiber content
May help reduce muscle soreness and support recovery
Low in calories, suitable for weight management
Storage Tips:
Store whole watermelon in a cool and dry place for short-term use
Refrigerate whole fruit to extend freshness
Always refrigerate after cutting
Keep cut pieces in an airtight container or covered properly
Consume cut watermelon within 3 to 4 days for best quality',2,E'68.00',E'kg',E'58.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/watermelon_country.webp',E'/uploads/products/watermelon_country.webp',NULL,NULL,true,false,E'14.71','2026-07-28T17:03:12.323Z','2026-07-30T19:10:21.116Z',E'68.00',E'68.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (100,E'Pani Varagu',NULL,E'Pani Varagu, also known as Proso Millet, is a traditional small millet valued for its simplicity, nutrition, and ease of digestion. Cultivated naturally in dry regions with minimal water, it has been a staple grain in many parts of India for generations.

This millet is light, mildly nutty in flavor, and cooks quickly, making it a convenient choice for everyday meals. It can be used in a variety of dishes such as porridge, upma, pulao, and even as a substitute for rice.

Naturally rich in fiber, protein, and essential minerals, Pani Varagu supports balanced nutrition and sustained energy. Its low glycemic index makes it a suitable option for those looking to maintain steady blood sugar levels.

A humble yet nourishing grain, Pani Varagu brings together tradition, health, and simplicity in every meal.                                                                                                                                                                                                                    Benefits:
High in fiber, supports digestion and gut health
Rich in protein and minerals, helps build strength and energy
Low glycemic index, supports stable blood sugar levels
Heart-friendly, helps manage cholesterol
Light and easy to digest, suitable for everyday meals

Storage Tips:
Store in an airtight container
Keep in a cool, dry place away from moisture
Avoid direct sunlight
For longer storage, refrigerate if needed
Use a dry spoon to maintain freshness',4,E'154.00',E'kg',E'130.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/pani_varagu.webp',E'/uploads/products/pani_varagu.webp',NULL,NULL,true,false,E'15.58','2026-07-28T17:03:12.323Z','2026-07-30T19:10:22.174Z',E'154.00',E'154.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (101,E'Kuthirai Vaali',NULL,E'Long before modern grains dominated our plates, Kuthiraivalli, or Barnyard Millet, was a humble staple in the kingdoms and villages of South India. Revered for its resilience and nutrition, it sustained farmers, warriors, and royal kitchens alike, nourishing generations with its earthy flavor and wholesome goodness.

Grown organically, just as it has been for centuries, each grain is carefully harvested and sun-dried, preserving age-old traditions. Rich in fiber, protein, and essential minerals, Kuthiraivalli has long been valued not only for sustenance but also for its digestive and energy-supporting properties.

From royal porridge to everyday village meals, this ancient grain carries a story of heritage, simplicity, and timeless nutrition. When stored properly in a cool, dry place, it continues to bring the legacy of tradition to modern tables.

Benefits:

High in fiber, supports digestion and gut health                                                                                                                                                                                                                                                                                                                           Rich in protein & minerals: Strengthens body and boosts energy 
Low glycemic index: Helps maintain healthy blood sugar 
Heart-friendly & energizing: Promotes overall wellness 

 Storage:
Store in a cool, dry place away from sunlight 
Use airtight containers to preserve freshness and flavor 
Remains nutritious and fresh for 6‚??12 months',4,E'135.00',E'kg',E'120.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kuthirai_vaali.webp',E'/uploads/products/kuthirai_vaali.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.324Z','2026-07-30T19:10:22.172Z',E'135.00',E'135.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (102,E'Varagu',NULL,E'Meet Varagu, the tiny grain with a big personality. Small, humble, and unassuming, it is the little hero that finds its way into your porridge, upma, or salad and proves that great nutrition can come in small packages.

Grown organically without chemicals, Varagu is clean, wholesome, and packed with nourishment and natural energy. It is a grain that blends tradition with everyday meals, adding both taste and health to your plate.

Whether it is breakfast, lunch, or dinner, Varagu fits right in, bringing texture, flavor, and balance to your cooking.

Health Benefits:

High in fiber, supports digestion and gut health
Rich in protein and minerals, helps strengthen bones and muscles
Low glycemic index, supports healthy blood sugar levels
Heart-friendly and energizing, promotes overall wellness
Light yet filling, ideal for balanced and satisfying meals

Storage:

Keep in a cool, dry place away from sunlight
Use airtight containers to preserve freshness
Stays fresh and nutritious for 6 to 12 months

A small grain with lasting benefits, bringing health, simplicity, and tradition to every meal.',4,E'125.00',E'kg',E'100.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/varagu.webp',E'/uploads/products/varagu.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.325Z','2026-07-30T19:10:22.181Z',E'125.00',E'125.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (103,E'Cholam Sorgam',NULL,E'Hello there! I‚??m Sorghum, but my friends call me Jowar. Don‚??t let my humble size fool you. I‚??m packed with fiber, protein, and minerals to keep your tummy happy, your heart strong, and your energy high.
I grew up under the sun, nourished by nature, and I‚??ve never met a chemical I liked. I love rolling into your rotis, porridge, salads, or baked goodies, bringing my nutty, earthy flavor and a touch of tradition to every bite.
Keep me safe in a cool, dry place, and I‚??ll stay fresh and ready to make your meals wholesome and delicious for months to come. Small? Maybe. Mighty? Absolutely.

My Health Benefits:
Fiber-packed: Supports smooth digestion.
Protein and minerals: Help strengthen bones and muscles.
Low glycemic index: Helps maintain steady blood sugar levels when consumed in balanced portions.
Heart-friendly and energizing: Supports overall wellness and sustained energy.
Light and filling: Ideal for wholesome, satisfying meals.

How to Store:
Store in a cool, dry place.
Keep in airtight containers to maintain freshness and prevent moisture.
Remains nutritious and ready to use for 6 to 12 months when stored properly.',4,E'120.00',E'kg',E'100.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/cholam_sorgam.webp',E'/uploads/products/cholam_sorgam.webp',NULL,NULL,true,false,E'16.67','2026-07-28T17:03:12.325Z','2026-07-30T19:10:22.166Z',E'120.00',E'120.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (104,E'Ragi',NULL,E'Ragi, also known as Finger Millet, is a traditional, nutrient-rich grain widely grown in India. Known for its earthy flavor and versatility, it has been a staple in many households for generations. It is commonly used to prepare porridge, dosa, roti, and other wholesome dishes.
Benefits:
High in calcium, supports strong bones and teeth
Rich in fiber, aids digestion and promotes fullness
Good source of iron, helps prevent anemia
Low glycemic index, supports stable blood sugar levels
Provides natural energy, ideal for daily nutrition
Storage Tips:
Store in an airtight container
Keep in a cool, dry place away from moisture
Avoid direct sunlight
For longer storage, refrigerate if needed
Ensure dry handling to maintain freshness',4,E'100.00',E'kg',E'80.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ragi.webp',E'/uploads/products/ragi.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.326Z','2026-07-30T19:10:22.177Z',E'100.00',E'100.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (105,E'Kambu',NULL,E'In the sun-warmed fields of our childhood villages, Kambu (Pearl Millet) once swayed gently in the breeze‚??a humble grain that nourished generations and filled homes with warmth and strength.

Grown naturally and rooted in tradition, every grain carries an earthy aroma and a rich, nutty flavor. More than just food, Kambu was a comforting presence‚??whether as a hearty morning porridge or soft, warm rotis shared at dusk.

Even today, when stored with care in a cool, dry place, it brings back the simple joys of home‚??offering wholesome nourishment and a timeless taste of tradition.

Why Kambu:
High in protein and fiber, supports smooth digestion
Rich in iron and minerals, boosts strength and vitality
Heart-friendly and energizing, ideal for daily nourishment

Storage Tips:
Keep in a cool, dry place
Store in airtight containers
Stays fresh for 6 to 12 months

A grain from our roots‚??bringing warmth, tradition, and nutrition to every meal.',4,E'110.00',E'kg',E'90.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kambu.webp',E'/uploads/products/kambu.webp',NULL,NULL,true,false,E'18.18','2026-07-28T17:03:12.326Z','2026-07-30T19:10:22.167Z',E'110.00',E'110.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (106,E'Red Chollam',NULL,E'Red Cholam, also known as Red Sorghum, is a traditional millet widely grown in dry regions of India. It has a slightly coarse texture and a mild, earthy flavor, making it suitable for dishes like rotis, porridge, and traditional recipes. It is naturally hardy and cultivated with minimal water.
Benefits:
High in fiber, supports digestion and gut health
Rich in antioxidants, helps protect against inflammation
Good source of protein, supports muscle strength
Low glycemic index, helps maintain stable blood sugar levels
Supports heart health and overall wellness
Storage Tips:
Store in an airtight container
Keep in a cool, dry place away from moisture
Avoid direct sunlight
For long-term storage, refrigerate if needed
Use dry utensils to maintain freshness',4,E'130.00',E'kg',E'115.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/red_chollam.webp',E'/uploads/products/red_chollam.webp',NULL,NULL,true,false,E'11.54','2026-07-28T17:03:12.327Z','2026-07-30T19:10:22.178Z',E'130.00',E'130.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (107,E'Thooyamali Boiled Rice',NULL,E'Renowned for its soft, tender texture and gentle fragrance, each grain of Organic Thuyamali Rice cooks to perfection‚??fluffy, aromatic, and rich in tradition. Ideal for family meals, festive dishes, and traditional curries, it is more than just rice, it is a celebration of heritage in every bite.

Bring home Organic Thuyamali Rice and enjoy the taste of natural goodness and timeless flavor.

Storage Tips for Organic Thuyamali Rice:

Store in a cool, dry place away from sunlight
Use an airtight container to maintain fragrance and prevent moisture
Keep away from strong odors to preserve its natural aroma
Properly stored, it can last up to 12 months while retaining its softness and flavor

Benefits of Organic Thuyamali Rice:

Rich in nutrients, contains essential vitamins and minerals
Gentle on digestion, soft grains that are easy to digest
Naturally aromatic, enhances the taste of every meal

A traditional grain that brings softness, aroma, and nourishment to your everyday cooking.',4,E'140.00',E'kg',E'115.00',NULL,E'0.500',E'kg',E'99.00',NULL,E'/uploads/products/thooyamali_boiled_rice.webp',E'/uploads/products/thooyamali_boiled_rice.webp',NULL,NULL,true,false,E'17.86','2026-07-28T17:03:12.327Z','2026-07-30T19:10:22.180Z',E'140.00',E'140.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (108,E'Kattu Yanam',NULL,E'Long ago, traditional farmers cultivated this hardy rice variety in natural conditions without chemicals, relying on rain, soil strength, and biodiversity. The name ‚??Kattuyanam‚?ù comes from Tamil words meaning ‚??forest elephant,‚?ù symbolizing its strength. Just like an elephant, the plant grows tall, up to 7 to 8 feet, and is resilient enough to survive floods, drought, and pests.

For generations, this rice was a staple food, valued for its strength-giving and healing properties. However, during the Green Revolution, high-yield hybrid white rice replaced many traditional varieties, and Kattuyanam nearly disappeared.

Benefits of Kattuyanam Rice:

Rich in fiber and nutrients, supports digestion and overall health
Low glycemic index, helps manage blood sugar levels
Good for heart health, contains antioxidants
Strengthens bones, contains minerals like calcium and magnesium
Aids weight management, keeps you full for longer

Storage Tips:

Store in an airtight container
Keep in a cool, dry place away from moisture
For long storage, refrigeration can help prevent insects
Avoid direct sunlight to maintain quality

A resilient grain rooted in tradition, bringing strength, nourishment, and heritage back to every meal.',4,E'145.00',E'kg',E'125.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kattu_yanam.webp',E'/uploads/products/kattu_yanam.webp',NULL,NULL,true,false,E'13.79','2026-07-28T17:03:12.328Z','2026-07-30T19:10:22.170Z',E'145.00',E'145.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (109,E'karunguravai',NULL,E'Organic Karunguruvai Rice ‚?? Traditional Healing Grain

Organic Karunguruvai rice is a true standout among traditional grains. This ancient heritage rice from South India, especially Tamil Nadu, is known for its deep reddish-black color and remarkable health benefits.

Karunguruvai rice is a rare and traditional variety, naturally grown without chemicals or pesticides. With its rich nutritional value, this heritage grain has been trusted for generations in Siddha and Ayurvedic practices.

Packed with iron, antioxidants, and essential minerals, Karunguruvai rice helps improve immunity, boost energy, and support overall well-being. It is especially valued for aiding digestion and promoting strength.

With its earthy aroma and slightly chewy texture, this rice is perfect for preparing wholesome meals like kanji, traditional dishes, and healthy recipes.

Benefits of Organic Karunguruvai Rice:

Diabetes control: Low glycemic index helps stabilize blood sugar
Iron rich: Contains significantly more iron than white rice, helping fight anemia
Immunity support: Contains zinc and magnesium to strengthen the body
Detox support: Helps purify blood and supports liver health
Traditional use: Used in Siddha medicine to support skin health and vitality

Karunguruvai Rice Storage Tips:

Dry storage
Airtight containers: Transfer rice to glass jars, stainless steel containers, or BPA-free plastic containers with tight lids to prevent moisture
Natural repellents: Add dry red chilies, bay leaves, neem leaves, or cloves to help deter insects naturally
Zero moisture handling: Always use a dry spoon and keep away from humid areas
Cool and dark location: Store in a pantry or cupboard away from sunlight to maintain freshness

A traditional grain that brings together nutrition, healing, and heritage in every meal.',4,E'135.00',E'kg',E'128.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/karunguravai.webp',E'/uploads/products/karunguravai.webp',NULL,NULL,true,false,E'5.19','2026-07-28T17:03:12.329Z','2026-07-30T19:10:22.168Z',E'135.00',E'135.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (110,E'Mappillai Samba',NULL,E'Long ago, in the warm and fertile lands of Tamil Nadu, where rivers flowed gently and the soil was rich with life, there grew a special variety of rice called Mapillai Samba.

Farmers cultivated it with patience and care, trusting the rhythms of nature rather than chemicals. They relied on rain, sunlight, and traditional knowledge passed down through generations. The grains were not polished or shiny, but reddish-brown, simple in appearance and rich in strength.

In those days, weddings were not just celebrations but also moments of tradition and playful challenges. The groom, known as the ‚??mapillai,‚?ù was expected to demonstrate strength and endurance. To prepare him, he was nourished with this powerful rice, known for providing lasting energy and stamina. This is how it came to be called Mapillai Samba, the bridegroom‚??s rice.

This rice also carries a deeper value. It is naturally grown, supports the health of the soil, and reflects a way of farming that works in harmony with nature.

Benefits of Mapillai Samba Rice:

Boosts strength and energy, provides sustained energy due to slow digestion
Supports heart health, rich in fiber and antioxidants that help manage cholesterol and improve heart function

A traditional grain that carries strength, heritage, and nourishment from the past into every meal today.',4,E'129.00',E'kg',E'110.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/mappillai_samba.webp',E'/uploads/products/mappillai_samba.webp',NULL,NULL,true,false,E'14.73','2026-07-28T17:03:12.330Z','2026-07-30T19:10:22.173Z',E'129.00',E'129.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (111,E'Thoothukudi Mutta Samba',NULL,E'Enjoy the goodness of tradition with Organic Thoothukudi Matta Samba Rice. Grown naturally in the fertile lands of Thoothukudi without chemicals, this rice is pure, wholesome, and rich in authentic flavor.

Its natural reddish-brown color comes from the nutrient-rich bran layer, which is packed with fiber, iron, and essential nutrients. Known for its low glycemic index, it is a smart choice for maintaining balanced blood sugar levels.

When cooked, it offers a firm texture and a pleasant nutty taste, making it ideal for everyday meals such as sambar rice, curd rice, and other traditional dishes. It also helps keep you full for longer, supporting a balanced and healthy lifestyle.

Pure, traditional, and nourishing, this rice brings the taste of heritage to every meal.

Benefits of Organic Thoothukudi Matta Samba Rice:

High in fiber, supports digestion and helps you feel full longer
Low glycemic index, supports better blood sugar control
Rich in iron and essential minerals, helps boost energy
Supports heart health
Contains antioxidants that support immunity
Helps strengthen bones
Unpolished, retains more nutrients than white rice

Storage Tips:

Store in an airtight container to prevent moisture and insects
Keep in a cool, dry place away from humidity
Avoid direct sunlight to preserve nutrients and flavor
Add neem leaves or bay leaves for natural pest control
Refrigeration can be used for long-term storage
Keep the storage area clean to reduce infestation risk

A wholesome grain rooted in tradition, offering nourishment, flavor, and wellness in every serving.',4,E'115.00',E'kg',E'100.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/thoothukudi_mutta_samba.webp',E'/uploads/products/thoothukudi_mutta_samba.webp',NULL,NULL,true,false,E'13.04','2026-07-28T17:03:12.331Z','2026-07-30T19:10:22.179Z',E'115.00',E'115.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (112,E'Kavuni Boiled Rice',NULL,E'Organic Kavuni Rice, also known as Karuppu Kavuni or Forbidden Rice, is a traditional heirloom black rice variety native to Tamil Nadu, India. Once reserved for royalty due to its rare nutritional richness, it is now valued as a powerful superfood.

It has a slightly sweet, nutty flavor and a pleasantly chewy texture, making it ideal for both traditional dishes and modern healthy meals. This rice is especially popular in desserts such as Kavuni arisi sweet.

The grains are naturally deep black or dark purple, a result of high concentrations of anthocyanins, the same antioxidants found in blueberries. When cooked, the rice transforms into a rich, deep purple shade.

Benefits of Organic Kavuni Rice:

Rich in antioxidants, helps fight inflammation and supports cell health
Low glycemic index, supports steady blood sugar levels
Supports heart health, helps improve circulation and manage cholesterol
High in fiber, aids digestion and keeps you full longer
Rich in minerals like iron, zinc, and magnesium, supports energy and immunity

Storage Tips:

Use airtight containers to prevent moisture and insects
Store in a cool, dry place to maintain freshness
Avoid direct sunlight to protect nutrients and natural color
Add neem leaves or bay leaves for natural pest protection
Refrigerate for extended storage
Keep the storage area clean to reduce infestation risk

A royal grain from Tamil heritage, offering deep nutrition, natural strength, and timeless flavor in every meal.',4,E'210.00',E'kg',E'180.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kavuni_boiled_rice.webp',E'/uploads/products/kavuni_boiled_rice.webp',NULL,NULL,true,false,E'14.29','2026-07-28T17:03:12.331Z','2026-07-30T19:10:22.171Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (113,E'ArubaTham Kuruvai',NULL,E'Arubatham Kuruvai is a traditional short-duration rice variety from Tamil Nadu ??Æ??≥, known for its rich nutrition and quick harvest cycle . Grown organically  without chemicals, this heritage rice retains its natural goodness and authentic taste. 

It has a soft texture and mild flavor , making it perfect for everyday meals like steamed rice, idli, and dosa . This variety is valued in traditional diets for its easy digestibility and health benefits. 
Benefits of Organic Arubatham Kuruvai:

Sugar Friendly: It has a relatively low glycemic impact compared to regular polished rice, making it a good choice for managing blood sugar levels when eaten in proper portions.

Stronger Bones: It contains minerals like calcium and magnesium, which help support bone health.

Happy Tummy: The higher fiber content supports smooth digestion and helps maintain a healthy gut.

Energy Boost: Traditionally consumed for sustained energy and stamina, making it suitable for long, active days.

Storage tips for Arubatham Kuruvai:

Store in airtight containers to prevent moisture and pests.
Keep in a cool, dry place to avoid spoilage.
Avoid direct sunlight to maintain quality and nutrients.
Use neem leaves or bay leaves as natural insect repellents.
Refrigeration is optional but helps extend shelf life.
Clean the storage area regularly to keep insects away.',4,E'145.00',E'kg',E'130.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/arubatham_kuruvai.webp',E'/uploads/products/arubatham_kuruvai.webp',NULL,NULL,true,false,E'10.34','2026-07-28T17:03:12.332Z','2026-07-30T19:10:22.162Z',E'145.00',E'145.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (114,E'Bamboo Rice',NULL,E'Organic bamboo rice, also known as Mulayari or Moongil Arisi, is a rare, nutrient-dense grain harvested from the seeds of flowering bamboo plants at the end of their life cycle. Because bamboo typically flowers only once every 30 to 60 years, this tribal grain is considered a wild delicacy and is primarily sourced from forest regions in India and Southeast Asia.

Bamboo rice is a rare and unique forest-sourced grain, collected naturally when bamboo plants flower. Grown and harvested without chemicals, organic bamboo rice is highly valued for its nutrition and traditional medicinal benefits. It looks similar to paddy rice but has a slightly nutty taste and firm texture, making it suitable for dishes like rice, porridge, and even sweets.

Benefits of Organic Bamboo Rice:

Rich in nutrients: A good source of protein, fiber, and essential minerals.
Strengthens bones: Contains calcium and magnesium that support bone health.
Supports blood sugar control: May help in managing blood sugar levels when consumed in moderation.
Good for heart health: May help reduce bad cholesterol levels.
Boosts immunity: Contains natural antioxidants that support overall health.
Improves digestion: High fiber content promotes gut health.
Enhances energy levels: Provides sustained energy for daily activities.
Traditional medicinal value: Used in Ayurveda for overall wellness.

Storage Tips for Bamboo Rice:

Use airtight containers to protect from moisture and insects.
Store in a cool, dry place to prevent spoilage.
Avoid direct sunlight to preserve nutrients and quality.
Add neem leaves or bay leaves for natural pest control.
Refrigeration is optional but helps extend shelf life, especially in humid weather.
Keep the storage area clean to reduce infestation.',4,E'750.00',E'kg',E'600.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/bamboo_rice.webp',E'/uploads/products/bamboo_rice.webp',NULL,NULL,true,false,E'20.00','2026-07-28T17:03:12.333Z','2026-07-30T19:10:22.165Z',E'750.00',E'750.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (115,E'Black Urad split',NULL,E'Health Benefits:
Rich in protein, supports muscle strength and repair
High in fiber, aids digestion and gut health
Good source of iron, supports hemoglobin levels
Contains calcium and magnesium, supports bone health
Provides sustained energy and helps reduce fatigue
Supports heart health with its nutrient profile
Storage Tips:
Store in an airtight container to prevent moisture and pests
Keep in a cool and dry place away from sunlight
Avoid exposure to humidity to maintain quality
Use a dry spoon when handling
Can be stored for several months if kept properly
Check for insects or odor before use',5,E'170.00',E'kg',E'145.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/black_urad_split.webp',E'/uploads/products/black_urad_split.webp',NULL,NULL,true,false,E'14.71','2026-07-28T17:03:12.333Z','2026-07-30T19:10:21.789Z',E'170.00',E'170.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (116,E'Green peas',NULL,E'Organic green peas are small, round seeds found inside pods, cultivated naturally without the use of chemical fertilizers, pesticides, or genetically modified seeds. They are mildly sweet, tender, and rich in nutrients, making them a healthy addition to a variety of dishes like curries, salads, and stir-fries.
Storage Tips:
Refrigeration (Short-term: 3 to 5 days)
Keep peas in their pods and store them in the refrigerator
Use a perforated plastic bag or container for airflow
Avoid washing before storage to prevent excess moisture
Freezing (Long-term: 6 to 12 months)
Shell the peas before storing
Blanch in boiling water for 2 to 3 minutes
Transfer immediately to ice water to stop cooking
Drain, dry completely, and store in airtight freezer bags
This helps retain their color, taste, and nutritional value for longer use.',5,E'165.00',E'kg',E'150.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/green_peas.webp',E'/uploads/products/green_peas.webp',NULL,NULL,true,false,E'9.09','2026-07-28T17:03:12.334Z','2026-07-30T19:10:21.830Z',E'165.00',E'165.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (117,E'White peas',NULL,E'Organic white peas are naturally grown dried legumes cultivated without synthetic fertilizers, pesticides, or GMOs. Known for their mild flavor and firm texture, they are commonly used in curries, gravies, and traditional dishes. They are a wholesome and nutritious addition to everyday meals.
Benefits:
Rich in plant-based protein, supports muscle growth and repair
High in fiber, aids digestion and promotes gut health
Supports heart health by helping manage cholesterol levels
Provides steady energy and overall nourishment
Storage Tips:
Room Temperature Storage
Store in an airtight container
Keep in a cool, dry place away from moisture
Protect from insects using natural repellents like bay leaves
Long-Term Storage
Can be stored for 6 to 12 months if kept dry
Ensure moisture-free conditions to maintain quality
Refrigeration (Optional)
Store in the refrigerator in humid climates
Helps extend shelf life and prevent spoilage
A simple and nourishing legume that supports healthy, everyday cooking.',5,E'105.00',E'kg',E'90.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/white_peas.webp',E'/uploads/products/white_peas.webp',NULL,NULL,true,false,E'14.29','2026-07-28T17:03:12.334Z','2026-07-30T19:10:21.837Z',E'105.00',E'105.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (118,E'Soya bean',NULL,E'Organic soybeans are nutrient-dense legumes grown naturally without synthetic pesticides, fertilizers, or GMOs. They are an excellent source of plant-based protein and are widely used to make foods like tofu, soy milk, and tempeh. Versatile and wholesome, they are ideal for vegetarian and vegan diets and support overall balanced nutrition.
Benefits:
High in protein, supports muscle growth and repair
Supports heart health, helps manage cholesterol levels
Rich in calcium and minerals, supports strong bones
High in fiber, aids digestion
Helps with weight management by keeping you full longer
Provides sustained energy with essential nutrients
Contains phytoestrogens, supports hormonal balance
Promotes healthy skin and hair
Storage Tips:
Dry Storage
Store in airtight glass or stainless steel containers
Keep in a cool, dark place to prevent spoilage
Add natural repellents like cloves or cinnamon to deter pests
Freeze new stock for 24 to 48 hours before storing to prevent infestation
Cooked or Soaked Storage
Keep soaked beans in the refrigerator and use within 24 hours
Store cooked soybeans in the refrigerator for short-term use
For long-term storage, freeze cooked soybeans for up to 6 months
A powerful plant-based ingredient that brings nutrition, versatility, and wellness to everyday meals.',5,E'186.00',E'kg',E'165.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/soya_bean.webp',E'/uploads/products/soya_bean.webp',NULL,NULL,true,false,E'11.29','2026-07-28T17:03:12.335Z','2026-07-30T19:10:21.834Z',E'186.00',E'186.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (119,E'Green moong whole',NULL,E'Organic Green Moong, also known as whole green gram, is a nutrient-rich legume grown naturally without synthetic chemicals or GMOs. Known for its mild flavor and versatility, it is widely used in dals, sprouts, salads, and traditional dishes. It is light, easy to digest, and a staple for balanced, everyday nutrition.
Benefits:
High in protein, supports muscle growth and repair
Rich in fiber, improves digestion and gut health
Low in fat, suitable for weight management
Good source of iron, helps support healthy hemoglobin levels
Contains B vitamins, supports energy metabolism
Low glycemic index, helps regulate blood sugar levels
Supports heart health and cholesterol balance
Rich in antioxidants, promotes overall wellness
Storage Tips:
Dry Storage
Store in airtight containers such as glass or stainless steel jars
Keep in a cool, dry place away from moisture and sunlight
Add natural repellents like dry red chilies, cloves, or a small amount of turmeric to prevent insects
For added protection, freeze new stock for 24 hours before storing
Sprouted or Cooked
Dry sprouts before storing to avoid moisture buildup
Store sprouts or cooked moong in an airtight container in the refrigerator
Best consumed within 3 to 5 days
A wholesome and versatile legume that supports nutrition, energy, and everyday healthy living.',5,E'198.00',E'kg',E'185.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/green_moong_whole.webp',E'/uploads/products/green_moong_whole.webp',NULL,NULL,true,false,E'6.57','2026-07-28T17:03:12.336Z','2026-07-30T19:10:21.829Z',E'198.00',E'198.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (120,E'Green moong split',NULL,E'Green Moong Split, also known as Moong Dal Chilka, is a nutritious lentil made by splitting whole green gram while retaining its skin. It has a mild, earthy flavor and cooks quickly, making it a staple in Indian kitchens. The presence of the green skin adds extra fiber and enhances its nutritional value. It is light, easy to digest, and suitable for all age groups.
Benefits
High in plant-based protein, supports muscle strength
Rich in fiber, aids digestion and gut health
Low in fat and calories, supports weight management
Easy to digest, suitable for daily consumption
Supports heart health
Good source of iron, helps prevent anemia
Helps maintain stable blood sugar levels
Boosts immunity
Storage Tips
Store in an airtight container to prevent moisture and insects
Keep in a cool, dry place away from heat and sunlight
Avoid humidity to prevent spoilage
For long-term storage
Sun-dry for a few hours before storing to remove moisture
Store again in an airtight container
Refrigeration can be used for added protection in hot or humid climates
A simple, wholesome lentil that brings nutrition, comfort, and balance to everyday meals.',5,E'200.00',E'kg',E'180.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/green_moong_split.webp',E'/uploads/products/green_moong_split.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.336Z','2026-07-30T19:10:21.825Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (121,E'Toor dal',NULL,E'Organic Toor Dal is a staple lentil grown naturally without synthetic pesticides, fertilizers, or GMOs. Known for its rich flavor and smooth texture, it is widely used in everyday dishes like dal, sambar, and traditional recipes. It is a wholesome source of nutrition and an essential part of balanced meals.
Benefits:
High in protein, supports muscle growth and repair
Rich in fiber, aids digestion and gut health
Supports heart health by helping manage cholesterol
Provides sustained energy throughout the day
Good source of iron, supports healthy hemoglobin levels
Low in fat, suitable for a balanced diet
Rich in essential vitamins and minerals
Supports weight management by keeping you full longer
Storage Tips:
Dry Storage
Store in airtight glass or stainless steel containers
Keep in a cool, dry place away from moisture and strong odors
Use dry utensils to prevent spoilage
Add natural repellents like dry red chilies, cloves, or neem leaves to avoid insects
A small amount of edible oil can be used as a natural protective layer
Cooked Storage
Store cooked toor dal in the refrigerator and use within 2 to 3 days
For longer storage, freeze plain boiled dal for up to 3 months
A nutritious and versatile staple that brings taste, strength, and tradition to everyday cooking.',5,E'280.00',E'kg',E'245.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/toor_dal.webp',E'/uploads/products/toor_dal.webp',NULL,NULL,true,false,E'12.50','2026-07-28T17:03:12.337Z','2026-07-30T19:10:21.835Z',E'280.00',E'280.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (122,E'Urad dal',NULL,E'Urad Dal, also known as black gram, is a nutritious and versatile pulse widely used in Indian cooking. Known for its rich flavor and creamy texture, it is essential for preparing dishes like idli, dosa, vada, and dals. It is a wholesome ingredient that adds both taste and nutrition to everyday meals.
Benefits:
High in protein, supports muscle strength and repair
Rich in fiber, promotes healthy digestion
Boosts energy and overall vitality
Good source of iron, helps improve hemoglobin levels
Contains calcium and minerals, supports bone strength
Supports heart health and cholesterol balance
Helps with weight management by keeping you full longer
Nourishes skin and hair
Storage Tips:
Dry Storage
Store in airtight glass or stainless steel containers
Keep in a cool, dry place away from moisture
Use dry utensils to prevent spoilage
Add dry red chilies or bay leaves as natural pest repellents
Freezing new stock for 24 hours can help prevent infestation
Batter Storage
Store batter in a container with enough space for fermentation
Once fermented, refrigerate to maintain freshness
Best used within 3 to 5 days
A nourishing and essential ingredient that brings taste, texture, and tradition to everyday cooking.',5,E'230.00',E'kg',E'200.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/urad_dal.webp',E'/uploads/products/urad_dal.webp',NULL,NULL,true,false,E'13.04','2026-07-28T17:03:12.337Z','2026-07-30T19:10:21.836Z',E'230.00',E'230.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (123,E'Paasi Paruppu',NULL,E'Moong Dal, or split yellow lentils, is a light and nutritious pulse widely used in everyday cooking. Known for its mild flavor and soft texture, it cooks quickly and is easy to digest, making it suitable for all age groups. It is commonly used in dishes like dal, khichdi, soups, and simple home-style meals.
Benefits:
High in protein, supports muscle growth and repair
Easy to digest, gentle on the stomach
Low in fat and cholesterol-free, supports heart health
Helps with weight management by keeping you full longer
Low glycemic index, helps maintain stable blood sugar levels
Rich in nutrients like iron, folate, and magnesium
Contains antioxidants that support skin and overall health
Storage Tips:
Dry Storage
Store in airtight glass or stainless steel containers
Keep in a cool, dry place away from moisture
Always use a dry spoon to prevent spoilage
Add dry red chilies or cloves to help keep pests away
Sun-dry occasionally to remove any trapped moisture
Cooked Storage
Store cooked moong dal in a sealed container in the refrigerator
Best consumed within 2 days for freshness
A simple, nourishing staple that brings comfort, balance, and health to everyday meals.',5,E'180.00',E'kg',E'160.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/paasi_paruppu.webp',E'/uploads/products/paasi_paruppu.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.338Z','2026-07-30T19:10:21.833Z',E'180.00',E'180.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (124,E'Cloves',NULL,E'In misty highlands where nature thrives, tiny buds known as cloves are carefully formed, carrying the richness of soil, sun, and rain. Dark brown and intensely aromatic, these cloves are hand-picked and naturally sun-dried, preserving their pure and chemical-free essence.

When added to a dish, cloves do more than enhance flavor. They release a deep, sweet-spicy aroma that fills the kitchen with warmth and a sense of comfort. A small pinch is enough to transform everyday cooking into something rich and memorable.

Beyond their culinary value, cloves are also known for their natural wellness benefits, making them a valuable addition to a healthy lifestyle.

Benefits

Supports immunity and helps fight infections
Aids digestion and helps relieve bloating
Rich in antioxidants, supports overall wellness
Helps soothe throat discomfort and freshen breath

Storage

Store in a cool, dry place away from sunlight
Keep in airtight containers to preserve aroma and flavor
Retains freshness and potency for up to 1 year

A small spice with powerful character, bringing warmth, depth, and natural goodness to every meal.',3,E'1500.00',E'kg',E'1400.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/cloves.webp',E'/uploads/products/cloves.webp',NULL,NULL,true,false,E'6.67','2026-07-28T17:03:12.338Z','2026-07-30T19:10:22.188Z',E'1500.00',E'1500.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (125,E'Star Anise',NULL,E'High in misty orchards where gentle fragrance fills the air, star anise grows as one of nature‚??s most striking spices. Its deep brown, star-shaped pods carry a warm, sweet aroma with a hint of licorice, adding depth and richness to both savory and sweet dishes. Naturally grown and carefully dried, it preserves its essential oils, bringing a strong yet balanced flavor to cooking and beverages.
A single pod can transform a dish, infusing it with warmth and a comforting aroma. Beyond its culinary use, star anise has long been valued for its soothing and wellness-supporting properties, making it a staple in both kitchens and traditional remedies.
Benefits:
Supports digestion and helps ease bloating
Boosts immunity and overall wellness
Rich in antioxidants
Provides a calming and soothing aroma
Usage:
Culinary use in soups, stews, biryanis, and desserts
Can be brewed in teas and herbal infusions
Used in spice blends and slow-cooked dishes for deeper flavor
Storage:
Store in an airtight container to preserve aroma and strength
Keep in a cool and dry place away from sunlight
Use within 6 to 12 months for best flavor and potency',3,E'1000.00',E'kg',E'900.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/star_anise.webp',E'/uploads/products/star_anise.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.339Z','2026-07-30T19:10:22.601Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (126,E'Soombu (Fennel Seeds)',NULL,E'In sun-kissed fields where nature‚??s rhythm still guides the seasons, tiny green fennel seeds grow‚??delicate, aromatic, and gently sweet. Carefully cultivated without chemicals, they carry the natural essence of soil and sun. Long valued in traditional kitchens and remedies, fennel seeds offer both flavor and comfort in simple, everyday ways. Whether added to cooking, steeped in warm water, or enjoyed after meals, they release a mild, refreshing aroma that soothes the senses and supports well-being.

Benefits
Aids digestion and helps relieve bloating
Naturally freshens breath
Rich in antioxidants that support overall wellness
May help reduce inflammation and support metabolism

Storage
Keep in a cool and dry place away from sunlight
Store in an airtight container to retain aroma and flavor
Use within up to 12 months for best freshness and potency',3,E'38650.00',E'kg',E'540.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/soombu_fennel_seeds.webp',E'/uploads/products/soombu_fennel_seeds.webp',NULL,NULL,true,false,E'98.60','2026-07-28T17:03:12.340Z','2026-07-30T19:10:22.599Z',E'38650.00',E'38650.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (127,E'Cardamon',NULL,E'Organic cardamom is the crown jewel of spices‚??delicate, aromatic, and deeply refined. Each pod carries a warm, floral, and subtly sweet flavor that transforms everyday dishes into something truly special.

Whether infused in tea, blended into desserts, or added to rich spice mixes, cardamom brings elegance, depth, and a lingering aroma that elevates every recipe. Its fragrance alone creates a sense of richness and indulgence.

Beyond flavor, cardamom is valued for its natural properties, offering both taste and wellness in every use.

Storage Tips:

Store in an airtight container to preserve its aroma
Keep in a cool, dry place away from heat and sunlight
Use whole pods for longer freshness and grind only when needed
Avoid crushing too early to retain its natural oils and flavor

Health Benefits;

Rich in antioxidants, supports overall wellness
Aids digestion and helps maintain gut balance
Traditionally known to support heart health and metabolism
Enhances both flavor and sensory experience in cooking

A spice that brings together aroma, elegance, and tradition in every pod.',3,E'4500.00',E'kg',E'4000.00',NULL,E'25.000',E'g',E'100.00',NULL,E'/uploads/products/cardamon.webp',E'/uploads/products/cardamon.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.340Z','2026-07-30T19:10:22.185Z',E'4500.00',E'4500.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (128,E'Cinnamon',NULL,E'Organic cinnamon is a timeless spice known for its warm, sweet, and earthy aroma that brings depth and richness to every dish. Its refined flavor enhances both simple recipes and gourmet creations, making it a cherished ingredient in kitchens around the world.

Whether used in desserts, beverages, or spice blends, cinnamon adds a comforting yet sophisticated touch. Its fragrance creates a sense of warmth and indulgence, turning everyday cooking into a more flavorful experience.

More than just a spice, cinnamon also offers natural wellness benefits, making it a valuable addition to a balanced lifestyle.

Storage Tips:

Store in an airtight container to preserve aroma and freshness
Keep in a cool, dry place away from heat, light, and moisture
Whole sticks retain flavor longer; grind only when needed
Handle gently to maintain its natural oils and fragrance

Health Benefits:

Rich in antioxidants, supports overall wellness
Traditionally supports heart health and circulation
Aids digestion and helps maintain metabolic balance
Provides a natural source of warmth and energy

A simple yet powerful spice that brings warmth, flavor, and a touch of elegance to every dish.',3,E'1800.00',E'kg',E'1600.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/cinnamon.webp',E'/uploads/products/cinnamon.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.341Z','2026-07-30T19:10:22.187Z',E'1800.00',E'1800.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (129,E'Tamarind',NULL,E'Organic tamarind carries a deep, tangy flavor that is both comforting and timeless. Its rich brown pulp offers a natural balance of sweet, sour, and earthy notes, making it an essential ingredient in traditional cooking. Carefully sourced and free from chemicals, it preserves the authentic taste that has been part of home kitchens for generations. Whether used in chutneys, curries, or refreshing drinks, tamarind adds depth, character, and a familiar warmth to every dish.
Health Benefits:
Supports digestion and helps ease stomach discomfort
Provides natural energy through its nutrient content
Contains antioxidants that support overall wellness
Traditionally used to support heart health and vitality
Helps stimulate appetite and enhance flavor naturally
Storage Tips:
Store in a cool and dry place to maintain quality
Keep in an airtight container to prevent moisture exposure
Refrigerate for longer shelf life and to preserve freshness
Handle with dry hands or utensils to avoid spoilage
Use within several months for best taste and texture
Usage:
Used in chutneys, curries, rasam, and sambar
Can be soaked in water to extract pulp for cooking
Adds a tangy flavor to sauces, marinades, and beverages',3,E'1000.00',E'kg',E'900.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/tamarind.webp',E'/uploads/products/tamarind.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.341Z','2026-07-30T19:10:22.602Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (130,E'Biryani Bay Leaf',NULL,E'Hello, I‚??m your bay leaf, the quiet hero of every biryani. I may be subtle, but I bring the depth and warmth that turns simple rice into something truly special.

As I simmer with spices, I release a gentle, earthy aroma that blends beautifully with ingredients like saffron, cardamom, and cloves. I don‚??t overpower, I enhance‚??adding character and richness to every grain.

I am the silent presence in your pot, slowly unfolding my flavor and making each dish more memorable. Add me at the right moment, and I will do the rest.

Storage Tips:

Store me in an airtight container to preserve my aroma
Keep me in a cool, dry place away from sunlight
Use whole leaves for longer shelf life and better flavor
Avoid crushing too early to retain my natural oils

Health Benefits:

Supports digestion and soothes the stomach
Traditionally known to support heart health
Helps maintain balanced blood sugar levels
Contains natural anti-inflammatory properties

A small leaf with a gentle presence, bringing aroma, balance, and quiet magic to every dish.',3,E'600.00',E'kg',E'400.00',NULL,E'50.000',E'g',E'99.95',NULL,E'/uploads/products/biryani_bay_leaf.webp',E'/uploads/products/biryani_bay_leaf.webp',NULL,NULL,true,false,E'33.33','2026-07-28T17:03:12.342Z','2026-07-30T19:10:22.183Z',E'600.00',E'600.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (131,E'Kuruma Masala',NULL,E'Organic kuruma masala is a traditional spice blend made from naturally grown, chemical-free ingredients like coriander, cumin, fennel, pepper, cloves, and cinnamon. Carefully roasted and ground, it offers a mild, layered aroma that develops gradually during cooking. It brings a balanced, rich flavor to kuruma, vegetable gravies, and coconut-based dishes, creating a gentle yet deeply satisfying taste.
Benefits
Pure and chemical-free, reduces exposure to additives and pesticides
Retains natural oils, offering better aroma and authentic flavor
Supports digestion with spices like cumin, fennel, and pepper
Contains natural antioxidants that support overall wellness
Enhances everyday cooking with a clean, homestyle taste
Storage Tips
Store in an airtight glass or stainless steel container
Keep in a cool, dark place away from heat and sunlight
Always use a dry spoon to prevent moisture and clumping
Prepare or store in small batches for maximum freshness
A subtle and comforting blend that brings depth, balance, and tradition to every meal.',3,E'1350.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/kuruma_masala.webp',E'/uploads/products/kuruma_masala.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.342Z','2026-07-30T19:10:22.362Z',E'1350.00',E'1350.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (132,E'Biriyani Masala',NULL,E'Organic biryani masala is a traditional spice blend made from naturally grown spices without chemicals or additives. It carries a warm, rich aroma and deep flavor that enhances biryani and other dishes. When added to cooking, it releases a balanced mix of sweet, spicy, and earthy notes, bringing an authentic, home-style taste to meals.
Benefits:
Chemical-free and natural, made without artificial additives
Enhances flavor with a rich, balanced, and authentic taste
Supports digestion with spices like cumin, coriander, and fennel
Contains antioxidants from ingredients like cloves and cinnamon
Gentle on the body, with clean and less processed ingredients
Supports sustainable and eco-friendly farming practices
Storage Tips:
Store in an airtight glass or steel container
Keep in a cool, dark place away from heat and sunlight
Always use a dry spoon to prevent moisture
Prefer storing in small batches for better freshness
Refrigeration is optional in humid climates if well sealed
Best used within 3 to 6 months for maximum aroma and flavor
A simple blend of spices that brings warmth, tradition, and rich flavor to every meal.',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'99.95',NULL,E'/uploads/products/biriyani_masala.webp',E'/uploads/products/biriyani_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.343Z','2026-07-30T19:10:22.182Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (133,E'Sambar Masala',NULL,E'Organic sambar masala is a traditional spice blend that brings depth, warmth, and balance to a classic South Indian sambar. Made from naturally grown, chemical-free ingredients, it reflects the essence of simple, home-style cooking. The blend usually includes roasted lentils such as toor dal or chana dal, along with coriander seeds, dry red chilies, cumin, mustard seeds, fenugreek, curry leaves, and a touch of asafoetida. Each ingredient is slow-roasted to release its natural aroma, creating a rich, earthy, and well-rounded flavor.
What makes organic sambar masala special is its balanced taste. It is not overly spicy but gently enhances the dish, blending smoothly with tamarind, lentils, and vegetables to create a comforting and flavorful meal that pairs well with rice, idli, or dosa.
Benefits of Organic Sambar Masala:
Made from organically grown spices without pesticides or additives
Free from artificial colors and preservatives
Provides a clean and natural cooking experience
Slow-roasted ingredients help retain natural oils and flavor
Delivers an authentic, homestyle taste
Combines spices that support digestion and overall wellness
Storage Tips:
Store in an airtight container to retain aroma and freshness
Keep in a cool and dry place away from heat and sunlight
Avoid storing near the stove to prevent loss of flavor
Always use a dry spoon to keep moisture away
Store in small quantities to maintain quality and freshness',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/sambar_masala.webp',E'/uploads/products/sambar_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.343Z','2026-07-30T19:10:22.598Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (134,E'Rasam Masala',NULL,E'Organic rasam masala is a light, aromatic spice blend that brings warmth and comfort to everyday cooking. Made from naturally grown, chemical-free spices such as coriander, cumin, black pepper, dry red chilies, curry leaves, and asafoetida, it reflects the simplicity and nourishment of traditional South Indian kitchens. Gently roasted and finely ground, the blend delivers a balanced flavor that is mildly spicy, peppery, and refreshing, perfectly suited for rasam and other light dishes. It enhances not just taste, but the overall experience of a meal, often associated with comfort, home-style cooking, and easy digestion.
Benefits of Organic Rasam Masala:
Made from clean, chemical-free spices without additives or preservatives
Provides a pure and authentic taste
Supports digestion with ingredients like cumin, coriander, and asafoetida
Black pepper helps improve metabolism and nutrient absorption
Light and easy on the stomach, making it ideal for everyday meals
Adds warmth and helps stimulate appetite
Storage Tips:
Store in an airtight container to retain aroma and freshness
Keep in a cool and dry place away from heat and sunlight
Use a dry spoon to prevent moisture and clumping
Store in small quantities to maintain flavor quality
Best used within 6 to 12 months for optimal freshness',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/rasam_masala.webp',E'/uploads/products/rasam_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.344Z','2026-07-30T19:10:22.594Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (135,E'Channa Masala',NULL,E'Benefits of Organic Channa Masala:
Chemical-free and natural
Made from organically grown spices without pesticides or preservatives
Digestive support
Cumin, coriander, and turmeric help improve digestion and reduce bloating
Rich in antioxidants and nutrients
Spices like turmeric and chili support immunity and overall wellness
Balanced and flavorful
Enhances dishes with a rich taste without being overly heavy or artificial
Storage Tips:
Store in an airtight container to preserve aroma and flavor
Keep in a cool and dry place away from heat and sunlight
Use a dry spoon to prevent moisture and clumping',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/channa_masala.webp',E'/uploads/products/channa_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.345Z','2026-07-30T19:10:22.186Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (136,E'Paneer Masala',NULL,E'Organic paneer masala is a fragrant and wholesome spice blend crafted to enhance paneer dishes with rich, balanced flavor. Made from organically grown spices such as coriander, cumin, turmeric, garam masala, and mild chilies, it delivers a mildly spicy and savory taste without overpowering the softness of paneer. It is ideal for curries, stir-fries, and grilled dishes, bringing a homestyle touch while keeping meals natural and clean.
Benefits of Organic Paneer Masala:
Pure and chemical-free, made from organically grown spices without pesticides or preservatives
Preserves the natural taste and aroma of paneer dishes
Supports digestion with spices like cumin and coriander
Contains turmeric, which provides antioxidant and anti-inflammatory properties
Adds balanced flavor without excessive heat or artificial additives
Storage Tips:
Store in an airtight container to retain aroma and freshness
Keep in a cool and dry place, away from heat and sunlight
Always use a dry spoon to prevent moisture and clumping
Store in small quantities to maintain flavor and quality',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/paneer_masala.webp',E'/uploads/products/paneer_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.346Z','2026-07-30T19:10:22.556Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (137,E'Garam Masala',NULL,E'Organic garam masala is a traditional spice blend made from naturally grown, chemical-free spices such as cinnamon, cardamom, cloves, cumin, coriander, and black pepper. Carefully roasted and blended, it offers a warm, slightly sweet, and aromatic flavor that enhances curries, gravies, lentils, and vegetable dishes. It brings depth, richness, and a comforting homestyle taste to everyday cooking.
Benefits:
Pure and chemical-free, made from organically grown spices
Enhances flavor with a rich and balanced aroma
Supports digestion with ingredients like cumin, coriander, and black pepper
Rich in antioxidants from spices like cinnamon, cloves, and cardamom
Supports overall wellness and immunity
Storage Tips:
Store in an airtight container to preserve aroma and freshness
Keep in a cool, dry place away from heat and sunlight
Always use a dry spoon to prevent moisture and clumping
Prepare or purchase in small batches for best flavor
A classic blend that brings warmth, tradition, and authentic flavor to every meal.',3,E'1300.00',E'kg',E'1200.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/garam_masala.webp',E'/uploads/products/garam_masala.webp',NULL,NULL,true,false,E'7.69','2026-07-28T17:03:12.347Z','2026-07-30T19:10:22.190Z',E'1300.00',E'1300.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (138,E'Kulambu Masala',NULL,E'Organic kulambu masala is a traditional South Indian spice blend made from naturally grown, chemical-free ingredients such as coriander, cumin, fenugreek, red chilies, mustard seeds, and tamarind powder. It offers a balanced combination of spice, tanginess, and earthy aroma, making it ideal for preparing kulambu, sambar, rasam, and a variety of stews. It brings a rich, homestyle flavor to everyday meals.
Benefits:
Pure and chemical-free, made from organically grown spices
Supports digestion with ingredients like cumin, coriander, and fenugreek
Enhances flavor with a rich, tangy, and aromatic profile
Contains antioxidants that support overall wellness
Encourages eco-friendly and sustainable farming practices
Storage Tips:
Store in an airtight container to preserve aroma and freshness
Keep in a cool, dry place away from heat and sunlight
Always use a dry spoon to prevent moisture and clumping
Store in small batches for better flavor and quality
A traditional spice blend that brings depth, warmth, and authentic South Indian taste to every meal.',3,E'1450.00',E'kg',E'1300.00',NULL,E'50.000',E'g',E'100.00',NULL,E'/uploads/products/kulambu_masala.webp',E'/uploads/products/kulambu_masala.webp',NULL,NULL,true,false,E'10.34','2026-07-28T17:03:12.347Z','2026-07-30T19:10:22.357Z',E'1450.00',E'1450.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (139,E'Coconut Oil',NULL,E'Organic coconut oil is a pure, natural oil extracted from fresh, organically grown coconuts. Usually cold-pressed or virgin, it retains its natural nutrients, aroma, and mild coconut flavor. Free from chemicals and additives, it is widely used for cooking, skincare, haircare, and overall wellness.
Benefits:
Natural and chemical-free, made from organically grown coconuts
Supports heart health and immunity with healthy fatty acids
Moisturizes skin and nourishes hair
Contains antioxidants, helps reduce inflammation
Versatile, suitable for cooking, baking, and personal care
Storage Tips:
Store in an airtight container
Keep in a cool, dark place away from heat and sunlight
Naturally solidifies at room temperature and melts when warm
Refrigeration is optional for longer shelf life
Best used within 12 to 18 months for optimal quality',7,E'900.00',E'pack',E'650.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/coconut_oil.webp',E'/uploads/products/coconut_oil.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.348Z','2026-07-30T19:10:21.752Z',E'900.00',E'900.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (140,E'Sesame oil',NULL,E'Organic sesame oil is a natural, nutrient-rich oil extracted from organically grown sesame seeds. Typically cold-pressed or virgin, it retains its distinct nutty aroma, rich flavor, and essential nutrients. Free from chemicals and additives, it is widely used in cooking, dressings, and traditional wellness practices.
Benefits
Pure and chemical-free, made from organically grown sesame seeds
Rich in healthy fats, supports heart and bone health
Contains antioxidants, helps reduce inflammation and support immunity
Nourishes skin and hair, provides natural moisture and strength
Versatile, suitable for cooking, dressings, and traditional uses
Storage Tips
Store in an airtight container
Keep in a cool, dark place away from sunlight and heat
Refrigeration is optional, especially in hot climates
Use clean, dry utensils to prevent contamination',7,E'300.00',E'pack',E'215.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/sesame_oil.webp',E'/uploads/products/sesame_oil.webp',NULL,NULL,true,false,E'28.33','2026-07-28T17:03:12.349Z','2026-07-30T19:10:21.756Z',E'300.00',E'300.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (141,E'Groundnut oil',NULL,E'Organic groundnut oil is a natural oil extracted from organically grown peanuts. Typically cold-pressed or minimally processed, it retains its mild, nutty flavor along with essential nutrients and healthy fats. Free from chemicals and additives, it is a versatile oil suitable for frying, saut√©ing, and everyday cooking.
Benefits:
Pure and chemical-free, made from organically grown peanuts
Rich in heart-healthy fats, supports overall cardiovascular health
Contains vitamin E and antioxidants, supports skin and overall wellness
Versatile for cooking, suitable for frying and traditional recipes
Light and easy to digest, suitable for regular use
Storage Tips:
Store in an airtight container
Keep in a cool, dark place away from sunlight and heat
Use clean, dry utensils to prevent contamination
Refrigeration is optional for extended shelf life in warm climates',7,E'420.00',E'pack',E'380.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/groundnut_oil.webp',E'/uploads/products/groundnut_oil.webp',NULL,NULL,true,false,E'9.52','2026-07-28T17:03:12.350Z','2026-07-30T19:10:21.755Z',E'420.00',E'420.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (142,E'Ghee A1',NULL,E'Organic A1 ghee is a rich, traditional clarified butter made from the milk of organically raised, grass-fed cows. Known for its golden color, smooth texture, and aromatic flavor, it brings a sense of warmth and nostalgia to everyday cooking. Widely used in Indian kitchens, it enhances dishes from simple rice and rotis to festive sweets and slow-cooked meals.
Benefits:
Pure and chemical-free, sourced from organically raised cows
Rich in healthy fats, supports energy, brain, and overall wellness
Aids digestion and helps in better nutrient absorption
Contains antioxidants and vitamins A, D, E, and K
Enhances taste and aroma, adding depth to traditional dishes
Storage Tips:
Store in an airtight container
Keep in a cool, dark place away from sunlight and heat
Always use a dry spoon to avoid moisture contamination
Refrigeration is optional in very hot climates to maintain quality',7,E'2200.00',E'pack',E'1800.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/ghee_a1.webp',E'/uploads/products/ghee_a1.webp',NULL,NULL,true,false,E'18.18','2026-07-28T17:03:12.350Z','2026-07-30T19:10:21.753Z',E'2200.00',E'2200.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (143,E'Wheat Flour - Sharbati',NULL,E'Health Benefits:
Rich in carbohydrates, provides steady energy
Good source of fiber, supports digestion
Contains protein, supports muscle health
Provides essential minerals like iron and magnesium
Soft texture makes it easy to digest
Supports overall daily nutrition
How to Cook:
Chapati or Roti
Mix flour with water and a pinch of salt
Knead into a soft dough and rest for 15‚??20 minutes
Roll into thin discs and cook on a hot pan until soft
Paratha
Prepare dough as above
Roll and layer with a little oil or ghee
Cook on a pan until golden and cooked through
Porridge
Cook flour with water or milk on low heat
Stir continuously to avoid lumps
Add jaggery for sweet or salt for savory
Use fresh dough for softer texture and better taste',8,E'360.00',E'kg',E'330.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/wheat_flour___sharbati.webp',E'/uploads/products/wheat_flour___sharbati.webp',NULL,NULL,true,false,E'8.33','2026-07-28T17:03:12.351Z','2026-07-30T19:10:21.749Z',E'360.00',E'360.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (144,E'Wheat Flour - Emmer/Khapli/Samba',NULL,E'Health Benefits:
Rich in fiber, supports digestion and gut health
Good source of protein, supports strength and energy
Contains iron and minerals, supports overall wellness
Lower gluten content than modern wheat, easier to digest for some people
Helps in steady energy release due to complex carbohydrates
Supports heart health with its nutrient profile
How to Cook:
Emmer Wheat Roti
Mix flour with water and a pinch of salt
Knead into a soft dough and rest for 15‚??20 minutes
Roll into flatbreads and cook on a hot pan
Emmer Dosa
Mix flour with water and salt to form a smooth batter
Add a little fermented batter if desired
Pour on a hot pan and cook until crisp
Emmer Porridge
Cook flour with water or milk on low heat
Stir continuously until thick
Add jaggery for sweet or salt for savory
Use fresh for best taste and texture',8,E'385.00',E'kg',E'375.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/wheat_flour___emmer_khapli_samba.webp',E'/uploads/products/wheat_flour___emmer_khapli_samba.webp',NULL,NULL,true,false,E'2.60','2026-07-28T17:03:12.351Z','2026-07-30T19:10:21.746Z',E'385.00',E'385.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (145,E'Black Wheat Flour',NULL,E'Black wheat flour isn‚??t just a darker version of regular wheat‚??it‚??s nutritionally richer and has a slightly earthy, nutty taste. The darker color comes from natural plant compounds (anthocyanins), similar to what you find in black rice or blueberries.

 Benefits of Black Wheat Flour:

1. Higher in antioxidants
Black wheat is rich in anthocyanins, which help reduce oxidative stress in the body and support overall cell health.

2. Better for heart health
It may help in managing cholesterol levels and improving circulation due to its antioxidant and fiber content.

3. Supports digestion
Like whole wheat, it‚??s high in dietary fiber, which promotes healthy digestion and helps prevent constipation.

4. Helps regulate blood sugar
Black wheat flour typically has a lower glycemic impact compared to refined flour, making it a better option for people managing blood sugar levels.

5. Rich in nutrients
It contains essential minerals like iron, zinc, and magnesium, along with B vitamins that support energy metabolism.

6. May support weight management
High fiber keeps you fuller for longer, reducing unnecessary snacking.

 Storage Tips for Black Wheat Flour:

1. Keep it airtight
Store in a tightly sealed container to prevent moisture and insect contamination.

2. Store in a cool, dry place
Avoid humidity and heat‚??kitchen cabinets away from the stove are ideal.

3. Refrigeration for longer shelf life
Since it‚??s less processed and contains natural oils, it can go rancid faster than refined flour. Storing it in the fridge can extend freshness.

4. Use within 1‚??3 months (room temp)
If refrigerated, it can last up to 6 months or more.

5. Check before use
If it smells sour or bitter, it may have gone bad.

6. Avoid direct sunlight
Light can degrade nutrients and affect flavor.',8,E'210.00',E'kg',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/black_wheat_flour.webp',E'/uploads/products/black_wheat_flour.webp',NULL,NULL,true,false,E'7.14','2026-07-28T17:03:12.352Z','2026-07-30T19:10:21.118Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (146,E'Kambu Flour',NULL,E'Kambu flour, made from pearl millet, is a deeply traditional grain in South India‚??especially valued in hot climates for its cooling, nourishing nature. It has a slightly nutty, earthy flavor and is commonly used in dishes like kambu koozh, rotis, and dosas.

 Benefits of Kambu Flour:

1. Naturally cooling for the body
Kambu is often consumed in summer because it helps regulate body heat and keeps you hydrated when prepared as porridge or koozh.

2. Rich in fiber
Supports digestion, promotes gut health, and helps prevent constipation.

3. Good for diabetes management
It has a low glycemic index, which helps in maintaining stable blood sugar levels when eaten in balanced portions.

4. High in iron
Helps support hemoglobin levels and can be beneficial for those prone to anemia.

5. Supports heart health
Its fiber and magnesium content may help in managing cholesterol and supporting healthy blood pressure.

6. Boosts energy naturally
Packed with complex carbohydrates and B vitamins, it provides sustained energy without sudden spikes.

7. Gluten-free
A suitable grain for those avoiding gluten or with sensitivities.

 Storage Tips for Kambu Flour:

1. Use airtight containers
Prevents moisture absorption and protects from pests.

2. Store in a cool, dry place
Humidity can spoil millet flours faster, so keep away from heat and damp areas.

3. Refrigerate for longer shelf life
Kambu flour contains natural oils that can turn rancid; refrigeration helps maintain freshness.

4. Use within 1‚??2 months (room temperature)
If refrigerated, it can last up to 4‚??6 months.

5. Check before use
A sour or off smell indicates spoilage‚??fresh kambu flour should smell mild and earthy.

6. Keep away from sunlight
Direct exposure can degrade nutrients and alter taste.',8,E'210.00',E'kg',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kambu_flour.webp',E'/uploads/products/kambu_flour.webp',NULL,NULL,true,false,E'7.14','2026-07-28T17:03:12.353Z','2026-07-30T19:10:21.303Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (147,E'Cholam Flour',NULL,E'Cholam flour, made from sorghum (locally called cholam), is a traditional grain flour that has been part of South Indian diets for generations. It has a mild, slightly sweet flavor and works well in rotis, dosas, and porridges.

 Benefits of Cholam Flour:

1. Naturally gluten-free
Cholam is a great alternative for those with gluten intolerance or looking to reduce gluten in their diet.

2. Rich in fiber
It supports digestion, helps prevent constipation, and keeps you feeling full longer.

3. Good for heart health
The fiber and plant compounds in cholam may help manage cholesterol levels.

4. Helps control blood sugar
It has a relatively low glycemic index, making it suitable for people managing diabetes when eaten in balanced portions.

5. Packed with nutrients
Contains iron, magnesium, phosphorus, and B vitamins that support energy and overall health.

6. Supports weight management
Its slow digestion and satiety effect can help reduce frequent hunger.

7. Good for gut health
The fiber acts as a prebiotic, supporting healthy gut bacteria.

 Storage Tips for Cholam Flour:

1. Store in an airtight container
Prevents moisture, insects, and contamination.

2. Keep in a cool, dry place
Avoid heat and humidity‚??especially important in coastal areas like Chennai.

3. Refrigerate for longer freshness
Since it‚??s minimally processed, it contains natural oils that can turn rancid over time.

4. Use within 1‚??2 months (room temperature)
If refrigerated, it can last 4‚??6 months.

5. Check smell and texture
If it develops a sour smell, bitterness, or clumps, it may be spoiled.

6. Avoid exposure to sunlight
Direct light can affect both taste and nutritional quality.',8,E'210.00',E'kg',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/cholam_flour.webp',E'/uploads/products/cholam_flour.webp',NULL,NULL,true,false,E'7.14','2026-07-28T17:03:12.353Z','2026-07-30T19:10:21.120Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (148,E'Thinai Flour',NULL,E'Health Benefits:
Low glycemic index, helps control blood sugar levels
Rich in fiber, supports digestion and gut health
Good source of protein, supports strength and energy
Contains iron and minerals, supports overall wellness
Naturally gluten-free, suitable for gluten-free diets
Helps in weight management by keeping you full longer

How to Cook:

Thinai Porridge
Mix flour with water to avoid lumps
Cook on low heat, stirring until thick
Add milk and jaggery for sweet or buttermilk and salt for savory

Thinai Dosa
Mix flour with water and salt to form batter
Rest for some time or ferment lightly
Cook on a hot pan until crisp

Thinai Roti
Mix flour with warm water and salt
Knead into a soft dough
Pat into flatbread and cook on a hot pan

Use fresh for best taste and texture',8,E'210.00',E'kg',E'195.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/thinai_flour.webp',E'/uploads/products/thinai_flour.webp',NULL,NULL,true,false,E'7.14','2026-07-28T17:03:12.354Z','2026-07-30T19:10:21.711Z',E'210.00',E'210.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (149,E'Badam (Almond)',NULL,E'Organic almonds are premium nuts grown without chemicals or pesticides, ensuring purity and natural goodness. They are crunchy, flavorful, and nutrient-dense, making them ideal for snacking, cooking, baking, or adding to daily meals.
Benefits:
Pure and chemical-free, grown using organic methods
Rich in nutrients, high in protein, healthy fats, fiber, and vitamin E
Supports heart and brain health
Provides sustained energy, ideal for healthy snacking
Contains antioxidants, supports overall wellness
Storage Tips:
Store in an airtight container to maintain freshness
Keep in a cool, dry place away from heat and sunlight
Refrigeration helps extend shelf life, especially in humid climates
Use dry hands or utensils to prevent moisture
Best consumed within 6 to 12 months for optimal quality',5,E'135.00',E'kg',E'126.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/badam_almond.webp',E'/uploads/products/badam_almond.webp',NULL,NULL,true,false,E'6.67','2026-07-28T17:03:12.354Z','2026-07-30T19:10:21.758Z',E'135.00',E'135.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (150,E'Country Cashew',NULL,E'Organic country cashews are naturally grown, chemical-free nuts known for their rich, buttery flavor and satisfying crunch. Carefully harvested and minimally processed, they retain their natural taste and nutrients. With a creamy texture and wholesome quality, they are perfect for snacking or adding to traditional sweets and everyday dishes.
Benefits:
Pure and chemical-free, grown without pesticides or additives
Rich in nutrients, contains healthy fats, protein, magnesium, and antioxidants
Supports heart and bone health
Provides natural, sustained energy
Wholesome and flavorful, suitable for snacks and cooking
Storage Tips:
Store in an airtight container to maintain freshness and crunch
Keep in a cool, dry place away from heat and humidity
Use dry hands or utensils to prevent moisture
Refrigeration is optional for longer shelf life in warm climates
Best consumed within 6 to 12 months for optimal taste and quality
A simple, nourishing snack that brings together natural goodness, tradition, and everyday comfort.',5,E'215.00',E'kg',E'125.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/country_cashew.webp',E'/uploads/products/country_cashew.webp',NULL,NULL,true,false,E'41.86','2026-07-28T17:03:12.355Z','2026-07-30T19:10:21.793Z',E'215.00',E'215.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (151,E'Organic Turmeric Powder',NULL,E'Organic turmeric powder is a bright, golden-yellow spice made from naturally grown, chemical-free turmeric roots. Carefully harvested, cleaned, and finely ground, it retains its earthy aroma, vibrant color, and potent curcumin content, making it suitable for cooking, health tonics, and traditional remedies. Free from preservatives, additives, or synthetic chemicals, it offers a pure, wholesome flavor and the authentic benefits of this time-honored spice.
Benefits of Organic Turmeric Powder:
Pure and chemical-free, made from organically grown turmeric roots
Anti-inflammatory and antioxidant, supports immunity and overall wellness
Supports digestion and helps maintain gut comfort
Enhances natural color and flavor in curries, beverages, and tonics
Traditionally used for supporting joint, skin, and heart health
Storage Tips:
Store in an airtight container to preserve aroma and potency
Keep in a cool and dry place, away from sunlight and heat
Always use a dry spoon to avoid moisture contamination
Store in small batches to maintain freshness
Best used within 12 to 18 months for optimal flavor and benefits',3,E'800.00',E'kg',E'600.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/organic_turmeric_powder.webp',E'/uploads/products/organic_turmeric_powder.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.356Z','2026-07-30T19:10:22.364Z',E'800.00',E'800.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (152,E'Kudampuli',NULL,E'Organic kudampulli, also known as black tamarind, is a naturally grown, chemical-free souring ingredient widely used in South Indian cooking. The fruit is carefully harvested and sun-dried to preserve its tangy, slightly smoky flavor and rich aroma. It adds a deep, authentic sourness to dishes like curries, sambar, rasam, and especially seafood preparations.
Benefits:
Pure and chemical-free, sourced from organically grown trees
Aids digestion and supports gut health
Rich in antioxidants, supports immunity and overall wellness
Enhances flavor naturally without artificial additives
Adds traditional taste and depth to everyday dishes
Storage Tips:
Store in an airtight container to retain aroma and flavor
Keep in a cool, dry place away from moisture, heat, and sunlight
Use dry hands or utensils to prevent spoilage
Store in small batches for better freshness',3,E'990.00',E'kg',E'770.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/kudampuli.webp',E'/uploads/products/kudampuli.webp',NULL,NULL,true,false,E'22.22','2026-07-28T17:03:12.356Z','2026-07-30T19:10:22.191Z',E'990.00',E'990.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (153,E'Mappillai Samba Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Boosts stamina
Iron and zinc rich
Anti-inflammatory 
Nerve strength
Good for muscle health
Good for heart health

INGREDIENTS
Parambariya Mappillai rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix Mappillai rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour (Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'300.000',E'g',E'124.50',NULL,E'/uploads/products/mappillai_samba_dosa_mix.webp',E'/uploads/products/mappillai_samba_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.357Z','2026-07-30T19:10:21.570Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (154,E'Kattuyanam Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Strengthens immunity
Nerve tonic
Digestive health
Anti-cancer properties
Bone health
Stamina booster

INGREDIENTS
Parambariya kaatuyaanam rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix kaatuyaanam rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour (Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/kattuyanam_dosa_mix.webp',E'/uploads/products/kattuyanam_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.357Z','2026-07-30T19:10:21.338Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (155,E'Kullakar Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Diabetes friendly
Rich in antioxidants
High fiber
Weight management
Pregnancy superfood
Boosts immunity
INGREDIENTS
Parambariya Kullakar Rice,Black urad dal and Fenugreek.
HOW TO COOK
      Mix Kullakar Rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour(Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/kullakar_dosa_mix.webp',E'/uploads/products/kullakar_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.358Z','2026-07-30T19:10:21.470Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (156,E'Karunkuruvai Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Controls cholesterol
Ancient medicinal rice
Anti-inflammatory
Wound healing
Immunity booster
Powerful detox
INGREDIENTS
Parambariya Karunguruvai  rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix Karunguruvai  rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour(Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/karunkuruvai_dosa_mix.webp',E'/uploads/products/karunkuruvai_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.358Z','2026-07-30T19:10:21.308Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (157,E'Sweet Kavuni Dosa Mix',NULL,E'Health Benefits:
Rich in antioxidants from black kavuni rice, supports overall cell health
Good source of fiber, aids digestion and keeps you full longer
Provides natural energy through complex carbohydrates
Contains iron, helps support hemoglobin levels
Naturally gluten-free, suitable for gluten-free diets
May support heart health due to its nutrient profile

How to Cook:

Prepare Batter
Mix the dosa mix with water to form a smooth, slightly thick batter
Let it rest for 10 to 15 minutes

Sweet Dosa
Heat a pan and lightly grease it
Pour a ladle of batter and spread gently
Cook on medium heat until the edges lift
Drizzle a little ghee and cook both sides

Serving
Serve hot as is or with extra jaggery, coconut, or a drizzle of ghee for enhanced flavor',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/sweet_kavuni_dosa_mix.webp',E'/uploads/products/sweet_kavuni_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.359Z','2026-07-30T19:10:21.676Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (158,E'Varagu Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Detox millet
Weight loss support
Kidney friendly
Rich in minerals
Anti -inflammatory
INGREDIENTS
Parambariya varagu rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix varagu rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour (Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/varagu_dosa_mix.webp',E'/uploads/products/varagu_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.359Z','2026-07-30T19:10:21.714Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (159,E'Kuthiraivali Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
High in iron
Good for digestion
Cooling to body
Weight management
Diabetes friendly
Gluten free
INGREDIENTS
Parambariya Kuthiraivali Rice,Black urad dal and Fenugreek.
HOW TO COOK
      Mix Kuthiraivali Rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour(Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/kuthiraivali_dosa_mix.webp',E'/uploads/products/kuthiraivali_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.360Z','2026-07-30T19:10:21.504Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (160,E'Samai Dosa Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Rich in antioxidants
Heart healthy
Good in digestion
Weight management
Bone support
INGREDIENTS
Parambariya saamai rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix saamai rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour (Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/samai_dosa_mix.webp',E'/uploads/products/samai_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.360Z','2026-07-30T19:10:21.644Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (161,E'Ragi Dosa Mix',NULL,E'Health Benefits:
High in calcium, supports strong bones and teeth
Low glycemic index, helps control blood sugar levels
Rich in fiber, improves digestion and keeps you full
Good source of iron, supports energy and hemoglobin
Naturally gluten-free, suitable for gluten intolerance
Supports heart health by helping manage cholesterol

How to Cook:
Mix ragi dosa mix with water and salt to form a batter
Rest for some time or ferment lightly
Pour on a hot pan and cook until crisp',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'149.75',NULL,E'/uploads/products/ragi_dosa_mix.webp',E'/uploads/products/ragi_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.361Z','2026-07-30T19:10:21.607Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (162,E'Kambu Dosa Mix',NULL,E'HEALTH BENEFITS:
Cooling grain
Rich in iron
Bone strength
Protein rich
Good for lactating mothers
Weight management
INGREDIENTS
Parambariya Kambu rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
HOW TO COOK
      Mix Kambu rice dosa mix with water stir well to avoid clumping.Add salt of desired,allow the mixed batter to soak 1 hour (Minimum 45 min) for soft dosa.Make Dosa as usual tastes good with Sambar,Chutney.',8,E'900.00',E'kg',E'650.00',NULL,E'250.000',E'g',E'149.75',NULL,E'/uploads/products/kambu_dosa_mix.webp',E'/uploads/products/kambu_dosa_mix.webp',NULL,NULL,true,false,E'27.78','2026-07-28T17:03:12.362Z','2026-07-30T19:10:21.121Z',E'900.00',E'900.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (163,E'Vallarai Keerai Rice Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Boosts brain function
Reduces stress and anxiety
Rich in antioxidants
Improves blood circulation
Immunity booster
Good for digestion
Ingredients :
Vallarai keerai,kodampuli,channa dal,jeera,asafoetida and salt.
How to cook:
Mix vallarai keerai rice mix powder with cooked rice and add ghee or gingelly oil or coconut oil for tasty meal.It is also a perfect accompaniment for idly/dosa/roti/chappathi/sandwiches.',6,E'1000.00',E'kg',E'950.00',NULL,E'100.000',E'g',E'99.90',NULL,E'/uploads/products/vallarai_keerai_rice_mix.webp',E'/uploads/products/vallarai_keerai_rice_mix.webp',NULL,NULL,true,false,E'5.00','2026-07-28T17:03:12.362Z','2026-07-30T19:10:22.127Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (164,E'Mudakathan Rice Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Joint pain relief
Natural pain killer
Detox properties
Supports digestion
Ear pain remedy
Good for skin

Ingredients :
Mudakathan ,kodampuli,channa dal,jeera,asafoetida and salt. 
How to cook:
Mix Mudakathan  rice mix powder with cooked rice and add ghee or gingelly oil or coconut oil for tasty meal.It is also a perfect accompaniment for idly/dosa/roti/chappathi/sandwiches.',6,E'1000.00',E'kg',E'950.00',NULL,E'100.000',E'g',E'99.90',NULL,E'/uploads/products/mudakathan_rice_mix.webp',E'/uploads/products/mudakathan_rice_mix.webp',NULL,NULL,true,false,E'5.00','2026-07-28T17:03:12.363Z','2026-07-30T19:10:22.060Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (165,E'Murungai Keerai Rice Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
NUTRIENT POWER HOUSE
BOOSTS IMMUNITY
CONTROLS BLOOD SUGAR
GOOD FOR BONES
IMPROVES  DIGESTION
REDUCES INFLAMMATION
Ingredients :
Moringa leaves,kodampuli,channa dal,jeera,asafoetida and salt. 
How to cook:
Mix moringa rice mix powder with cooked rice and add ghee or gingelly oil or coconut oil for tasty meal.It is also a perfect accompaniment for idly/dosa/roti/chappathi/sandwiches.',6,E'1000.00',E'kg',E'750.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/murungai_keerai_rice_mix.webp',E'/uploads/products/murungai_keerai_rice_mix.webp',NULL,NULL,true,false,E'25.00','2026-07-28T17:03:12.364Z','2026-07-30T19:10:22.093Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (166,E'Kambu Kitchili Samba Koozh Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Cooling grain
Rich in iron
Bone strength
Protein rich
Good for lactating mothers
Weight management
INGREDIENTS
Kambu ,Parambariya Kitchali samba
HOW TO COOK
Pour the required amount of koozh mix and water in a 1:3 ratio into a heavy-bottomed vessel and stir on the stove until it thickens.
After the raw smell goes,remove from the stove,let it cool,add buttermilk,green chilli,and small onions and drink.Delicious koozh mix prepared in a traditional method is ready.',8,E'550.00',E'kg',E'450.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/kambu_kitchili_samba_koozh_mix.webp',E'/uploads/products/kambu_kitchili_samba_koozh_mix.webp',NULL,NULL,true,false,E'18.18','2026-07-28T17:03:12.364Z','2026-07-30T19:10:21.306Z',E'550.00',E'550.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (167,E'Kitchili Samba Ulantha Kali Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Strengthens the heart
Nutrition and strength to the body
Cures constipation
Suitable for pregnant women
Suitable for post menopausal women
INGREDIENTS
Black gram,Parambariya Kitchali Samba rice,cardomom.

HOW TO COOK
Mix ulanthangali mix and water as required.Pour 1:2 ratio and cook in a heavy bottomed vessel until it thickens.Once the raw smell goes away,add required amount of filtered brown sugar and ghee.when the ghee starts to rise to the top,remove from the stove and add some grated coconut and serve.',8,E'1000.00',E'kg',E'950.00',NULL,E'250.000',E'g',E'149.75',NULL,E'/uploads/products/kitchili_samba_ulantha_kali_mix.webp',E'/uploads/products/kitchili_samba_ulantha_kali_mix.webp',NULL,NULL,true,false,E'5.00','2026-07-28T17:03:12.365Z','2026-07-30T19:10:21.404Z',E'1000.00',E'1000.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (168,E'Kollu Mappillai Samba Kanji Mix',NULL,E'HEALTH BENEFITS:
Kidney stone remedy
Weight loss
Cold and asthma relief
Prevents constipation and bloating
Stamina booster
Diabetes friendly
INGREDIENTS:
Kollu ,Parambariya Mappillai samba 

HOW TO COOK:
Pour the required amount of kanji mix and water in a 1:3 ratio into a heavy-bottomed vessel and stir on the stove until it thickens.
After the raw smell goes,remove from the stove,let it cool,add buttermilk,green chilli,and small onions and drink.Delicious kanji mix prepared in a traditional method is ready.',8,E'550.00',E'kg',E'500.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/kollu_mappillai_samba_kanji_mix.webp',E'/uploads/products/kollu_mappillai_samba_kanji_mix.webp',NULL,NULL,true,false,E'9.09','2026-07-28T17:03:12.365Z','2026-07-30T19:10:21.437Z',E'550.00',E'550.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (169,E'Mapillai Samba Puttu Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Boosts stamina
Iron and zinc rich
Anti-inflammatory 
Nerve strength
Good for muscle health
Good for heart health
INGREDIENTS
Parambariya mappillai samba rice,cardomom
HOW TO COOK
Sprinkle water on the mappillai Samba Puttu mix,add a little rock salt and soak for 10 minutes.then ,steam in an idli plate for 5 minutes in the consistency of puttu flour,remove and serve with grated coconut and country sugar.',8,E'550.00',E'kg',E'500.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/mapillai_samba_puttu_mix.webp',E'/uploads/products/mapillai_samba_puttu_mix.webp',NULL,NULL,true,false,E'9.09','2026-07-28T17:03:12.366Z','2026-07-30T19:10:21.537Z',E'550.00',E'550.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (170,E'Kavuni Panniyaram Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Rich in antioxidants
Iron powerhouse
Good for eyes
Boosts immunity
Energy booster
INGREDIENTS
Parambariya kavuni Rice,Cocunut,Black urad dal,Sukku and Cardamom.
HOW TO COOK
Mix paniyaram mix with water stir well to avoid clumping.Add jaggery of desired  and pinch of salt allow the batter to soak for 1 hour(minimum 45 min)for soft sweet paniyaram.make paniyaram as usual tastes good.',8,E'500.00',E'kg',E'450.00',NULL,E'250.000',E'g',E'125.00',NULL,E'/uploads/products/kavuni_panniyaram_mix.webp',E'/uploads/products/kavuni_panniyaram_mix.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.366Z','2026-07-30T19:10:21.371Z',E'500.00',E'500.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (171,E'Mapillai Samba Soup Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Boosts stamina
Iron and zinc rich
Anti-inflammatory 
Nerve strength
Good for muscle health
Good for heart health
Ingredients 
Mappillai samba rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
How to cook
Take the desire quantity of Mappillai samba soup mix,add water(for 1 tsp mix add 1.5 cups of water)and stir it until it gets soup texture.Sprinkle Pepper powder,Salt and coriander leaves.
(Boiled vegetables and mushroom can be added for better taste).',6,E'1165.00',E'kg',E'1085.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/mapillai_samba_soup_mix.webp',E'/uploads/products/mapillai_samba_soup_mix.webp',NULL,NULL,true,false,E'6.87','2026-07-28T17:03:12.367Z','2026-07-30T19:10:21.906Z',E'1165.00',E'1165.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (172,E'Kattuyanam Soup Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Strengthens immunity
Nerve tonic
Digestive health
Anti-cancer properties
Bone health
Stamina booster
Ingredients 
Kaatuyaanam  rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
How to cook
Take the desire quantity of  kaatuyaanam rice soup mix,add water(for 1 tsp mix add 1.5 cups of water)and stir it until it gets soup texture.Sprinkle Pepper powder,Salt and coriander leaves.(Boiled vegetables and mushroom can be added for better taste).',6,E'1500.00',E'kg',E'1450.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/kattuyanam_soup_mix.webp',E'/uploads/products/kattuyanam_soup_mix.webp',NULL,NULL,true,false,E'3.33','2026-07-28T17:03:12.368Z','2026-07-30T19:10:21.840Z',E'1500.00',E'1500.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (173,E'Kullakar Soup Mix',NULL,E'Fresh organic produceHEALTH BENEFITS
Diabetes friendly
Rich in antioxidants
High fiber
Weight management
Pregnancy superfood
Boosts immunity
Ingredients 
Kullakar rice,Dhaniya,Pattai,Ginger,Pepper,Cholam.
How to cook
Take the desire quantity of kullakar rice soup mix,add water(for 1 tsp mix add 1.5 cups of water)and stir it until it gets soup texture.Sprinkle Pepper powder,Salt and coriander leaves.
(Boiled vegetables and mushroom can be added for better taste).',6,E'1500.00',E'kg',E'1450.00',NULL,E'100.000',E'g',E'100.00',NULL,E'/uploads/products/kullakar_soup_mix.webp',E'/uploads/products/kullakar_soup_mix.webp',NULL,NULL,true,false,E'3.33','2026-07-28T17:03:12.368Z','2026-07-30T19:10:21.870Z',E'1500.00',E'1500.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (174,E'Cucumber Green',NULL,E'Organic Cucumber Fresh, crisp, and naturally hydrating, our organic cucumbers are grown without synthetic pesticides, chemical fertilizers, or GMOs. Harvested at peak freshness, they offer a cool, refreshing taste and a satisfying crunch perfect for everyday meals.Rich in water content and essential nutrients, organic cucumbers provide hydration, fiber, and important vitamins that support overall health and wellness. They are ideal for salads, juices, sandwiches, or as a healthy snack on their own.With their vibrant green skin and farm fresh quality, these cucumbers bring clean, natural goodness straight from organic farms to your kitchen.
Why you will love our Organic Cucumber
Nutritional Benefits:
Maximum Hydration Cucumbers are about 95 percent water, making them one of the best foods for staying hydrated and flushing out toxins.
Skin and Hair Health They contain silica, a trace mineral that strengthens connective tissues and supports healthy skin and hair.
Vitamin K Power One cucumber provides a significant amount of Vitamin K, which supports bone health and blood clotting.
Antioxidant Boost Rich in flavonoids and tannins that help protect cells from free radical damage.
Digestive Support High water content and fiber help support healthy digestion and prevent constipation.
Why Organic Matters
Eat the peel Organic cucumbers do not have synthetic wax coatings, so the peel can be safely eaten and contains most of the fiber and nutrients.
No pesticide residue Organic farming avoids chemical residues, making cucumbers cleaner and safer.
Quick tip Just wash and lightly scrub before eating to preserve nutrients in the skin.
Storage Tips:
Dry and wrap Pat dry and wrap in a paper towel to prevent moisture buildup.
Use a bag Store in a loosely closed or slightly open bag for airflow.
Cool storage Keep in the refrigerator crisper drawer.
Keep separate Store away from bananas and tomatoes to slow ripening',1,E'90.00',E'kg',E'80.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/cucumber_green.webp',E'/uploads/products/cucumber_green.webp',NULL,NULL,true,false,E'11.11','2026-07-28T17:03:12.369Z','2026-07-30T19:10:22.641Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (175,E'Hill Banana (mazhai valai)',NULL,E'Hill banana (hill banana) is not your everyday fruit‚??it‚??s a high-altitude powerhouse grown in the wild embrace of the hills . Smaller, tougher, and packed with intense flavor, it delivers a punch of natural sweetness that hits differently .
With its rich aroma and firm bite, every piece feels raw, real, and unapologetically natural . No blandness, no compromise‚??just bold taste straight from the slopes. Perfect for quick energy, on-the-go snacking, or fueling your day like a natural booster .
Loaded with essential nutrients, natural sugars, and strength-giving goodness , hill banana doesn‚??t just satisfy‚??it energizes.
Wild, powerful, and full of character ‚??this is fruit with attitude, grown closer to the sky and packed with untamed flavor.
 Storage Tips: (Wild Mode On)
 Keep it raw & real
 Hill bananas love the open air‚??store them at room temperature and let them ripen naturally, just like they would in the hills .
 Chill only if needed
 Too much cold? Not their style. Use the fridge only when fully ripe to slow things down‚??not before .
 Handle like a pro
 They‚??re tough, but not invincible‚??avoid rough handling to keep that firm, wild texture intact .
 Eat at peak power
 Best enjoyed when perfectly ripe‚??this is when the flavor hits hardest and the energy is at its peak .

 Health Benefits: (Power Packed)
 Instant energy boost
 Loaded with natural sugars‚??perfect fuel for fast-paced days and active lifestyles .
 Strength & stamina
 Rich in potassium and essential nutrients to keep muscles strong and performance high .
 Immunity support
 Packed with vitamins that help your body stay tough and resilient .
 Gut-friendly fuel
 Supports smooth digestion while keeping things light and natural .
 Pure hill-grown goodness
 No shortcuts‚??just clean, powerful nutrition straight from nature .',2,E'240.00',E'kg',E'200.00',NULL,E'0.250',E'kg',E'100.00',NULL,E'/uploads/products/hill_banana_mazhai_valai.webp',E'/uploads/products/hill_banana_mazhai_valai.webp',NULL,NULL,true,false,E'16.67','2026-07-28T17:03:12.370Z','2026-07-30T19:10:21.089Z',E'240.00',E'240.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (176,E'Karamani black',NULL,E'Organic Karamani, also known as black-eyed beans, is a nutrient-rich legume grown naturally without synthetic chemicals or GMOs. It has an earthy flavor and soft texture when cooked, making it ideal for traditional dishes, curries, salads, and sundal. It is a wholesome ingredient that supports a balanced and healthy diet.
Benefits:
Rich in protein, supports muscle strength
Supports heart health, helps manage cholesterol levels
High in fiber, aids digestion
Boosts energy with essential nutrients
Supports weight management by keeping you full longer
Good source of iron, supports healthy blood levels
Low glycemic index, helps control blood sugar
Nourishes skin and hair
Storage Tips:
Dry Storage
Store in airtight glass or stainless steel containers
Keep in a cool, dry place away from moisture and sunlight
Add dry red chilies or bay leaves to help prevent insects
Always use dry utensils to avoid spoilage
Sun-dry occasionally to remove hidden moisture
Cooked Storage
Store cooked karamani in a sealed container in the refrigerator for up to 2 days
For longer storage, freeze boiled karamani for up to 3 months
A simple and nourishing legume that brings taste, health, and tradition to everyday meals.',5,E'200.00',E'kg',E'180.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/karamani_black.webp',E'/uploads/products/karamani_black.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.371Z','2026-07-30T19:10:21.832Z',E'200.00',E'200.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (177,E'pomogranate',NULL,E'‚??Juicy, jewel-like pomegranate seeds bursting with natural sweetness and vitality‚??luxury you can taste .‚?ù

Organic pomegranate (pomegranate) is a jewel of nature, cultivated with care using chemical-free, sustainable farming practices . Its vibrant ruby-red seeds are encased in a smooth, leathery rind, offering a visually stunning and sophisticated appeal .
Each bite delivers a perfect balance of natural sweetness and tang, making pomegranate ideal for fresh snacking, juices, salads, or gourmet dishes . Rich in antioxidants, vitamin C, fiber, and essential minerals , it supports heart health, boosts immunity, and contributes to overall vitality.
Elegant, refreshing, and naturally luxurious, organic pomegranate is more than a fruit‚??it‚??s a celebration of taste, wellness, and refinement .
 Storage Tips for Organic Pomegranate:
1. Keep it cool 
 Store whole pomegranates in a cool, dry place at room temperature for up to a week .
Store seeds carefully 
 Once removed, pomegranate arils should be kept in an airtight container in the fridge and enjoyed within 3‚??4 days .
 Avoid moisture 
 Keep the seeds dry to preserve their crunch and natural sweetness .

 Health Benefits of Organic Pomegranate:
 Antioxidant-rich
 Protects your cells and promotes overall wellness .
 Immunity booster
 Vitamin C helps strengthen your body‚??s defenses .
 Heart-friendly
 Supports healthy circulation and cardiovascular health .
 Digestive support
 Fiber-rich seeds keep your gut happy and digestion smooth .
 Skin & glow magic
 Nutrients help maintain radiant, fresh skin .
 Natural energy & hydration
 Juicy seeds provide a refreshing, low-calorie boost .',2,E'410.00',E'kg',E'380.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/pomogranate.webp',E'/uploads/products/pomogranate.webp',NULL,NULL,true,false,E'7.32','2026-07-28T17:03:12.371Z','2026-07-30T19:10:21.105Z',E'410.00',E'410.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (178,E'Poongar Rice',NULL,E'Poongar rice is a rare and ancient variety of traditional South Indian rice, cultivated organically without the use of chemicals or pesticides. Known for its distinct reddish hue and rich aroma, this heritage grain is packed with essential nutrients, making it a wholesome choice for everyday meals.

Naturally high in fiber, iron, and antioxidants, Poongar rice supports overall health and is especially valued for its role in women‚??s wellness. Its soft texture and earthy flavor make it ideal for preparing a variety of dishes such as steamed rice, kanji, idli, dosa, and other traditional recipes.

Grown using sustainable farming practices, Organic Poongar Rice not only nourishes the body but also supports eco-friendly agriculture and helps preserve indigenous seed varieties.

Benefits of Organic Poongar Rice:

Supports hormonal balance and is traditionally used in managing PCOS, PCOD, and irregular cycles
Traditionally valued during pregnancy for supporting hemoglobin levels and aiding lactation
Rich in iron, helps in preventing anemia
Low glycemic index, supports steady blood sugar levels
High in fiber, aids digestion and promotes fullness
Contains antioxidants that help reduce inflammation and support overall health

Storage Tips:

Store in an airtight container
Keep in a cool and dry place
Avoid exposure to moisture
Add neem leaves or bay leaves to help prevent pests
Refrigerate for longer storage
Sun-dry occasionally to maintain freshness

A nourishing heritage grain that supports health, tradition, and sustainable living in every meal.',4,E'125.00',E'kg',E'110.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/poongar_rice.webp',E'/uploads/products/poongar_rice.webp',NULL,NULL,true,false,E'12.00','2026-07-28T17:03:12.372Z','2026-07-30T19:10:22.175Z',E'125.00',E'125.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (179,E'Country Tomato',NULL,E'Organic Country Tomatoes
Juicy, vibrant, and naturally fresh, our organic country tomatoes are sun ripened fruits grown in chemical free soil. Each tomato carries a rich tangy sweet countryside flavor packed with natural nutrition and freshness.
Carefully harvested at peak ripeness, they are ideal for salads, chutneys, curries, soups, sauces, and juices, adding natural color, taste, and aroma to everyday meals.
Nutritional Benefits of Organic Country Tomatoes:
Heart health support Rich in lycopene and potassium that help support heart function and blood pressure balance
Antioxidant protection Contains lycopene beta carotene and other plant compounds that help reduce oxidative stress
Immune support High in Vitamin C that helps strengthen immunity and protect against infections
Skin health Lycopene supports skin protection and a healthy glow
Supports overall wellness Contains natural plant compounds that help reduce free radical damage
Digestive support Low in calories and high in fiber supporting healthy digestion
Bone health Contains Vitamin K that supports bone strength
Better nutrient absorption Cooking with healthy fats helps improve lycopene absorption
Storage Tips for Organic Country Tomatoes:
Store at room temperature until ripe
Refrigerate only after fully ripe to slow spoilage
Keep in a ventilated basket to avoid moisture buildup
Avoid stacking heavily to prevent bruising
Wash only before use to maintain freshness
Use within 3 to 5 days after ripening for best taste
Keep away from direct sunlight to preserve quality',1,E'76.50',E'kg',E'60.00',NULL,E'0.500',E'kg',E'99.00',NULL,E'/uploads/products/tomato.webp',E'/uploads/products/tomato.webp',NULL,NULL,true,false,E'21.57','2026-07-28T17:03:12.372Z','2026-07-30T19:10:22.640Z',E'76.50',E'76.50',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (180,E'Ridge gourd',NULL,E'Our organic ridge gourd is naturally grown without the use of synthetic pesticides or harmful chemicals, ensuring fresh safe and nutritious produce straight from the farm. Carefully harvested at the right stage, each gourd is tender juicy and mildly sweet in taste.A popular choice in everyday cooking, ridge gourd is perfect for curries dals chutneys and stir fries. Its light texture and high water content make it easy to digest and a healthy addition to your meals.
Why you will love your Ridge Gourd100 percent organically grownFresh tender and naturally flavorfulFree from harmful chemicalsLight hydrating and easy to digestIdeal for a variety of dishes
Nutritional Benefits of Organic Ridge Gourd Peerkangai Turai:
Rich in water content Keeps the body hydrated and cool
Good for digestion Light and easy on the stomach
Supports weight management Low in calories and filling
Boosts immunity Contains Vitamin C and antioxidants
Supports heart health Helps maintain healthy cholesterol levels
Rich in vitamins and minerals Includes Vitamin A C iron and magnesium
Detoxifying properties Traditionally known to support natural cleansing
Good for skin health Hydrating and nourishing for healthy skin
Storage Tips for Organic Ridge Gourd:
Keep away from fruits like apples bananas or tomatoes as they release ethylene gas and can cause faster spoilage
Store in the refrigerator preferably in the vegetable crisper
Store vertically if possible to help maintain shape and firmness
Do not wash before storing wash only before use
Check daily and use any soft ones first to maintain freshness',1,E'130.00',E'kg',E'90.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/ridge_gourd.webp',E'/uploads/products/ridge_gourd.webp',NULL,NULL,true,false,E'30.77','2026-07-28T17:03:12.373Z','2026-07-30T19:10:22.670Z',E'130.00',E'130.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (181,E'Snake Gourd',NULL,E'Bring home the natural freshness of organic snake gourd, a light tender and nutrient rich vegetable grown without harmful chemicals or synthetic pesticides. Each piece reflects the purity of organically nurtured soil, offering wholesome nutrition and farm fresh quality.
Snake gourd is a versatile vegetable with a soft texture and mild taste, making it perfect for everyday cooking including curries stir fries soups and traditional dishes.
Nutritional Benefits of Organic Snake Gourd:
Low in calories and nutrient rich Supports weight management while providing essential nutrients
Hydration support High water content helps keep the body hydrated and supports natural cleansing
Rich in vitamins and minerals Contains Vitamins A C E K along with potassium magnesium calcium and phosphorus
Good for digestion High in fiber which supports smooth digestion and gut health
Heart friendly Contains potassium and low sodium which help support healthy blood pressure
Antioxidant support Contains natural plant compounds that help reduce oxidative stress
Supports blood sugar balance Low glycemic index helps maintain stable blood sugar levels
Respiratory support Traditionally used to support respiratory comfort
Storage Tips for Organic Snake Gourd:
Store in the refrigerator preferably in the vegetable drawer
Wrap in a paper towel or perforated bag to maintain moisture balance
Store uncut for longer freshness best used within 3 to 5 days
Once cut store in an airtight container and use within 1 to 2 days',1,E'110.00',E'kg',E'80.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/snake_gourd.webp',E'/uploads/products/snake_gourd.webp',NULL,NULL,true,false,E'27.27','2026-07-28T17:03:12.373Z','2026-07-30T19:10:22.673Z',E'110.00',E'110.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (182,E'Thai Guava',NULL,E'Remember those simple afternoons when fruit meant something fresh, crunchy, and straight from nature? Thai organic guava brings back that feeling.
Look & Feel: Big, light green fruits you can slice and share
Bite: Crisp like an apple, with that satisfying crunch
Taste: Gently sweet, not too sharp‚??easy, comforting, familiar

 Pure & Organic
Grown the natural way‚??no chemicals, no shortcuts. Just clean soil, sunlight, and time, the way fruits used to be.
 Benefits:
Boosts immunity (rich in Vitamin C)
Aids digestion (high fiber)
Good for sugar control (low GI)
Supports healthy skin
 Storage:
2‚??3 days outside
7‚??10 days in fridge
Keep dry & handle gently
 Crisp, clean, and naturally refreshing!',2,E'190.00',E'kg',E'160.00',NULL,E'0.500',E'kg',E'99.50',NULL,E'/uploads/products/thai_guava.webp',E'/uploads/products/thai_guava.webp',NULL,NULL,true,false,E'15.79','2026-07-28T17:03:12.374Z','2026-07-30T19:10:21.114Z',E'190.00',E'190.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (183,E'Tomato Cherry',NULL,E'Organic Cherry Tomato ???????????
Juicy, bite-sized, and naturally sweet, our organic cherry tomatoes are grown without chemicals or pesticides ????????. Handpicked at peak ripeness, they offer a burst of freshness and vibrant flavor in every bite ??????????.
Perfect for salads, pasta, snacks, and garnishing ???????????, these tomatoes add color, sweetness, and a refreshing taste to any dish ????????.
Rich in vitamins, antioxidants, and natural goodness, they support overall health while making your meals more delicious ??????????????.
Enjoy these farm-fresh cherry tomatoes for a healthy, juicy, and flavorful experience ???????????


???? Nutritional Benefits of Organic Cherry Tomato ???????????
Rich in Vitamin C ???????? ??? Helps boost immunity, supports collagen production, and keeps skin healthy and glowing ???????
High in Antioxidants ????????????? ??? Packed with lycopene, which protects cells, reduces inflammation, and supports overall wellness ????
Supports Heart Health ?????????? ??? Helps maintain healthy cholesterol levels and supports good blood circulation ????
Good for Eye Health ???????? ??? Contains Vitamin A and other nutrients that help improve vision and eye protection ????
Hydrating ???????? ??? High water content helps keep the body cool and refreshed ????
Aids Digestion ???????? ??? Dietary fiber promotes better digestion and gut health
Low in Calories ????????? ??? Ideal for weight management while still providing essential nutrients ????
Organic Advantage ??????????? ??? Grown without chemicals, offering clean and natural nutrition
Enjoy these juicy, sweet tomatoes as a healthy and refreshing addition to your meals ???????????

???? Storage Tips for Organic Cherry Tomato 
Keep your organic cherry tomatoes sweet & firm ???????????
Room temp storage ?????????? ??? store on the counter (away from direct sunlight) to retain natural flavor
Stem side down ??????? ??? helps prevent moisture loss and keeps them fresh longer
Don???t wash early ???????? ??? wash only before use to avoid mold and skin damage
Use breathable container ??????????? ??? store in a basket or paper bag to allow airflow
Refrigerate if very ripe ???? ??? keeps them from spoiling; use within 2 days
Freeze extra ?????? ??? ideal for sauces; skins peel easily after thawing
Enjoy juicy, sweet, and fresh tomatoes every time ???????????',1,E'200.00',E'pack',E'180.00',NULL,E'1.000',E'pack',E'100.00',NULL,E'/uploads/products/tomato_cherry.webp',E'/uploads/products/tomato_cherry.webp',NULL,NULL,true,false,E'10.00','2026-07-28T17:03:12.374Z','2026-07-30T19:10:22.679Z',E'200.00',E'200.00',E'pack',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (184,E'Tomato',NULL,E'Organic Tomatoes ??? Farm Fresh, Chemical-Free Goodness ???????????
Enjoy the pure taste of nature with our organically grown tomatoes, cultivated using sustainable and eco-friendly farming practices ????????. Free from harmful chemicals, pesticides, and synthetic fertilizers, these tomatoes bring you natural freshness, rich flavor, and wholesome nutrition in every bite ???????????.
Handpicked at peak ripeness, each tomato is juicy, firm, and bursting with a perfect balance of sweetness and tang ????????. Ideal for everyday cooking, they enhance the taste of your favorite dishes???from traditional curries to fresh salads ????????.
Why Choose Our Organic Tomatoes? ????
Our tomatoes are grown in nutrient-rich soil using natural compost and safe farming methods ??????????. This ensures better taste, higher nutrition, and safer food for you and your family ???????????????????????????????.


???? Nutritional Benefits for Organic Tomatoes.
Organic tomatoes aren\'t just good for the planet???they???re a powerhouse for your body! ??????? Here is a breakdown of why these vibrant red gems are so amazing:
The "Stress-Defense" Superpower ????
Because organic plants don\'t use synthetic pesticides, they have to work harder to protect themselves. This "stress" actually causes them to produce more antioxidants! ???????
Vitamin C Boost: You get up to 30% more Vitamin C to keep your immune system glowing! ????????
Lycopene Love: They often pack 20% more lycopene, which is fantastic for heart health and glowing skin! ?????????
Phenolic Power: Higher levels of flavonoids help your body fight off cell damage. ????????
Better Soil, Better Nutrition: Grown in natural soil, these tomatoes soak up more Potassium, Magnesium, and Calcium. ????????
Cleaner Eating: You get significantly fewer nitrates and zero synthetic chemical residues. Pure goodness in every bite! ????????????
Heavy Metal Free: Research shows lower levels of lead and cadmium compared to conventional ones. ???????????

????  Storage Tips for Organic Tomatoes 
Unripe: Store at room temp, stem-side down. ????????
Ripe: Keep on the counter, away from sun. Eat in 2???4 days! ????????
Overripe: Move to the fridge for 2???3 days to save them. ??????????
Sliced: Must go in the fridge in a container. ????????
Pro Tip: Don\'t wash until you\'re ready to eat! ?????????????????
Flavor Save: If refrigerated, let them sit out for 30 mins before eating to bring back the taste! ???????????',1,E'90.00',E'kg',E'60.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/tomato.webp',E'/uploads/products/tomato.webp',NULL,NULL,true,false,E'33.33','2026-07-28T17:03:12.375Z','2026-07-30T19:10:22.678Z',E'90.00',E'90.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (185,E'sakakkaa',NULL,E'Organic Broccoli
Fresh, vibrant, and naturally grown, our organic broccoli is cultivated without synthetic pesticides, chemical fertilizers, or GMOs. Carefully harvested at peak freshness, it offers a crisp texture and a mildly earthy, slightly sweet flavor perfect for healthy everyday meals.
Loaded with essential nutrients, organic broccoli is rich in fiber, vitamin C, vitamin K, and powerful antioxidants that support immunity and overall wellness. Its versatility makes it ideal for stir fries, curries, steaming, roasting, or adding to salads.With its deep green florets and farm fresh quality, this broccoli brings clean, wholesome goodness straight from organic farms to your kitchen.
Why you will love our Organic Broccoli
Pure and chemical free
Fresh and crunchy
Packed with nutrients
Easy to cook
Farm fresh quality
Healthy, simple, and delicious
Nutritional Benefits:
Boosts Immunity High in vitamin C to help fight infections.
Supports Digestion Rich in fiber for a healthy gut.
Heart Health Antioxidants help reduce inflammation.
Bone Strength Contains vitamin K and calcium.
Detox Support Natural compounds help cleanse the body.
Low in Calories Great for weight management.
Storage Tips:
Refrigerate quickly Keep it in the fridge to stay fresh.
Do not wash before storing Wash only before use to avoid moisture buildup.
Use a loose or perforated bag Allows airflow and keeps it crisp.
Store in crisper drawer Helps maintain freshness and texture.
Wrap cut pieces Keep in an airtight container after cutting.
Use within 3 to 5 days Best taste and nutrition.',1,E'225.00',E'kg',E'198.00',NULL,E'0.500',E'kg',E'100.00',NULL,E'/uploads/products/sakakkaa.webp',E'/uploads/products/sakakkaa.webp',NULL,NULL,true,false,E'12.00','2026-07-28T17:03:12.376Z','2026-07-30T19:10:22.671Z',E'225.00',E'225.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
INSERT INTO products ("id","name","name_tamil","description","category_id","base_price_value","base_price_unit","offer_price_value","display_price","display_quantity","display_unit","stock_kg","pos_number","image_url","image_local_path","cloudinary_url","cloudinary_public_id","is_active","featured","discount_percentage","created_at","updated_at","price","offer_price","offer_unit","sourced_from","delivery_days_needed") VALUES (186,E'Butter',NULL,E'',9,E'1100.00',E'kg',NULL,NULL,E'0.250',E'kg',E'3.00',NULL,E'/uploads/products/butter.webp',E'/uploads/products/butter.webp',E'https://res.cloudinary.com/ditswwprz/image/upload/v1785418116/thavaram/products/products_1785418115626.webp',E'thavaram/products/products_1785418115626',true,true,NULL,'2026-07-30T13:07:48.663Z','2026-07-30T19:10:22.683Z',E'2.00',E'2.00',E'kg',E'',0) ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","name_tamil"=EXCLUDED."name_tamil","description"=EXCLUDED."description","category_id"=EXCLUDED."category_id","base_price_value"=EXCLUDED."base_price_value","base_price_unit"=EXCLUDED."base_price_unit","offer_price_value"=EXCLUDED."offer_price_value","display_price"=EXCLUDED."display_price","display_quantity"=EXCLUDED."display_quantity","display_unit"=EXCLUDED."display_unit","stock_kg"=EXCLUDED."stock_kg","pos_number"=EXCLUDED."pos_number","image_url"=EXCLUDED."image_url","image_local_path"=EXCLUDED."image_local_path","cloudinary_url"=EXCLUDED."cloudinary_url","cloudinary_public_id"=EXCLUDED."cloudinary_public_id","is_active"=EXCLUDED."is_active","featured"=EXCLUDED."featured","discount_percentage"=EXCLUDED."discount_percentage","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","price"=EXCLUDED."price","offer_price"=EXCLUDED."offer_price","offer_unit"=EXCLUDED."offer_unit","sourced_from"=EXCLUDED."sourced_from","delivery_days_needed"=EXCLUDED."delivery_days_needed";
SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE((SELECT MAX(id) FROM products), 1));

-- users (3 rows)
INSERT INTO users ("id","username","email","password","first_name","last_name","phone","address","role","can_comment","created_at","updated_at","is_active","is_staff","is_superuser","date_joined","is_banned") VALUES (1,E'admin',E'admin@thavaram.local',E'$2a$10$aOCMmjQnXbCSSOLP808iXOwIo0HBgQAq6rK1bafuQH9Nnl1kEn1Tu',E'Admin',E'',NULL,NULL,E'admin',true,'2026-07-28T16:40:04.794Z','2026-07-28T16:40:04.794Z',true,true,true,'2026-07-28T16:40:17.911Z',false) ON CONFLICT (id) DO UPDATE SET "username"=EXCLUDED."username","email"=EXCLUDED."email","password"=EXCLUDED."password","first_name"=EXCLUDED."first_name","last_name"=EXCLUDED."last_name","phone"=EXCLUDED."phone","address"=EXCLUDED."address","role"=EXCLUDED."role","can_comment"=EXCLUDED."can_comment","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","is_active"=EXCLUDED."is_active","is_staff"=EXCLUDED."is_staff","is_superuser"=EXCLUDED."is_superuser","date_joined"=EXCLUDED."date_joined","is_banned"=EXCLUDED."is_banned";
INSERT INTO users ("id","username","email","password","first_name","last_name","phone","address","role","can_comment","created_at","updated_at","is_active","is_staff","is_superuser","date_joined","is_banned") VALUES (2,E'thavaram_daily',E'thavaram.daily@gmail.com',E'',E'sowmiya',E'',NULL,NULL,E'buyer',true,'2026-07-30T09:47:33.355Z','2026-07-30T09:47:33.355Z',true,false,false,'2026-07-30T09:47:33.355Z',false) ON CONFLICT (id) DO UPDATE SET "username"=EXCLUDED."username","email"=EXCLUDED."email","password"=EXCLUDED."password","first_name"=EXCLUDED."first_name","last_name"=EXCLUDED."last_name","phone"=EXCLUDED."phone","address"=EXCLUDED."address","role"=EXCLUDED."role","can_comment"=EXCLUDED."can_comment","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","is_active"=EXCLUDED."is_active","is_staff"=EXCLUDED."is_staff","is_superuser"=EXCLUDED."is_superuser","date_joined"=EXCLUDED."date_joined","is_banned"=EXCLUDED."is_banned";
INSERT INTO users ("id","username","email","password","first_name","last_name","phone","address","role","can_comment","created_at","updated_at","is_active","is_staff","is_superuser","date_joined","is_banned") VALUES (3,E'twinklekanna777',E'twinklekanna777@gmail.com',E'',E'Twinkle',E'',NULL,NULL,E'buyer',true,'2026-07-30T09:49:31.603Z','2026-07-30T09:49:31.603Z',true,false,false,'2026-07-30T09:49:31.603Z',false) ON CONFLICT (id) DO UPDATE SET "username"=EXCLUDED."username","email"=EXCLUDED."email","password"=EXCLUDED."password","first_name"=EXCLUDED."first_name","last_name"=EXCLUDED."last_name","phone"=EXCLUDED."phone","address"=EXCLUDED."address","role"=EXCLUDED."role","can_comment"=EXCLUDED."can_comment","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","is_active"=EXCLUDED."is_active","is_staff"=EXCLUDED."is_staff","is_superuser"=EXCLUDED."is_superuser","date_joined"=EXCLUDED."date_joined","is_banned"=EXCLUDED."is_banned";
SELECT setval(pg_get_serial_sequence('users', 'id'), COALESCE((SELECT MAX(id) FROM users), 1));

-- subscription_plans (3 rows)
INSERT INTO subscription_plans ("id","name","duration_months","price","free_delivery","discount_percentage","priority_support","early_access","badge_color","is_active","display_order","created_at","updated_at","plan_type","image_url","milk_price","delivery_time","subscription_discount","description","duration_days","features") VALUES (1,E'Silver',1,E'199.00',false,5,false,false,E'#C0C0C0',true,1,'2026-07-31T15:30:17.382Z','2026-07-31T15:30:17.382Z',E'premium',E'',E'0.00',E'morning',E'0.00',E'',30,'[]') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","duration_months"=EXCLUDED."duration_months","price"=EXCLUDED."price","free_delivery"=EXCLUDED."free_delivery","discount_percentage"=EXCLUDED."discount_percentage","priority_support"=EXCLUDED."priority_support","early_access"=EXCLUDED."early_access","badge_color"=EXCLUDED."badge_color","is_active"=EXCLUDED."is_active","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","plan_type"=EXCLUDED."plan_type","image_url"=EXCLUDED."image_url","milk_price"=EXCLUDED."milk_price","delivery_time"=EXCLUDED."delivery_time","subscription_discount"=EXCLUDED."subscription_discount","description"=EXCLUDED."description","duration_days"=EXCLUDED."duration_days","features"=EXCLUDED."features";
INSERT INTO subscription_plans ("id","name","duration_months","price","free_delivery","discount_percentage","priority_support","early_access","badge_color","is_active","display_order","created_at","updated_at","plan_type","image_url","milk_price","delivery_time","subscription_discount","description","duration_days","features") VALUES (2,E'Gold',3,E'499.00',true,10,true,false,E'#FFD700',true,2,'2026-07-31T15:30:17.382Z','2026-07-31T15:30:17.382Z',E'premium',E'',E'0.00',E'morning',E'0.00',E'',30,'[]') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","duration_months"=EXCLUDED."duration_months","price"=EXCLUDED."price","free_delivery"=EXCLUDED."free_delivery","discount_percentage"=EXCLUDED."discount_percentage","priority_support"=EXCLUDED."priority_support","early_access"=EXCLUDED."early_access","badge_color"=EXCLUDED."badge_color","is_active"=EXCLUDED."is_active","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","plan_type"=EXCLUDED."plan_type","image_url"=EXCLUDED."image_url","milk_price"=EXCLUDED."milk_price","delivery_time"=EXCLUDED."delivery_time","subscription_discount"=EXCLUDED."subscription_discount","description"=EXCLUDED."description","duration_days"=EXCLUDED."duration_days","features"=EXCLUDED."features";
INSERT INTO subscription_plans ("id","name","duration_months","price","free_delivery","discount_percentage","priority_support","early_access","badge_color","is_active","display_order","created_at","updated_at","plan_type","image_url","milk_price","delivery_time","subscription_discount","description","duration_days","features") VALUES (3,E'Platinum',12,E'999.00',true,15,true,true,E'#E5E4E2',true,3,'2026-07-31T15:30:17.382Z','2026-07-31T15:30:17.382Z',E'premium',E'',E'0.00',E'morning',E'0.00',E'',30,'[]') ON CONFLICT (id) DO UPDATE SET "name"=EXCLUDED."name","duration_months"=EXCLUDED."duration_months","price"=EXCLUDED."price","free_delivery"=EXCLUDED."free_delivery","discount_percentage"=EXCLUDED."discount_percentage","priority_support"=EXCLUDED."priority_support","early_access"=EXCLUDED."early_access","badge_color"=EXCLUDED."badge_color","is_active"=EXCLUDED."is_active","display_order"=EXCLUDED."display_order","created_at"=EXCLUDED."created_at","updated_at"=EXCLUDED."updated_at","plan_type"=EXCLUDED."plan_type","image_url"=EXCLUDED."image_url","milk_price"=EXCLUDED."milk_price","delivery_time"=EXCLUDED."delivery_time","subscription_discount"=EXCLUDED."subscription_discount","description"=EXCLUDED."description","duration_days"=EXCLUDED."duration_days","features"=EXCLUDED."features";
SELECT setval(pg_get_serial_sequence('subscription_plans', 'id'), COALESCE((SELECT MAX(id) FROM subscription_plans), 1));

