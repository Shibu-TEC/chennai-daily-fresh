import { useState, useEffect } from 'react'

const req = async (m: any, p: any, b?: any) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: b ? JSON.stringify(b) : undefined
  })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY = { code: '', discount_type: 'percentage', discount_value: '', min_order_amount: 0,
  max_uses: '', max_uses_per_user: 0, is_active: true, valid_from: '', valid_until: '' }

export default function AdminPromoCodes() {
  const [codes, setCodes] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    setError('')
    req('GET', '/orders/promo-codes')
      .then((r: any) => setCodes(r.results || r || []))
      .catch((err: any) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      if (modal === 'add') await req('POST', '/orders/promo-codes', form)
      else await req('PUT', `/orders/promo-codes/${modal.id}`, form)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, code: any) => {
    if (!confirm(`Delete promo code "${code}"?`)) return
    await req('DELETE', `/orders/promo-codes/${id}`)
    load()
  }

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (c: any) => { setForm({
    code: c.code, discount_type: c.discount_type, discount_value: c.discount_value,
    min_order_amount: c.min_order_amount || 0, max_uses: c.max_uses || '',
    max_uses_per_user: c.max_uses_per_user || 0,
    is_active: c.is_active,
    valid_from: c.valid_from ? c.valid_from.split('T')[0] : '',
    valid_until: c.valid_until ? c.valid_until.split('T')[0] : ''
  }); setModal(c) }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>🎟️ Promo Codes</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add Code</button>
      </div>

      <div className="table-wrap">
        {error && (
          <div style={{ padding: '12px 16px', background: '#fff5f5', color: '#c53030', fontSize: '0.85rem', borderBottom: '1px solid #fed7d7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>⚠️ {error}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {error.includes('authenticated') && <a href="/login" style={{ color: '#2e7d32', fontWeight: 700, fontSize: '0.82rem' }}>→ Login again</a>}
              <button style={{ background: 'none', border: 'none', color: '#2e7d32', cursor: 'pointer', fontWeight: 700 }} onClick={load}>Retry</button>
            </div>
          </div>
        )}
        {loading ? <div className="loader">Loading…</div> : (
          <table>
            <thead><tr><th>Code</th><th>Type</th><th>Value</th><th>Min Order</th><th>Uses</th><th>Valid Until</th><th>Active</th><th>Actions</th></tr></thead>
            <tbody>
              {codes.length === 0 && <tr><td colSpan={8} className="empty">No promo codes yet</td></tr>}
              {codes.map((c: any) => (
                <tr key={c.id}>
                  <td><strong style={{ fontFamily: 'monospace', background: '#f5f5f5', padding: '2px 8px', borderRadius: 4 }}>{c.code}</strong></td>
                  <td style={{ textTransform: 'capitalize', fontSize: '0.85rem' }}>{c.discount_type}</td>
                  <td>{c.discount_type === 'percentage' ? `${c.discount_value}%` : `₹${c.discount_value}`}</td>
                  <td>₹{c.min_order_amount || 0}</td>
                  <td style={{ fontSize: '0.85rem' }}>{c.used_count || 0}{c.max_uses ? ` / ${c.max_uses}` : ''}</td>
                  <td style={{ fontSize: '0.8rem', color: '#888' }}>{c.valid_until ? new Date(c.valid_until).toLocaleDateString() : '—'}</td>
                  <td><span className={`badge ${c.is_active ? 'badge-green' : 'badge-gray'}`}>{c.is_active ? 'Active' : 'Off'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(c.id, c.code)}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 440 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Promo Code' : 'Edit Promo Code'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group"><label>Code *</label><input value={form.code} onChange={(e: any) => f('code', e.target.value.toUpperCase())} required style={{ fontFamily: 'monospace', fontWeight: 700 }} /></div>
              <div className="form-group">
                <label>Discount Type</label>
                <select value={form.discount_type} onChange={(e: any) => f('discount_type', e.target.value)} style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}>
                  <option value="percentage">Percentage (%)</option>
                  <option value="fixed">Fixed Amount (₹)</option>
                  <option value="free_delivery">Free Delivery</option>
                </select>
              </div>
              {form.discount_type !== 'free_delivery' && (
                <div className="form-group"><label>Discount Value *</label><input type="number" step="0.01" value={form.discount_value} onChange={(e: any) => f('discount_value', e.target.value)} required={form.discount_type !== 'free_delivery'} /></div>
              )}
              <div className="form-group"><label>Min Order Amount (₹)</label><input type="number" step="0.01" value={form.min_order_amount} onChange={(e: any) => f('min_order_amount', e.target.value)} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="form-group"><label>Max Uses (global)</label><input type="number" value={form.max_uses} onChange={(e: any) => f('max_uses', e.target.value)} placeholder="Unlimited" /></div>
                <div className="form-group"><label>Max Uses Per User</label><input type="number" value={form.max_uses_per_user} onChange={(e: any) => f('max_uses_per_user', e.target.value)} placeholder="0 = unlimited" /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <div className="form-group"><label>Valid From</label><input type="date" value={form.valid_from} onChange={(e: any) => f('valid_from', e.target.value)} /></div>
                <div className="form-group"><label>Valid Until</label><input type="date" value={form.valid_until} onChange={(e: any) => f('valid_until', e.target.value)} /></div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active} onChange={(e: any) => f('is_active', e.target.checked)} /> Active
              </label>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
