# 🔒 SECURITY AUDIT & LICENSE SETUP GUIDE
## Thavaram-APP Complete Security Assessment

**Generated**: August 13, 2026  
**Severity Level**: 🔴 CRITICAL - Immediate Action Required  
**Estimated Fix Time**: 4-6 weeks (phased approach)

---

## ⚠️ CRITICAL SECURITY FINDINGS

### 🔴 Issue #1: EXPOSED CREDENTIALS IN .env FILES
**Status**: UNFIXED | **Priority**: CRITICAL | **Risk Level**: ☠️ MAXIMUM

#### What's Exposed?
```
❌ Thavaram-APP/server/.env contains:
   - Neon PostgreSQL URL with password
   - Cloudinary API Key & Secret
   - Twilio Account SID & Auth Token (FULL CREDENTIALS)
   - Google OAuth Client ID & Secret
   - Gmail Account & Password
   - Web Push VAPID private key
```

#### Specific Exposed Values Found
```
NEON_PG_URL=<REDACTED_NEON_PG_URL>
CLOUDINARY_API_KEY=<REDACTED_CLOUDINARY_API_KEY>
CLOUDINARY_API_SECRET=<REDACTED_CLOUDINARY_API_SECRET>
TWILIO_ACCOUNT_SID=<REDACTED_TWILIO_ACCOUNT_SID>
GOOGLE_CLIENT_ID=<REDACTED_GOOGLE_CLIENT_ID>
GOOGLE_CLIENT_SECRET=<REDACTED_GOOGLE_CLIENT_SECRET>
EMAIL_USER=<REDACTED_EMAIL_USER>
EMAIL_PASS=<REDACTED_EMAIL_PASS>
```

#### Impact
- 🚨 Attackers can access your production database
- 🚨 Create/modify/delete all data (products, orders, users, payments)
- 🚨 Send SMS/WhatsApp impersonating Thavaram
- 🚨 Access cloud backups and image storage
- 🚨 Reset passwords on Google accounts
- 🚨 Send emails from your Gmail account
- 🚨 Steal customer payment information

#### Immediate Actions (Next 24 Hours)

##### Step 1: Rotate ALL Credentials
```bash
# 1. Neon Cloud Database
   - Go to Neon console: https://console.neon.tech
   - Create new database password
   - Update NEON_PG_URL with new credentials

# 2. Cloudinary
   - Go to Cloudinary dashboard: https://cloudinary.com/console
   - Regenerate API key in Settings
   - Create new API secret
   
# 3. Twilio
   - Go to Twilio console: https://console.twilio.com
   - Generate new Auth Token (revoke old one)
   - Update TWILIO_AUTH_TOKEN
   
# 4. Google OAuth
   - Go to Google Cloud Console
   - Create new OAuth credentials
   - Old client ID/secret should be deleted
   
# 5. Gmail
   - Enable 2FA on thavaram.notification@gmail.com
   - Generate app-specific password
   - Use new password in EMAIL_PASS
```

##### Step 2: Remove From Git History
```bash
# Install git-filter-repo (one-time)
pip install git-filter-repo

# Remove .env from all commits
cd d:\Projects\Thavaram-APP
git filter-repo --invert-paths --path 'server\.env' --path '.env'

# ⚠️ WARNING: This rewrites history!
# Notify all team members to re-clone and re-apply changes
```

##### Step 3: Update .gitignore
```bash
# Verify these are in .gitignore:
.env
.env.local
.env.*.local
.env.example  # ← Remove if it has real values
*.pem
*.key
private_key.json
google-drive-key.json
twilio-*.json

# Commit:
git add .gitignore
git commit -m "chore: add sensitive files to gitignore"
```

##### Step 4: Switch to Environment Variable Management

**Option A: GitHub Secrets (Recommended)**
```yaml
# .github/workflows/deploy.yml
- name: Deploy Thavaram
  env:
    NEON_PG_URL: ${{ secrets.NEON_PG_URL }}
    CLOUDINARY_API_KEY: ${{ secrets.CLOUDINARY_API_KEY }}
    TWILIO_ACCOUNT_SID: ${{ secrets.TWILIO_ACCOUNT_SID }}
    TWILIO_AUTH_TOKEN: ${{ secrets.TWILIO_AUTH_TOKEN }}
  run: npm run deploy
```

**Option B: Docker Secrets**
```yaml
# docker-compose.yml
services:
  server:
    environment:
      - NEON_PG_URL=${NEON_PG_URL}
      - CLOUDINARY_API_KEY=${CLOUDINARY_API_KEY}
      - TWILIO_ACCOUNT_SID=${TWILIO_ACCOUNT_SID}
    # Values from .env.docker (not tracked)
```

**Option C: 1Password (Team Vault)**
```typescript
// Load secrets on startup from 1Password
import onePassword from 'node-1password';
const secrets = await onePassword.getSecrets('thavaram-prod');
process.env.NEON_PG_URL = secrets.neon_pg_url;
```

---

### 🔴 Issue #2: WEAK JWT & SESSION MANAGEMENT
**Status**: PARTIAL | **Priority**: CRITICAL

#### Problems
```
JWT Issues:
❌ Token stored in cookies without httpOnly flag verification
❌ No token refresh mechanism
❌ No logout/token invalidation
❌ JWT_SECRET only 44 characters (should be 64+)

Session Issues:
❌ No session timeout
❌ No concurrent session limiting
❌ Cookies may not have Secure flag in production
```

#### Current Attack Scenario:
1. Attacker steals JWT from cookie (via XSS or man-in-the-middle)
2. Uses it indefinitely - no expiry, no invalidation
3. Orders products, modifies account, changes billing info
4. Seller has no way to know user was compromised

#### Implementation (See CRITICAL_SECURITY_FIXES.md)

---

### 🔴 Issue #3: WEAK LICENSE KEY VALIDATION
**Status**: PARTIAL | **Priority**: CRITICAL

#### Vulnerabilities:
```
❌ License secret hardcoded in server/src/utils/license.ts
❌ Development mode bypasses validation entirely
❌ Signature only 16 hex chars (64-bit, bruteforceable)
❌ Revocation check runs async (can be ignored)
```

#### Generate License Keys

**File**: `d:\Projects\Thavaram-APP\generate-license.js` (CREATE)

```javascript
const crypto = require('crypto');

// License secret - must match backend
const LICENSE_SECRET = 'VidaiLabs-LicenseSign-2026-x8K9mPqR4wZ3nJ7v';

function generateLicense(labName, labId, expiresAt, plan = 'standard') {
  const payload = {
    labName,
    labId,
    expiresAt,
    plan,
    issuedAt: new Date().toISOString().slice(0, 10),
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', LICENSE_SECRET)
    .update(payloadB64)
    .digest('hex')
    .slice(0, 16);

  return `BVL-${payloadB64}.${signature}`;
}

// Generate for Thavaram
const license = generateLicense(
  'Thavaram Grocery Store',
  'thavaram-01',
  '2026-12-31',
  'standard'
);

console.log('License Key:');
console.log(license);
console.log('\nAdd to server/.env:');
console.log(`LICENSE_KEY=${license}`);
```

**Run**:
```bash
cd d:\Projects\Thavaram-APP
node generate-license.js

# Output:
# License Key:
# BVL-eyJsYWJOYW1lIjoiVGhhdmFyYW0gR3JvY2VyeSBTdG9yZSIsIm...
# 
# Add to server/.env:
# LICENSE_KEY=BVL-eyJsYWJOYW1lIjoiVGhhdmFyYW0gR3JvY2VyeSBTdG9yZSIsIm...
```

---

## 🛡️ QUICK FIX CHECKLIST (24-48 Hours)

### Priority 1: Credential Rotation (2 hours)
- [ ] Rotate Neon PostgreSQL password
- [ ] Regenerate Cloudinary API key & secret
- [ ] Regenerate Twilio Auth Token
- [ ] Create new Google OAuth credentials
- [ ] Generate new Gmail app-specific password
- [ ] Verify all services work with new credentials

### Priority 2: Remove from Git (2 hours)
- [ ] Run git filter-repo
- [ ] Update .gitignore
- [ ] Create .env.example with placeholders
- [ ] Notify team members to re-clone
- [ ] Delete old credentials from anywhere public

### Priority 3: Deploy New Credentials (1 hour)
- [ ] Update server/.env with new values
- [ ] Test: `npm run build` (should show no errors)
- [ ] Restart Docker: `docker-compose down && docker-compose up -d`
- [ ] Test: All features work (upload, SMS, emails, etc.)

---

## 📋 ADDITIONAL HIGH-PRIORITY ISSUES

### 🟠 Issue #4: OVERLY PERMISSIVE CORS
**Current**: Allows any origin to make authenticated requests  
**Fix**: Whitelist only your domains

```typescript
// server/src/index.ts
const allowedOrigins = [
  'https://thavaram.in',
  'https://www.thavaram.in',
  'https://thavaram.buildinblocz.com',
];

if (process.env.NODE_ENV === 'development') {
  allowedOrigins.push('http://localhost:5173', 'http://localhost:5000');
}

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));
```

---

### 🟠 Issue #5: NO INPUT VALIDATION
**Current**: Fields accepted directly from request  
**Risk**: SQL injection, XSS, HTML injection

**Fix**: Add express-validator
```bash
npm install express-validator
```

```typescript
import { body, validationResult } from 'express-validator';

router.post('/orders', 
  body('customerName').trim().isLength({ min: 1, max: 100 }).escape(),
  body('email').isEmail().normalizeEmail(),
  body('quantity').isInt({ min: 1 }),
  body('address').trim().isLength({ min: 1, max: 500 }).escape(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Safe to use req.body
  }
);
```

---

### 🟠 Issue #6: WEAK PASSWORD POLICY
**Current**: No requirements on registration  
**Risk**: Users register with "123456", "password", etc.

**Fix**: Enforce strong passwords
```typescript
function validatePassword(password: string): string[] {
  const errors: string[] = [];
  if (password.length < 12) errors.push('Minimum 12 characters');
  if (!/[A-Z]/.test(password)) errors.push('Requires uppercase');
  if (!/[0-9]/.test(password)) errors.push('Requires number');
  if (!/[!@#$%^&*]/.test(password)) errors.push('Requires special character');
  return errors;
}

// In registration:
const passwordErrors = validatePassword(password);
if (passwordErrors.length > 0) {
  return res.status(400).json({ errors: passwordErrors });
}
```

---

## 🗺️ IMPLEMENTATION ROADMAP

### PHASE 1: CRITICAL (24-48 hours)
- [ ] Rotate credentials (2h)
- [ ] Remove from git (2h)
- [ ] Update deployment process (1h)
- [ ] Deploy new credentials (1h)
- **Total: 6 hours**

### PHASE 2: HIGH (1-2 weeks)
- [ ] Implement input validation (16h)
- [ ] Fix CORS configuration (4h)
- [ ] Strengthen JWT/session handling (8h)
- [ ] Add password policy (4h)
- **Total: 32 hours**

### PHASE 3: MEDIUM (1 month)
- [ ] Audit logging (24h)
- [ ] Rate limiting on sensitive endpoints (8h)
- [ ] File upload validation (12h)
- [ ] CSRF protection (8h)
- **Total: 52 hours**

---

## 📞 SUPPORT & DOCUMENTATION

**Main Guides**:
1. **SECURITY_AUDIT_AND_LICENSE_SETUP.md** (Vidailabs) - Detailed credential rotation
2. **CRITICAL_SECURITY_FIXES.md** (Vidailabs) - Code implementation examples  
3. **SECURITY_AUDIT_SUMMARY.md** - Executive summary

**For detailed code examples**: See CRITICAL_SECURITY_FIXES.md in Vidailabs folder

---

## ✅ SIGN-OFF

**Status**: 🔴 CRITICAL - Action Required  
**Severity**: ☠️ MAXIMUM - Production Data at Risk  
**Timeline**: Start Phase 1 TODAY  
**Next Review**: After Phase 1 completion

---

*Complete audit also in: d:\Projects\SECURITY_AUDIT_SUMMARY.md*
