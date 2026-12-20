import { useState, useEffect } from 'react'

const req = (p: any) => fetch('/api' + p, { credentials: 'include' }).then(r => r.json())
const patch = (p: any, b: any) => fetch('/api' + p, { method: 'PATCH', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json())

const STATUS_COLORS: any = { active: '#4CAF50', pending: '#FF9800', expired: '#F44336', used: '#9E9E9E' }

function downloadCSV(data: any[], filename: string) {
  if (!data.length) return
  const headers = Object.keys(data[0])
  const lines = [headers.join(','), ...data.map(r => headers.map(h => `"${String((r as any)[h] ?? '').replace(/"/g, '""')}"`).join(','))]
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

export default function AdminPackagePurchases() {
  const [purchases, setPurchases] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [updating, setUpdating] = useState<any>(null)

  const load = (status = '') => {
    setLoading(true)
    req(`/packages/purchases/all${status ? `?status=${status}` : ''}`)
      .then((r: any) => setPurchases(r.results || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleFilter = (v: any) => { setFilter(v); load(v) }

  const updateStatus = async (id: any, status: any) => {
    setUpdating(id)
    await patch(`/packages/purchases/${id}`, { status })
    setPurchases(prev => prev.map(p => p.id === id ? { ...p, status } : p))
    setUpdating(null)
  }

  const exportExcel = () => {
    const rows = purchases.map((p: any) => ({
      'ID': p.id,
      'Customer': p.customer_name || '',
      'Package': p.package_name || '',
      'Purchase Date': p.purchase_date ? new Date(p.purchase_date).toLocaleDateString('en-IN') : '',
      'Expiry Date': p.expiry_date ? new Date(p.expiry_date).toLocaleDateString('en-IN') : 'No Expiry',
      'Status': p.status,
      'Amount Paid (₹)': p.amount_paid || 0,
      'Times Used': p.times_used || 0,
      'Max Uses': p.max_uses || '',
    }))
    downloadCSV(rows, `package_purchases_${filter || 'all'}.csv`)
  }

  const total = purchases.length
  const active = purchases.filter(p => p.status === 'active').length
  const pending = purchases.filter(p => p.status === 'pending').length
  const revenue = purchases.reduce((a, p) => a + parseFloat(p.amount_paid || 0), 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>📦 Package Purchases</h1>
        <button className="btn btn-primary btn-sm" onClick={exportExcel}>⬇️ Download Excel</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Purchases', val: total, bg: '#2196F3' },
          { label: 'Active', val: active, bg: '#4CAF50' },
          { label: 'Pending', val: pending, bg: '#FF9800' },
          { label: 'Revenue', val: `₹${revenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`, bg: '#9C27B0' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '14px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.75rem', marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Filter by Status:</label>
          <select value={filter} onChange={(e: any) => handleFilter(e.target.value)}
            style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="used">Used</option>
          </select>
        </div>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Customer</th><th>Package</th><th>Purchase Date</th><th>Expiry</th><th>Status</th><th>Amount</th><th>Uses</th><th>Action</th></tr>
            </thead>
            <tbody>
              {purchases.length === 0 && <tr><td colSpan={9} className="empty">No package purchases found</td></tr>}
              {purchases.map((p: any) => (
                <tr key={p.id}>
                  <td style={{ color: '#888', fontSize: '0.8rem' }}>{p.id}</td>
                  <td><strong>{p.customer_name || '—'}</strong></td>
                  <td style={{ fontSize: '0.85rem' }}>{p.package_name || '—'}</td>
                  <td style={{ fontSize: '0.8rem' }}>{p.purchase_date ? new Date(p.purchase_date).toLocaleDateString('en-IN') : '—'}</td>
                  <td style={{ fontSize: '0.8rem', color: '#888' }}>{p.expiry_date ? new Date(p.expiry_date).toLocaleDateString('en-IN') : 'No Expiry'}</td>
                  <td>
                    <span style={{ background: STATUS_COLORS[p.status] || '#888', color: '#fff', padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>
                      {p.status}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>₹{parseFloat(p.amount_paid || 0).toLocaleString()}</td>
                  <td style={{ textAlign: 'center', fontSize: '0.85rem' }}>{p.times_used || 0}/{p.max_uses || '∞'}</td>
                  <td>
                    <select value={p.status} onChange={(e: any) => updateStatus(p.id, e.target.value)}
                      disabled={updating === p.id}
                      style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.78rem', cursor: 'pointer' }}>
                      <option value="pending">Pending</option>
                      <option value="active">Active</option>
                      <option value="expired">Expired</option>
                      <option value="used">Used</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
