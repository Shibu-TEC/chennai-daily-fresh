import fs from 'fs'
import path from 'path'
import bcrypt from 'bcryptjs'
import { local, query } from './src/db'

async function initSchema() {
  const schemaPath = path.join(__dirname, 'schema.sql')
  const schemaSql = fs.readFileSync(schemaPath, 'utf8')
  await local.exec(schemaSql)

  // Ensure all additional tables & columns used across routes exist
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
      site_name VARCHAR(200) DEFAULT 'The Village Fresh Meat Shop',
      tagline VARCHAR(300) DEFAULT 'Hygienic • Fresh • Premium Quality',
      phone VARCHAR(30) DEFAULT '+91 90000 00000',
      email VARCHAR(200) DEFAULT 'support@thevillagefreshmeat.in',
      address TEXT DEFAULT 'Tamil Nadu, India',
      whatsapp VARCHAR(30) DEFAULT '+91 90000 00000',
      facebook_url TEXT DEFAULT '',
      instagram_url TEXT DEFAULT '',
      delivery_charge NUMERIC(10,2) DEFAULT 40,
      free_delivery_above NUMERIC(10,2) DEFAULT 500,
      gst_percentage NUMERIC(5,2) DEFAULT 0,
      maintenance_mode BOOLEAN DEFAULT false,
      whatsapp_checkout_enabled BOOLEAN DEFAULT true,
      logo TEXT DEFAULT '/images/village-fresh-meat-logo.jpg',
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

    CREATE TABLE IF NOT EXISTS collections (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      slug VARCHAR(150) UNIQUE NOT NULL,
      subtitle VARCHAR(255) DEFAULT '',
      description TEXT DEFAULT '',
      icon VARCHAR(50) DEFAULT '',
      badge VARCHAR(50) DEFAULT '',
      home_section VARCHAR(50) DEFAULT '',
      color_from VARCHAR(50) DEFAULT '',
      color_to VARCHAR(50) DEFAULT '',
      border_color VARCHAR(50) DEFAULT '',
      display_order INT DEFAULT 0,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS collection_products (
      id SERIAL PRIMARY KEY,
      collection_id INT NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
      product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      display_order INT DEFAULT 0,
      UNIQUE(collection_id, product_id)
    );

    CREATE TABLE IF NOT EXISTS product_reviews (
      id SERIAL PRIMARY KEY,
      product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
      user_id INT REFERENCES users(id) ON DELETE SET NULL,
      customer_name VARCHAR(150) DEFAULT 'Customer',
      rating INT DEFAULT 5,
      comment TEXT DEFAULT '',
      is_approved BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS email_config (
      id SERIAL PRIMARY KEY,
      email_host VARCHAR(200) DEFAULT 'smtp.gmail.com',
      email_port INT DEFAULT 587,
      email_host_user VARCHAR(200) DEFAULT '',
      email_host_password VARCHAR(200) DEFAULT '',
      use_tls BOOLEAN DEFAULT true
    );
  `)
}

async function seedAdmin() {
  const hash = await bcrypt.hash('VillageMeat@2026', 10)
  await query(
    `INSERT INTO users (username, email, password, first_name, last_name, phone, role, is_active, is_staff, is_superuser, can_comment)
     VALUES ('admin', 'admin@thevillagefreshmeat.in', $1, 'Village', 'Admin', '+919000000000', 'admin', true, true, true, true)
     ON CONFLICT (username) DO UPDATE SET
       email = 'admin@thevillagefreshmeat.in',
       password = $1,
       role = 'admin',
       is_staff = true,
       is_superuser = true,
       is_active = true`,
    [hash]
  )
  console.log('✓ Admin user ready: admin@thevillagefreshmeat.in / VillageMeat@2026')
}

async function seedCategories() {
  const categories = [
    { name: 'Mutton', name_tamil: 'ஆட்டுக்கறி', description: 'Tender farm-raised fresh goat mutton cuts, hygienically dressed daily.', image: '/images/categories/mutton.jpg', order: 1 },
    { name: 'Country Chicken', name_tamil: 'நாட்டுக்கோழி', description: 'Authentic free-range Nattu Kozhi with rich village flavour.', image: '/images/categories/country-chicken.jpg', order: 2 },
    { name: 'Broiler', name_tamil: 'பிராய்லர் சிக்கன்', description: 'Fresh, juicy skinless and skin-on broiler chicken cuts.', image: '/images/categories/broiler.jpg', order: 3 },
    { name: 'Quail', name_tamil: 'காடை', description: 'Cleaned & dressed farm-fresh Quail (Kaadai) packs.', image: '/images/categories/quail.jpg', order: 4 },
    { name: 'Rabbit', name_tamil: 'முயல் கறி', description: 'Lean, protein-rich hygienic fresh rabbit curry cuts.', image: '/images/categories/rabbit.jpg', order: 5 },
    { name: 'Duck', name_tamil: 'வாத்து கறி', description: 'Flavourful village farm duck dressed fresh to order.', image: '/images/categories/duck.jpg', order: 6 },
    { name: 'Turkey', name_tamil: 'வான்கோழி', description: 'Premium tender turkey cuts for curries, grills & roasts.', image: '/images/categories/turkey.jpg', order: 7 },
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
  console.log(`✓ Seeded ${Object.keys(catIds).length} meat categories`)
  return catIds
}

async function seedProducts(catIds: Record<string, number>) {
  const products = [
    // Mutton
    {
      name: 'Fresh Mutton Curry Cut (Bone-In)',
      name_tamil: 'ஆட்டுக்கறி குழம்பு கட்',
      category: 'Mutton',
      desc: 'Tender young goat meat cut into uniform medium bone-in pieces — ideal for rich South Indian mutton kuzhambu and sukka.',
      base: 520, offer: 475, qty: 500, unit: 'g', stock: 18, featured: true, sourced: 'Farm Fresh',
      img: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-MUT-01',
    },
    {
      name: 'Mutton Boneless Cubes',
      name_tamil: 'எலும்பில்லாத ஆட்டுக்கறி',
      category: 'Mutton',
      desc: '100% boneless tender leg & shoulder cubes trimmed cleanly for chukka, pepper fry, and biryanis.',
      base: 620, offer: 575, qty: 500, unit: 'g', stock: 10, featured: true, sourced: 'Tender Cut',
      img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-MUT-02',
    },
    {
      name: 'Mutton Biryani Cut (Large Pieces)',
      name_tamil: 'மட்டன் பிரியாணி கட்',
      category: 'Mutton',
      desc: 'Succulent bone-in shoulder and rib pieces cut large so meat stays juicy during slow dum cooking.',
      base: 540, offer: 495, qty: 500, unit: 'g', stock: 14, featured: false, sourced: 'Chef Cut',
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-MUT-03',
    },
    {
      name: 'Mutton Soup Bones (Nalli & Marrow)',
      name_tamil: 'ஆட்டுக்கால் & எலும்பு சூப்',
      category: 'Mutton',
      desc: 'Rich marrow bones cleaned and chopped for flavourful, nourishing traditional mutton bone soup.',
      base: 380, offer: 340, qty: 500, unit: 'g', stock: 12, featured: false, sourced: 'Rich Marrow',
      img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-MUT-04',
    },
    {
      name: 'Mutton Kheema (Fresh Mince)',
      name_tamil: 'மட்டன் கீமா',
      category: 'Mutton',
      desc: 'Finely minced lean boneless mutton — freshly ground upon order for kola urundai, cutlets, and kheema curry.',
      base: 640, offer: 590, qty: 500, unit: 'g', stock: 7, featured: false, sourced: 'Freshly Minced',
      img: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-MUT-05',
    },

    // Country Chicken
    {
      name: 'Country Chicken Curry Cut (Skin-On)',
      name_tamil: 'நாட்டுக்கோழி குழம்பு கட்',
      category: 'Country Chicken',
      desc: 'Authentic free-range village Nattu Kozhi, turmeric-washed and cut into traditional curry pieces.',
      base: 340, offer: 299, qty: 500, unit: 'g', stock: 20, featured: true, sourced: 'Free Range',
      img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-CC-01',
    },
    {
      name: 'Country Chicken Skinless Curry Cut',
      name_tamil: 'நாட்டுக்கோழி தோல் நீக்கியது',
      category: 'Country Chicken',
      desc: 'Cleanly dressed, skinless free-range country chicken for light, healthy rasam and pepper fry.',
      base: 360, offer: 320, qty: 500, unit: 'g', stock: 12, featured: false, sourced: 'Free Range',
      img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-CC-02',
    },
    {
      name: 'Country Chicken Whole Dressed',
      name_tamil: 'முழு நாட்டுக்கோழி',
      category: 'Country Chicken',
      desc: 'Whole cleaned and dressed farm-fresh country chicken, ideal for family feasts and traditional roasts.',
      base: 650, offer: 585, qty: 1, unit: 'kg', stock: 8, featured: false, sourced: 'Village Farm',
      img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-CC-03',
    },

    // Broiler
    {
      name: 'Broiler Chicken Curry Cut (Skinless)',
      name_tamil: 'பிராய்லர் சிக்கன் குழம்பு கட்',
      category: 'Broiler',
      desc: 'Fresh, tender skinless broiler chicken cut into juicy bone-in curry pieces. Zero preservatives.',
      base: 190, offer: 165, qty: 500, unit: 'g', stock: 30, featured: true, sourced: 'Daily Fresh',
      img: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-BR-01',
    },
    {
      name: 'Broiler Chicken Boneless Cubes',
      name_tamil: 'எலும்பில்லாத சிக்கன்',
      category: 'Broiler',
      desc: 'Soft, lean breast and thigh boneless cubes perfect for Chicken 65, tikka, and stir-fries.',
      base: 260, offer: 229, qty: 500, unit: 'g', stock: 22, featured: true, sourced: 'High Protein',
      img: 'https://images.unsplash.com/photo-1633096013004-e2cb4023b560?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-BR-02',
    },
    {
      name: 'Chicken Drumsticks (Tangdi – 4 pcs)',
      name_tamil: 'சிக்கன் லெக் பீஸ்',
      category: 'Broiler',
      desc: 'Meaty skinless whole drumsticks trimmed cleanly for tandoori, grill, or crispy fry.',
      base: 240, offer: 210, qty: 500, unit: 'g', stock: 16, featured: false, sourced: 'Grill Ready',
      img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-BR-03',
    },
    {
      name: 'Chicken Biryani Cut (Skinless)',
      name_tamil: 'சிக்கன் பிரியாணி கட்',
      category: 'Broiler',
      desc: 'Large bone-in thigh and breast cuts specially portioned for authentic dum biryani.',
      base: 210, offer: 185, qty: 500, unit: 'g', stock: 25, featured: false, sourced: 'Biryani Cut',
      img: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-BR-04',
    },

    // Quail
    {
      name: 'Fresh Quail (Kaadai) – Cleaned 2 Pack',
      name_tamil: 'சுத்தமான காடை (2 எண்ணிக்கை)',
      category: 'Quail',
      desc: 'Two tender farm-raised quails hygienically cleaned and dressed, ready for kaadai pepper fry or roast.',
      base: 220, offer: 195, qty: 2, unit: 'pcs', stock: 15, featured: true, sourced: 'Village Farm',
      img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-QL-01',
    },
    {
      name: 'Fresh Quail (Kaadai) – Family 4 Pack',
      name_tamil: 'காடை குடும்ப பேக் (4 எண்ணிக்கை)',
      category: 'Quail',
      desc: 'Four freshly dressed farm quails neatly packed for weekend family specials.',
      base: 420, offer: 375, qty: 4, unit: 'pcs', stock: 10, featured: false, sourced: 'Value Pack',
      img: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-QL-02',
    },

    // Rabbit
    {
      name: 'Fresh Rabbit Curry Cut',
      name_tamil: 'முயல் கறி குழம்பு கட்',
      category: 'Rabbit',
      desc: 'Lean, tender, low-fat fresh rabbit meat hygienically cut for spicy village-style varuval and curry.',
      base: 460, offer: 420, qty: 500, unit: 'g', stock: 6, featured: true, sourced: 'Lean Protein',
      img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-RB-01',
    },

    // Duck
    {
      name: 'Fresh Duck Curry Cut',
      name_tamil: 'வாத்து கறி',
      category: 'Duck',
      desc: 'Rich, flavourful farm-fresh duck cleaned and cut into even pieces for Kerala/Tamil Nadu duck roast.',
      base: 360, offer: 325, qty: 500, unit: 'g', stock: 11, featured: true, sourced: 'Farm Fresh',
      img: 'https://images.unsplash.com/photo-1615937691194-97dbd3f3dc29?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-DK-01',
    },

    // Turkey
    {
      name: 'Turkey Premium Curry Cut',
      name_tamil: 'வான்கோழி கறி',
      category: 'Turkey',
      desc: 'Succulent farm-fresh turkey cut into hearty bone-in pieces for rich festive curries and pepper roasts.',
      base: 410, offer: 375, qty: 500, unit: 'g', stock: 8, featured: true, sourced: 'Premium Cut',
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-TK-01',
    },
    {
      name: 'Turkey Boneless Breast Fillet',
      name_tamil: 'எலும்பில்லாத வான்கோழி',
      category: 'Turkey',
      desc: 'Ultra-lean high-protein boneless turkey fillet trimmed cleanly for grills, steaks, and healthy bowls.',
      base: 490, offer: 445, qty: 500, unit: 'g', stock: 5, featured: false, sourced: 'High Protein',
      img: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=80',
      pos: 'VFM-TK-02',
    },
  ]

  let count = 0
  for (const p of products) {
    const catId = catIds[p.category]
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

    // Ensure at least one SKU exists per product (needed for checkout/POS)
    await query(
      `INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, offer_price, stock_units, is_active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, true)
       ON CONFLICT (sku_code) DO UPDATE SET
         price = EXCLUDED.price,
         offer_price = EXCLUDED.offer_price,
         stock_units = EXCLUDED.stock_units`,
      [productId, `${p.pos}-500`, p.unit === 'kg' ? 1 : 0.5, p.unit, p.base, p.offer, p.stock]
    )
    count++
  }
  console.log(`✓ Seeded ${count} fresh meat products + SKUs`)
}

async function seedSiteContent() {
  const { rows: existingSite } = await query('SELECT id FROM site_settings LIMIT 1')
  if (!existingSite.length) {
    await query(
      `INSERT INTO site_settings (site_name, tagline, phone, email, address, whatsapp, delivery_charge, free_delivery_above)
       VALUES ('The Village Fresh Meat Shop', 'Hygienic • Fresh • Premium Quality', '+91 90000 00000', 'support@thevillagefreshmeat.in', 'Tamil Nadu, India', '+91 90000 00000', 40, 500)`
    )
  }

  const { rows: existingSeo } = await query('SELECT id FROM seo_settings LIMIT 1')
  if (!existingSeo.length) {
    await query(
      `INSERT INTO seo_settings (meta_title, meta_description, meta_keywords, og_title, og_description)
       VALUES (
         'The Village Fresh Meat Shop | Mutton, Country Chicken, Broiler, Quail, Rabbit, Duck & Turkey',
         'Hygienic, fresh, premium quality Mutton, Country Chicken, Broiler, Quail, Rabbit, Duck & Turkey delivered in 90 minutes.',
         'fresh meat, mutton, country chicken, broiler, quail, rabbit, duck, turkey, The Village Fresh Meat Shop',
         'The Village Fresh Meat Shop',
         'Hygienic • Fresh • Premium Quality — 7 Fresh Meat Varieties Delivered Daily'
       )`
    )
  }

  const { rows: existingTests } = await query('SELECT id FROM testimonials LIMIT 1')
  if (!existingTests.length) {
    const reviews = [
      ['Sushmitha R.', 'Verified Customer', 'Super clean cuts and genuinely fresh mutton! Delivered right on time and neatly packed with zero odour.', 5],
      ['Santhosh K.', 'Verified Customer', 'Their country chicken (Nattu Kozhi) tastes authentic and tender. Easily the most hygienic meat shop around.', 5],
      ['Ramkumar M.', 'Verified Customer', 'Ordered Quail and Mutton curry cut for Sunday lunch — fresh quality, accurate weight, and super fast delivery.', 5],
      ['Priya D.', 'Verified Customer', 'Love that we can get Mutton, Broiler, Duck, and Rabbit all from one trusted hygienic shop.', 5],
    ]
    for (let i = 0; i < reviews.length; i++) {
      await query(
        `INSERT INTO testimonials (name, designation, message, rating, is_active, display_order)
         VALUES ($1, $2, $3, $4, true, $5)`,
        [...reviews[i], i + 1]
      )
    }
  }

  const legals = [
    ['refund-policy', 'Refund Policy', 'If any fresh meat cut does not meet our hygiene or freshness standard, contact us within 2 hours of delivery for an immediate replacement or full refund.'],
    ['privacy-policy', 'Privacy Policy', 'The Village Fresh Meat Shop respects your privacy. Your phone number and address are used solely to fulfill and deliver your fresh meat orders.'],
    ['terms-of-service', 'Terms of Service', 'All cuts are freshly prepared to order. Delivery operates daily from 7:00 AM – 1:00 PM and 4:00 PM – 8:00 PM.'],
    ['shipping-policy', 'Delivery Policy', 'Express 90-minute chilled delivery is available across our service zones. Free delivery on orders above ₹500.'],
  ]
  for (const [slug, title, content] of legals) {
    await query(
      `INSERT INTO legal_pages (slug, title, content, is_active)
       VALUES ($1, $2, $3, true)
       ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, content = EXCLUDED.content`,
      [slug, title, content]
    )
  }
  console.log('✓ Seeded site settings, SEO, testimonials & legal pages')
}

async function main() {
  try {
    await initSchema()
    await seedAdmin()
    const catIds = await seedCategories()
    await seedProducts(catIds)
    await seedSiteContent()
    console.log('\n✅ The Village Fresh Meat Shop database initialized & seeded!')
    process.exit(0)
  } catch (err) {
    console.error('❌ Seed failed:', err)
    process.exit(1)
  }
}

main()
