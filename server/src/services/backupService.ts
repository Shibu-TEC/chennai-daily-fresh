import cron from 'node-cron';
import path from 'path';
import fs from 'fs';
import { query } from '../db';

const BACKUP_DIR = path.join(__dirname, '../../backups');
const UPLOADS_DIR = path.join(__dirname, '../../uploads');

// Ensure backup directory exists
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

// Whitelist of allowed table names
const ALLOWED_TABLES = [
  'users', 'categories', 'products', 'skus', 'orders', 'order_items',
  'billing_bills', 'billing_bill_items', 'collections', 'collection_products',
  'site_settings', 'subscription_plans', 'customer_subscriptions'
];

async function runBackup(): Promise<void> {
  try {
    console.log('🗄️  Running hourly backup...');

    // Fetch all table data
    const data: any = {};
    for (const table of ALLOWED_TABLES) {
      try {
        const { rows } = await query(`SELECT * FROM "${table}"`);
        data[table] = rows;
      } catch (e: any) {
        data[table] = [];
      }
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

    // Add metadata
    const meta = {
      created_at: new Date().toISOString(),
      version: '1.0',
      tables: Object.fromEntries(
        Object.entries(data).map(([k, v]) => [k, (v as any[]).length])
      ),
      total_records: Object.values(data).reduce((s: number, r: any) => s + r.length, 0),
    };

    // Write all JSON files into backup folder (flat, no zip dependency)
    const backupSubDir = path.join(BACKUP_DIR, `thevillagefreshmeat_backup_${timestamp}`);
    fs.mkdirSync(path.join(backupSubDir, 'tables'), { recursive: true });

    // Write complete database JSON
    fs.writeFileSync(path.join(backupSubDir, 'database.json'), JSON.stringify(data, null, 2));

    // Write individual table JSONs
    for (const [table, rows] of Object.entries(data)) {
      if ((rows as any[]).length > 0) {
        fs.writeFileSync(path.join(backupSubDir, 'tables', `${table}.json`), JSON.stringify(rows, null, 2));
      }
    }

    // Write metadata
    fs.writeFileSync(path.join(backupSubDir, 'backup_meta.json'), JSON.stringify(meta, null, 2));

    // Now zip using the archiver module with correct API
    const AdmZip = (() => {
      try { return require('adm-zip'); } catch { return null; }
    })();

    const archiverMod = (() => {
      try {
        const m = require('archiver');
        // archiver v5+ exports a factory function directly
        if (typeof m === 'function') return m;
        // older versions may export { create } or { Archiver }
        if (typeof m.create === 'function') return (fmt: string, opts: any) => m.create(fmt, opts);
        return null;
      } catch { return null; }
    })();

    const zipFilename = `thevillagefreshmeat_backup_${timestamp}.zip`;
    const zipFilepath = path.join(BACKUP_DIR, zipFilename);

    if (archiverMod) {
      // Use archiver
      await new Promise<void>((resolve, reject) => {
        const output = fs.createWriteStream(zipFilepath);
        const archive = archiverMod('zip', { zlib: { level: 5 } });
        archive.on('error', reject);
        output.on('close', resolve);
        output.on('error', reject);
        archive.pipe(output);
        archive.directory(backupSubDir, false);
        // Add uploads folder
        if (fs.existsSync(UPLOADS_DIR)) archive.directory(UPLOADS_DIR, 'uploads');
        archive.finalize();
      });
      // Clean up temp dir
      fs.rmSync(backupSubDir, { recursive: true, force: true });
      console.log(`✅ Backup created: ${zipFilename}`);
    } else if (AdmZip) {
      // Use adm-zip fallback
      const zip = new AdmZip();
      zip.addLocalFolder(backupSubDir, '');
      if (fs.existsSync(UPLOADS_DIR)) zip.addLocalFolder(UPLOADS_DIR, 'uploads');
      zip.writeZip(zipFilepath);
      fs.rmSync(backupSubDir, { recursive: true, force: true });
      console.log(`✅ Backup created: ${zipFilename}`);
    } else {
      // No zip library — keep the folder as-is (rclone will still upload it)
      console.log(`✅ Backup saved (folder, no zip): ${backupSubDir}`);
    }

    // Delete backups older than 3 days
    const allFiles = fs.readdirSync(BACKUP_DIR);
    const cutoff = Date.now() - 3 * 24 * 60 * 60 * 1000;
    for (const f of allFiles) {
      const fp = path.join(BACKUP_DIR, f);
      try {
        const stat = fs.statSync(fp);
        if (stat.mtimeMs < cutoff) {
          if (stat.isDirectory()) fs.rmSync(fp, { recursive: true, force: true });
          else fs.unlinkSync(fp);
          console.log(`🗑️  Deleted old backup: ${f}`);
        }
      } catch { /* skip */ }
    }

  } catch (e: any) {
    console.error('❌ Backup failed:', e.message);
  }
}

export function startBackupScheduler(): void {
  cron.schedule('0 * * * *', async () => {
    await runBackup();
  }, { timezone: 'Asia/Kolkata' });

  console.log('✅ Backup scheduler started (every hour IST)');
}

export { runBackup };
