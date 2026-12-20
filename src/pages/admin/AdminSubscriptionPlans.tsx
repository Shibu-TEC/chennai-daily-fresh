import { useState, useEffect } from 'react'

const req = async (m: string, p: string, b?: any) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: b ? JSON.stringify(b) : undefined
  })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY = {
  name: '', price: '', duration_months: 1, duration_days: 30,
  discount_percentage: 0, description: '', is_active: true,
  free_delivery: false, priority_support: false, early_access: false,
  badge_color: '#FFD700', display_order: 0
}

export default function AdminSubscriptionPlans() {
  const [plans, setPlans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/accounts/subscription-plans-all')
      .then(r => setPlans(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      if (modal === 'add') await req('POST', '/accounts/subscription-plans', form)
      else await req('PUT', `/accounts/subscription-plans/${modal.id}`, form)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, name: string) => {
    if (!confirm(`Delete plan "${name}"?`)) return
    await req('DELETE', `/accounts/subscription-plans/${id}`)
    load()
  }

  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (p: any) => {
    setForm({
      name: p.name, price: p.price,
      duration_months: p.duration_months || 1,
      duration_days: p.duration_days || 30,
      discount_percentage: p.discount_percentage || 0,
      description: p.description || '',
      is_active: p.is_active !== false,
      free_delivery: p.free_delivery || false,
      priority_support: p.priority_support || false,
      early_access: p.early_access || false,
      badge_color: p.badge_color || '#FFD700',
      display_order: p.display_order || 0,
    })
    setModal(p)
  }

  const BADGE_PRESETS = [
    { label: 'Silver', color: '#C0C0C0' },
    { label: 'Gold', color: '#FFD700' },
    { label: 'Platinum', color: '#E5E4E2' },
    { label: 'Green', color: '#16a34a' },
    { label: 'Blue', color: '#2563eb' },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>📋 Subscription Plans</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add Plan</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))', gap: 16, marginBottom: 24 }}>
        {loading ? <div className="loader">Loading…</div> : plans.map(p => (
          <div key={p.id} className="card" style={{ borderTop: `4px solid ${p.badge_color || '#FFD700'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{p.name}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2e7d32', margin: '4px 0' }}>₹{p.price}</div>
                <div style={{ fontSize: '0.8rem', color: '#888' }}>
                  {p.duration_months || 1} month{p.duration_months > 1 ? 's' : ''} · {p.discount_percentage}% off
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                  {p.free_delivery && <span style={{ background: '#e3f2fd', color: '#1565c0', fontSize: '0.7rem', padding: '2px 7px', borderRadius: 20, fontWeight: 600 }}>Free Delivery</span>}
                  {p.priority_support && <span style={{ background: '#fce4ec', color: '#c62828', fontSize: '0.7rem', padding: '2px 7px', borderRadius: 20, fontWeight: 600 }}>Priority Support</span>}
                  {p.early_access && <span style={{ background: '#f3e5f5', color: '#6a1b9a', fontSize: '0.7rem', padding: '2px 7px', borderRadius: 20, fontWeight: 600 }}>Early Access</span>}
                </div>
                {p.description && <div style={{ fontSize: '0.78rem', color: '#666', marginTop: 6, lineHeight: 1.4 }}>{p.description}</div>}
              </div>
              <span className={`badge ${p.is_active ? 'badge-green' : 'badge-gray'}`}>{p.is_active ? 'Active' : 'Off'}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => del(p.id, p.name)}>Delete</button>
            </div>
          </div>
        ))}
        {!loading && plans.length === 0 && <p style={{ color: '#888' }}>No plans yet. Add one to show on the website.</p>}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 480, maxHeight: '92vh', overflowY: 'auto' }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Subscription Plan' : 'Edit Plan'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

              {/* Basic Info */}
              <div className="form-group"><label>Plan Name *</label><input value={form.name} onChange={e => f('name', e.target.value)} required placeholder="e.g. Gold, Silver, Platinum" /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group"><label>Price (₹) *</label><input type="number" step="0.01" value={form.price} onChange={e => f('price', e.target.value)} required /></div>
                <div className="form-group"><label>Duration (months)</label><input type="number" min="1" value={form.duration_months} onChange={e => f('duration_months', parseInt(e.target.value))} /></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group"><label>Discount %</label><input type="number" step="0.01" min="0" max="100" value={form.discount_percentage} onChange={e => f('discount_percentage', parseFloat(e.target.value))} /></div>
                <div className="form-group"><label>Display Order</label><input type="number" value={form.display_order} onChange={e => f('display_order', parseInt(e.target.value))} /></div>
              </div>
              <div className="form-group"><label>Description</label><textarea value={form.description} onChange={e => f('description', e.target.value)} rows={2} placeholder="Short description shown on plan card" /></div>

              {/* Badge Color */}
              <div className="form-group">
                <label>Badge Color</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                  {BADGE_PRESETS.map(b => (
                    <button key={b.color} type="button"
                      onClick={() => f('badge_color', b.color)}
                      style={{ padding: '4px 10px', borderRadius: 20, border: `2px solid ${form.badge_color === b.color ? '#000' : '#ddd'}`, background: b.color, fontSize: '0.78rem', cursor: 'pointer', fontWeight: 600 }}>
                      {b.label}
                    </button>
                  ))}
                </div>
                <input type="color" value={form.badge_color} onChange={e => f('badge_color', e.target.value)} style={{ width: 48, height: 32, border: 'none', cursor: 'pointer' }} />
              </div>

              {/* Perks */}
              <div style={{ background: '#f9fdf9', padding: '12px 14px', borderRadius: 8 }}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#2e7d32', marginBottom: 8 }}>Plan Perks</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.free_delivery} onChange={e => f('free_delivery', e.target.checked)} />
                    Free delivery on all orders
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.priority_support} onChange={e => f('priority_support', e.target.checked)} />
                    Priority customer support
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.early_access} onChange={e => f('early_access', e.target.checked)} />
                    Early access to new products
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.is_active} onChange={e => f('is_active', e.target.checked)} />
                    Active (visible on website)
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save Plan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
