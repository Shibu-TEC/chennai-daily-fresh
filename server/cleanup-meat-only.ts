import { query } from './src/db'

async function main() {
  // 1. Purge all old vegetable/fruit/ghee/oil seed rows so server startup re-seeds clean Meat & Eggs data
  await query(`DELETE FROM promotional_banners WHERE title ILIKE '%mango%' OR title ILIKE '%oil%' OR title ILIKE '%dragon fruit%' OR title ILIKE '%veggie%' OR title ILIKE '%vegetable%' OR title ILIKE '%ghee%' OR subtitle ILIKE '%produce%'`)
  await query(`DELETE FROM offer_strip_banners WHERE title ILIKE '%organic%' OR subtitle ILIKE '%299%' OR subtitle ILIKE '%WELCOME10%'`)
  await query(`DELETE FROM testimonials WHERE message ILIKE '%vegetable%' OR message ILIKE '%ghee%' OR message ILIKE '%mango%' OR message ILIKE '%millet%' OR message ILIKE '%veggie%'`)
  await query(`DELETE FROM collections WHERE slug IN ('breakfast-hub', 'no-palm-oil', 'raw-honey', 'high-protein')`)
  await query(`DELETE FROM package_deals WHERE name ILIKE '%veggie%' OR name ILIKE '%fruit%' OR name ILIKE '%staples%' OR name ILIKE '%breakfast%' OR name ILIKE '%oil%'`)

  // 2. Also add Farm Fresh Eggs products so Meat & Eggs are both available in Store & POS
  const { rows: ccRows } = await query(`SELECT id FROM categories WHERE name='Country Chicken' LIMIT 1`)
  const { rows: brRows } = await query(`SELECT id FROM categories WHERE name='Broiler' LIMIT 1`)

  if (ccRows.length) {
    const { rows: p1 } = await query(
      `INSERT INTO products (
        name, name_tamil, description, category_id,
        base_price_value, base_price_unit, offer_price_value, display_price,
        display_quantity, display_unit, stock_kg, pos_number,
        image_url, image_local_path, is_active, featured, discount_percentage, sourced_from
      )
      VALUES (
        'Country Chicken Eggs (Nattu Kozhi Muttai – 6 pcs)', 'நாட்டுக்கோழி முட்டை (6 எண்ணிக்கை)',
        'Freshly collected free-range village country chicken eggs — rich yolk, high nutrition.',
        $1, 110, 'pack', 95, 95, 6, 'pcs', 40, 'VFM-EGG-01',
        'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80',
        true, true, 14, 'Free Range'
      )
      ON CONFLICT (pos_number) DO UPDATE SET name = EXCLUDED.name, offer_price_value = EXCLUDED.offer_price_value
      RETURNING id`,
      [ccRows[0].id]
    )
    await query(
      `INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, offer_price, stock_units, is_active)
       VALUES ($1, 'VFM-EGG-01-6', 0.35, 'pack', 110, 95, 40, true)
       ON CONFLICT (sku_code) DO NOTHING`,
      [p1[0].id]
    )
  }

  if (brRows.length) {
    const { rows: p2 } = await query(
      `INSERT INTO products (
        name, name_tamil, description, category_id,
        base_price_value, base_price_unit, offer_price_value, display_price,
        display_quantity, display_unit, stock_kg, pos_number,
        image_url, image_local_path, is_active, featured, discount_percentage, sourced_from
      )
      VALUES (
        'Farm Fresh White Eggs (12 pcs Pack)', 'பண்ணை முட்டை (12 எண்ணிக்கை)',
        'Clean, hygienically graded farm-fresh white eggs packed safely in a 12-egg tray.',
        $1, 105, 'pack', 92, 92, 12, 'pcs', 50, 'VFM-EGG-02',
        'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80',
        true, true, 12, 'Daily Fresh'
      )
      ON CONFLICT (pos_number) DO UPDATE SET name = EXCLUDED.name, offer_price_value = EXCLUDED.offer_price_value
      RETURNING id`,
      [brRows[0].id]
    )
    await query(
      `INSERT INTO skus (product_id, sku_code, weight_kg, unit, price, offer_price, stock_units, is_active)
       VALUES ($1, 'VFM-EGG-02-12', 0.7, 'pack', 105, 92, 50, true)
       ON CONFLICT (sku_code) DO NOTHING`,
      [p2[0].id]
    )
  }

  console.log('✅ Purged all veggie/fruit/ghee rows & added Farm Fresh Eggs!')
  process.exit(0)
}

main().catch((e) => { console.error(e); process.exit(1) })
