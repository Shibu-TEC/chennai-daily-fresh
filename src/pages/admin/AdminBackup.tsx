import { useState, useRef } from 'react'
import { HardDrive, Download, Upload, Database, Image, FileJson, AlertTriangle, CheckCircle } from 'lucide-react'

export default function AdminBackup() {
  const [restoring, setRestoring] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [downloading, setDownloading] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const downloadFull = async () => {
    setDownloading('full')
    try {
      const res = await fetch('/api/backup/download', { credentials: 'include' })
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a'); a.href = url
      a.download = `chennaidailyfresh_backup_${new Date().toISOString().split('T')[0]}.zip`
      a.click(); URL.revokeObjectURL(url)
    } catch (e: any) { alert(e.message) }
    setDownloading(null)
  }

  const downloadData = async () => {
    setDownloading('data')
    try {
      const res = await fetch('/api/backup/data-only', { credentials: 'include' })
      if (!res.ok) throw new Error('Download failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a'); a.href = url
      a.download = `chennaidailyfresh_data_${new Date().toISOString().split('T')[0]}.json`
      a.click(); URL.revokeObjectURL(url)
    } catch (e: any) { alert(e.message) }
    setDownloading(null)
  }

  const handleRestore = async (e: any) => {
    const file = e.target.files[0]
    if (!file) return
    if (!confirm('This will restore data from the backup file. Existing data with same IDs will be skipped (not overwritten). Continue?')) {
      if (fileRef.current) fileRef.current.value = ''; return
    }
    setRestoring(true); setResult(null)
    try {
      let res: Response
      if (file.name.toLowerCase().endsWith('.zip')) {
        // Full backup ZIP: every table plus all pictures
        const form = new FormData()
        form.append('file', file)
        res = await fetch('/api/backup/restore-zip', { method: 'POST', credentials: 'include', body: form })
      } else {
        const json = JSON.parse(await file.text())
        const data = json.data || json // Support both {meta, data} and raw {table: rows} format
        res = await fetch('/api/backup/restore', {
          method: 'POST', credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data })
        })
      }
      const r = await res.json()
      if (r.ok) {
        const imgs = r.images_restored != null ? `, ${r.images_restored} pictures` : ''
        setResult({ ok: true, message: `Restored ${r.total_restored} records${imgs}${r.skipped ? `, ${r.skipped} rows skipped` : ''}`, details: r.results })
      } else {
        setResult({ ok: false, message: r.error || 'Restore failed' })
      }
    } catch (e: any) {
      setResult({ ok: false, message: 'Invalid file: ' + e.message })
    }
    setRestoring(false)
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <HardDrive className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Backup & Restore</h1>
          <p className="text-xs text-gray-500">Download your data or restore from a previous backup</p>
        </div>
      </div>

      {/* Download Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <Download className="w-4 h-4 text-brand-500" /> Download Backup
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Full Backup */}
          <div className="border border-gray-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                <Database className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Full Backup (ZIP)</h3>
                <p className="text-[10px] text-gray-400">Data + All Images</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">Includes all database tables as JSON + every product/category/banner image. Best for complete restore.</p>
            <button onClick={downloadFull} disabled={downloading === 'full'}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50">
              <Image className="w-4 h-4" /> {downloading === 'full' ? 'Preparing ZIP...' : 'Download Full Backup'}
            </button>
          </div>

          {/* Data Only */}
          <div className="border border-gray-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-rose-50 rounded-lg flex items-center justify-center">
                <FileJson className="w-4 h-4 text-brand-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Data Only (JSON)</h3>
                <p className="text-[10px] text-gray-400">Database only, no images</p>
              </div>
            </div>
            <p className="text-xs text-gray-500">All tables exported as a single JSON file. Small file size, quick download. Use when images haven't changed.</p>
            <button onClick={downloadData} disabled={downloading === 'data'}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50">
              <FileJson className="w-4 h-4" /> {downloading === 'data' ? 'Preparing...' : 'Download Data JSON'}
            </button>
          </div>
        </div>
      </div>

      {/* Restore Section */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
        <h2 className="font-bold text-gray-900 flex items-center gap-2">
          <Upload className="w-4 h-4 text-orange-600" /> Restore from Backup
        </h2>

        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-800">
            <p className="font-semibold mb-1">Important:</p>
            <ul className="list-disc list-inside space-y-0.5">
              <li>Upload the <code className="bg-amber-100 px-1 rounded">.json</code> file from a previous "Data Only" backup</li>
              <li>Existing records with the same ID/username are <strong>skipped</strong> (not overwritten)</li>
              <li>This restores products, categories, orders, users, collections, etc.</li>
              <li>The ZIP restores every table and all product, category and banner pictures in one step</li>
            </ul>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-2">Select Backup File (.zip with pictures, or .json)</label>
          <input ref={fileRef} type="file" accept=".zip,.json" onChange={handleRestore}
            className="w-full text-sm text-gray-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-orange-50 file:text-orange-700 file:font-semibold file:cursor-pointer hover:file:bg-orange-100" />
        </div>

        {restoring && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            Restoring data...
          </div>
        )}

        {result && (
          <div className={`p-4 rounded-xl border ${result.ok ? 'bg-rose-50 border-rose-200' : 'bg-red-50 border-red-200'}`}>
            <div className="flex items-center gap-2 mb-2">
              {result.ok ? <CheckCircle className="w-4 h-4 text-brand-500" /> : <AlertTriangle className="w-4 h-4 text-red-600" />}
              <span className={`text-sm font-semibold ${result.ok ? 'text-brand-700' : 'text-red-800'}`}>{result.message}</span>
            </div>
            {result.details && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
                {Object.entries(result.details).map(([table, count]: [string, any]) => (
                  <div key={table} className="text-[10px] text-gray-600 bg-white px-2 py-1 rounded-lg border border-gray-100">
                    <span className="font-semibold">{table}:</span> {count} rows
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-gray-50 rounded-2xl border border-gray-200 p-5">
        <h3 className="text-sm font-bold text-gray-700 mb-2">How backups work</h3>
        <div className="text-xs text-gray-500 space-y-1.5">
          <p><strong>Full Backup (ZIP)</strong> — Contains a <code>data/</code> folder with JSON files for each table, plus the entire <code>uploads/</code> folder with all product, category, and banner images.</p>
          <p><strong>Data Only (JSON)</strong> — A single JSON file with all table data. Quick to download, good for daily backups.</p>
          <p><strong>Restore</strong> — Upload the JSON file. Records that already exist are skipped safely. For images, manually copy the <code>uploads/</code> folder from the ZIP backup to <code>server/uploads/</code>.</p>
        </div>
      </div>
    </div>
  )
}
