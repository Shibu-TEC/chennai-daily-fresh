import { Router, Request, Response } from 'express'
import { query } from '../db'

// Canonical public domain for this site (used in sitemap URLs).
// Override with PUBLIC_SITE_URL in .env if the live domain differs.
const SITE_URL = (process.env.PUBLIC_SITE_URL || 'https://chennaidailyfresh.in').replace(/\/$/, '')

const router = Router()

function isoDate(value: any): string | null {
  if (!value) return null
  const d = new Date(value)
  return isNaN(d.getTime()) ? null : d.toISOString().split('T')[0]
}

// GET /sitemap.xml — every public, indexable page, built from the live database
router.get('/sitemap.xml', async (req: Request, res: Response) => {
  try {
    const entries: { path: string; changefreq: string; priority: string; lastmod?: string | null }[] = [
      { path: '/', changefreq: 'daily', priority: '1.0' },
      { path: '/categories', changefreq: 'daily', priority: '0.9' },
      { path: '/packages', changefreq: 'weekly', priority: '0.8' },
      { path: '/subscriptions', changefreq: 'weekly', priority: '0.7' },
    ]

    const { rows: categories } = await query(`
      SELECT c.id FROM categories c
       WHERE EXISTS (SELECT 1 FROM products p WHERE p.category_id = c.id AND p.is_active = true)
       ORDER BY c.id`)
    for (const c of categories) {
      entries.push({ path: `/products/category/${c.id}`, changefreq: 'daily', priority: '0.8' })
    }

    const { rows: products } = await query('SELECT id, updated_at FROM products WHERE is_active = true ORDER BY id')
    for (const p of products) {
      entries.push({ path: `/products/${p.id}`, changefreq: 'weekly', priority: '0.7', lastmod: isoDate(p.updated_at) })
    }

    const { rows: collections } = await query('SELECT slug FROM collections WHERE is_active = true ORDER BY slug')
    for (const c of collections) {
      entries.push({ path: `/collections/${encodeURIComponent(c.slug)}`, changefreq: 'weekly', priority: '0.7' })
    }

    const { rows: legal } = await query('SELECT slug, updated_at FROM legal_pages WHERE is_published = true ORDER BY slug')
    for (const l of legal) {
      entries.push({ path: `/legal/${encodeURIComponent(l.slug)}`, changefreq: 'monthly', priority: '0.3', lastmod: isoDate(l.updated_at) })
    }

    const body = entries.map((e) => {
      const lastmod = e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''
      return `  <url>\n    <loc>${SITE_URL}${e.path}</loc>${lastmod}\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    }).join('\n')

    res.set('Content-Type', 'application/xml; charset=utf-8')
    res.set('Cache-Control', 'public, max-age=3600')
    res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`)
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

export default router
