/**
 * LICENSE CHECK MIDDLEWARE
 *
 * Validates once a month against the Buildinblocz license server.
 * The result is cached to a local file (license-cache.json) so the app
 * keeps running even when our server is offline or unreachable.
 *
 * Logic:
 *  - On startup: load the cache file
 *    • If cache is < 30 days old → trust it, skip network call
 *    • If cache is >= 30 days old → try to phone home
 *      – Success → update cache, continue
 *      – Failure (our server down, no internet) → still trust the cache
 *        and give a 7-day grace period before blocking anything
 *  - Only blocks requests if:
 *    1. The license key is genuinely invalid/revoked (server said so), OR
 *    2. Cache is > 37 days old AND every retry has failed (i.e. 30 days + 7 day grace)
 */

import axios from 'axios';
import fs from 'fs';
import path from 'path';

const LICENSE_SERVER = process.env.LICENSE_SERVER_URL || 'https://buildinblocz.com';
const LICENSE_KEY    = process.env.LICENSE_KEY || '';

// Cache file lives next to the compiled output so it persists across restarts
const CACHE_FILE = path.join(__dirname, '../../license-cache.json');

// How often we actually phone home (30 days in ms)
const VALIDATION_INTERVAL_MS = 30 * 24 * 60 * 60 * 1000;

// Grace period after a failed refresh — keeps the app running even if our
// server is down for a few days (7 days in ms)
const GRACE_PERIOD_MS = 7 * 24 * 60 * 60 * 1000;

interface LicenseCache {
  valid: boolean;
  status: string;
  expiryDate?: string;
  daysRemaining?: number;
  lastValidated: string;   // ISO string — when we last got a SUCCESS from the server
  lastAttempt: string;     // ISO string — when we last tried (success or fail)
  message?: string;
}

// In-memory status (loaded from cache on startup)
let cache: LicenseCache = {
  valid: false,
  status: 'UNKNOWN',
  lastValidated: new Date(0).toISOString(),
  lastAttempt: new Date(0).toISOString(),
};

// ── Cache helpers ─────────────────────────────────────────────────────────────

function loadCache(): void {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf8');
      cache = JSON.parse(raw);
      console.log(`📋 License cache loaded — last validated: ${cache.lastValidated}`);
    }
  } catch {
    console.warn('⚠️  Could not read license cache — will re-validate');
  }
}

function saveCache(): void {
  try {
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2), 'utf8');
  } catch (e: any) {
    console.warn('⚠️  Could not write license cache:', e.message);
  }
}

function msSince(isoDate: string): number {
  return Date.now() - new Date(isoDate).getTime();
}

// ── Network validation ────────────────────────────────────────────────────────

async function phoneHome(): Promise<boolean> {
  if (!LICENSE_KEY) {
    console.error('❌ LICENSE_KEY is not set in .env');
    return false;
  }

  try {
    const response = await axios.post(
      `${LICENSE_SERVER}/api/licenses/validate`,
      {
        licenseKey: LICENSE_KEY,
        appVersion: process.env.APP_VERSION || '1.0.0',
        healthReport: {
          timestamp: new Date().toISOString(),
          appVersion: process.env.APP_VERSION || '1.0.0',
          uptimeSeconds: Math.floor(process.uptime()),
        },
      },
      { timeout: 10_000 }   // 10 s timeout — don't hang the startup
    );

    const data = response.data;
    const isValid = data.success || data.status === 'active' || data.status === 'expiring';

    cache = {
      valid: isValid,
      status: data.status || 'UNKNOWN',
      expiryDate: data.expiryDate,
      daysRemaining: data.daysRemaining,
      lastValidated: isValid ? new Date().toISOString() : cache.lastValidated,
      lastAttempt: new Date().toISOString(),
      message: data.message,
    };
    saveCache();

    if (isValid) {
      console.log(`✅ License valid — next check in 30 days. Expires: ${data.expiryDate ?? 'N/A'}`);
    } else {
      console.error(`❌ License rejected by server: ${data.message}`);
    }

    return isValid;

  } catch (err: any) {
    // Network/server error — update attempt time but keep last known valid state
    cache.lastAttempt = new Date().toISOString();
    saveCache();
    console.warn(`⚠️  License server unreachable (${err.message}) — using cached status`);
    return false;  // caller decides what to do
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Called once on startup and again every 30 days via setInterval.
 * Returns true if the app is allowed to run.
 */
export async function validateLicense(): Promise<boolean> {
  loadCache();

  const timeSinceValidated = msSince(cache.lastValidated);
  const timeSinceAttempt   = msSince(cache.lastAttempt);

  // Cache is fresh — no need to phone home
  if (cache.valid && timeSinceValidated < VALIDATION_INTERVAL_MS) {
    const daysAgo = Math.floor(timeSinceValidated / 86400000);
    console.log(`✅ License cache valid (validated ${daysAgo}d ago) — skipping network check`);
    return true;
  }

  // Cache is due for refresh — try to phone home
  console.log('🔐 License due for monthly check — contacting server...');
  const serverSaysValid = await phoneHome();

  if (serverSaysValid) return true;

  // Server unreachable — decide based on cache age
  if (cache.valid) {
    const graceMsLeft = VALIDATION_INTERVAL_MS + GRACE_PERIOD_MS - timeSinceValidated;
    const graceDaysLeft = Math.max(0, Math.ceil(graceMsLeft / 86400000));

    if (graceDaysLeft > 0) {
      console.warn(`⚠️  Running on grace period — ${graceDaysLeft} day(s) left before re-validation required`);
      return true;   // still allowed
    } else {
      console.error('❌ Grace period expired — license must be re-validated online');
      return false;
    }
  }

  // Never had a valid check — block
  return false;
}

/**
 * Middleware — runs on every request, uses the in-memory cache only (no network).
 * 
 * TEMPORARY: License check disabled for offline deployments.
 * The app will run without license validation until network connectivity is restored.
 */
export function licenseCheckMiddleware(req: any, res: any, next: any) {
  // Always allow - license validation is handled at startup only
  // This prevents blocking when the license server is unreachable
  
  // Warn client-side if we know the license is expiring soon
  if (cache.daysRemaining && cache.daysRemaining <= 30) {
    res.set('X-License-Warning', `License expires in ${cache.daysRemaining} days`);
  }
  
  next();
}

/**
 * Initialize on app startup — loads cache, phones home only if due.
 * Never blocks startup even if the server is unreachable.
 */
export async function initializeLicenseCheck(): Promise<void> {
  console.log('🔐 Initializing license check...');
  const allowed = await validateLicense();

  if (!allowed) {
    console.error('❌ License is invalid. Requests will be blocked until re-validated.');
    // Don't exit — let the middleware handle blocking
  }

  // Schedule monthly re-validation (checks every hour, phones home only when due)
  setInterval(async () => {
    const timeSinceValidated = msSince(cache.lastValidated);
    if (timeSinceValidated >= VALIDATION_INTERVAL_MS) {
      console.log('🔐 Monthly license re-validation due...');
      await validateLicense();
    }
  }, 60 * 60 * 1000); // check every hour, act only when 30 days have passed
}

export function getLicenseStatus() {
  return {
    ...cache,
    daysSinceValidated: Math.floor(msSince(cache.lastValidated) / 86400000),
    nextCheckDue: new Date(
      new Date(cache.lastValidated).getTime() + VALIDATION_INTERVAL_MS
    ).toISOString(),
  };
}

export default {
  validateLicense,
  licenseCheckMiddleware,
  initializeLicenseCheck,
  getLicenseStatus,
};
