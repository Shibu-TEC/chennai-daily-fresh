-- ─────────────────────────────────────────────────────────────────────────────
-- Migration 015: E-commerce essentials — fix remaining gaps
-- ─────────────────────────────────────────────────────────────────────────────

-- ── 1. categories — add missing columns ──────────────────────────────────────
ALTER TABLE categories ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT true;

-- ── 2. products — add offer_unit column used by CSV import ───────────────────
ALTER TABLE products ADD COLUMN IF NOT EXISTS offer_unit VARCHAR(20) DEFAULT 'kg';

-- ── 3. legal_pages — seed essential ecommerce legal pages if empty ────────────
INSERT INTO legal_pages (title, slug, content, meta_description, is_published) VALUES
(
  'Privacy Policy', 'privacy-policy',
  '<h2>Privacy Policy</h2>
<p>Last updated: ' || TO_CHAR(NOW(), 'DD Month YYYY') || '</p>
<p>Thavaram Organics ("we", "us", or "our") is committed to protecting your privacy. This policy explains how we collect and use your information.</p>
<h3>Information We Collect</h3>
<ul>
  <li>Name, email, phone number when you register or place an order</li>
  <li>Delivery address for order fulfillment</li>
  <li>Payment information (we do not store full card numbers)</li>
  <li>Order history and preferences</li>
</ul>
<h3>How We Use Your Information</h3>
<ul>
  <li>To process and deliver your orders</li>
  <li>To send order confirmations and delivery updates</li>
  <li>To improve our services and products</li>
  <li>To contact you about offers (you can opt out anytime)</li>
</ul>
<h3>Data Security</h3>
<p>We use industry-standard encryption to protect your data. We never sell your personal information to third parties.</p>
<h3>Contact</h3>
<p>For privacy concerns, email us at support@thavaram.in or call our helpline.</p>',
  'Learn how Thavaram Organics collects and uses your personal information.',
  true
),
(
  'Terms of Service', 'terms-of-service',
  '<h2>Terms of Service</h2>
<p>Last updated: ' || TO_CHAR(NOW(), 'DD Month YYYY') || '</p>
<p>By using Thavaram Organics, you agree to these terms.</p>
<h3>Orders & Delivery</h3>
<ul>
  <li>Orders are subject to product availability</li>
  <li>Delivery days are Tuesday and Friday (6 AM – 9 AM)</li>
  <li>Orders placed after 8 PM will be scheduled for the next delivery slot</li>
  <li>Free delivery on orders above ₹500</li>
</ul>
<h3>Payments</h3>
<ul>
  <li>We accept Cash on Delivery (COD) and UPI payments</li>
  <li>UPI payments must be confirmed with a screenshot upload</li>
  <li>Orders are confirmed only after payment verification</li>
</ul>
<h3>Returns & Cancellations</h3>
<ul>
  <li>Orders can be cancelled before they are shipped</li>
  <li>For quality issues, contact us within 24 hours of delivery</li>
  <li>Refunds are processed within 5–7 business days</li>
</ul>
<h3>Contact</h3>
<p>Email: support@thavaram.in</p>',
  'Terms and conditions for using Thavaram Organics services.',
  true
),
(
  'Refund Policy', 'refund-policy',
  '<h2>Refund & Return Policy</h2>
<p>We want you to be completely satisfied with your purchase.</p>
<h3>Eligible for Refund</h3>
<ul>
  <li>Damaged or spoiled products on delivery</li>
  <li>Wrong items delivered</li>
  <li>Orders cancelled before dispatch</li>
</ul>
<h3>How to Request a Refund</h3>
<ol>
  <li>Contact us within 24 hours of delivery</li>
  <li>Provide your order number and a photo of the issue</li>
  <li>Our team will review and respond within 24 hours</li>
</ol>
<h3>Refund Timeline</h3>
<ul>
  <li>UPI payments: 3–5 business days</li>
  <li>COD: Store credit or bank transfer within 5–7 business days</li>
</ul>
<h3>Contact</h3>
<p>WhatsApp or call us for fastest resolution.</p>',
  'Thavaram Organics refund and return policy for fresh produce orders.',
  true
),
(
  'Shipping Policy', 'shipping-policy',
  '<h2>Shipping & Delivery Policy</h2>
<h3>Delivery Days</h3>
<p>We deliver on <strong>Tuesday and Friday</strong>, between <strong>6:00 AM and 9:00 AM</strong>.</p>
<h3>Order Cutoff</h3>
<p>Place your order before <strong>8:00 PM</strong> to receive it on the next delivery day.</p>
<h3>Delivery Charges</h3>
<ul>
  <li>Free delivery on orders above ₹500</li>
  <li>₹40 delivery charge on orders below ₹500</li>
</ul>
<h3>Delivery Area</h3>
<p>We currently deliver within our designated service area. Enter your address at checkout to confirm availability.</p>
<h3>Fresh Guarantee</h3>
<p>All products are sourced fresh and packed on delivery day. Temperature-sensitive items are handled with care.</p>',
  'Thavaram Organics shipping and delivery information.',
  true
)
ON CONFLICT (slug) DO NOTHING;

-- ── 4. security_alerts — add resolve endpoint support (is_resolved column) ───
ALTER TABLE security_alerts ADD COLUMN IF NOT EXISTS resolved_at TIMESTAMPTZ;

-- ── 5. admin_access_logs — add user_id column for better tracking ─────────────
ALTER TABLE admin_access_logs ADD COLUMN IF NOT EXISTS user_id BIGINT REFERENCES users(id) ON DELETE SET NULL;

-- ── 6. site_settings — add whatsapp_checkout_enabled if missing ──────────────
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS whatsapp_checkout_enabled BOOLEAN DEFAULT true;

-- ── 7. payment_settings — add upi_name, payment_qr_code if missing ───────────
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS upi_name       VARCHAR(100) DEFAULT '';
ALTER TABLE payment_settings ADD COLUMN IF NOT EXISTS payment_qr_code TEXT DEFAULT '';
