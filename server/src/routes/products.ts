import { Router, Request, Response } from 'express'
import { query, dualWrite } from '../db'
import { auth } from '../middleware/auth'
import { uploadProduct, backupToCloudinary, deleteLocalImage, deleteCloudinaryBackup, UPLOADS_ROOT } from '../middleware/images'
import sharp from 'sharp'
import path from 'path'
import fs from 'fs'
import { ensureProductCode } from '../utils/posCodes'

const router = Router()

// ── Low Stock Alert ───────────────────────────────────────────────────────────
async function checkAndSendLowStockAlert(productId: string, currentStock: number): Promise<void> {
  try {
    const { rows: prod } = await query('SELECT name FROM products WHERE id=$1', [productId])
    if (!prod.length) return
    const productName = prod[0].name

    // Email admin
    const { rows: cfg } = await query('SELECT * FROM email_config LIMIT 1').catch(() => ({ rows: [] }))
    const { rows: site } = await query('SELECT email FROM site_settings LIMIT 1').catch(() => ({ rows: [] }))
    const adminEmail = site[0]?.email || cfg[0]?.email_host_user

    if (cfg[0]?.email_host_user && cfg[0]?.email_host_password && adminEmail) {
      try {
        const nodemailer = require('nodemailer')
        const t = nodemailer.createTransport({
          host: cfg[0].email_host || 'smtp.gmail.com',
          port: cfg[0].email_port || 587,
          secure: false,
          auth: { user: cfg[0].email_host_user, pass: cfg[0].email_host_password }
        })
        await t.sendMail({
          from: `"The Village Fresh Meat Admin" <${cfg[0].email_host_user}>`,
          to: adminEmail,
          subject: `⚠️ Low Stock Alert: ${productName}`,
          html: `<div style="font-family:sans-serif;padding:20px">
            <h2 style="color:#e65100">⚠️ Low Stock Alert</h2>
            <p><strong>${productName}</strong> has only <strong>${currentStock} kg</strong> remaining.</p>
            <p>Please restock soon to avoid order fulfillment issues.</p>
            <a href="https://chennaifresh.in/admin/stock" style="background:#2e7d32;color:white;padding:10px 20px;text-decoration:none;border-radius:8px">View Stock →</a>
          </div>`
        })
        console.log(`[LowStock] Alert sent for ${productName} (${currentStock}kg)`)
      } catch (e: any) { console.warn('[LowStock] Email failed:', e.message) }
    }

    // WhatsApp admin alert
    const { rows: waRows } = await query('SELECT whatsapp FROM site_settings LIMIT 1').catch(() => ({ rows: [] }))
    if (waRows[0]?.whatsapp && process.env.TWILIO_ACCOUNT_SID) {
      try {
        const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
        const phone = waRows[0].whatsapp.startsWith('+') ? waRows[0].whatsapp : `+91${waRows[0].whatsapp.replace(/\D/g,'').slice(-10)}`
        await twilio.messages.create({
          from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+918825503279'}`,
          to: `whatsapp:${phone}`,
          body: `⚠️ LOW STOCK ALERT\n\n${productName} has only ${currentStock}kg left.\n\nRestock: https://chennaifresh.in/admin/stock`
        })
      } catch {}
    }
  } catch {}
}

// Convert uploaded image to webp and rename based on product name
async function convertToWebp(filePath: string, productName: string, suffix?: string): Promise<string> {
  const safeName = productName.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '_').trim() || 'product'
  const filename = suffix ? `${safeName}_${suffix}.webp` : `${safeName}.webp`
  const outputPath = path.join(UPLOADS_ROOT, 'products', filename)
  const tempPath = `${outputPath}.${Date.now()}.tmp`

  // Already WebP: keep the original bytes (no re-encode, no quality loss). Other formats are converted.
  const meta = await sharp(filePath).metadata()
  if (meta.format === 'webp') fs.copyFileSync(filePath, tempPath)
  else await sharp(filePath).webp({ quality: 85 }).toFile(tempPath)
  fs.renameSync(tempPath, outputPath)

  // Delete original file if different
  if (path.resolve(filePath) !== path.resolve(outputPath)) {
    fs.unlink(filePath, () => {})
  }

  return filename
}

// Explicit name → image filename map for mismatches
const IMAGE_MAP: Record<string, string> = {
  'mango himampasand': 'imampasand.webp',
  'mango banganapalli': 'mango_banganapalli.webp',
  'arubatham kuruvai': 'arubatham_kuruvai.webp',
  'kattu yanam': 'kattu_yanam.webp',
  'kuthirai vaali': 'kuthirai_vaali.webp',
  'pani varagu': 'pani_varagu.webp',
  'cholam sorgam': 'cholam_sorgam.webp',
  'red chollam': 'red_chollam.webp',
  'thooyamali boiled rice': 'thooyamali_boiled_rice.webp',
  'thoothukudi mutta samba': 'thoothukudi_mutta_samba.webp',
  'kavuni boiled rice': 'kavuni_boiled_rice.webp',
  'mappillai samba': 'mappillai_samba.webp',
  'badam (almond)': 'badam_almond.webp',
  'badam almond': 'badam_almond.webp',
  'organic turmeric powder': 'organic_turmeric_powder.webp',
  'soombu (fennel seeds)': 'soombu_fennel_seeds.webp',
  'soombu fennel seeds': 'soombu_fennel_seeds.webp',
  'wheat flour - sharbati': 'wheat_flour___sharbati.webp',
  'wheat flour - emmer/khapli/samba': 'wheat_flour___emmer_khapli_samba.webp',
  'wheat flour  emmerkhaplisamba': 'wheat_flour___emmer_khapli_samba.webp',
  'ivy guard': 'ivy_guard.webp',
  'sambar onion': 'sambar_onion.webp',
  'big onion': 'big_onion.webp',
  'ground nut': 'ground_nut.webp',
  'groundnut peeled': 'groundnut_peeled.webp',
  'country cashew': 'country_cashew.webp',
  'grape paneer': 'grape_paneer.webp',
  'banana yelaki': 'banana_yelaki.webp',
  'banana karpooravalli': 'banana_karpooravalli.webp',
  'banana robusta': 'banana_robusta.webp',
  'banana nendram': 'banana_nendram.webp',
  'banana red': 'banana_red.webp',
  'banana raw': 'banana_raw.webp',
  'banana flower': 'banana_flower.webp',
  'banana stem': 'banana_stem.webp',
  'hill banana (mazhai valai)': 'hill_banana_mazhai_valai.webp',
  'hill banana mazhai valai': 'hill_banana_mazhai_valai.webp',
  'watermelon kiran': 'watermelon_kiran.webp',
  'watermelon country': 'watermelon_country.webp',
  'red dragon fruit': 'red_dragon_fruit.webp',
  'dragon fruit': 'dragon_fruit.webp',
  'kinnaur apple royal': 'kinnaur_apple_royal.webp',
  'thai pink guava': 'thai_guava.webp',
  'ooty carrot': 'ooty_carrot.webp',
  'ooty beetroot': 'ooty_beetroot.webp',
}

// Continue IMAGE_MAP
Object.assign(IMAGE_MAP, {
  'chinese savoy cabbage': 'chinese_savoy_cabbage.webp',
  'brinjal vari': 'brinjal_vari.webp',
  'brinjal long purple': 'brinjal_long_purple.webp',
  'brinjal long green': 'brinjal_long_green.webp',
  'brinjal bottle': 'brinjal_bottle.webp',
  'beans cowpea': 'beans_cowpea.webp',
  'beans french': 'beans_french.webp',
  'beans ring': 'beans_ring.webp',
  'baby corn peeled': 'baby_corn_peeled.webp',
  'baby potato': 'baby_potato.webp',
  'fenugreek methi': 'fenugreek_methi.webp',
  'green amaranthus': 'green_amaranthus.webp',
  'green chilli': 'green_chilli.webp',
  'chilli bajji': 'chilli_bajji.webp',
  'chilli green': 'chilli_green.webp',
  'curry leaves': 'curry_leaves.webp',
  'mint leaves': 'mint_leaves.webp',
  'leek bundles': 'leek_bundles.webp',
  'pasalai keerai': 'pasalai_keerai.webp',
  'mango raw': 'mango_raw.webp',
  'mango ginger': 'mango_ginger.webp',
  'mango sendura': 'mango_sendura.webp',
  'mango thotapuri': 'mango_thotapuri.webp',
  'mango alphonsa': 'mango_alphonsa.webp',
  'sweet corn': 'sweet_corn.webp',
  'sweet lime': 'sweet_lime.webp',
  'sweet potato': 'sweet_potato.webp',
  'star fruit': 'star_fruit.webp',
  'star anise': 'star_anise.webp',
  'passion fruit': 'passion_fruit.webp',
  'tender coconut': 'tender_coconut.webp',
  'custard apple': 'custard_apple.webp',
  'bottle gourd': 'bottle_gourd.webp',
  'bitter gourd': 'bitter_gourd.webp',
  'elephant foot yam': 'elephant_foot_yam.webp',
  'ladys finger': 'ladys_finger.webp',
  'mushroom button': 'mushroom_button.webp',
  'black urad split': 'black_urad_split.webp',
  'black wheat flour': 'black_wheat_flour.webp',
  'green moong whole': 'green_moong_whole.webp',
  'green moong split': 'green_moong_split.webp',
  'green peas': 'green_peas.webp',
  'white peas': 'white_peas.webp',
  'white radish': 'white_radish.webp',
  'white pumpkin': 'white_pumpkin.webp',
  'yellow pumpkin': 'yellow_pumpkin.webp',
  'red radish': 'red_radish.webp',
  'toor dal': 'toor_dal.webp',
  'urad dal': 'urad_dal.webp',
})

Object.assign(IMAGE_MAP, {
  'paasi paruppu': 'paasi_paruppu.webp',
  'coconut oil': 'coconut_oil.webp',
  'sesame oil': 'sesame_oil.webp',
  'groundnut oil': 'groundnut_oil.webp',
  'ghee a1': 'ghee_a1.webp',
  'ragi flour': 'ragi_flour.webp',
  'kambu flour': 'kambu_flour.webp',
  'cholam flour': 'cholam_flour.webp',
  'thinai flour': 'thinai_flour.webp',
  'biryani bay leaf': 'biryani_bay_leaf.webp',
  'biriyani masala': 'biriyani_masala.webp',
  'kuruma masala': 'kuruma_masala.webp',
  'sambar masala': 'sambar_masala.webp',
  'rasam masala': 'rasam_masala.webp',
  'channa masala': 'channa_masala.webp',
  'paneer masala': 'paneer_masala.webp',
  'garam masala': 'garam_masala.webp',
  'kulambu masala': 'kulambu_masala.webp',
  'garlic local': 'garlic_local.webp',
  'garlic hill': 'garlic_hill.webp',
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
})

// Helper: convert product name to image filename
function nameToImageFile(name: string): string {
  const key = name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
  if (IMAGE_MAP[key]) return IMAGE_MAP[key]
  // fallback: auto-generate
  return key.replace(/\s+/g, '_') + '.webp'
}

// ── Search helpers: each word must match; related words count; close spellings are offered when nothing matches ──
const SEARCH_RELATED: Record<string, string[]> = {
  mutton: ['goat', 'lamb'], goat: ['mutton'], lamb: ['mutton'],
  chicken: ['broiler', 'hen'], broiler: ['chicken'], hen: ['chicken'],
}
function searchWords(q: string): string[] {
  return q.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length >= 2)
}
function editDistance(a: string, b: string): number {
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) dp[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
  return dp[a.length][b.length]
}
function withImage(rows: any[]) {
  // Build image_url: prefer DB-stored path (from upload), fall back to IMAGE_MAP / name-derived
  return rows.map((p: any) => {
    const dbPath = p.db_image_path || p.image_url
    const filename = IMAGE_MAP[
      p.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
    ] || nameToImageFile(p.name)
    const image_url = dbPath || `/uploads/products/${filename}`
    return { ...p, image_url }
  })
}

// GET /api/products — public, joins product_images
router.get('/', async (req: Request, res: Response) => {
  try {
    const { search = '', low_stock, category, category_id, featured, page = 1, page_size = 50 } = req.query as any
    const offset = (page - 1) * page_size
    const categoryFilter = category_id || category  // accept both
    let sql = `
      SELECT p.*,
        c.name AS category_name,
        pi.image_url AS db_image_path
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
      WHERE p.is_active = true`
    const params: any[] = []
    const words = search ? searchWords(String(search)) : []
    for (const w of words) {
      const options = [w, ...(SEARCH_RELATED[w] || [])]
      const ors: string[] = []
      for (const o of options) {
        params.push(`%${o}%`)
        ors.push(`p.name ILIKE $${params.length}`, `p.name_tamil ILIKE $${params.length}`, `c.name ILIKE $${params.length}`)
      }
      sql += ` AND (${ors.join(' OR ')})`
    }
    if (categoryFilter) {
      params.push(categoryFilter)
      sql += ` AND p.category_id = $${params.length}`
    }
    if (featured === 'true') sql += ` AND p.featured = true`
    if (low_stock === 'true') sql += ` AND p.stock_kg < 5`
    sql += ` ORDER BY p.featured DESC, p.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
    params.push(page_size, offset)
    const { rows } = await query(sql, params)

    if (rows.length > 0 || words.length === 0 || categoryFilter || low_stock === 'true' || featured === 'true') {
      return res.json({ results: withImage(rows) })
    }

    // Nothing matched: offer close spellings (e.g. "mutan" -> "Mutton") from the active catalogue
    const all = (await query(`
      SELECT p.*, c.name AS category_name, pi.image_url AS db_image_path
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
      WHERE p.is_active = true`, [])).rows
    const scored = all.map((p: any) => {
      const tokens = `${p.name} ${p.category_name || ''}`.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
      let best = Infinity
      for (const w of words.flatMap(x => [x, ...(SEARCH_RELATED[x] || [])])) {
        const limit = w.length >= 7 ? 3 : w.length >= 5 ? 2 : 1
        for (const t of tokens) {
          const d = editDistance(w, t)
          if (d <= limit && d < best) best = d
        }
      }
      return { p, best }
    }).filter(x => x.best < Infinity).sort((a, b) => a.best - b.best).slice(0, 12).map(x => x.p)
    res.json({ results: withImage(scored), fuzzy: scored.length > 0 })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/products/:id — single product (must be before /:id/images)
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { rows: [p] } = await query(`
      SELECT p.*, c.name AS category_name,
        pi.image_url AS db_image_path
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
      LEFT JOIN product_images pi ON pi.product_id = p.id AND pi.is_primary = true
      WHERE p.id = $1`, [req.params.id])
    if (!p) return res.status(404).json({ error: 'Not found' })
    const dbPath = p.db_image_path || p.image_url
    const filename = IMAGE_MAP[
      p.name.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
    ] || nameToImageFile(p.name)
    const image_url = dbPath || `/uploads/products/${filename}`
    res.json({ ...p, image_url })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/products
// Validates regular price, optional offer price (the price customers pay) and optional discount %
function parseProductPricing(b: any): { error?: string; offer: number | null; disc: number | null } {
  const base = Number(b.base_price_value)
  if (!Number.isFinite(base) || base <= 0) return { error: 'Price must be greater than 0', offer: null, disc: null }
  const offer = b.offer_price_value === undefined || b.offer_price_value === '' || b.offer_price_value === null ? null : Number(b.offer_price_value)
  if (offer !== null && (!Number.isFinite(offer) || offer < 0 || offer >= base)) return { error: 'Offer price must be less than the regular price', offer, disc: null }
  const disc = b.discount_percentage === undefined || b.discount_percentage === '' || b.discount_percentage === null ? null : Number(b.discount_percentage)
  if (disc !== null && (!Number.isFinite(disc) || disc < 0 || disc >= 100)) return { error: 'Discount must be between 0 and 99', offer, disc }
  return { offer, disc }
}

router.post('/', auth, uploadProduct.single('image'), async (req: Request, res: Response) => {
  try {
    const b = req.body
    const pricing = parseProductPricing(b)
    if (pricing.error) return res.status(400).json({ error: pricing.error })
    let localImagePath: string | null = null
    
    if ((req as any).file) {
      const webpFilename = await convertToWebp((req as any).file.path, b.name)
      localImagePath = `/uploads/products/${webpFilename}`
    }

    const catId = b.category_id || b.category || null
    // Code is set right after insert by ensureProductCode (category key + 3 digits)
    const posNumber = (b.pos_number && String(b.pos_number).trim()) || null
    
    const { rows } = await dualWrite(`
      INSERT INTO products
        (name, name_tamil, description, category_id, base_price_value, base_price_unit,
         display_quantity, display_unit, stock_kg, pos_number, is_active, featured,
         image_url, image_local_path, cloudinary_public_id, sourced_from, offer_price_value, discount_percentage)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$13,NULL,$14,$15,$16)
      RETURNING *`,
      [b.name, b.name_tamil || null, b.description || '', catId,
       b.base_price_value, b.base_price_unit || 'kg',
       b.display_quantity || null, b.display_unit || 'kg',
       b.stock_kg || 0, posNumber, b.is_active !== 'false', b.featured === 'true',
       localImagePath, b.sourced_from || null, pricing.offer, pricing.disc]
    )
    const product = rows[0]
    product.pos_number = (await ensureProductCode(product.id, product.category_id)) ?? product.pos_number
    if (localImagePath) {
      backupToCloudinary(path.join(UPLOADS_ROOT, 'products', path.basename(localImagePath)), 'products', (err: any, publicId: any, cloudUrl: any) => {
        if (!err && publicId) {
          dualWrite('UPDATE products SET cloudinary_public_id=$1, cloudinary_url=$2 WHERE id=$3',
            [publicId, cloudUrl, product.id]).catch(() => {})
        }
      })
    }
    res.status(201).json({ ...product, image_url: localImagePath || `/media/products/${nameToImageFile(product.name)}` })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PUT /api/products/:id
router.put('/:id', auth, uploadProduct.single('image'), async (req: Request, res: Response) => {
  try {
    const b = req.body
    const pricing = parseProductPricing(b)
    if (pricing.error) return res.status(400).json({ error: pricing.error })
    const { id } = req.params
    let localImagePath: string | null = null
    
    if ((req as any).file) {
      const { rows: old } = await query('SELECT image_local_path, cloudinary_public_id FROM products WHERE id=$1', [id])
      const webpFilename = await convertToWebp((req as any).file.path, b.name)
      localImagePath = `/uploads/products/${webpFilename}`
      // Only delete old local file if it had a different filename (avoids racing with/deleting the new file)
      if (old[0]?.image_local_path && path.basename(old[0].image_local_path) !== webpFilename) {
        deleteLocalImage(old[0].image_local_path, 'products')
      }
      if (old[0]?.cloudinary_public_id) deleteCloudinaryBackup(old[0].cloudinary_public_id)
      // Sync primary row in product_images so GET /api/products (which prefers product_images) reflects the new image
      const { rows: existingPrimary } = await query('SELECT id FROM product_images WHERE product_id=$1 AND is_primary=true', [id])
      if (existingPrimary.length) {
        await dualWrite('UPDATE product_images SET image_url=$1 WHERE id=$2', [localImagePath, existingPrimary[0].id])
      } else {
        await dualWrite('INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES ($1, $2, true, 1)', [id, localImagePath])
      }
    } else if (b.remove_image === 'true') {
      const { rows: old } = await query('SELECT image_local_path, cloudinary_public_id FROM products WHERE id=$1', [id])
      if (old[0]?.image_local_path) deleteLocalImage(old[0].image_local_path, 'products')
      if (old[0]?.cloudinary_public_id) deleteCloudinaryBackup(old[0].cloudinary_public_id)
      await dualWrite('DELETE FROM product_images WHERE product_id=$1 AND is_primary=true', [id])
      localImagePath = null
    } else {
      // Keep existing image
      const { rows: old } = await query('SELECT image_url FROM products WHERE id=$1', [id])
      localImagePath = old[0]?.image_url || null
    }
    const { rows } = await dualWrite(`
      UPDATE products SET
        name=$1, name_tamil=$2, description=$3, category_id=$4,
        base_price_value=$5, base_price_unit=$6,
        display_quantity=$7, display_unit=$8,
        stock_kg=$9, is_active=$10, featured=$11,
        image_url=$12, image_local_path=$12,
        price=$5, offer_price=$16, offer_price_value=$16, discount_percentage=$17,
        sourced_from=$13,
        cloudinary_public_id = CASE WHEN $14 THEN NULL ELSE cloudinary_public_id END,
        updated_at=NOW()
      WHERE id=$15 RETURNING *`,
      [b.name, b.name_tamil || null, b.description || '', b.category_id || b.category || null,
       b.base_price_value, b.base_price_unit || 'kg',
       b.display_quantity || null, b.display_unit || 'kg',
       b.stock_kg || 0, b.is_active !== 'false', b.featured === 'true',
       localImagePath, b.sourced_from || null, !!(req as any).file, id, pricing.offer, pricing.disc]
    )
    if (rows[0]) rows[0].pos_number = (await ensureProductCode(rows[0].id, rows[0].category_id)) ?? rows[0].pos_number
    if ((req as any).file && localImagePath) {
      backupToCloudinary(path.join(UPLOADS_ROOT, 'products', path.basename(localImagePath)), 'products', (err: any, publicId: any, cloudUrl: any) => {
        if (!err && publicId) {
          dualWrite('UPDATE products SET cloudinary_public_id=$1, cloudinary_url=$2 WHERE id=$3',
            [publicId, cloudUrl, id]).catch(() => {})
        }
      })
    }
    res.json(rows[0])
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PATCH /api/products/:id/featured — toggle featured flag
router.patch('/:id/featured', auth, async (req: Request, res: Response) => {
  try {
    const { featured } = req.body
    const { rows } = await dualWrite(
      'UPDATE products SET featured=$1, updated_at=NOW() WHERE id=$2 RETURNING id, featured',
      [featured === true || featured === 'true', req.params.id]
    )
    if (!rows.length) return res.status(404).json({ error: 'Product not found' })
    res.json({ ok: true, featured: rows[0].featured })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PATCH /api/products/:id/stock — AdminStock.tsx: add / remove / set stock_kg
router.patch('/:id/stock', auth, async (req: Request, res: Response) => {
  try {
    const { action, amount } = req.body
    const kg = parseFloat(amount)
    if (isNaN(kg) || kg < 0) return res.status(400).json({ error: 'Invalid amount' })

    let newStock: number
    if (action === 'set') {
      const { rows } = await dualWrite(
        'UPDATE products SET stock_kg=$1, updated_at=NOW() WHERE id=$2 RETURNING stock_kg, name',
        [kg, req.params.id]
      )
      newStock = parseFloat(rows[0]?.stock_kg ?? 0)
    } else if (action === 'remove') {
      const { rows } = await dualWrite(
        'UPDATE products SET stock_kg=GREATEST(stock_kg - $1, 0), updated_at=NOW() WHERE id=$2 RETURNING stock_kg, name',
        [kg, req.params.id]
      )
      newStock = parseFloat(rows[0]?.stock_kg ?? 0)
    } else {
      // default: add
      const { rows } = await dualWrite(
        'UPDATE products SET stock_kg=stock_kg + $1, updated_at=NOW() WHERE id=$2 RETURNING stock_kg, name',
        [kg, req.params.id]
      )
      newStock = parseFloat(rows[0]?.stock_kg ?? 0)
    }

    // Send low stock alert if stock drops below threshold
    if (newStock < 5 && newStock >= 0) {
      checkAndSendLowStockAlert(String(req.params.id), newStock).catch(() => {})
    }

    res.json({ ok: true, new_stock: newStock })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/products/:id
router.delete('/:id', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query('SELECT image_local_path, cloudinary_public_id FROM products WHERE id=$1', [req.params.id])
    if (rows[0]?.image_local_path) deleteLocalImage(rows[0].image_local_path, 'products')
    if (rows[0]?.cloudinary_public_id) deleteCloudinaryBackup(rows[0].cloudinary_public_id)
    await dualWrite('DELETE FROM products WHERE id=$1', [req.params.id])
    res.json({ detail: 'Deleted' })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Product Image Gallery ─────────────────────────────────────────────────────

// GET /api/products/:id/images — get all images for a product
router.get('/:id/images', async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT * FROM product_images WHERE product_id=$1 ORDER BY is_primary DESC, display_order ASC, id ASC',
      [req.params.id]
    )
    res.json({ images: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// POST /api/products/:id/images — upload new image(s) to gallery
router.post('/:id/images', auth, uploadProduct.array('images', 5), async (req: Request, res: Response) => {
  try {
    const productId = req.params.id
    const files = (req as any).files || []
    if (!files.length) return res.status(400).json({ error: 'No images uploaded' })

    // Get product name for naming
    const { rows: prodRows } = await query('SELECT name FROM products WHERE id=$1', [productId])
    const productName = prodRows[0]?.name || 'product'
    
    // Get existing image count for numbering
    const { rows: existingImages } = await query('SELECT COUNT(*) as count FROM product_images WHERE product_id=$1', [productId])
    const { rows: hasPrimary } = await query('SELECT id FROM product_images WHERE product_id=$1 AND is_primary=true', [productId])
    let imageCount = parseInt(existingImages[0]?.count || '0')
    // If no primary exists, first upload gets no suffix (product_name.webp)
    let firstIsPrimary = !hasPrimary.length

    const images: any[] = []
    for (const file of files) {
      imageCount++
      // Primary image = product_name.webp, others = product_name_<count>_<timestamp>.webp
      const suffix = (firstIsPrimary && imageCount === 1) ? undefined : `${imageCount}_${Date.now()}`
      if (firstIsPrimary && imageCount === 1) firstIsPrimary = false
      const webpFilename = await convertToWebp(file.path, productName, suffix)
      const imageUrl = `/uploads/products/${webpFilename}`
      
      const { rows } = await dualWrite(
        'INSERT INTO product_images (product_id, image_url, is_primary, display_order) VALUES ($1, $2, false, $3) RETURNING *',
        [productId, imageUrl, imageCount]
      )
      images.push(rows[0])
      // Backup to cloudinary
      backupToCloudinary(path.join(UPLOADS_ROOT, 'products', webpFilename), 'products')
    }

    // If product has no primary image set, make the first one primary
    const { rows: existing } = await query('SELECT id FROM product_images WHERE product_id=$1 AND is_primary=true', [productId])
    if (!existing.length && images.length) {
      await dualWrite('UPDATE product_images SET is_primary=true WHERE id=$1', [images[0].id])
      images[0].is_primary = true
      // Also update the main product image_url
      await dualWrite('UPDATE products SET image_url=$1, image_local_path=$1, updated_at=NOW() WHERE id=$2', [images[0].image_url, productId])
    }

    res.json({ images })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// PUT /api/products/:id/images/:imageId/primary — set as primary image
router.put('/:id/images/:imageId/primary', auth, async (req: Request, res: Response) => {
  try {
    const { id, imageId } = req.params
    // Unset all primary for this product
    await dualWrite('UPDATE product_images SET is_primary=false WHERE product_id=$1', [id])
    // Set this one as primary
    await dualWrite('UPDATE product_images SET is_primary=true WHERE id=$1 AND product_id=$2', [imageId, id])
    // Update main product image_url
    const { rows } = await query('SELECT image_url FROM product_images WHERE id=$1', [imageId])
    if (rows[0]) {
      await dualWrite('UPDATE products SET image_url=$1, image_local_path=$1, updated_at=NOW() WHERE id=$2', [rows[0].image_url, id])
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/products/:id/images/:imageId — remove an image from gallery
router.delete('/:id/images/:imageId', auth, async (req: Request, res: Response) => {
  try {
    const { id, imageId } = req.params
    const { rows } = await query('SELECT * FROM product_images WHERE id=$1 AND product_id=$2', [imageId, id])
    if (!rows.length) return res.status(404).json({ error: 'Image not found' })

    const img = rows[0]
    deleteLocalImage(img.image_url, 'products')
    await dualWrite('DELETE FROM product_images WHERE id=$1', [imageId])

    // If deleted image was primary, set next one as primary
    if (img.is_primary) {
      const { rows: next } = await query('SELECT id, image_url FROM product_images WHERE product_id=$1 ORDER BY display_order ASC LIMIT 1', [id])
      if (next.length) {
        await dualWrite('UPDATE product_images SET is_primary=true WHERE id=$1', [next[0].id])
        await dualWrite('UPDATE products SET image_url=$1, image_local_path=$1, updated_at=NOW() WHERE id=$2', [next[0].image_url, id])
      } else {
        await dualWrite('UPDATE products SET image_url=NULL, image_local_path=NULL, updated_at=NOW() WHERE id=$1', [id])
      }
    }
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// ── Restock Notifications ─────────────────────────────────────────────────────
// POST /api/products/:id/notify-restock — customer requests restock alert
router.post('/:id/notify-restock', auth, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id
    const { rows: user } = await query('SELECT email, phone FROM users WHERE id=$1', [userId])
    await dualWrite(
      `INSERT INTO restock_notifications (product_id, user_id, email, phone)
       VALUES ($1,$2,$3,$4) ON CONFLICT (product_id, user_id) DO NOTHING`,
      [req.params.id, userId, user[0]?.email || null, user[0]?.phone || null]
    )
    res.json({ ok: true, message: "We'll notify you when this product is back in stock!" })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// DELETE /api/products/:id/notify-restock — cancel notification
router.delete('/:id/notify-restock', auth, async (req: Request, res: Response) => {
  try {
    await dualWrite(
      'DELETE FROM restock_notifications WHERE product_id=$1 AND user_id=$2',
      [req.params.id, (req as any).user.id]
    )
    res.json({ ok: true })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

// GET /api/products/:id/notify-restock — check if current user has registered
router.get('/:id/notify-restock', auth, async (req: Request, res: Response) => {
  try {
    const { rows } = await query(
      'SELECT id FROM restock_notifications WHERE product_id=$1 AND user_id=$2',
      [req.params.id, (req as any).user.id]
    )
    res.json({ registered: rows.length > 0 })
  } catch { res.json({ registered: false }) }
})

// Admin: GET all restock requests
router.get('/restock-requests/all', auth, async (req: Request, res: Response) => {
  try {
    if ((req as any).user.role !== 'admin') return res.status(403).json({ error: 'Admin only' })
    const { rows } = await query(`
      SELECT rn.*, p.name AS product_name, p.stock_kg, u.username
      FROM restock_notifications rn
      JOIN products p ON p.id = rn.product_id
      JOIN users u ON u.id = rn.user_id
      WHERE rn.notified = false
      ORDER BY rn.created_at DESC`)
    res.json({ results: rows })
  } catch (e: any) { res.status(500).json({ error: e.message }) }
})

export default router
