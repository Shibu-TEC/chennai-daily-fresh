import { useState, useEffect } from 'react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const STATUS_COLORS: any = { pending: '#FF9800', reviewing: '#2196F3', approved: '#4CAF50', rejected: '#F44336', fulfilled: '#9C27B0' }

export default function AdminSourcingRequests() {
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<any>(null)
  const [notes, setNotes] = useState('')
  const [price, setPrice] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/accounts/sourcing-requests').then(r => setRequests(r.results || r || [])).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const updateRequest = async (id: any, status: string) => {
    setSaving(true)
    try {
      await req('PATCH', `/accounts/sourcing-requests/${id}`, { status, admin_notes: notes, estimated_price: price || null })
      setSelected(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const openDetail = (r: any) => { setSelected(r); setNotes(r.admin_notes || ''); setPrice(r.estimated_price || '') }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>Product Sourcing Requests</h1>
        <span style={{ background: '#FF9800', color: '#fff', padding: '4px 12px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 600 }}>
          {requests.filter(r => r.status === 'pending').length} pending
        </span>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Product</th><th>Customer</th><th>Qty (kg)</th><th>Days</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              {requests.length === 0 && <tr><td colSpan={7} className="empty">No sourcing requests</td></tr>}
              {requests.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.product_name}</strong></td>
                  <td style={{ fontSize: '0.82rem' }}>{r.customer_name || r.username || '—'}</td>
                  <td>{r.quantity_kg || '—'}</td>
                  <td>{r.delivery_days || '—'}</td>
                  <td>
                    <span style={{ background: STATUS_COLORS[r.status] || '#888', color: '#fff', padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: '#888' }}>{r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => openDetail(r)}>Review</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Sourcing: {selected.product_name}</h2>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Customer', selected.customer_name || selected.username],
                ['Description', selected.description],
                ['Quantity', selected.quantity_kg ? `${selected.quantity_kg} kg` : '—'],
                ['Timeframe', selected.delivery_days ? `${selected.delivery_days} days` : '—'],
                ['Status', selected.status],
                ['Requested', selected.created_at ? new Date(selected.created_at).toLocaleDateString() : '—'],
              ].map(([k, v]) => v && (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f0f0f0', fontSize: '0.88rem' }}>
                  <span style={{ color: '#888' }}>{k}</span>
                  <span style={{ fontWeight: 600 }}>{v}</span>
                </div>
              ))}

              <div className="form-group" style={{ marginTop: 8 }}>
                <label>Estimated Price (₹/kg)</label>
                <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="e.g. 120" />
              </div>
              <div className="form-group">
                <label>Admin Notes</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} placeholder="Notes for the customer…" />
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                <button className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setSelected(null)}>Cancel</button>
                <button className="btn btn-sm" style={{ background: '#F44336', color: '#fff' }} onClick={() => updateRequest(selected.id, 'rejected')} disabled={saving}>Reject</button>
                <button className="btn btn-sm" style={{ background: '#2196F3', color: '#fff' }} onClick={() => updateRequest(selected.id, 'reviewing')} disabled={saving}>Mark Reviewing</button>
                <button className="btn btn-primary btn-sm" onClick={() => updateRequest(selected.id, 'approved')} disabled={saving}>{saving ? 'Saving…' : 'Approve'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
