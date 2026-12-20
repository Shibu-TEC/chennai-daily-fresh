import { useState, useRef } from 'react'
import { Upload, Download, FileText, Lightbulb, Table } from 'lucide-react'

const DESCRIPTION_RULES = [
  {
    section: 'Cut & Source Story (optional)',
    rule: 'Start with a 2–3 line description of the produce freshness, taste, and farm sourcing.',
    example: '"Juicy, tangy Tamil Nadu country tomatoes harvested fresh every morning — ideal for rasam, sambar & chutneys..."',
  },
  {
    section: 'Nutritional Highlights',
    rule: 'List 3–5 concise bullet points highlighting protein, iron, lean cut, and freshness.',
    example: 'High in natural protein — supports muscle strength and daily energy\nZero chemicals or preservatives — never frozen, cut fresh to order',
  },
  {
    section: 'Storage & Freshness Tips',
    rule: 'Give practical cold-storage and hygiene tips.',
    example: 'Cook immediately for best tenderness or chill at 0–4°C\nRinse lightly before marinating\nUse within 24 hours when refrigerated',
  },
  {
    section: 'Best Cooking Uses',
    rule: 'Suggest 2–3 popular dishes suited to this exact cut.',
    example: 'Traditional Sambar, Rasam, Poriyal, or Fresh Fruit Salads',
  },
  {
    section: 'Cut Specifications',
    rule: 'List bone-in / boneless, skin-on / skinless, and pack weight.',
    example: 'Bone-In Medium Curry Cut · Net Weight 500g after cleaning',
  },
]

export default function AdminImport() {
  const [file, setFile] = useState<any>(null)
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<any>(null)
  const [preview, setPreview] = useState<any[]>([])
  const fileRef = useRef<any>(null)

  const handleFile = (e: any) => {
    const f = e.target.files[0]
    if (!f) return
    setFile(f); setResult(null); setError(null)

    // Preview first 5 rows
    const reader = new FileReader()
    reader.onload = (ev: any) => {
      const lines = ev.target.result.split('\n').slice(0, 6)
      setPreview(lines)
    }
    reader.readAsText(f)
  }

  const upload = async () => {
    if (!file) return
    setUploading(true); setResult(null); setError(null)
    try {
      const fd = new FormData()
      fd.append('file', file)
      const r = await fetch('/api/import/products', { method: 'POST', credentials: 'include', body: fd })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || r.statusText)
      setResult(data)
      setFile(null)
      if (fileRef.current) fileRef.current.value = ''
    } catch (err: any) { setError(err.message) } finally { setUploading(false) }
  }

  const downloadTemplate = () => {
    window.open('/api/import/template', '_blank')
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <Upload className="w-5 h-5 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 m-0">Import Products (CSV)</h1>
      </div>
      <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: 24 }}>
        Upload the products_export.csv file. Base price + offer price are given by you — discount % is calculated automatically.
      </p>

      {/* Upload Card */}
      <div className="card" style={{ marginBottom: 24, maxWidth: 560 }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Upload CSV File</h3>

        <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
          <button className="btn btn-outline btn-sm" onClick={downloadTemplate}>
            <Download className="w-3.5 h-3.5" /> Download Template
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => window.open('/api/import/export', '_blank')}
            style={{ background: '#1565c0' }}>
            <Upload className="w-3.5 h-3.5" /> Export All Products (CSV)
          </button>
        </div>

        <div className="flex items-center gap-2" style={{ background: '#e3f2fd', border: '1px solid #90caf9', borderRadius: 8, padding: '10px 14px', marginBottom: 14, fontSize: '0.82rem', color: '#1565c0' }}>
          <Lightbulb className="w-4 h-4 flex-shrink-0" /> <strong>Tip:</strong> Click <strong>Export All Products</strong> to download your current products as CSV.
          Edit prices, stock, descriptions — then re-upload the same file to update everything at once.
          SKUs for POS are auto-created/updated on every import.
        </div>

        <div className="form-group">
          <label>Select CSV File</label>
          <input ref={fileRef} type="file" accept=".csv" onChange={handleFile} />
        </div>

        {file && (
          <div style={{ background: '#f9fdf9', padding: '8px 12px', borderRadius: 6, marginBottom: 12, fontSize: '0.82rem', color: '#2e7d32' }}>
            ✅ {file.name} ({(file.size / 1024).toFixed(1)} KB)
          </div>
        )}

        {error && (
          <div style={{ background: '#ffebee', color: '#c62828', padding: '8px 12px', borderRadius: 6, marginBottom: 12, fontSize: '0.85rem', fontWeight: 600 }}>
            ❌ {error}
          </div>
        )}

        {result && (
          <div style={{ background: '#e8f5e9', padding: '12px 16px', borderRadius: 8, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, color: '#2e7d32', marginBottom: 8 }}>✅ Import Complete!</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
              {[
                { label: 'Total Rows', val: result.total, color: '#2196F3' },
                { label: 'Inserted', val: result.inserted, color: '#4CAF50' },
                { label: 'Updated', val: result.updated, color: '#FF9800' },
                { label: 'Skipped', val: result.skipped, color: '#9E9E9E' },
                { label: 'Errors', val: result.errors?.length || 0, color: '#F44336' },
              ].map(c => (
                <div key={c.label} style={{ background: c.color + '15', padding: '8px 10px', borderRadius: 6, textAlign: 'center' }}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: c.color }}>{c.val}</div>
                  <div style={{ fontSize: '0.72rem', color: '#666' }}>{c.label}</div>
                </div>
              ))}
            </div>
            {result.errors?.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <div style={{ fontWeight: 600, fontSize: '0.82rem', color: '#c62828', marginBottom: 4 }}>Errors:</div>
                {result.errors.slice(0, 5).map((e: any, i: any) => (
                  <div key={i} style={{ fontSize: '0.78rem', color: '#c62828' }}>• {e.row}: {e.error}</div>
                ))}
              </div>
            )}
          </div>
        )}

        <button className="btn btn-primary" onClick={upload} disabled={!file || uploading} style={{ width: '100%' }}>
          {uploading ? 'Importing...' : 'Import Products'}
        </button>
      </div>

      {/* CSV Preview */}
      {preview.length > 0 && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 10 }}>Preview (first 5 rows)</h3>
          <div style={{ overflowX: 'auto' }}>
            <pre style={{ fontSize: '0.72rem', color: '#555', margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-all', maxHeight: 200, overflowY: 'auto' }}>
              {preview.join('\n')}
            </pre>
          </div>
        </div>
      )}

      {/* CSV Format */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Table className="w-4 h-4 text-gray-600" /> CSV Column Format</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ background: '#f5f5f5' }}>
                {['Column', 'Required', 'Description', 'Example'].map(h => (
                  <th key={h} style={{ padding: '8px 10px', textAlign: 'left', borderBottom: '2px solid #e0e0e0', fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Product Name', '✅ Yes', 'Exact product name', 'Nattu Thakkali (Country Tomato)'],
                ['Category', 'Optional', 'Category name — auto-created if new', 'Fresh Vegetables'],
                ['Description', 'Optional', 'Full description with health benefits, storage tips', 'See rules below'],
                ['Base Price', '✅ Yes', 'Original/MRP price (₹)', '120.00'],
                ['Base Unit', 'Optional', 'Unit for base price', 'kg'],
                ['Offer Price', '✅ Yes', 'Selling price (what customer pays)', '100.00'],
                ['Offer Unit', 'Optional', 'Unit for offer price', 'kg'],
                ['Discount %', 'Auto', 'Calculated automatically from base & offer', '16.67'],
                ['Display Quantity', 'Optional', 'Quantity shown to customer', '0.500'],
                ['Display Unit', 'Optional', 'Unit shown to customer', 'kg'],
                ['Stock (kg)', 'Optional', 'Current stock in kg', '100.00'],
                ['Featured', 'Optional', 'Yes or No', 'Yes'],
                ['Active', 'Optional', 'Yes or No (default Yes)', 'Yes'],
              ].map(([col, req, desc, ex]) => (
                <tr key={col} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '7px 10px', fontWeight: 600 }}>{col}</td>
                  <td style={{ padding: '7px 10px', color: req.includes('Yes') ? '#2e7d32' : '#888' }}>{req}</td>
                  <td style={{ padding: '7px 10px', color: '#555' }}>{desc}</td>
                  <td style={{ padding: '7px 10px', fontFamily: 'monospace', color: '#1565c0', fontSize: '0.78rem' }}>{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Description Rules */}
      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>📝 Description Writing Rules</h3>
        <p style={{ fontSize: '0.82rem', color: '#888', marginBottom: 16 }}>
          Follow these rules when writing product descriptions. These are based on the existing product descriptions in the system.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {DESCRIPTION_RULES.map((r, i) => (
            <div key={i} style={{ borderLeft: '3px solid #2e7d32', paddingLeft: 14 }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 4, color: '#1a1a1a' }}>
                {i + 1}. {r.section}
              </div>
              <div style={{ fontSize: '0.82rem', color: '#555', marginBottom: 6, lineHeight: 1.6 }}>{r.rule}</div>
              <div style={{ background: '#f9fdf9', padding: '8px 10px', borderRadius: 6, fontSize: '0.78rem', color: '#2e7d32', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
                {r.example}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, padding: '12px 16px', background: '#fff3e0', borderRadius: 8, fontSize: '0.82rem', color: '#e65100' }}>
          <strong>⚠️ Important:</strong> Descriptions with special characters like ₹, Tamil text, or emoji are supported.
          Wrap descriptions in double quotes in the CSV if they contain commas or line breaks.
          The system auto-calculates Discount % from Base Price and Offer Price — you don't need to fill it.
        </div>
      </div>
    </div>
  )
}
