import { query } from './src/db'

async function main() {
  // 1. Convert 500g weight-based meat items from base_price_unit='g' to 'kg' (doubling per-500g price to per-kg price)
  //    so Storefront Weight Selector (250g, 500g, 1kg, 2kg) & POS Weight Modal work accurately!
  await query(`
    UPDATE products
    SET
      base_price_value = base_price_value * 2,
      offer_price_value = CASE WHEN offer_price_value IS NOT NULL THEN offer_price_value * 2 ELSE NULL END,
      display_price = COALESCE(offer_price_value * 2, base_price_value * 2),
      base_price_unit = 'kg'
    WHERE base_price_unit = 'g' AND display_unit = 'g' AND display_quantity = 500
  `)

  // 2. Ensure any remaining 'pcs' or 'pack' items (e.g. Quail 2-pack, Eggs) use base_price_unit = 'pack'
  await query(`
    UPDATE products
    SET base_price_unit = 'pack'
    WHERE base_price_unit IN ('g', 'pcs') AND display_unit IN ('pcs', 'pack')
  `)

  // 3. Keep SKUs consistent with updated per-kg / per-pack pricing
  await query(`
    UPDATE skus s
    SET
      unit = p.base_price_unit,
      price = p.base_price_value,
      offer_price = p.offer_price_value
    FROM products p
    WHERE s.product_id = p.id
  `)

  const { rows } = await query(`SELECT id, name, base_price_value, offer_price_value, base_price_unit, display_quantity, display_unit FROM products ORDER BY id`)
  console.table(rows)
  console.log('✅ Fixed all product units to kg / pack!')
  process.exit(0)
}

main().catch((e) => { console.error(e); process.exit(1) })
