import cron from 'node-cron';
import path from 'path';
import fs from 'fs';
import { query, dualWrite } from '../db';

const BACKUP_DIR = path.join(__dirname, '../../backups');
const UPLOADS_DIR = path.join(__dirname, '../../uploads');

// Hourly backups are kept this long, then removed.
export const BACKUP_RETENTION_DAYS = 10;

// Ensure backup directory exists
if (!fs.existsSync(BACKUP_DIR)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
}

// Every table in the database (products, orders, settings, banners, promos, loyalty,
// referrals, delivery settings, chat, subscriptions, and so on). Used by the hourly
// backup and by the admin's Download buttons, so nothing is left out.
export async function fetchAllTables(): Promise<Record<string, any[]>> {
  const { rows: names } = await query(
    `SELECT table_name FROM information_schema.tables
     WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
     ORDER BY table_name`
  );
  const data: Record<string, any[]> = {};
  for (const { table_name } of names as { table_name: string }[]) {
    try {
      const { rows } = await query(`SELECT * FROM "${table_name}"`);
      data[table_name] = rows;
    } catch {
      data[table_name] = [];
    }
  }
  return data;
}

async function runBackup(): Promise<void> {
  try {
    console.log('🗄️  Running hourly backup...');

    const data = await fetchAllTables();

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

    // Add metadata
    const meta = {
      created_at: new Date().toISOString(),
      version: '2.0',
      retention_days: BACKUP_RETENTION_DAYS,
      tables: Object.fromEntries(
        Object.entries(data).map(([k, v]) => [k, (v as any[]).length])
      ),
      total_records: Object.values(data).reduce((s: number, r: any) => s + r.length, 0),
    };

    // Write all JSON files into a temporary folder, then zip it together with the images
    const backupSubDir = path.join(BACKUP_DIR, `chennaidailyfresh_backup_${timestamp}`);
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

    const AdmZip = (() => {
      try { return require('adm-zip'); } catch { return null; }
    })();

    const zipFilename = `chennaidailyfresh_backup_${timestamp}.zip`;
    const zipFilepath = path.join(BACKUP_DIR, zipFilename);

    if (archiverMod) {
      await new Promise<void>((resolve, reject) => {
        const output = fs.createWriteStream(zipFilepath);
        const archive = archiverMod('zip', { zlib: { level: 5 } });
        archive.on('error', reject);
        output.on('close', resolve);
        output.on('error', reject);
        archive.pipe(output);
        archive.directory(backupSubDir, false);
        // Product and banner images
        if (fs.existsSync(UPLOADS_DIR)) archive.directory(UPLOADS_DIR, 'uploads');
        archive.finalize();
      });
      fs.rmSync(backupSubDir, { recursive: true, force: true });
      console.log(`✅ Backup created: ${zipFilename}`);
    } else if (AdmZip) {
      const zip = new AdmZip();
      zip.addLocalFolder(backupSubDir, '');
      if (fs.existsSync(UPLOADS_DIR)) zip.addLocalFolder(UPLOADS_DIR, 'uploads');
      zip.writeZip(zipFilepath);
      fs.rmSync(backupSubDir, { recursive: true, force: true });
      console.log(`✅ Backup created: ${zipFilename}`);
    } else {
      console.log(`✅ Backup saved (folder, no zip): ${backupSubDir}`);
    }

    // Delete backups older than the retention period
    const cutoff = Date.now() - BACKUP_RETENTION_DAYS * 24 * 60 * 60 * 1000;
    for (const f of fs.readdirSync(BACKUP_DIR)) {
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

  console.log(`✅ Backup scheduler started (every hour IST, kept ${BACKUP_RETENTION_DAYS} days)`);
}

// ── Restore ────────────────────────────────────────────────────────────────

export interface RestoreResult {
  results: Record<string, number>; // rows restored per table
  skipped: number;                 // rows that could not be restored (e.g. missing parent rows)
  total_restored: number;
}

// Writes every table in the backup into the database. Rows that already exist are left as they are.
// Rows that fail (for example, a row whose parent row is not restored yet) are retried in later passes.
export async function restoreTables(data: Record<string, any[]>): Promise<RestoreResult> {
  // Real column names and types of the current database
  const { rows: colRows } = await query(
    `SELECT table_name, column_name, data_type FROM information_schema.columns WHERE table_schema = 'public'`
  );
  const cols: Record<string, Record<string, string>> = {};
  for (const r of colRows as { table_name: string; column_name: string; data_type: string }[]) {
    (cols[r.table_name] ||= {})[r.column_name] = r.data_type;
  }

  // Tables with a primary or unique key already reject duplicate rows (ON CONFLICT DO NOTHING).
  // Tables without one get an explicit "does this exact row exist?" check, so a second restore adds nothing.
  const { rows: keyRows } = await query(
    `SELECT DISTINCT tc.table_name FROM information_schema.table_constraints tc
     WHERE tc.table_schema = 'public' AND tc.constraint_type IN ('PRIMARY KEY', 'UNIQUE')`
  );
  const keyed = new Set((keyRows as { table_name: string }[]).map((r) => r.table_name));

  let pending: { table: string; row: any }[] = [];
  for (const [table, rows] of Object.entries(data || {})) {
    if (!cols[table] || !Array.isArray(rows)) continue; // table not in this database
    for (const row of rows) pending.push({ table, row });
  }

  const results: Record<string, number> = {};
  let progress = true;
  for (let pass = 0; pass < 8 && pending.length && progress; pass++) {
    progress = false;
    const failed: typeof pending = [];
    for (const item of pending) {
      const tableCols = cols[item.table];
      const keep = Object.keys(item.row).filter((c) => tableCols[c] !== undefined);
      if (!keep.length) continue;
      const values = keep.map((c) => {
        const v = item.row[c];
        if (v === null || v === undefined) return null;
        const type = tableCols[c];
        // JSON columns and plain objects are stored as JSON text
        if (type === 'json' || type === 'jsonb' || (typeof v === 'object' && !(v instanceof Date) && !Array.isArray(v))) {
          return JSON.stringify(v);
        }
        return v;
      });
      const colList = keep.map((c) => `"${c}"`).join(', ');
      const params = keep.map((_, i) => `$${i + 1}`).join(', ');
      let sql: string;
      if (keyed.has(item.table)) {
        sql = `INSERT INTO "${item.table}" (${colList}) VALUES (${params}) ON CONFLICT DO NOTHING`;
      } else {
        // Compare on every column that can be compared (JSON columns can't be compared)
        const cmp = keep.filter((c) => tableCols[c] !== 'json' && tableCols[c] !== 'jsonb');
        if (cmp.length) {
          const cmpIdx = cmp.map((c) => `$${keep.indexOf(c) + 1}`).join(', ');
          const cmpCols = cmp.map((c) => `"${c}"`).join(', ');
          sql =
            `INSERT INTO "${item.table}" (${colList}) SELECT ${params} ` +
            `WHERE NOT EXISTS (SELECT 1 FROM "${item.table}" WHERE (${cmpCols}) IS NOT DISTINCT FROM (${cmpIdx}))`;
        } else {
          sql = `INSERT INTO "${item.table}" (${colList}) VALUES (${params})`;
        }
      }
      try {
        const res = await dualWrite(sql, values);
        // Count only rows that were actually added (existing rows are left alone)
        if (res.rowCount) {
          results[item.table] = (results[item.table] || 0) + res.rowCount;
        }
        progress = true;
      } catch {
        failed.push(item);
      }
    }
    pending = failed;
  }

  // Keep auto-numbered IDs ahead of the restored rows, so new records don't clash
  for (const table of Object.keys(results)) {
    if (!cols[table]?.id) continue;
    try {
      await query(
        `SELECT setval(pg_get_serial_sequence('"${table}"', 'id'), COALESCE((SELECT MAX(id) FROM "${table}"), 1), (SELECT COUNT(*) > 0 FROM "${table}"))`
      );
    } catch { /* not a numeric id */ }
  }

  const total_restored = Object.values(results).reduce((s, n) => s + n, 0);
  return { results, skipped: pending.length, total_restored };
}

// Puts the pictures from the backup's uploads/ folder back into the server's uploads folder.
export function restoreUploads(zip: any): number {
  let count = 0;
  for (const entry of zip.getEntries()) {
    const name: string = entry.entryName.replace(/\\/g, '/');
    if (entry.isDirectory || !name.startsWith('uploads/')) continue;
    const rel = name.slice('uploads/'.length);
    if (!rel) continue;
    const target = path.resolve(UPLOADS_DIR, rel);
    // Never write outside the uploads folder
    if (!target.startsWith(path.resolve(UPLOADS_DIR) + path.sep)) continue;
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, entry.getData());
    count++;
  }
  return count;
}

// Reads the database part of a backup ZIP (database.json at the top, or data/database.json).
export function readDatabaseFromZip(zip: any): Record<string, any[]> | null {
  const entry =
    zip.getEntry('database.json') || zip.getEntry('data/database.json');
  if (!entry) return null;
  return JSON.parse(entry.getData().toString('utf8'));
}

export { runBackup };
