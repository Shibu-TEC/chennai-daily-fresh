# Thavaram Backup System Implementation

**Date:** September 2, 2026  
**Status:** ⚠️ **READY TO DEPLOY**

---

## 🎯 What Was Done

### 1. Created Backup Service
**File:** `server/src/services/backupService.ts`

**Features:**
- Automatic hourly backups (India timezone)
- Creates ZIP files with:
  - Complete database JSON
  - Individual table JSONs
  - All uploaded images
  - Backup metadata
- Automatic cleanup (keeps 3 days)
- Saves to `/opt/thavaram/backups/`

### 2. Updated Server Startup
**File:** `server/src/index.ts`

**Changes:**
- ✅ Added import: `import { startBackupScheduler } from './services/backupService'`
- ✅ Added scheduler call: `startBackupScheduler()`

---

## 📦 Required Dependencies

Need to install these packages in `server/`:

```bash
cd d:\Projects\Thavaram-APP\server
npm install node-cron archiver
npm install --save-dev @types/node-cron @types/archiver
```

---

## 🚀 Deployment Steps

### Step 1: Install Dependencies (Windows)
```powershell
cd d:\Projects\Thavaram-APP\server
npm install node-cron archiver
npm install --save-dev @types/node-cron @types/archiver
```

### Step 2: Build TypeScript
```powershell
cd d:\Projects\Thavaram-APP\server
npm run build
```

### Step 3: Commit Changes
```powershell
cd d:\Projects\Thavaram-APP
git add server/src/services/backupService.ts
git add server/src/index.ts
git add server/package.json
git add server/package-lock.json
git commit -m "Add automatic hourly backup system with ZIP creation"
git push origin main
```

### Step 4: Deploy to Ubuntu Server
```bash
ssh thavaram@100.109.225.14
# Password: Thavaram@123

cd /opt/thavaram
git pull origin main

# Rebuild and restart
docker-compose build thavaram
docker-compose up -d thavaram

# Verify logs
docker logs thavaram 2>&1 | grep -i backup
```

---

## ✅ Expected Result

After deployment, you should see in logs:
```
✅ Backup scheduler started (every hour IST)
```

Every hour at XX:00 IST:
```
🗄️ Running hourly backup...
✅ Backup created: thavaram_backup_2026-09-02T20-00-00.zip (2453672 bytes)
```

---

## 📊 Backup Schedule

| Time (IST) | Action | Output |
|------------|--------|--------|
| 9:00 PM | Create Backup | `thavaram_backup_2026-09-02T21-00-00.zip` |
| 9:28 PM | rclone Upload | Uploads to Google Drive |
| 10:00 PM | Create Backup | `thavaram_backup_2026-09-02T22-00-00.zip` |
| 10:28 PM | rclone Upload | Uploads to Google Drive |
| ... | ... | Repeats every hour |

---

## 📁 What's in Each Backup ZIP

```
thavaram_backup_2026-09-02T21-00-00.zip
├── backup_meta.json          ← Metadata (timestamp, record counts)
├── data/
│   ├── database.json         ← Complete database dump
│   └── tables/
│       ├── users.json
│       ├── products.json
│       ├── orders.json
│       └── ... (all tables)
└── uploads/                  ← All images/files
    ├── products/
    ├── categories/
    └── ...
```

---

## 🔧 Testing the Backup System

### Manual Trigger (After Deployment)
```bash
ssh thavaram@100.109.225.14

# Trigger backup manually
docker exec thavaram node -e "const {runBackup} = require('/app/dist/services/backupService'); runBackup().then(() => console.log('Done')).catch(e => console.error(e.message));"

# Check if file was created
ls -lh /opt/thavaram/backups/

# Check logs
docker logs thavaram 2>&1 | grep -i backup | tail -10
```

### Verify Automatic Schedule
Wait until the next hour (e.g., if it's 8:15 PM, wait until 9:00 PM) and check:
```bash
docker logs thavaram 2>&1 | grep "Running hourly backup"
ls -lh /opt/thavaram/backups/
```

---

## 🔄 Integration with rclone

The existing rclone systemd timer (`/usr/local/bin/thavaram-backup.sh`) already uploads `/opt/thavaram/backups/` to Google Drive every hour.

**No changes needed** - it will automatically pick up the new ZIP files!

---

## 📋 Current vs New System

### Before (Current)
- ✅ SQL dump via systemd timer
- ✅ rclone uploads to Drive
- ❌ No application backups
- ❌ No ZIP/JSON files
- ❌ Manual backup API only

### After (New)
- ✅ SQL dump (unchanged)
- ✅ **Hourly ZIP backups** (NEW!)
- ✅ **Complete JSON dumps** (NEW!)
- ✅ **Automatic image backup** (NEW!)
- ✅ rclone uploads everything
- ✅ Manual backup API still available

---

## 🗑️ Cleanup Policy

- **Local Files:** Deletes backups older than 3 days
- **Google Drive:** rclone deletes files older than 10 days (existing timer)

---

## 🔐 Backup Security

- ✅ No secrets in backup files (passwords are hashed)
- ✅ Admin-only API endpoints
- ✅ Files saved locally with proper permissions
- ✅ rclone uses encrypted connection to Drive

---

## 📞 Troubleshooting

### Backup Not Running
```bash
# Check if scheduler started
docker logs thavaram 2>&1 | grep "Backup scheduler started"

# Check for errors
docker logs thavaram 2>&1 | grep -i "backup failed"

# Verify backups directory exists
docker exec thavaram ls -ld /app/backups
```

### Permission Issues
```bash
# Fix directory ownership
sudo chown -R 1000:1000 /opt/thavaram/backups
sudo chmod -R 775 /opt/thavaram/backups
docker restart thavaram
```

### No Files Created
```bash
# Check disk space
df -h /opt/thavaram

# Check logs for specific errors
docker logs thavaram 2>&1 | tail -50

# Try manual backup
docker exec thavaram node -e "const {runBackup} = require('/app/dist/services/backupService'); runBackup();"
```

---

## ✅ Checklist

Before deploying:
- [ ] Install npm packages (`node-cron`, `archiver`)
- [ ] Build TypeScript (`npm run build`)
- [ ] Commit changes to Git
- [ ] Push to GitHub

After deploying:
- [ ] Pull latest code on server
- [ ] Rebuild Docker image
- [ ] Restart container
- [ ] Check logs for "Backup scheduler started"
- [ ] Wait for next hour and verify backup created
- [ ] Check rclone uploads the file

---

**Status:** ⚠️ **Code ready, needs deployment**  
**Next Step:** Install dependencies and build
