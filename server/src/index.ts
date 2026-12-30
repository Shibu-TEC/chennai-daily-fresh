import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import path from 'path'
import { startSyncJob } from './sync/neonSync'
import { local } from './db'
import { validateLicenseKey } from './utils/license'
import { splitSqlStatements } from './utils/splitSql'
import { backfillPosCodes } from './utils/posCodes'
import sitemapRouter from './routes/sitemap'
import { initializeLicenseCheck, licenseCheckMiddleware } from './middleware/license-check'
import { startBackupScheduler } from './services/backupService'

// ── License Validation ────────────────────────────────────────────────────────
if (!validateLicenseKey()) {
  console.error('Server cannot start without a valid license.')
  process.exit(1)
}

const app = express()
app.set('trust proxy', 1)
app.use(compression())

// Security headers
app.use((_req, res, next) => { res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(self), interest-cohort=()'); next() })
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://accounts.google.com", "https://apis.google.com", "https://static.cloudflareinsights.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://accounts.google.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      fontSrc: ["'self'", "data:", "https://fonts.gstatic.com"],
      connectSrc: ["'self'", "https://chennaifresh.in", "https://www.chennaifresh.in", "wss://chennaifresh.in", "https://thevillagefreshmeat.in", "wss://thevillagefreshmeat.in", "https://accounts.google.com", "https://oauth2.googleapis.com", "https://nominatim.openstreetmap.org", "https://router.project-osrm.org"],
      frameSrc: ["'self'", "https://accounts.google.com"],
      frameAncestors: ["'self'"],
      objectSrc: ["'none'"],
    },
  },
  hsts: {
    maxAge: 63072000,
    includeSubDomains: true,
    preload: true,
  },
  frameguard: { action: 'sameorigin' },
  crossOriginEmbedderPolicy: false,
  crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
}))

// Same-origin requests (the built site loading its own /assets from the server's
// own host) are not cross-origin, so they must not be rejected by the allowlist.
app.use((req, _res, next) => {
  const origin = req.headers.origin
  if (origin && origin === `${req.protocol}://${req.headers.host}`) {
    delete req.headers.origin
  }
  next()
})

app.use(cors({
  origin: (origin, callback) => {
    const allowedOrigins = [
      'https://chennaifresh.in',
      'https://www.chennaifresh.in',
      'https://thevillagefreshmeat.in',
      'https://desktop-uhdgqkf.tailcc05db.ts.net:8443',
      'https://desktop-uhdgqkf.tailcc05db.ts.net:10000',
      'https://buildinblocz.com',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:5174',
      'http://127.0.0.1:5174',
      'http://localhost:5175',
      'http://127.0.0.1:5175',
      'http://localhost:4000',
      'http://127.0.0.1:4000',
      'http://localhost:5175',
      'http://localhost:5176',
      'http://localhost:5177',
      'http://localhost:3000',
    ];
    
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200,
  maxAge: 3600,
}))
// Backup restore sends a large body; it has its own limit in routes/backup.ts
app.use((req, res, next) => (req.path === '/api/backup/restore' ? next() : express.json({ limit: '1mb' })(req, res, next)))
app.use(cookieParser())

// ── License Check ─────────────────────────────────────────────────────────────
app.use(licenseCheckMiddleware)

// ── Rate Limiting ─────────────────────────────────────────────────────────────
try {
  const rateLimit = require('express-rate-limit')
  const makeLimiter = (opts: any) => (rateLimit.default ? rateLimit.default(opts) : rateLimit(opts))
  const keyGenerator = (req: any) => String(req.headers['cf-connecting-ip'] || req.ip || 'unknown')
  // General API: 500 requests per minute per client IP
  const apiLimiter = makeLimiter({
    windowMs: 60 * 1000, max: 500, standardHeaders: true, legacyHeaders: false, keyGenerator,
    message: { error: 'Too many requests, please try again later.' }
  })
  // Login limiter: 15 failed attempts per 15 minutes per client IP
  const authLimiter = makeLimiter({
    windowMs: 15 * 60 * 1000, max: 15, standardHeaders: true, legacyHeaders: false, keyGenerator,
    message: { error: 'Too many login attempts. Please try again in 15 minutes.' },
    skipSuccessfulRequests: true,
  })
  // Register limiter: 20 attempts per 15 minutes per client IP
  const registerLimiter = makeLimiter({
    windowMs: 15 * 60 * 1000, max: 20, standardHeaders: true, legacyHeaders: false, keyGenerator,
    message: { error: 'Too many registration attempts. Please try again in 15 minutes.' }
  })
  app.use('/api/', apiLimiter)
  app.use('/api/auth/login', authLimiter)
  app.use('/api/auth/register', registerLimiter)
  console.log('[Rate Limit] Protection active ✓')
} catch {
  console.log('[Rate Limit] express-rate-limit not installed — skipping')
}

// Serve ALL static files from uploads/ (single source of truth)
const UPLOADS = path.join(__dirname, '../uploads')
app.use('/uploads', express.static(UPLOADS))
app.use('/media',   express.static(UPLOADS))  // /media/* also served from uploads/

// Routes
import posAndBilling from './routes/posAndBilling'
import authRoutes from './routes/auth'
import communityTokenRoutes from './routes/communityToken'
import productsRoutes from './routes/products'
import categoriesRoutes from './routes/categories'
import ordersRoutes from './routes/orders'
import ordersExtraRoutes from './routes/orders_extra'
import accountsRoutes from './routes/accounts'
import accountsExtraRoutes from './routes/accounts_extra'
import settingsRoutes from './routes/settings'
import notificationsRoutes from './routes/notifications'
import securityRoutes from './routes/security'
import bannersRoutes from './routes/banners'
import packagesRoutes from './routes/packages'
import skusRoutes from './routes/skus'
import importRoutes from './routes/import'
import communityRoutes from './routes/community'
import collectionsRoutes from './routes/collections'
import backupRoutes from './routes/backup'
import deliveryRoutes from './routes/delivery'
import trackingRoutes from './routes/tracking'
import whatsappRoutes from './routes/whatsapp'
import { loadTemplateSIDs } from './routes/whatsapp'
import pushRoutes from './routes/push'
import fcmRoutes from './routes/fcm'
import orderChatRoutes from './routes/orderchat'
import subscriptionsRoutes from './routes/subscriptions'
import paymentsRoutes from './routes/payments'
import reviewsRoutes from './routes/reviews'
import loyaltyRoutes from './routes/loyalty'
import referralsRoutes from './routes/referrals'

app.use('/api/auth',          authRoutes)
app.use('/api/auth',          communityTokenRoutes)
app.use('/api/products',      productsRoutes)
app.use('/api/categories',    categoriesRoutes)
app.use('/api/orders',        ordersExtraRoutes)   // promo-codes, analytics — MUST be before ordersRoutes to avoid /:id conflict
app.use('/api/orders',        ordersRoutes)
app.use('/api/analytics',     ordersExtraRoutes)   // /api/analytics/* alias
app.use('/api/accounts',      accountsRoutes)
app.use('/api/accounts',      accountsExtraRoutes) // sourcing, support, plan CRUD
app.use('/api/settings',      settingsRoutes)       // site, seo, payment, testimonials, legal
app.use('/api/notifications', notificationsRoutes)  // email, whatsapp
app.use('/api/security',      securityRoutes)       // logs, blacklist, alerts
app.use('/api/pos',           posAndBilling)
app.use('/api/billing',       posAndBilling)
app.use('/api/banners',       bannersRoutes)        // promotional + offer strips
app.use('/api/packages',      packagesRoutes)       // package deals + purchases
app.use('/api/skus',          skusRoutes)
app.use('/api/import',        importRoutes)         // CSV product import
app.use('/api/community',     communityRoutes)      // Community posts moderation
app.use('/api/collections',   collectionsRoutes)    // community collections
app.use('/api/backup',        backupRoutes)         // backup & restore
app.use('/api/delivery',      deliveryRoutes)       // delivery schedule
app.use('/api/tracking',      trackingRoutes)       // live delivery tracking: customer, rider, admin board
app.use('/api/whatsapp',      whatsappRoutes)       // WhatsApp webhooks & messages
app.use('/api/push',          pushRoutes)           // PWA push notifications
app.use('/api/fcm',           fcmRoutes)            // Firebase Cloud Messaging device tokens (Flutter app)
app.use('/api/order-chat',    orderChatRoutes)      // customer <-> rider chat per order; admin <-> rider messages
app.use('/api/subscriptions', subscriptionsRoutes)  // Premium plans & milk subscriptions
app.use('/api/payments',      paymentsRoutes)       // Razorpay payment gateway
app.use('/api/reviews',       reviewsRoutes)        // Product reviews
app.use('/api/loyalty',       loyaltyRoutes)        // Loyalty points
app.use('/api/referrals',     referralsRoutes)      // Referral codes

// Health check
app.get('/api/health', async (req: express.Request, res: express.Response) => {
  const uptime = process.uptime()
  let dbStatus = 'disconnected'
  try {
    await local.query('SELECT 1')
    dbStatus = 'connected'
  } catch {}
  res.json({ status: 'ok', time: new Date(), uptime: Math.floor(uptime), db: dbStatus })
})

// ── Dynamic sitemap (all live products, categories, collections, legal pages) ──
app.use(sitemapRouter)

// ── Serve built frontend (dist/) with long-lived immutable asset caching ──────
{
  const fs = require('fs')
  const candidateDists = [
    path.join(__dirname, '../../dist'),
    path.join(__dirname, '../frontend-dist'),
  ]
  const frontendDist = candidateDists.find((d) => fs.existsSync(path.join(d, 'index.html')))
  if (frontendDist) {
    app.use('/assets', express.static(path.join(frontendDist, 'assets'), { maxAge: '1y', immutable: true }))
    app.use('/images', express.static(path.join(frontendDist, 'images'), { maxAge: '30d', immutable: true }))
    app.use(express.static(frontendDist, { maxAge: '1h' }))
    app.get('*', async (req: express.Request, res: express.Response, next: express.NextFunction) => {
      if (!req.path.startsWith('/api/') && !req.path.startsWith('/uploads/') && !req.path.startsWith('/media/')) {
        try {
          let html = fs.readFileSync(path.join(frontendDist, 'index.html'), 'utf8')
          // Google Search Console verification tag, from Admin > SEO (inserted server-side so crawlers see it)
          const { rows } = await local.query('SELECT google_search_console FROM seo_settings LIMIT 1').catch(() => ({ rows: [] as any[] }))
          const code = String(rows[0]?.google_search_console || '').trim()
          if (/^[A-Za-z0-9_-]{8,128}$/.test(code) && html.includes('</head>')) {
            html = html.replace('</head>', `<meta name="google-site-verification" content="${code}" />\n</head>`)
          }
          res.set('Content-Type', 'text/html; charset=utf-8')
          res.set('Cache-Control', 'no-cache')
          return res.send(html)
        } catch (e) {
          return next(e)
        }
      }
      next()
    })
  }
}

// Unknown API routes -> 404 JSON (previously these requests hung with no response)
app.use('/api', (req: express.Request, res: express.Response) => {
  res.status(404).json({ error: 'Not found' })
})

// Error handler (catches multer errors and other uncaught exceptions)
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' })
  }
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'Origin not allowed' })
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File too large' })
  }
  if (err.code === 'LIMIT_UNEXPECTED_FILE' || err.name === 'MulterError') {
    return res.status(400).json({ error: err.message })
  }
  console.error(err.stack || err)
  res.status(500).json({ error: 'Internal server error' })
})

// Start
const PORT = process.env.PORT || 4000
app.listen(PORT, async () => {
  // Initialize license check
  try {
    await initializeLicenseCheck();
  } catch (error) {
    console.error('⚠️ License check failed:', error);
  }
  
  console.log(`Chennai Daily Fresh server running on http://localhost:${PORT}`)
  console.log(`Images served from: ${path.join(__dirname, '../uploads')}`)

  // ── CRITICAL TABLES — create inline in case migrations failed ────────────
  const CRITICAL_SQL = [
    // legal_pages was created without meta_description on the live DB (CREATE TABLE IF NOT EXISTS never adds columns)
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS title VARCHAR(200) NOT NULL DEFAULT ''`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS slug VARCHAR(100)`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS content TEXT DEFAULT ''`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS meta_description TEXT DEFAULT ''`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS is_published BOOLEAN DEFAULT true`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW()`,
    `ALTER TABLE legal_pages ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW()`,
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS pos_key VARCHAR(1)`,
    `CREATE UNIQUE INDEX IF NOT EXISTS categories_pos_key_uq ON categories(pos_key)`,
    `CREATE TABLE IF NOT EXISTS promo_codes (id BIGSERIAL PRIMARY KEY, code VARCHAR(50) UNIQUE NOT NULL, discount_type VARCHAR(20) DEFAULT 'percentage', discount_value NUMERIC(10,2) NOT NULL DEFAULT 0, min_order_amount NUMERIC(10,2) DEFAULT 0, max_uses INTEGER, used_count INTEGER DEFAULT 0, max_uses_per_user INTEGER DEFAULT 0, is_active BOOLEAN DEFAULT true, valid_from TIMESTAMPTZ DEFAULT NOW(), valid_until TIMESTAMPTZ, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS order_promo_usage (id BIGSERIAL PRIMARY KEY, user_id BIGINT REFERENCES users(id) ON DELETE CASCADE, promo_code VARCHAR(50) NOT NULL, order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE, used_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS promotional_banners (id BIGSERIAL PRIMARY KEY, title VARCHAR(200) NOT NULL, subtitle TEXT DEFAULT '', button_text VARCHAR(100) DEFAULT 'Shop Now', link_url TEXT DEFAULT '', background_color VARCHAR(20) DEFAULT '#2e7d32', image VARCHAR(300), is_active BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS offer_strip_banners (id BIGSERIAL PRIMARY KEY, title VARCHAR(200) DEFAULT '', subtitle TEXT DEFAULT '', link_url TEXT DEFAULT '', image VARCHAR(300), is_active BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT NOW())`,
    // Seed sample promotional banners (Vegetables & Fruits)
    `INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, is_active) SELECT 'Fresh Vegetables & Fruits in 15 Mins!', 'Farm-fresh tomatoes, shallots, leafy greens, and seasonal fruits delivered fast.', 'Order Now →', '/categories', '#3B007A', false WHERE NOT EXISTS (SELECT 1 FROM promotional_banners LIMIT 1)`,
    `INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, is_active) SELECT 'Koyambedu Morning Harvest', 'Flat 20% OFF on Country Tomato & Sambar Shallots. Harvested at dawn.', 'Shop Vegetables →', '/search?q=Tomato', '#0C831F', false WHERE NOT EXISTS (SELECT 1 FROM promotional_banners LIMIT 1)`,
    `INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, is_active) SELECT '100% Carbide-Free Seasonal Fruits', 'Sweet Banganapalli mangoes, Yelakki bananas, apples & pomegranates.', 'Shop Fruits →', '/search?q=Banana', '#FF3269', false WHERE NOT EXISTS (SELECT 1 FROM promotional_banners LIMIT 1)`,
    `INSERT INTO promotional_banners (title, subtitle, button_text, link_url, background_color, is_active) SELECT 'Free 15-Min Delivery', 'Free express delivery on all vegetable & fruit orders above ₹299 (6am–10pm).', 'Order Now →', '/categories', '#4A0094', false WHERE NOT EXISTS (SELECT 1 FROM promotional_banners LIMIT 1)`,
    // Seed sample offer strip banners (inactive)
    `INSERT INTO offer_strip_banners (title, subtitle, link_url, is_active) SELECT 'Welcome Offer', 'Get 15% OFF on your first fresh produce order — Use code FRESH15', '/categories', false WHERE NOT EXISTS (SELECT 1 FROM offer_strip_banners LIMIT 1)`,
    `INSERT INTO offer_strip_banners (title, subtitle, link_url, is_active) SELECT 'Free Delivery', 'On all vegetable & fruit orders above ₹299 · 6am–10pm daily', '/categories', false WHERE NOT EXISTS (SELECT 1 FROM offer_strip_banners LIMIT 1)`,
    `INSERT INTO offer_strip_banners (title, subtitle, link_url, is_active) SELECT '100% Farm-Fresh', 'Triple-checked quality — morning harvest from Tamil Nadu farms', '/categories', false WHERE NOT EXISTS (SELECT 1 FROM offer_strip_banners LIMIT 1)`,
    // Seed sample testimonials (active — meat & egg customers)
    `CREATE TABLE IF NOT EXISTS testimonials (id BIGSERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, designation VARCHAR(100) DEFAULT '', message TEXT NOT NULL, rating INTEGER DEFAULT 5, photo VARCHAR(300), is_active BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `INSERT INTO testimonials (name, designation, message, rating, is_active) SELECT 'Sushmitha R.', 'Verified Customer', 'Super clean cuts and genuinely fresh mutton! Delivered right on time and neatly packed with zero odour.', 5, true WHERE NOT EXISTS (SELECT 1 FROM testimonials LIMIT 1)`,
    `INSERT INTO testimonials (name, designation, message, rating, is_active) SELECT 'Santhosh K.', 'Verified Customer', 'Their country chicken (Nattu Kozhi) tastes authentic and tender. Easily the most hygienic meat shop around.', 5, true WHERE NOT EXISTS (SELECT 1 FROM testimonials LIMIT 1)`,
    `INSERT INTO testimonials (name, designation, message, rating, is_active) SELECT 'Ramkumar M.', 'Verified Customer', 'Ordered Quail and Mutton curry cut for Sunday lunch — fresh quality, accurate weight, and super fast delivery.', 5, true WHERE NOT EXISTS (SELECT 1 FROM testimonials LIMIT 1)`,
    `INSERT INTO testimonials (name, designation, message, rating, is_active) SELECT 'Priya D.', 'Verified Customer', 'Love that we can get Mutton, Broiler, Duck, Rabbit, and fresh farm eggs all from one trusted hygienic shop.', 5, true WHERE NOT EXISTS (SELECT 1 FROM testimonials LIMIT 1)`,
    `CREATE TABLE IF NOT EXISTS collections (id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, slug VARCHAR(100) UNIQUE NOT NULL, subtitle VARCHAR(200) DEFAULT '', description TEXT DEFAULT '', color_from VARCHAR(30) DEFAULT 'from-rose-50', color_to VARCHAR(30) DEFAULT 'to-amber-50', border_color VARCHAR(30) DEFAULT 'border-rose-100', icon VARCHAR(10) DEFAULT '🥬', display_order INT DEFAULT 0, is_active BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS collection_products (id SERIAL PRIMARY KEY, collection_id INT NOT NULL REFERENCES collections(id) ON DELETE CASCADE, product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE, display_order INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW(), UNIQUE(collection_id, product_id))`,
    // Seed default vegetable & fruit collections if empty
    `INSERT INTO collections (name, slug, subtitle, icon, color_from, color_to, border_color, display_order, is_active) SELECT 'Daily Kitchen Essentials', 'daily-kitchen-essentials', 'Tomatoes, onions, potatoes & carrots', '🍅', 'from-rose-50', 'to-amber-50', 'border-rose-100', 1, true WHERE NOT EXISTS (SELECT 1 FROM collections LIMIT 1)`,
    `INSERT INTO collections (name, slug, subtitle, icon, color_from, color_to, border_color, display_order, is_active) SELECT 'Morning Leafy & Herbs', 'morning-leafy-herbs', 'Coriander, curry leaves, palak & mint', '🌿', 'from-emerald-50', 'to-green-50', 'border-emerald-100', 2, true WHERE NOT EXISTS (SELECT 1 FROM collections LIMIT 1)`,
    `INSERT INTO collections (name, slug, subtitle, icon, color_from, color_to, border_color, display_order, is_active) SELECT 'Seasonal Sweet Fruits', 'seasonal-sweet-fruits', 'Mangoes, bananas, apples & pomegranates', '🥭', 'from-amber-50', 'to-orange-50', 'border-amber-100', 3, true WHERE NOT EXISTS (SELECT 1 FROM collections LIMIT 1)`,
    `INSERT INTO collections (name, slug, subtitle, icon, color_from, color_to, border_color, display_order, is_active) SELECT 'Exotic & Salad Bar', 'exotic-salad-bar', 'Broccoli, bell peppers & avocados', '🥗', 'from-purple-50', 'to-fuchsia-50', 'border-purple-100', 4, true WHERE NOT EXISTS (SELECT 1 FROM collections LIMIT 1)`,
    `ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS payment_method VARCHAR(50) DEFAULT 'cash'`,
    `ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS discount NUMERIC(10,2) DEFAULT 0`,
    `ALTER TABLE billing_bills ADD COLUMN IF NOT EXISTS notes TEXT DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS subtotal NUMERIC(10,2) DEFAULT 0`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS promo_code VARCHAR(50) DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS promo_discount NUMERIC(10,2) DEFAULT 0`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS subscription_discount NUMERIC(10,2) DEFAULT 0`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS delivery_date DATE`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancel_reason TEXT DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_link TEXT DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS tracking_number VARCHAR(100) DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_proof TEXT DEFAULT ''`,
    `ALTER TABLE orders ADD COLUMN IF NOT EXISTS auto_cancel_at TIMESTAMPTZ`,
    `ALTER TABLE products ADD COLUMN IF NOT EXISTS sourced_from VARCHAR(200)`,
    `ALTER TABLE products ADD COLUMN IF NOT EXISTS total_sold BIGINT DEFAULT 0`,
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_tamil VARCHAR(200)`,
    `ALTER TABLE categories ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true`,
    // Package deals table
    `CREATE TABLE IF NOT EXISTS package_deals (id BIGSERIAL PRIMARY KEY, name VARCHAR(200) NOT NULL, description TEXT DEFAULT '', image TEXT, base_price NUMERIC(10,2) NOT NULL DEFAULT 0, discount_percentage NUMERIC(5,2) DEFAULT 0, min_weight_kg NUMERIC(10,2) DEFAULT 0, max_weight_kg NUMERIC(10,2), free_delivery BOOLEAN DEFAULT false, is_active BOOLEAN DEFAULT true, display_order INTEGER DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS package_deal_products (id BIGSERIAL PRIMARY KEY, package_id BIGINT NOT NULL REFERENCES package_deals(id) ON DELETE CASCADE, product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE, UNIQUE(package_id, product_id))`,
    `CREATE TABLE IF NOT EXISTS package_purchases (id BIGSERIAL PRIMARY KEY, customer_id BIGINT REFERENCES users(id) ON DELETE SET NULL, package_id BIGINT REFERENCES package_deals(id) ON DELETE SET NULL, status VARCHAR(50) DEFAULT 'pending', amount_paid NUMERIC(10,2) DEFAULT 0, purchase_date TIMESTAMPTZ DEFAULT NOW(), expiry_date TIMESTAMPTZ, times_used INTEGER DEFAULT 0, max_uses INTEGER, total_weight NUMERIC(6,2) DEFAULT 0, total_price NUMERIC(10,2) DEFAULT 0)`,
    // Seed 5 Vegetables & Fruits combo package deals if table is empty
    `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active) SELECT 'Daily Sambar & Curry Veggie Box', '500g Country Tomato + 500g Sambar Shallots + 500g Carrot + 500g Beans + Coriander & Curry Leaves — free 15-min delivery!', 199, 15, 2, 3, true, 1, true WHERE NOT EXISTS (SELECT 1 FROM package_deals LIMIT 1)`,
    `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active) SELECT 'Weekly Family Fruit Basket', '500g Yelakki Banana + 500g Shimla Apple + 500g Pomegranate + 1kg Banganapalli Mango — carbide-free & sweet!', 499, 12, 2.5, 3.5, true, 2, true WHERE NOT EXISTS (SELECT 1 FROM package_deals LIMIT 1)`,
    `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active) SELECT 'Exotic Salad & Green Box', '300g Broccoli + 300g Bell Peppers + 1 Hass Avocado + 250g Palak + 100g Mint — crisp morning harvest!', 329, 14, 1, 1.5, true, 3, true WHERE NOT EXISTS (SELECT 1 FROM package_deals LIMIT 1)`,
    `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active) SELECT 'Express Cut & Ready Prep Pack', '400g Sambar Cut Pack + 200g Coriander & Curry Leaves + 500g Ooty Carrot — ready for the pot!', 149, 12, 1, 1.5, true, 4, true WHERE NOT EXISTS (SELECT 1 FROM package_deals LIMIT 1)`,
    `INSERT INTO package_deals (name, description, base_price, discount_percentage, min_weight_kg, max_weight_kg, free_delivery, display_order, is_active) SELECT 'Organic Farm Harvest Box', '1kg Big Onion + 1kg Ooty Potato + 500g Beetroot + 500g Bitter Gourd + 6 Lemons + 1 Watermelon.', 299, 15, 3, 4.5, true, 5, true WHERE NOT EXISTS (SELECT 1 FROM package_deals LIMIT 1)`,
    // Support Chat, Sourcing, Delivery Settings & Referrals tables (prevents any 500s)
    `CREATE TABLE IF NOT EXISTS support_sessions (id SERIAL PRIMARY KEY, customer_id INT REFERENCES users(id) ON DELETE CASCADE, status VARCHAR(30) DEFAULT 'open', created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS support_chat_messages (id SERIAL PRIMARY KEY, session_id INT NOT NULL REFERENCES support_sessions(id) ON DELETE CASCADE, role VARCHAR(20) NOT NULL DEFAULT 'customer', message TEXT DEFAULT '', image_url TEXT, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS support_chat_settings (id SERIAL PRIMARY KEY, welcome_message TEXT, auto_replies JSONB DEFAULT '[]'::jsonb, auto_close_hours INT DEFAULT 24, updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `INSERT INTO support_chat_settings (welcome_message, auto_replies, auto_close_hours) SELECT 'Welcome to Chennai Daily Fresh Support! Ask about 15-min delivery, fresh vegetables & fruits, order tracking, or bulk orders.', '["What are your delivery hours?","Today''s Fresh Vegetables & Fruits","I need help with my order","Request Bulk / Custom Order"]'::jsonb, 24 WHERE NOT EXISTS (SELECT 1 FROM support_chat_settings LIMIT 1)`,
    `CREATE TABLE IF NOT EXISTS product_sourcing_requests (id SERIAL PRIMARY KEY, customer_id INT REFERENCES users(id) ON DELETE CASCADE, product_name VARCHAR(200) NOT NULL, quantity_kg NUMERIC(10,2) DEFAULT 1, delivery_days INT DEFAULT 1, description TEXT DEFAULT '', status VARCHAR(30) DEFAULT 'pending', admin_notes TEXT DEFAULT '', estimated_price NUMERIC(10,2), created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS abandoned_carts (id SERIAL PRIMARY KEY, user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE, cart_data JSONB DEFAULT '[]'::jsonb, total_value NUMERIC(10,2) DEFAULT 0, last_updated TIMESTAMPTZ DEFAULT NOW(), reminder_sent BOOLEAN DEFAULT false)`,
    `CREATE TABLE IF NOT EXISTS delivery_settings (id SERIAL PRIMARY KEY, delivery_days TEXT DEFAULT '0,1,2,3,4,5,6', delivery_time_start VARCHAR(20) DEFAULT '06:00', delivery_time_end VARCHAR(20) DEFAULT '22:00', cutoff_time VARCHAR(20) DEFAULT '21:30', cutoff_message TEXT DEFAULT 'Order before 9:30 PM for same-day 15-min fresh produce delivery', holiday_dates TEXT DEFAULT '', store_area_name VARCHAR(200) DEFAULT 'Chennai Main Hub', store_lat NUMERIC(10,7) DEFAULT 13.0827, store_lng NUMERIC(10,7) DEFAULT 80.2707, max_delivery_km NUMERIC(6,2) DEFAULT 10, out_of_range_message TEXT DEFAULT 'Sorry, 15-min fresh produce delivery is currently available only within 10 km of our Chennai hub.', service_zones JSONB DEFAULT '[]'::jsonb, delivery_charge NUMERIC(10,2) DEFAULT 25, free_delivery_above NUMERIC(10,2) DEFAULT 299, is_active BOOLEAN DEFAULT true, updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS delivery_time_start VARCHAR(20) DEFAULT '07:00'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS delivery_time_end VARCHAR(20) DEFAULT '20:00'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS cutoff_time VARCHAR(20) DEFAULT '19:30'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS cutoff_message TEXT DEFAULT 'Order before 7:30 PM for same-day fresh meat delivery'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS holiday_dates TEXT DEFAULT ''`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_area_name VARCHAR(200) DEFAULT 'Chennai Main Shop'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lat NUMERIC(10,7) DEFAULT 13.0827`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS store_lng NUMERIC(10,7) DEFAULT 80.2707`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS max_delivery_km NUMERIC(6,2) DEFAULT 10`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS out_of_range_message TEXT DEFAULT 'Sorry, fresh meat delivery is currently available only within 10 km of our shop.'`,
    `ALTER TABLE delivery_settings ADD COLUMN IF NOT EXISTS service_zones JSONB DEFAULT '[]'::jsonb`,
    `ALTER TABLE delivery_settings ALTER COLUMN delivery_days TYPE TEXT USING delivery_days::text`,
    `UPDATE delivery_settings SET delivery_days='0,1,2,3,4,5,6', max_delivery_km=10, out_of_range_message='Sorry, fresh meat delivery is currently available only within 10 km of our shop.' WHERE delivery_days LIKE '[%' OR max_delivery_km = 5`,
    `UPDATE products SET base_price_value = base_price_value * 2, offer_price_value = CASE WHEN offer_price_value IS NOT NULL THEN offer_price_value * 2 ELSE NULL END, display_price = COALESCE(offer_price_value * 2, base_price_value * 2), base_price_unit = 'kg' WHERE base_price_unit = 'g' AND display_unit = 'g' AND display_quantity = 500`,
    `UPDATE products SET base_price_unit = 'pack' WHERE base_price_unit IN ('g', 'pcs') AND display_unit IN ('pcs', 'pack')`,
    `UPDATE skus s SET unit = p.base_price_unit, price = p.base_price_value, offer_price = p.offer_price_value FROM products p WHERE s.product_id = p.id AND s.unit = 'g'`,
    `INSERT INTO delivery_settings (delivery_days, delivery_time_start, delivery_time_end, cutoff_time, store_area_name, store_lat, store_lng, max_delivery_km, out_of_range_message) SELECT '0,1,2,3,4,5,6', '07:00', '20:00', '19:30', 'Chennai Main Shop', 13.0827, 80.2707, 10, 'Sorry, fresh meat delivery is currently available only within 10 km of our shop.' WHERE NOT EXISTS (SELECT 1 FROM delivery_settings LIMIT 1)`,
    `CREATE TABLE IF NOT EXISTS referrals (id SERIAL PRIMARY KEY, user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE, code VARCHAR(50) UNIQUE NOT NULL, times_used INT DEFAULT 0, total_earned NUMERIC(10,2) DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS referral_codes (id SERIAL PRIMARY KEY, user_id INT UNIQUE REFERENCES users(id) ON DELETE CASCADE, code VARCHAR(50) UNIQUE NOT NULL, times_used INT DEFAULT 0, points_earned INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS referral_uses (id SERIAL PRIMARY KEY, referral_id INT REFERENCES referrals(id) ON DELETE CASCADE, referred_user_id INT REFERENCES users(id) ON DELETE SET NULL, order_id INT REFERENCES orders(id) ON DELETE SET NULL, reward_amount NUMERIC(10,2) DEFAULT 100, rewarded BOOLEAN DEFAULT false, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `ALTER TABLE referral_uses ADD COLUMN IF NOT EXISTS rewarded BOOLEAN DEFAULT false`,
    `CREATE TABLE IF NOT EXISTS loyalty_points (id SERIAL PRIMARY KEY, user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE, points INT NOT NULL DEFAULT 0, type VARCHAR(30) DEFAULT 'earned', reason VARCHAR(100) DEFAULT '', reference VARCHAR(100) DEFAULT '', description TEXT DEFAULT '', order_id INT REFERENCES orders(id) ON DELETE SET NULL, created_at TIMESTAMPTZ DEFAULT NOW())`,
    `ALTER TABLE loyalty_points ADD COLUMN IF NOT EXISTS reason VARCHAR(100) DEFAULT ''`,
    `ALTER TABLE loyalty_points ADD COLUMN IF NOT EXISTS reference VARCHAR(100) DEFAULT ''`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS loyalty_points_balance INT DEFAULT 0`,
    `ALTER TABLE promotional_banners ADD COLUMN IF NOT EXISTS eyebrow VARCHAR(150) DEFAULT ''`,
    `ALTER TABLE promotional_banners ADD COLUMN IF NOT EXISTS highlight VARCHAR(150) DEFAULT ''`,
    `CREATE TABLE IF NOT EXISTS milk_subscription_plans (id SERIAL PRIMARY KEY, name VARCHAR(150) NOT NULL, description TEXT DEFAULT '', image_url TEXT DEFAULT '', base_price_per_day NUMERIC(10,2) NOT NULL DEFAULT 0, monthly_price NUMERIC(10,2) NOT NULL DEFAULT 0, discount_percentage INT DEFAULT 0, duration_months INT DEFAULT 1, quantity_options JSONB DEFAULT '[500, 1000, 2000]'::jsonb, frequency_options JSONB DEFAULT '["weekly","biweekly","sunday","custom"]'::jsonb, delivery_times JSONB DEFAULT '["morning","evening"]'::jsonb, is_active BOOLEAN DEFAULT true, display_order INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS milk_subscriptions (id SERIAL PRIMARY KEY, customer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE, product_id INT REFERENCES products(id) ON DELETE SET NULL, plan_id INT REFERENCES milk_subscription_plans(id) ON DELETE SET NULL, quantity_ml INT NOT NULL DEFAULT 500, frequency VARCHAR(20) NOT NULL DEFAULT 'weekly', custom_days JSONB DEFAULT '[]'::jsonb, delivery_address TEXT NOT NULL DEFAULT '', delivery_time VARCHAR(20) DEFAULT 'morning', start_date DATE NOT NULL DEFAULT CURRENT_DATE, end_date DATE, status VARCHAR(20) DEFAULT 'active', pause_from DATE, pause_until DATE, price_per_unit NUMERIC(10,2) NOT NULL DEFAULT 0, monthly_amount NUMERIC(10,2) DEFAULT 0, payment_proof TEXT DEFAULT '', notes TEXT DEFAULT '', created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS milk_delivery_log (id SERIAL PRIMARY KEY, subscription_id INT NOT NULL REFERENCES milk_subscriptions(id) ON DELETE CASCADE, customer_id INT NOT NULL REFERENCES users(id), delivery_date DATE NOT NULL, status VARCHAR(20) DEFAULT 'delivered', quantity_ml INT NOT NULL DEFAULT 500, amount NUMERIC(10,2) DEFAULT 0, delivered_by VARCHAR(100) DEFAULT '', notes TEXT DEFAULT '', created_at TIMESTAMPTZ DEFAULT NOW())`,
    `CREATE TABLE IF NOT EXISTS community_posts (id SERIAL PRIMARY KEY, author_name VARCHAR(150) NOT NULL, author_email VARCHAR(200), author_phone VARCHAR(30), type VARCHAR(30) DEFAULT 'tip', title VARCHAR(255) NOT NULL, content TEXT NOT NULL, images TEXT[] DEFAULT '{}', tags TEXT[] DEFAULT '{}', status VARCHAR(20) DEFAULT 'PENDING', is_pinned BOOLEAN DEFAULT false, likes INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW())`,
  ]
  for (const sql of CRITICAL_SQL) {
    try { await local.query(sql) } catch {}
  }
  console.log('[Startup] Critical tables/columns ensured ✓')
  await backfillPosCodes().catch((e: any) => console.warn('[POS codes] backfill failed:', e.message))
  // Load live template SIDs from Twilio (runs async, non-blocking)
  loadTemplateSIDs().catch(() => {})
  startSyncJob()

  // Auto-run schema + migrations on startup (idempotent — uses IF NOT EXISTS)
  try {
    const fs = await import('fs')

    // Run schema.sql first — statement by statement
    const schemaFile = path.join(__dirname, '../schema.sql')
    if (fs.existsSync(schemaFile)) {
      try {
        const schemaSql = fs.readFileSync(schemaFile, 'utf8')
        const stmts = schemaSql.split(';').map((s: string) => s.trim()).filter((s: string) => s.replace(/--[^\n]*/g, '').trim().length > 0)
        for (const stmt of stmts) {
          try { await local.query(stmt) } catch (e: any) {
            if (!e.message.includes('already exists') && !e.message.includes('duplicate')) {
              console.warn('[Schema] stmt failed:', e.message.substring(0, 80))
            }
          }
        }
        console.log('[Schema] Base schema applied ✓')
      } catch (e: any) {
        console.warn('[Schema] Error:', e.message)
      }
    }

    // Run migration files — execute each statement separately so one failure doesn't skip the rest
    const migrationsDir = path.join(__dirname, '../migrations')
    if (fs.existsSync(migrationsDir)) {
      const files = fs.readdirSync(migrationsDir).filter((f: string) => f.endsWith('.sql')).sort()
      for (const file of files) {
        try {
          const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8')
          // Split into individual statements and run each one
          const statements = splitSqlStatements(sql)
          let ok = 0, skipped = 0
          for (const stmt of statements) {
            try {
              await local.query(stmt)
              ok++
            } catch (e: any) {
              // Ignore "already exists" and "duplicate" — these are expected on re-run
              if (!e.message.includes('already exists') && !e.message.includes('duplicate') && !e.message.includes('already exists')) {
                console.warn(`[Migration] ${file} statement failed:`, e.message.substring(0, 100))
              }
              skipped++
            }
          }
          console.log(`[Migration] ${file} ✓ (${ok} ok, ${skipped} skipped)`)
        } catch (e: any) {
          console.warn(`[Migration] ${file} error:`, e.message)
        }
      }
    }

    // Seed data if DB is empty (first boot)
    const { rows: [{ count }] } = await local.query('SELECT COUNT(*) FROM products')
    if (parseInt(count) === 0) {
      const seedFile = path.join(__dirname, '../seed-data.sql')
      if (fs.existsSync(seedFile)) {
        console.log('[Seed] Local DB empty — loading seed data...')
        const seedSql = fs.readFileSync(seedFile, 'utf8')
        await local.exec(seedSql)
        console.log('[Seed] Data loaded ✓')
      }
    }
  } catch (e: any) { console.warn('[Startup] DB setup error:', e.message) }

  // ── Cron Jobs ─────────────────────────────────────────────────────────────
  // Auto-cancel unpaid UPI orders every 15 minutes
  setInterval(async () => {
    try {
      const { rows: expired } = await local.query(`
        SELECT id, order_number, user_id FROM orders
        WHERE payment_method='upi'
          AND payment_status='pending'
          AND status='pending'
          AND auto_cancel_at IS NOT NULL
          AND auto_cancel_at < NOW()
        LIMIT 20
      `)
      for (const order of expired) {
        // Restore stock
        const { rows: items } = await local.query(
          'SELECT quantity, sku_id, product_id FROM order_items WHERE order_id=$1', [order.id]
        )
        for (const item of items) {
          await local.query('UPDATE skus SET stock_units = stock_units + $1 WHERE id=$2', [item.quantity, item.sku_id]).catch(() => {})
          await local.query('UPDATE products SET stock_kg = stock_kg + $1 WHERE id=$2', [item.quantity, item.product_id]).catch(() => {})
        }
        await local.query(
          `UPDATE orders SET status='cancelled', payment_status='failed', cancel_reason='Payment not received within 2 hours', cancelled_at=NOW(), updated_at=NOW() WHERE id=$1`,
          [order.id]
        )
        console.log(`[AutoCancel] Order #${order.order_number} cancelled — payment timeout`)
      }
      if (expired.length > 0) console.log(`[AutoCancel] Cancelled ${expired.length} unpaid orders`)
    } catch (e: any) { console.warn('[AutoCancel] Error:', e.message) }
  }, 15 * 60 * 1000)  // every 15 minutes

  // Low stock check every 6 hours — alert admin for any product below 3kg
  setInterval(async () => {
    try {
      const { rows: lowStock } = await local.query(`
        SELECT id, name, stock_kg FROM products
        WHERE is_active=true AND stock_kg < 3 AND stock_kg >= 0
        ORDER BY stock_kg ASC LIMIT 10
      `)
      if (!lowStock.length) return

      // Build alert message
      const lines = lowStock.map((p: any) => `• ${p.name}: ${p.stock_kg}kg`).join('\n')
      const { rows: siteRows } = await local.query('SELECT email, whatsapp FROM site_settings LIMIT 1').catch(() => ({ rows: [] }))

      // Email
      const { rows: cfg } = await local.query('SELECT * FROM email_config LIMIT 1').catch(() => ({ rows: [] }))
      if (cfg[0]?.email_host_user && cfg[0]?.email_host_password && siteRows[0]?.email) {
        try {
          const nodemailer = require('nodemailer')
          const t = nodemailer.createTransport({ host: cfg[0].email_host, port: cfg[0].email_port, secure: false, auth: { user: cfg[0].email_host_user, pass: cfg[0].email_host_password } })
          await t.sendMail({ from: `"Chennai Daily Fresh Admin" <${cfg[0].email_host_user}>`, to: siteRows[0].email, subject: `⚠️ ${lowStock.length} Products Low Stock`, html: `<p>These products are running low:</p><pre>${lines}</pre><a href="https://chennaifresh.in/admin/stock">View Stock →</a>` })
        } catch {}
      }
    } catch (e: any) { console.warn('[LowStock] Check failed:', e.message) }
  }, 6 * 60 * 60 * 1000)  // every 6 hours

  console.log('[Cron] Auto-cancel and low-stock jobs started ✓')

  // ── Backup Scheduler ──────────────────────────────────────────────────────
  startBackupScheduler()

  // ── Abandoned cart recovery — check every hour ─────────────────────────────
  setInterval(async () => {
    try {
      // Find carts not reminded in 24 hours with items
      const { rows: carts } = await local.query(`
        SELECT ac.*, u.phone, u.email, u.first_name, u.username
        FROM abandoned_carts ac
        JOIN users u ON u.id = ac.user_id
        WHERE ac.reminder_sent = false
          AND ac.last_updated < NOW() - INTERVAL '24 hours'
          AND ac.cart_data != '[]'::jsonb
          AND ac.total_value > 0
        LIMIT 20
      `).catch(() => ({ rows: [] }))

      for (const cart of carts) {
        // Send WhatsApp reminder if phone available
        if (cart.phone && process.env.TWILIO_ACCOUNT_SID) {
          try {
            const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
            const name = cart.first_name || cart.username || 'there'
            const phone = cart.phone.startsWith('+') ? cart.phone : `+91${cart.phone.replace(/\D/g,'').slice(-10)}`
            await twilio.messages.create({
              from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+918825503279'}`,
              to: `whatsapp:${phone}`,
              body: `Hi ${name}! 🛒 You left items worth ₹${cart.total_value} in your Chennai Daily Fresh cart.\n\nComplete your order before they run out! 🌿\n\nShop: https://chennaifresh.in/cart`
            })
          } catch {}
        }
        // Mark as reminded
        await local.query('UPDATE abandoned_carts SET reminder_sent=true WHERE id=$1', [cart.id]).catch(() => {})
      }
      if (carts.length) console.log(`[AbandonedCart] Sent ${carts.length} reminders`)
    } catch (e: any) { console.warn('[AbandonedCart] Error:', e.message) }
  }, 60 * 60 * 1000)  // every hour

  // ── Restock notification trigger — check every 30 min ─────────────────────
  setInterval(async () => {
    try {
      // Find products that were restocked (stock_kg > 0) with pending notifications
      const { rows: restocked } = await local.query(`
        SELECT DISTINCT rn.product_id, p.name AS product_name
        FROM restock_notifications rn
        JOIN products p ON p.id = rn.product_id
        WHERE rn.notified = false AND p.stock_kg > 0
        LIMIT 10
      `).catch(() => ({ rows: [] }))

      for (const item of restocked) {
        // Get all users waiting for this product
        const { rows: waiting } = await local.query(
          'SELECT * FROM restock_notifications WHERE product_id=$1 AND notified=false',
          [item.product_id]
        ).catch(() => ({ rows: [] }))

        for (const req of waiting) {
          // WhatsApp notification
          if (req.phone && process.env.TWILIO_ACCOUNT_SID) {
            try {
              const twilio = require('twilio')(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
              const phone = req.phone.startsWith('+') ? req.phone : `+91${req.phone.replace(/\D/g,'').slice(-10)}`
              await twilio.messages.create({
                from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+918825503279'}`,
                to: `whatsapp:${phone}`,
                body: `✅ Good news! ${item.product_name} is back in stock at Chennai Daily Fresh!\n\nShop now before it runs out: https://chennaifresh.in`
              })
            } catch {}
          }
          await local.query('UPDATE restock_notifications SET notified=true WHERE id=$1', [req.id]).catch(() => {})
        }
        if (waiting.length) console.log(`[Restock] Notified ${waiting.length} users about ${item.product_name}`)
      }
    } catch (e: any) { console.warn('[Restock] Error:', e.message) }
  }, 30 * 60 * 1000)  // every 30 min
})
