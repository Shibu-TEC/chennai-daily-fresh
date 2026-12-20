/**
 * License Validation for The Village Fresh Meat
 * 
 * Validates the license key on startup (offline check via HMAC signature)
 * and periodically checks revocation with the Buildinblocz license server.
 * 
 * Key format: TH-XXXX-XXXX-XXXX-XXXX (simple key, checked against central server)
 * OR: BVL-<base64payload>.<signature> (signed payload with expiry)
 * 
 * In development mode (NODE_ENV=development), license check is skipped.
 */

import crypto from 'crypto'

// Shared HMAC secret — must match the Buildinblocz license server
const LICENSE_SECRET = 'VidaiLabs-LicenseSign-2026-x8K9mPqR4wZ3nJ7v'

interface LicensePayload {
  labName: string
  labId: string
  expiresAt: string
  plan: string
  issuedAt: string
}

/**
 * Verify a signed license key offline (signature + expiry check)
 */
export function verifyLicense(key: string): { valid: boolean; error?: string; payload?: LicensePayload } {
  if (!key || typeof key !== 'string') {
    return { valid: false, error: 'LICENSE_KEY not set' }
  }

  // Accept legacy format: TH-XXXX-XXXX-XXXX-XXXX or BVL-XXXX-XXXX-XXXX-XXXX
  const legacyPattern = /^(TH|BVL|BB)-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/
  if (legacyPattern.test(key)) {
    // Legacy keys are validated by the central server only — pass here
    return { valid: true, payload: { labName: 'The Village Fresh Meat', labId: 'thevillagefreshmeat-legacy', expiresAt: '2099-12-31', plan: 'standard', issuedAt: '2025-01-01' } }
  }

  // Try signed BVL- format
  const stripped = key.startsWith('BVL-') ? key.slice(4) : key
  const dotIndex = stripped.lastIndexOf('.')
  if (dotIndex === -1) {
    return { valid: false, error: 'Invalid license format' }
  }

  const payloadB64 = stripped.slice(0, dotIndex)
  const signature = stripped.slice(dotIndex + 1)

  const expectedSig = crypto
    .createHmac('sha256', LICENSE_SECRET)
    .update(payloadB64)
    .digest('hex')
    .slice(0, 16)

  if (signature !== expectedSig) {
    return { valid: false, error: 'Invalid license signature — contact Buildinblocz support' }
  }

  let payload: LicensePayload
  try {
    payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'))
  } catch {
    return { valid: false, error: 'Corrupted license data' }
  }

  // Check expiry
  if (payload.expiresAt) {
    const expiry = new Date(payload.expiresAt + 'T23:59:59Z')
    if (expiry < new Date()) {
      return { valid: false, error: `License expired on ${payload.expiresAt} — contact Buildinblocz to renew` }
    }
  }

  return { valid: true, payload }
}

/**
 * Validate the license key on server startup.
 * Skips in development mode.
 */
export function validateLicenseKey(): boolean {
  const key = process.env.LICENSE_KEY

  // In dev mode, skip license check
  if (process.env.NODE_ENV === 'development') return true

  if (!key) {
    console.error('⚠️  LICENSE_KEY not set — running in trial mode')
    return true // Allow running without license in non-production (grace period)
  }

  const result = verifyLicense(key)
  if (!result.valid) {
    console.error(`❌ LICENSE ERROR: ${result.error}`)
    return false
  }

  console.log(`✅ License valid: ${result.payload?.labName || 'The Village Fresh Meat'} (${result.payload?.plan || 'standard'})`)
  startRevocationChecker(key)
  return true
}

/**
 * Background revocation check (non-blocking, fails gracefully)
 */
async function checkRevocation(key: string): Promise<void> {
  const REVOCATION_URL = process.env.LICENSE_SERVER_URL || 'https://buildinblocz.com/api/licenses/validate'
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 10000)

    const healthReport = {
      timestamp: new Date().toISOString(),
      appVersion: process.env.APP_VERSION || '1.0.0',
      dbStatus: 'ok',
      uptimeSeconds: Math.floor(process.uptime()),
    }

    const res = await fetch(REVOCATION_URL, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        licenseKey: key,
        healthReport,
        appVersion: process.env.APP_VERSION || '1.0.0',
      }),
    })
    clearTimeout(timeout)

    if (res.ok) {
      const data: any = await res.json()
      if (data.status === 'revoked') {
        console.error('❌ License has been revoked. Contact Buildinblocz support.')
        process.exit(1)
      }
      if (data.status === 'expired') {
        console.error('❌ License has expired. Contact Buildinblocz support to renew.')
        process.exit(1)
      }
      if (data.status === 'active' || data.status === 'expiring') {
        console.log(`✅ License validated: ${data.status}${data.daysRemaining ? ` (${data.daysRemaining} days left)` : ''}`)
      }
    }
  } catch {
    console.log('ℹ️  License server unreachable — continuing in offline mode')
  }
}

/**
 * Start periodic revocation check (every 24 hours)
 */
export function startRevocationChecker(key: string): void {
  setTimeout(() => checkRevocation(key), 30000)
  setInterval(() => checkRevocation(key), 24 * 60 * 60 * 1000)
}
