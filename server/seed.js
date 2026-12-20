/**
 * seed.js — Run once to populate categories + all 188 products from CSV
 * Usage: node seed.js
 */
require('dotenv').config()
const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')

const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL })

// ── Category image map ────────────────────────────────────────────────────────
const CAT_IMAGES = {
  'Vegetables & Greens': '/uploads/_thumbs/148x148/categories/cat_91_vegetables_greens.webp',
  'Fruits': '/uploads/_thumbs/148x148/categories/cat_4_fruits.webp',
  'Spices & Masalas': '/uploads/_thumbs/148x148/categories/cat_92_spices_masala.webp',
  'Rice & Millets': '/uploads/_thumbs/148x148/categories/cat_94_rice_millets.webp',
  'Pulses & Nuts': '/uploads/_thumbs/148x148/categories/cat_95_pulses_nuts.webp',
  'Ready to Eat': '/uploads/_thumbs/148x148/categories/cat_96_ready_to_eat.webp',
  'Oils & Ghee': '/uploads/_thumbs/148x148/categories/oils_ghee_Zl5HZmZ.webp',
  'Healthy Breakfast Series': '/uploads/_thumbs/148x148/categories/healthy_breakfast_series.webp',
}

// ── Product image map ─────────────────────────────────────────────────────────
const IMAGE_MAP = {
  'coriander leaves': 'coriander_leaves.webp',
  'pineapple': 'pineapple.webp',
  'pepper': 'pepper.webp',
  'brinjal vari': 'brinjal_vari.webp',
  'knol khol': 'knol_khol.webp',
  'white radish': 'white_radish.webp',
  'white pumpkin': 'white_pumpkin.webp',
  'tapiaco': 'tapiaco.webp',
  'green amaranthus': 'green_amaranthus.webp',
  'banana raw': 'banana_raw.webp',
  'fenugreek methi': 'fenugreek_methi.webp',
  'brinjal long purple': 'brinjal_long_purple.webp',
  'bitter gourd': 'bitter_gourd.webp',
  'beans cowpea': 'beans_cowpea.webp',
  'beans french': 'beans_french.webp',
  'red radish': 'red_radish.webp',
  'baby corn peeled': 'baby_corn_peeled.webp',
  'baby potato': 'baby_potato.webp',
  'banana flower': 'banana_flower.webp',
  'beetroot': 'beetroot.webp',
  'mango sendura': 'mango_sendura.webp',
  'mango thotapuri': 'mango_thotapuri.webp',
  'mango alphonsa': 'mango_alphonsa.webp',
  'mango banganapalli': 'mango_banganapalli.webp',
  'mango himampasand': 'imampasand.webp',
  'banana red': 'banana_red.webp',
  'banana nendram': 'banana_nendram.webp',
  'strawberry': 'strawberry.webp',
  'avacado': 'avacado.webp',
  'tender coconut': 'tender_coconut.webp',
  'broccoli': 'broccoli.webp',
  'cabbage': 'cabbage.webp',
  'potato': 'potato.webp',
  'papaya': 'papaya.webp',
  'ragi flour': 'ragi_flour.webp',
  'ooty carrot': 'ooty_carrot.webp',
  'ladys finger': 'ladys_finger.webp',
  'sweet corn': 'sweet_corn.webp',
  'pasalai keerai': 'pasalai_keerai.webp',
  'mango raw': 'mango_raw.webp',
  'green chilli': 'green_chilli.webp',
  'garlic local': 'garlic_local.webp',
  'garlic hill': 'garlic_hill.webp',
  'curry leaves': 'curry_leaves.webp',
  'chilli bajji': 'chilli_bajji.webp',
  'mushroom button': 'mushroom_button.webp',
  'mint leaves': 'mint_leaves.webp',
  'grape paneer': 'grape_paneer.webp',
  'carrot': 'carrot.webp',
  'brinjal long green': 'brinjal_long_green.webp',
  'bottle gourd': 'bottle_gourd.webp',
  'banana stem': 'banana_stem.webp',
  'banana yelaki': 'banana_yelaki.webp',
  'beans ring': 'beans_ring.webp',
  'yellow pumpkin': 'yellow_pumpkin.webp',
  'ooty beetroot': 'ooty_beetroot.webp',
  'sweet potato': 'sweet_potato.webp',
  'watermelon kiran': 'watermelon_kiran.webp',
  'chinese savoy cabbage': 'chinese_savoy_cabbage.webp',
  'passion fruit': 'passion_fruit.webp',
  'banana karpooravalli': 'banana_karpooravalli.webp',
  'kinnaur apple royal': 'kinnaur_apple_royal.webp',
  'thai pink guava': 'thai_guava.webp',
  'sweet lime': 'sweet_lime.webp',
  'star fruit': 'star_fruit.webp',
  'red dragon fruit': 'red_dragon_fruit.webp',
  'orange nagpur': 'orange_nagpur.webp',
  'muskmelon': 'muskmelon.webp',
  'mango ginger': 'mango_ginger.webp',
  'leek bundles': 'leek_bundles.webp',
  'groundnut peeled': 'groundnut_peeled.webp',
  'custard apple': 'custard_apple.webp',
  'brahmi leaves': 'brahmi_leaves.webp',
  'blueberry': 'blueberry.webp',
  'banana robusta': 'banana_robusta.webp',
  'amla': 'amla.webp',
  'ber apple': 'amla.webp',
  'brinjal bottle': 'brinjal_bottle.webp',
  'capsicum green': 'capsicum_green.webp',
  'capsicum red': 'capsicum_red.webp',
  'capsicum yellow': 'capsicum_yellow.webp',
  'cauliflower': 'cauliflower.webp',
  'chilli green': 'chilli_green.webp',
  'chowchow': 'chowchow.webp',
  'coconut': 'coconut.webp',
  'colocassia': 'colocassia.webp',
  'dragon fruit': 'dragon_fruit.webp',
  'drumstick': 'drumstick.webp',
  'elephant foot yam': 'elephant_foot_yam.webp',
  'ginger': 'ginger.webp',
  'gongura': 'gongura.webp',
  'ground nut': 'ground_nut.webp',
  'big onion': 'big_onion.webp',
  'sambar onion': 'sambar_onion.webp',
  'ivy guard': 'ivy_guard.webp',
  'palak': 'palak.webp',
  'sapota': 'sapota.webp',
  'raw papaya': 'raw_papaya.webp',
  'watermelon country': 'watermelon_country.webp',
  'pani varagu': 'pani_varagu.webp',
  'kuthirai vaali': 'kuthirai_vaali.webp',
  'varagu': 'varagu.webp',
  'cholam sorgam': 'cholam_sorgam.webp',
  'ragi': 'ragi.webp',
  'kambu': 'kambu.webp',
  'red chollam': 'red_chollam.webp',
  'thooyamali boiled rice': 'thooyamali_boiled_rice.webp',
  'kattu yanam': 'kattu_yanam.webp',
  'karunguravai': 'karunguravai.webp',
  'mappillai samba': 'mappillai_samba.webp',
  'thoothukudi mutta samba': 'thoothukudi_mutta_samba.webp',
  'kavuni boiled rice': 'kavuni_boiled_rice.webp',
  'arubatham kuruvai': 'arubatham_kuruvai.webp',
  'bamboo rice': 'bamboo_rice.webp',
  'black urad split': 'black_urad_split.webp',
  'green peas': 'green_peas.webp',
  'white peas': 'white_peas.webp',
  'soya bean': 'soya_bean.webp',
  'green moong whole': 'green_moong_whole.webp',
  'green moong split': 'green_moong_split.webp',
  'toor dal': 'toor_dal.webp',
  'urad dal': 'urad_dal.webp',
  'paasi paruppu': 'paasi_paruppu.webp',
  'karamani black': 'karamani_black.webp',
  'cloves': 'cloves.webp',
  'star anise': 'star_anise.webp',
  'soombu (fennel seeds)': 'soombu_fennel_seeds.webp',
  'cardamon': 'cardamon.webp',
  'cinnamon': 'cinnamon.webp',
  'tamarind': 'tamarind.webp',
  'biryani bay leaf': 'biryani_bay_leaf.webp',
  'kuruma masala': 'kuruma_masala.webp',
  'biriyani masala': 'biriyani_masala.webp',
  'sambar masala': 'sambar_masala.webp',
  'rasam masala': 'rasam_masala.webp',
  'channa masala': 'channa_masala.webp',
  'paneer masala': 'paneer_masala.webp',
  'garam masala': 'garam_masala.webp',
  'kulambu masala': 'kulambu_masala.webp',
  'coconut oil': 'coconut_oil.webp',
  'sesame oil': 'sesame_oil.webp',
  'groundnut oil': 'groundnut_oil.webp',
  'ghee a1': 'ghee_a1.webp',
  'wheat flour - sharbati': 'wheat_flour___sharbati.webp',
  'wheat flour - emmer/khapli/samba': 'wheat_flour___emmer_khapli_samba.webp',
  'black wheat flour': 'black_wheat_flour.webp',
  'kambu flour': 'kambu_flour.webp',
  'cholam flour': 'cholam_flour.webp',
  'thinai flour': 'thinai_flour.webp',
  'badam (almond)': 'badam_almond.webp',
  'country cashew': 'country_cashew.webp',
  'organic turmeric powder': 'organic_turmeric_powder.webp',
  'kudampuli': 'kudampuli.webp',
  'mappillai samba dosa mix': 'mappillai_samba_dosa_mix.webp',
  'kattuyanam dosa mix': 'kattuyanam_dosa_mix.webp',
  'kullakar dosa mix': 'kullakar_dosa_mix.webp',
  'karunkuruvai dosa mix': 'karunkuruvai_dosa_mix.webp',
  'sweet kavuni dosa mix': 'sweet_kavuni_dosa_mix.webp',
  'varagu dosa mix': 'varagu_dosa_mix.webp',
  'kuthiraivali dosa mix': 'kuthiraivali_dosa_mix.webp',
  'samai dosa mix': 'samai_dosa_mix.webp',
  'ragi dosa mix': 'ragi_dosa_mix.webp',
  'kambu dosa mix': 'kambu_dosa_mix.webp',
  'vallarai keerai rice mix': 'vallarai_keerai_rice_mix.webp',
  'mudakathan rice mix': 'mudakathan_rice_mix.webp',
  'murungai keerai rice mix': 'murungai_keerai_rice_mix.webp',
  'kambu kitchili samba koozh mix': 'kambu_kitchili_samba_koozh_mix.webp',
  'kitchili samba ulantha kali mix': 'kitchili_samba_ulantha_kali_mix.webp',
  'kollu mappillai samba kanji mix': 'kollu_mappillai_samba_kanji_mix.webp',
  'mapillai samba puttu mix': 'mapillai_samba_puttu_mix.webp',
  'mapillai samba soup mix': 'mapillai_samba_soup_mix.webp',
  'kattuyanam soup mix': 'kattuyanam_soup_mix.webp',
  'kullakar soup mix': 'kullakar_soup_mix.webp',
  'kavuni panniyaram mix': 'kavuni_panniyaram_mix.webp',
  'cucumber green': 'cucumber_green.webp',
  'hill banana (mazhai valai)': 'hill_banana_mazhai_valai.webp',
  'karamani black': 'karamani_black.webp',
  'pomogranate': 'pomogranate.webp',
  'poongar rice': 'poongar_rice.webp',
  'country tomato': 'tomato.webp',
  'ridge gourd': 'ridge_gourd.webp',
  'snake gourd': 'snake_gourd.webp',
  'thai guava': 'thai_guava.webp',
  'tomato cherry': 'tomato_cherry.webp',
  'tomato': 'tomato.webp',
  'watermelon': 'watermelon.webp',
  'tharpoosani kiran': 'tharpoosani_kiran.webp',
}

function getImage(name) {
  const key = name.toLowerCase().replace(/\uFEFF/g, '').trim()
  if (IMAGE_MAP[key]) return `/uploads/products/${IMAGE_MAP[key]}`
  const auto = key.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, '_').trim()
  return `/uploads/products/${auto}.webp`
}

// ── Parse CSV (handles quoted fields with embedded newlines/commas) ────────────
function parseCSV(text) {
  // Remove BOM
  text = text.replace(/^\uFEFF/, '')
  const rows = []
  let row = [], field = '', inQuote = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i], next = text[i + 1]
    if (inQuote) {
      if (ch === '"' && next === '"') { field += '"'; i++ }
      else if (ch === '"') inQuote = false
      else field += ch
    } else {
      if (ch === '"') inQuote = true
      else if (ch === ',') { row.push(field.trim()); field = '' }
      else if (ch === '\n') {
        row.push(field.trim()); field = ''
        if (row.some(f => f)) rows.push(row)
        row = []
      } else if (ch === '\r') { /* skip */ }
      else field += ch
    }
  }
  if (field || row.length) { row.push(field.trim()); if (row.some(f => f)) rows.push(row) }
  return rows
}

async function seed() {
  const client = await pool.connect()
  try {
    // ── 1. Upsert categories ──────────────────────────────────────────────────
    console.log('Seeding categories...')
    const catMap = {}
    for (const [name, img] of Object.entries(CAT_IMAGES)) {
      const { rows } = await client.query(
        `INSERT INTO categories (name, image_url, image_local_path)
         VALUES ($1, $2, $2)
         ON CONFLICT (name) DO UPDATE SET image_url=$2, image_local_path=$2
         RETURNING id`, [name, img])
      catMap[name] = rows[0].id
    }
    console.log(`  ${Object.keys(catMap).length} categories ready`)

    // ── 2. Parse CSV ──────────────────────────────────────────────────────────
    const csvPath = 'C:\\Users\\ZEKE\\Downloads\\products_export.csv'
    if (!fs.existsSync(csvPath)) {
      console.error('CSV not found at:', csvPath)
      process.exit(1)
    }
    const rows = parseCSV(fs.readFileSync(csvPath, 'utf8'))
    const header = rows[0].map(h => h.replace(/\uFEFF/g, '').trim())
    console.log('CSV columns:', header)

    const idx = h => header.indexOf(h)
    const iName = idx('Product Name'), iCat = idx('Category')
    const iDesc = idx('Description'), iBase = idx('Base Price')
    const iBaseUnit = idx('Base Unit'), iOffer = idx('Offer Price')
    const iOfferUnit = idx('Offer Unit'), iDisc = idx('Discount %')
    const iDispQty = idx('Display Quantity'), iDispUnit = idx('Display Unit')
    const iStock = idx('Stock (kg)'), iFeat = idx('Featured'), iActive = idx('Active')

    let inserted = 0, updated = 0, skipped = 0
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i]
      if (!r[iName]) { skipped++; continue }
      const name = r[iName].replace(/\uFEFF/g, '').trim()
      if (!name) { skipped++; continue }

      const catName = r[iCat]?.trim() || ''
      const catId = catMap[catName] || null
      const basePrice = parseFloat(r[iBase]) || 0
      const offerPrice = r[iOffer] ? parseFloat(r[iOffer]) : null
      const discPct = r[iDisc] ? parseFloat(r[iDisc]) : null
      const dispQty = r[iDispQty] ? parseFloat(r[iDispQty]) : null
      const stock = r[iStock] ? parseFloat(r[iStock]) : 0
      const featured = r[iFeat]?.toLowerCase() === 'yes'
      const active = r[iActive]?.toLowerCase() !== 'no'
      const imgUrl = getImage(name)

      const { rows: existing } = await client.query(
        'SELECT id FROM products WHERE name=$1', [name])

      if (existing.length) {
        await client.query(
          `UPDATE products SET
            category_id=$1, description=$2, base_price_value=$3, base_price_unit=$4,
            offer_price_value=$5, display_quantity=$6, display_unit=$7,
            stock_kg=$8, featured=$9, is_active=$10, image_url=$11, image_local_path=$11,
            discount_percentage=$12, updated_at=NOW()
           WHERE name=$13`,
          [catId, r[iDesc]||'', basePrice, r[iBaseUnit]||'kg',
           offerPrice, dispQty, r[iDispUnit]||'kg',
           stock, featured, active, imgUrl, discPct, name])
        updated++
      } else {
        await client.query(
          `INSERT INTO products
            (name, category_id, description, base_price_value, base_price_unit,
             offer_price_value, display_quantity, display_unit,
             stock_kg, featured, is_active, image_url, image_local_path, discount_percentage)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$12,$13)`,
          [name, catId, r[iDesc]||'', basePrice, r[iBaseUnit]||'kg',
           offerPrice, dispQty, r[iDispUnit]||'kg',
           stock, featured, active, imgUrl, discPct])
        inserted++
      }
    }

    console.log(`\n✅ Done! inserted=${inserted} updated=${updated} skipped=${skipped}`)
    console.log('Total products in DB:')
    const { rows: cnt } = await client.query('SELECT COUNT(*) FROM products')
    console.log(' ', cnt[0].count)
  } catch (e) {
    console.error('Seed error:', e.message)
  } finally {
    client.release()
    await pool.end()
  }
}

seed()
