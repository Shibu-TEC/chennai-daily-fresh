import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'
import { local, query } from './src/db'

async function initSchema() {
  const schemaPath = path.join(__dirname, 'schema.sql')
  const schemaSql = fs.readFileSync(schemaPath, 'utf8')
  await local.exec(schemaSql)

  await local.exec(`
    ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_tamil VARCHAR(150) DEFAULT '';
    ALTER TABLE products ADD COLUMN IF NOT EXISTS sourced_from VARCHAR(150) DEFAULT '';
    ALTER TABLE products ADD COLUMN IF NOT EXISTS highlights TEXT DEFAULT '';
    ALTER TABLE products ADD COLUMN IF NOT EXISTS nutritional_info TEXT DEFAULT '';

    CREATE TABLE IF NOT EXISTS product_images (
      id SERIAL PRIMARY KEY,
      product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      image_url TEXT NOT NULL,
      is_primary BOOLEAN DEFAULT false,
      display_order INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      id SERIAL PRIMARY KEY,
      site_name VARCHAR(200) DEFAULT 'Chennai Daily Fresh',
      tagline VARCHAR(300) DEFAULT 'Farm-Fresh Vegetables & Fruits • Delivered in 15 Mins',
      phone VARCHAR(30) DEFAULT '+91 90000 00000',
      email VARCHAR(200) DEFAULT 'support@chennaidailyfresh.in',
      address TEXT DEFAULT 'Chennai, Tamil Nadu, India',
      whatsapp VARCHAR(30) DEFAULT '+91 90000 00000',
      facebook_url TEXT DEFAULT '',
      instagram_url TEXT DEFAULT '',
      delivery_charge NUMERIC(10,2) DEFAULT 25,
      free_delivery_above NUMERIC(10,2) DEFAULT 299,
      gst_percentage NUMERIC(5,2) DEFAULT 0,
      maintenance_mode BOOLEAN DEFAULT false,
      whatsapp_checkout_enabled BOOLEAN DEFAULT true,
      logo TEXT DEFAULT '/images/chennai-daily-fresh-logo.jpg',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS seo_settings (
      id SERIAL PRIMARY KEY,
      meta_title VARCHAR(255),
      meta_description TEXT,
      meta_keywords TEXT,
      og_title VARCHAR(255),
      og_description TEXT,
      google_analytics_id VARCHAR(100) DEFAULT '',
      google_search_console VARCHAR(255) DEFAULT '',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      designation VARCHAR(150) DEFAULT 'Verified Customer',
      message TEXT NOT NULL,
      rating INT DEFAULT 5,
      photo TEXT DEFAULT '',
      is_active BOOLEAN DEFAULT true,
      display_order INT DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS legal_pages (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(100) UNIQUE NOT NULL,
      title VARCHAR(200) NOT NULL,
      content TEXT NOT NULL,
      is_active BOOLEAN DEFAULT true,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `)
}

async function seedAdmin() {
  const hash = await bcrypt.hash('ChennaiFresh@2026', 10)
  await query(
    `INSERT INTO users (username, email, password, first_name, last_name, phone, role, is_active, is_staff, is_superuser, can_comment)
     VALUES ('admin', 'admin@chennaidailyfresh.in', $1, 'Chennai', 'Admin', '+919000000000', 'admin', true, true, true, true)
     ON CONFLICT (username) DO UPDATE SET
       email = 'admin@chennaidailyfresh.in',
       password = $1,
       role = 'admin',
       is_staff = true,
       is_superuser = true,
       is_active = true`,
    [hash]
  )
  console.log('✓ Admin user ready: admin@chennaidailyfresh.in / ChennaiFresh@2026')
}

async function clearOldCatalog() {
  // Clean old catalog & sample transactional items so only Vegetables & Fruits remain
  const tables = [
    'billing_bill_items',
    'billing_bills',
    'order_items',
    'orders',
    'package_deal_products',
    'package_deals',
    'collection_products',
    'collections',
    'product_reviews',
    'skus',
    'product_images',
    'products',
    'categories',
    'testimonials',
    'promotional_banners',
    'offer_strip_banners',
    'banners',
    'support_chat_settings',
    'delivery_settings',
  ]
  for (const t of tables) {
    try {
      await query(`DELETE FROM ${t}`)
    } catch {
      // ignore if optional table doesn't exist
    }
  }
  console.log('✓ Cleared old catalog data')
}

async function seedCategories() {
  const categories = [
    {
      name: 'Fresh Vegetables',
      name_tamil: 'தினசரி காய்கறிகள்',
      description: 'Daily harvest tomatoes, onions, potatoes, brinjal, okra & carrots.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80',
      order: 1,
    },
    {
      name: 'Leafy & Herbs',
      name_tamil: 'கீரை & மல்லி',
      description: 'Farm-fresh coriander, mint, curry leaves, palak & traditional keerai.',
      image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80',
      order: 2,
    },
    {
      name: 'Fresh Fruits',
      name_tamil: 'புதிய பழங்கள்',
      description: 'Sweet seasonal mangoes, bananas, apples, pomegranates & grapes.',
      image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=400&q=80',
      order: 3,
    },
    {
      name: 'Exotic & Salad',
      name_tamil: 'சாலட் & எக்சாடிக்',
      description: 'Crisp broccoli, bell peppers, avocado, zucchini & cherry tomatoes.',
      image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80',
      order: 4,
    },
    {
      name: 'Gourds & Roots',
      name_tamil: 'சுரைக்காய் & கிழங்கு',
      description: 'Bottle gourd, bitter gourd, ridge gourd, elephant yam & sweet potato.',
      image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=400&q=80',
      order: 5,
    },
    {
      name: 'Citrus & Melons',
      name_tamil: 'எலுமிச்சை & தர்பூசணி',
      description: 'Juicy watermelon, muskmelon, mosambi, lemon & Valencia oranges.',
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80',
      order: 6,
    },
    {
      name: 'Organic',
      name_tamil: 'ஆர்கானிக் காய்கள்',
      description: 'Certified pesticide-free organic vegetables & country produce.',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      order: 7,
    },
    {
      name: 'Cut & Ready',
      name_tamil: 'நறுக்கிய காய்கள்',
      description: 'Hygienically washed & chopped sambar mix, poriyal cut & fruit bowls.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80',
      order: 8,
    },
  ]

  const catIds: Record<string, number> = {}
  for (const c of categories) {
    const { rows } = await query(
      `INSERT INTO categories (name, name_tamil, description, image_url, image_local_path, display_order)
       VALUES ($1, $2, $3, $4, $4, $5)
       ON CONFLICT (name) DO UPDATE SET
         name_tamil = EXCLUDED.name_tamil,
         description = EXCLUDED.description,
         image_url = EXCLUDED.image_url,
         image_local_path = EXCLUDED.image_local_path,
         display_order = EXCLUDED.display_order
       RETURNING id`,
      [c.name, c.name_tamil, c.description, c.image, c.order]
    )
    catIds[c.name] = rows[0].id
  }
  console.log(`✓ Seeded ${Object.keys(catIds).length} vegetable & fruit categories`)
  return catIds
}

async function seedProducts(catIds: Record<string, number>) {
  const products = [
    // Fresh Vegetables
    {
      name: 'Nattu Thakkali (Country Tomato)',
      name_tamil: 'நாட்டு தக்காளி',
      category: 'Fresh Vegetables',
      desc: 'Juicy, tangy Tamil Nadu country tomatoes harvested fresh every morning — ideal for rasam, sambar & chutneys.',
      base: 48, offer: 34, qty: 500, unit: 'g', stock: 45, featured: true, sourced: 'Hosur Farm',
      img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
      pos: '1001',
    },
    {
      name: 'Sambar Chinna Vengayam (Shallots)',
      name_tamil: 'சின்ன வெங்காயம்',
      category: 'Fresh Vegetables',
      desc: 'Aromatic small red shallots hand-sorted for authentic South Indian sambar, kara kuzhambu & chutney.',
      base: 85, offer: 64, qty: 500, unit: 'g', stock: 38, featured: true, sourced: 'Dindigul Farm',
      img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80',
      pos: '1002',
    },
    {
      name: 'Big Red Onion (Bellary)',
      name_tamil: 'பெரிய வெங்காயம்',
      category: 'Fresh Vegetables',
      desc: 'Crisp, dry-cured red onions with zero moisture damage — everyday kitchen essential.',
      base: 52, offer: 39, qty: 1, unit: 'kg', stock: 60, featured: true, sourced: 'Daily Harvest',
      img: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80',
      pos: '1003',
    },
    {
      name: 'Ooty Fresh Potato',
      name_tamil: 'ஊட்டி உருளைக்கிழங்கு',
      category: 'Fresh Vegetables',
      desc: 'Thin-skinned, creamy Ooty potatoes ideal for crispy fry, masala dosa filling & kurma.',
      base: 54, offer: 42, qty: 1, unit: 'kg', stock: 50, featured: false, sourced: 'Ooty Hills',
      img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
      pos: '1004',
    },
    {
      name: 'Ooty Sweet Carrot',
      name_tamil: 'ஊட்டி கேரட்',
      category: 'Fresh Vegetables',
      desc: 'Crunchy, bright orange Ooty carrots packed with natural sweetness and beta-carotene.',
      base: 46, offer: 35, qty: 500, unit: 'g', stock: 34, featured: true, sourced: 'Ooty Hills',
      img: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80',
      pos: '1005',
    },
    {
      name: 'Tender Ladies Finger (Vendakkai)',
      name_tamil: 'வெண்டைக்காய்',
      category: 'Fresh Vegetables',
      desc: 'Snappy, tender green okra picked young so it stays non-sticky for poriyal & mor kuzhambu.',
      base: 38, offer: 28, qty: 500, unit: 'g', stock: 28, featured: false, sourced: 'Farm Fresh',
      img: 'https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?auto=format&fit=crop&w=600&q=80',
      pos: '1006',
    },
    {
      name: 'Purple Striped Brinjal (Kathirikai)',
      name_tamil: 'கத்திரிக்காய்',
      category: 'Fresh Vegetables',
      desc: 'Glossy, seed-light country brinjals ideal for ennai kathirikai & sambar.',
      base: 44, offer: 32, qty: 500, unit: 'g', stock: 24, featured: false, sourced: 'Kanchipuram',
      img: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=600&q=80',
      pos: '1007',
    },
    {
      name: 'French Green Beans',
      name_tamil: 'பீன்ஸ்',
      category: 'Fresh Vegetables',
      desc: 'Crisp, stringless green beans — freshly harvested and sorted.',
      base: 56, offer: 44, qty: 500, unit: 'g', stock: 22, featured: false, sourced: 'Hill Farm',
      img: 'https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?auto=format&fit=crop&w=600&q=80',
      pos: '1008',
    },

    // Leafy & Herbs
    {
      name: 'Fresh Coriander & Curry Leaves Combo',
      name_tamil: 'கொத்தமல்லி & கறிவேப்பிலை',
      category: 'Leafy & Herbs',
      desc: 'Aromatic farm-cut coriander bunch paired with fragrant country curry leaves.',
      base: 28, offer: 19, qty: 200, unit: 'g', stock: 55, featured: true, sourced: 'Morning Pick',
      img: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&w=600&q=80',
      pos: '1009',
    },
    {
      name: 'Fresh Palak (Spinach Bunch)',
      name_tamil: 'பாலக்கீரை',
      category: 'Leafy & Herbs',
      desc: 'Tender, dark-green spinach leaves washed clean and packed fresh for dal palak & smoothies.',
      base: 32, offer: 24, qty: 250, unit: 'g', stock: 30, featured: false, sourced: 'Hydroponic',
      img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
      pos: '1010',
    },
    {
      name: 'Garden Fresh Mint (Pudina)',
      name_tamil: 'புதினா',
      category: 'Leafy & Herbs',
      desc: 'Cooling, fragrant mint leaves for biryani, pudina chutney & detox drinks.',
      base: 22, offer: 15, qty: 100, unit: 'g', stock: 40, featured: false, sourced: 'Farm Fresh',
      img: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80',
      pos: '1011',
    },

    // Fresh Fruits
    {
      name: 'Yelakki Banana (Small Sweet)',
      name_tamil: 'ஏலக்கி வாழைப்பழம்',
      category: 'Fresh Fruits',
      desc: 'Naturally ripened, honey-sweet Yelakki bananas — zero carbide, rich in potassium.',
      base: 75, offer: 59, qty: 500, unit: 'g', stock: 36, featured: true, sourced: 'Carbide Free',
      img: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80',
      pos: '1012',
    },
    {
      name: 'Royal Gala / Shimla Apple',
      name_tamil: 'சிம்லா ஆப்பிள்',
      category: 'Fresh Fruits',
      desc: 'Crisp, juicy red apples hand-picked for crunch and natural sweetness.',
      base: 165, offer: 135, qty: 500, unit: 'g', stock: 26, featured: true, sourced: 'Himachal',
      img: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
      pos: '1013',
    },
    {
      name: 'Ruby Pomegranate (Mathulai)',
      name_tamil: 'மாதுளம்பழம்',
      category: 'Fresh Fruits',
      desc: 'Deep-red arils bursting with sweet juice — antioxidant-rich premium pomegranates.',
      base: 140, offer: 112, qty: 500, unit: 'g', stock: 20, featured: true, sourced: 'Solapur',
      img: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=600&q=80',
      pos: '1014',
    },
    {
      name: 'Banganapalli Mango (Sweet)',
      name_tamil: 'பங்கனப்பள்ளி மாம்பழம்',
      category: 'Fresh Fruits',
      desc: 'Golden, fibreless Banganapalli mangoes — naturally hay-ripened for peak aroma.',
      base: 150, offer: 119, qty: 1, unit: 'kg', stock: 18, featured: false, sourced: 'Salem Orchard',
      img: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
      pos: '1015',
    },
    {
      name: 'Seedless Black Grapes',
      name_tamil: 'கருப்பு திராட்சை',
      category: 'Fresh Fruits',
      desc: 'Plump, sweet seedless black grapes thoroughly pre-rinsed and packed.',
      base: 110, offer: 89, qty: 500, unit: 'g', stock: 25, featured: false, sourced: 'Nashik',
      img: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80',
      pos: '1016',
    },

    // Exotic & Salad
    {
      name: 'Fresh Green Broccoli',
      name_tamil: 'ப்ரோக்கோலி',
      category: 'Exotic & Salad',
      desc: 'Tight, vibrant green florets rich in fibre and vitamins — great for stir-fries & soups.',
      base: 78, offer: 59, qty: 300, unit: 'g', stock: 16, featured: true, sourced: 'Nilgiris',
      img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=600&q=80',
      pos: '1017',
    },
    {
      name: 'Red & Yellow Bell Peppers',
      name_tamil: 'வண்ண குடமிளகாய்',
      category: 'Exotic & Salad',
      desc: 'Crunchy, sweet red and yellow capsicum duo for pastas, salads & grills.',
      base: 95, offer: 72, qty: 300, unit: 'g', stock: 14, featured: false, sourced: 'Polyhouse',
      img: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=600&q=80',
      pos: '1018',
    },
    {
      name: 'Hass Avocado (Ready to Eat)',
      name_tamil: 'வெண்ணெய் பழம்',
      category: 'Exotic & Salad',
      desc: 'Creamy, nutrient-dense Hass avocado for toast, guacamole & smoothies.',
      base: 160, offer: 129, qty: 1, unit: 'pcs', stock: 10, featured: false, sourced: 'Kodaikanal',
      img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
      pos: '1019',
    },

    // Gourds & Roots
    {
      name: 'Tender Bitter Gourd (Pavakkai)',
      name_tamil: 'பாகற்காய்',
      category: 'Gourds & Roots',
      desc: 'Crisp green bitter gourd harvested young for pitlai, chips & stir-fry.',
      base: 42, offer: 32, qty: 500, unit: 'g', stock: 22, featured: false, sourced: 'Village Farm',
      img: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=600&q=80',
      pos: '1020',
    },
    {
      name: 'Fresh Beetroot',
      name_tamil: 'பீட்ரூட்',
      category: 'Gourds & Roots',
      desc: 'Deep-crimson, earthy beetroots ideal for poriyal, juices & salads.',
      base: 40, offer: 29, qty: 500, unit: 'g', stock: 30, featured: false, sourced: 'Ooty Hills',
      img: 'https://images.unsplash.com/photo-1593105544559-ecb03bf76f82?auto=format&fit=crop&w=600&q=80',
      pos: '1021',
    },

    // Citrus & Melons
    {
      name: 'Kiran Watermelon (Sweet Red)',
      name_tamil: 'தர்பூசணி',
      category: 'Citrus & Melons',
      desc: 'Chilled, deep-red sweet Kiran watermelon — ultimate Chennai summer refresher.',
      base: 95, offer: 69, qty: 1, unit: 'pcs', stock: 25, featured: true, sourced: 'Tindivanam',
      img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
      pos: '1022',
    },
    {
      name: 'Fresh Yellow Lemon (Elumichai)',
      name_tamil: 'எலுமிச்சை',
      category: 'Citrus & Melons',
      desc: 'Thin-skinned, extra-juicy yellow lemons packed in 6-piece net.',
      base: 35, offer: 25, qty: 6, unit: 'pcs', stock: 50, featured: false, sourced: 'Puliyankudi',
      img: 'https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=600&q=80',
      pos: '1023',
    },

    // Cut & Ready
    {
      name: 'Fresh Sambar Vegetable Cut Pack',
      name_tamil: 'சாம்பார் கட் பேக்',
      category: 'Cut & Ready',
      desc: 'Washed & chopped drumstick, carrot, brinjal, pumpkin & shallots — ready for the pot!',
      base: 75, offer: 59, qty: 400, unit: 'g', stock: 20, featured: true, sourced: 'Hygienic Prep',
      img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
      pos: '1024',
    },
  ]

  const catPrefixMap: Record<string, string> = {
    'Fresh Vegetables': '1',
    'Leafy & Herbs': '2',
    'Fresh Fruits': '3',
    'Exotic & Salad': '4',
    'Gourds & Roots': '5',
    'Citrus & Melons': '6',
    'Organic': '7',
    'Cut & Ready': '8',
  }
  const catCounters: Record<string, number> = {}
  const sortedProducts = [...products].sort((a, b) => a.name.localeCompare(b.name))

  let count = 0
  for (const p of sortedProducts) {
    const catId = catIds[p.category]
    const prefix = catPrefixMap[p.category] || '9'
    catCounters[prefix] = (catCounters[prefix] || 0) + 1
    p.pos = `${prefix}${String(catCounters[prefix]).padStart(3, '0')}`
    const discountPct = Math.round(((p.base - p.offer) / p.base) * 100)
    const { rows } = await query(
      `INSERT INTO products (
        name, name_tamil, description, category_id,
        base_price_value, base_price_unit, offer_price_value, display_price,
        display_quantity, display_unit, stock_kg, pos_number,
        image_url, image_local_path, is_active, featured, discount_percentage, sourced_from
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$7,$8,$6,$9,$10,$11,$11,true,$12,$13,$14)
      ON CONFLICT (pos_number) DO UPDATE SET
        name = EXCLUDED.name,
        name_tamil = EXCLUDED.name_tamil,
        description = EXCLUDED.description,
        category_id = EXCLUDED.category_id,
        base_price_value = EXCLUDED.base_price_value,
        offer_price_value = EXCLUDED.offer_price_value,
        display_price = EXCLUDED.display_price,
        display_quantity = EXCLUDED.display_quantity,
        base_price_unit = EXCLUDED.base_price_unit,
        display_unit = EXCLUDED.display_unit,
        stock_kg = EXCLUDED.stock_kg,
        image_url = EXCLUDED.image_url,
        featured = EXCLUDED.featured,
        discount_percentage = EXCLUDED.discount_percentage,
        sourced_from = EXCLUDED.sourced_from
      RETURNING id`,
      [
        p.name, p.name_tamil, p.desc, catId,
        p.base, p.unit, p.offer, p.qty, p.stock, p.pos,
        p.img, p.featured, discountPct, p.sourced,
      ]
    )
    const productId = rows[0].id

    await query(
      `INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, offer_price, stock_units, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, true)
       ON CONFLICT (sku_code) DO UPDATE SET
         price = EXCLUDED.price,
         offer_price = EXCLUDED.offer_price,
         stock_units = EXCLUDED.stock_units`,
      [productId, `${p.pos}-STD`, p.unit === 'kg' ? 1 : 0.5, p.unit, p.base, p.offer, p.stock]
    )
    count++
  }
  console.log(`✓ Seeded ${count} vegetable & fruit products + SKUs`)
}

async function seedSiteContent() {
  await query('DELETE FROM site_settings')
  await query(
    `INSERT INTO site_settings (site_name, tagline, phone, email, address, whatsapp, delivery_charge, free_delivery_above, logo)
     VALUES (
       'Chennai Daily Fresh',
       'Fresh Vegetables & Fruits • Delivered in 15 Mins',
       '+91 90000 00000',
       'support@chennaidailyfresh.in',
       'Chennai, Tamil Nadu, India',
       '+91 90000 00000',
       25,
       299,
       '/images/chennai-daily-fresh-logo.jpg'
     )`
  )

  await query('DELETE FROM seo_settings')
  await query(
    `INSERT INTO seo_settings (meta_title, meta_description, meta_keywords, og_title, og_description)
     VALUES (
       'Chennai Daily Fresh | Fresh Vegetables & Fruits Delivered in 15 Mins',
       'Order farm-fresh vegetables, leafy greens, seasonal fruits, and cut packs in Chennai. Direct from Tamil Nadu farms in 15 minutes.',
       'fresh vegetables chennai, fruits delivery chennai, online vegetables, organic greens, Chennai Daily Fresh',
       'Chennai Daily Fresh — Fresh Vegetables & Fruits',
       'Farm-fresh vegetables, greens & fruits delivered across Chennai in 15 minutes.'
     )`
  )

  const reviews = [
    ['Karthik S.', 'Anna Nagar, Chennai', 'Tomatoes and shallots arrived crisp within 15 minutes! Feels just like picking them at Koyambedu morning market.', 5],
    ['Divya R.', 'Adyar, Chennai', 'Love the sambar cut pack and fresh keerai bunches. Super clean packing and zero bruised fruits.', 5],
    ['Muthukumar V.', 'Velachery, Chennai', 'Bananas and mangoes were naturally ripened and sweet. Prices are much better than other quick-commerce apps.', 5],
    ['Lakshmi N.', 'T. Nagar, Chennai', 'My daily morning go-to for coriander, curry leaves, Ooty carrots, and fresh fruits.', 5],
  ]
  for (let i = 0; i < reviews.length; i++) {
    await query(
      `INSERT INTO testimonials (name, designation, message, rating, is_active, display_order)
       VALUES ($1, $2, $3, $4, true, $5)`,
      [...reviews[i], i + 1]
    )
  }

  const legals = [
    ['refund-policy', 'Refund Policy', 'If any vegetable or fruit item is bruised, spoiled, or below our freshness standard, report within 2 hours of delivery for an instant replacement or full refund.'],
    ['privacy-policy', 'Privacy Policy', 'Chennai Daily Fresh respects your privacy. Your phone number and delivery address are used solely to fulfill your fresh produce orders.'],
    ['terms-of-service', 'Terms of Service', 'Fresh produce is sourced daily from partner farms. Express 15-minute delivery operates from 6:00 AM – 10:00 PM across Chennai.'],
    ['shipping-policy', 'Delivery Policy', 'Express 15-minute doorstep delivery across Chennai service zones. Free delivery on orders above ₹299.'],
  ]
  for (const [slug, title, content] of legals) {
    await query(
      `INSERT INTO legal_pages (slug, title, content, is_active)
       VALUES ($1, $2, $3, true)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, content = EXCLUDED.content`,
      [slug, title, content]
    )
  }

  // Seed Vegetables & Fruits collections
  const collections = [
    ['Daily Kitchen Essentials', 'daily-kitchen-essentials', 'Tomatoes, onions, potatoes & carrots', '🍅', 'from-rose-50', 'to-amber-50', 'border-rose-100', 1],
    ['Morning Leafy & Herbs', 'morning-leafy-herbs', 'Coriander, curry leaves, palak & mint', '🌿', 'from-emerald-50', 'to-green-50', 'border-emerald-100', 2],
    ['Seasonal Sweet Fruits', 'seasonal-sweet-fruits', 'Mangoes, bananas, apples & pomegranates', '🥭', 'from-amber-50', 'to-orange-50', 'border-amber-100', 3],
    ['Exotic & Salad Bar', 'exotic-salad-bar', 'Broccoli, bell peppers & avocados', '🥗', 'from-purple-50', 'to-fuchsia-50', 'border-purple-100', 4],
  ]
  for (const [name, slug, subtitle, icon, cFrom, cTo, bCol, order] of collections) {
    await query(
      `INSERT INTO collections (name, slug, subtitle, icon, color_from, color_to, border_color, display_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, subtitle = EXCLUDED.subtitle`,
      [name, slug, subtitle, icon, cFrom, cTo, bCol, order]
    )
  }

  // Seed Vegetables & Fruits package deals
  const deals = [
    ['Daily Sambar & Curry Veggie Box', '500g Country Tomato + 500g Sambar Shallots + 500g Carrot + 500g Beans + Coriander & Curry Leaves — free 15-min delivery!', 199, 15, 2, 3, true, 1],
    ['Weekly Family Fruit Basket', '500g Yelakki Banana + 500g Shimla Apple + 500g Pomegranate + 1kg Banganapalli Mango — carbide-free & sweet!', 499, 12, 2.5, 3.5, true, 2],
    ['Exotic Salad & Green Box', '300g Broccoli + 300g Bell Peppers + 1 Hass Avocado + 250g Palak + 100g Mint — crisp morning harvest!', 329, 14, 1, 1.5, true, 3],
    ['Express Cut & Ready Prep Pack', '400g Sambar Cut Pack + 200g Coriander & Curry Leaves + 500g Ooty Carrot — ready for the pot!', 149, 12, 1, 1.5, true, 4],
    ['Organic Farm Harvest Box', '1kg Big Onion + 1kg Ooty Potato + 500g Beetroot + 500g Bitter Gourd + 6 Lemons + 1 Watermelon.', 299, 15, 3, 4.5, true, 5],
  ]
  for (const [name, desc, price, disc, minW, maxW, freeDel, order] of deals) {
    await query(
      `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true)`,
      [name, desc, price, disc, minW, maxW, freeDel, order]
    )
  }
  console.log('✓ Seeded Chennai Daily Fresh site settings, SEO, collections, package deals, testimonials & legal pages')
}

async function main() {
  try {
    await initSchema()
    await seedAdmin()
    await clearOldCatalog()
    const catIds = await seedCategories()
    await seedProducts(catIds)
    await seedSiteContent()
    console.log('\n✅ Chennai Daily Fresh database initialized & seeded!')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err)
    process.exit(1)
  }
}

main()
