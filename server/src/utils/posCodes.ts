import { query, dualWrite } from '../db'

// Category keys, in the order the owner set: 1-9, 0, then A-Z (36 categories max).
export const POS_KEYS: string[] = [
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
]

// A product POS code is its category key followed by 3 digits, e.g. 1001 or A012.
export const POS_CODE_RE = /^[1-90A-Z][0-9]{3}$/

// Returns the category's key, giving it the next free key if it has none yet.
export async function ensureCategoryKey(categoryId: number | string): Promise<string | null> {
  const { rows } = await query('SELECT pos_key FROM categories WHERE id=$1', [categoryId])
  if (!rows.length) return null
  if (rows[0].pos_key) return rows[0].pos_key

  const { rows: used } = await query('SELECT pos_key FROM categories WHERE pos_key IS NOT NULL')
  const taken = new Set(used.map((r: any) => r.pos_key))
  const key = POS_KEYS.find((k) => !taken.has(k))
  if (!key) throw new Error('All 36 POS category keys (1-9, 0, A-Z) are already in use')

  await dualWrite('UPDATE categories SET pos_key=$1 WHERE id=$2', [key, categoryId])
  return key
}

// Gives the product the next free code in the given category key.
async function assignNextProductCode(productId: number | string, key: string): Promise<string> {
  const { rows } = await query(
    `SELECT COALESCE(MAX(CAST(SUBSTRING(pos_number FROM 2) AS INT)), 0) AS max_seq
       FROM products
      WHERE pos_number ~ $1 AND id <> $2`,
    [`^${key}[0-9]{3}$`, productId]
  )
  const seq = Number(rows[0].max_seq) + 1
  if (seq > 999) throw new Error(`Category key ${key} has no free product codes left (max 999)`)
  const code = key + String(seq).padStart(3, '0')
  await dualWrite('UPDATE products SET pos_number=$1 WHERE id=$2', [code, productId])
  return code
}

// Makes sure a product's code belongs to its current category.
// Keeps the existing code when it already matches; otherwise gives the next free one.
export async function ensureProductCode(
  productId: number | string,
  categoryId: number | string | null | undefined
): Promise<string | null> {
  if (!categoryId) return null
  const key = await ensureCategoryKey(categoryId)
  if (!key) return null

  const { rows } = await query('SELECT pos_number FROM products WHERE id=$1', [productId])
  if (!rows.length) return null
  const current: string = rows[0].pos_number || ''
  if (POS_CODE_RE.test(current) && current.startsWith(key)) return current

  return assignNextProductCode(productId, key)
}

// Runs at server startup: gives every category a key and every product a matching code.
// Products still carrying old-style codes (e.g. VFM-MUT-01) are renumbered once.
export async function backfillPosCodes(): Promise<void> {
  const { rows: cats } = await query('SELECT id FROM categories ORDER BY id')
  for (const c of cats) await ensureCategoryKey(c.id)

  const { rows: prods } = await query('SELECT id, category_id FROM products ORDER BY id')
  for (const p of prods) await ensureProductCode(p.id, p.category_id)
}

// Read-only audit used by the "Check codes" button on the POS screen.
export async function checkPosCodes() {
  const { rows: cats } = await query('SELECT id, name, pos_key FROM categories ORDER BY id')
  const { rows: prods } = await query(`
    SELECT p.id, p.name, p.pos_number, p.category_id, c.pos_key, c.name AS category_name
      FROM products p
      LEFT JOIN categories c ON c.id = p.category_id
     ORDER BY p.id`)

  const categoriesWithoutKey = cats.filter((c: any) => !c.pos_key).map((c: any) => c.name)
  const productsWithoutCode = prods.filter((p: any) => !p.pos_number).map((p: any) => p.name)
  const productsBadCode = prods
    .filter((p: any) => p.pos_number && !POS_CODE_RE.test(p.pos_number))
    .map((p: any) => `${p.name} (${p.pos_number})`)
  const productsWrongKey = prods
    .filter((p: any) => p.pos_number && p.pos_key && POS_CODE_RE.test(p.pos_number) && !p.pos_number.startsWith(p.pos_key))
    .map((p: any) => `${p.name} (${p.pos_number}, category ${p.category_name})`)

  const counts = new Map<string, number>()
  for (const p of prods) if (p.pos_number) counts.set(p.pos_number, (counts.get(p.pos_number) || 0) + 1)
  const duplicateCodes = [...counts.entries()].filter(([, n]) => n > 1).map(([code]) => code)

  const problems = {
    categories_without_key: categoriesWithoutKey,
    products_without_code: productsWithoutCode,
    products_bad_code: productsBadCode,
    products_wrong_category_key: productsWrongKey,
    duplicate_codes: duplicateCodes,
  }
  const ok = Object.values(problems).every((list) => list.length === 0)

  return {
    ok,
    categories_total: cats.length,
    products_total: prods.length,
    problems,
  }
}
