import { useState, useEffect } from 'react'
import { Search, Calendar, Truck } from 'lucide-react'

const req = async (m: string, p: string, b?: any) => {
  const r = await fetch('/api' + p, { method: m, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY_PLAN = { name: '', description: '', base_price_per_day: '', monthly_price: '', discount_percentage: 0, duration_months: 1, quantity_options: [250, 500, 1000], frequency_options: ['daily', 'alternate', 'weekdays', 'custom'], delivery_times: ['morning', 'evening'], is_active: true, display_order: 0 }

export default function AdminMilkSubscriptions() {
  const [tab, setTab] = useState<'plans' | 'subscriptions' | 'deliveries'>('plans')
  const [plans, setPlans] = useState<any[]>([])
  const [subs, setSubs] = useState<any[]>([])
  const [deliveries, setDeliveries] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split('T')[0])
  const [bulkLoading, setBulkLoading] = useState(false)
  const [planModal, setPlanModal] = useState<any>(null)
  const [planForm, setPlanForm] = useState<any>(EMPTY_PLAN)
  const [saving, setSaving] = useState(false)

  useEffect(() => { if (tab === 'plans') loadPlans() }, [tab])
  useEffect(() => { if (tab === 'subscriptions') loadSubs() }, [tab, statusFilter, search])
  useEffect(() => { if (tab === 'deliveries') loadDeliveries() }, [tab, deliveryDate])

  const loadPlans = async () => {
    setLoading(true)
    try {
      const data = await req('GET', '/subscriptions/milk/plans/all')
      setPlans(data.results || [])
    } catch {}
    setLoading(false)
  }

  const loadSubs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (statusFilter) params.set('status', statusFilter)
      if (search) params.set('search', search)
      const data = await req('GET', '/subscriptions/milk/admin/all?' + params)
      setSubs(data.results || [])
    } catch {}
    setLoading(false)
  }

  const loadDeliveries = async () => {
    try {
      const data = await req('GET', `/subscriptions/milk/admin/deliveries?date=${deliveryDate}`)
      setDeliveries(data.results || [])
    } catch {}
  }

  // ── Plan CRUD ───────────────────────────────────────────────────────────────
  const openAddPlan = () => { setPlanForm(EMPTY_PLAN); setPlanModal('add') }
  const openEditPlan = (p: any) => {
    setPlanForm({
      name: p.name, description: p.description || '', base_price_per_day: p.base_price_per_day,
      monthly_price: p.monthly_price, discount_percentage: p.discount_percentage || 0,
      duration_months: p.duration_months || 1,
      quantity_options: p.quantity_options || [250, 500, 1000],
      frequency_options: p.frequency_options || ['daily', 'alternate', 'weekdays', 'custom'],
      delivery_times: p.delivery_times || ['morning', 'evening'],
      is_active: p.is_active, display_order: p.display_order || 0
    })
    setPlanModal(p)
  }

  const savePlan = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      if (planModal === 'add') await req('POST', '/subscriptions/milk/plans', planForm)
      else await req('PUT', `/subscriptions/milk/plans/${planModal.id}`, planForm)
      setPlanModal(null); loadPlans()
    } catch (err: any) { alert(err.message) }
    setSaving(false)
  }

  const deletePlan = async (id: number, name: string) => {
    if (!confirm(`Delete plan "${name}"?`)) return
    try { await req('DELETE', `/subscriptions/milk/plans/${id}`); loadPlans() }
    catch (e: any) { alert(e.message) }
  }

  // ── Subscription actions ────────────────────────────────────────────────────
  const updateSubStatus = async (id: number, status: string) => {
    if (!confirm(`Set subscription #${id} to "${status}"?`)) return
    try { await req('PATCH', `/subscriptions/milk/admin/${id}`, { status }); loadSubs() }
    catch (e: any) { alert(e.message) }
  }

  // ── Delivery actions ────────────────────────────────────────────────────────
  const bulkDeliver = async () => {
    if (!confirm(`Log deliveries for all active subscriptions on ${deliveryDate}?`)) return
    setBulkLoading(true)
    try {
      const res = await req('POST', '/subscriptions/milk/admin/bulk-deliver', { delivery_date: deliveryDate, delivered_by: 'admin' })
      alert(`✅ ${res.delivered} deliveries logged for ${deliveryDate}`)
      loadDeliveries()
    } catch (e: any) { alert(e.message) }
    setBulkLoading(false)
  }

  const updateDeliveryStatus = async (id: number, status: string) => {
    try { await req('PATCH', `/subscriptions/milk/admin/deliveries/${id}`, { status }); loadDeliveries() }
    catch (e: any) { alert(e.message) }
  }

  const statusBadge = (s: string) => {
    const colors: Record<string, string> = { active: 'badge-green', paused: 'badge-yellow', cancelled: 'badge-red', expired: 'badge-gray', delivered: 'badge-green', skipped: 'badge-yellow', pending: 'badge-blue' }
    return <span className={`badge ${colors[s] || 'badge-gray'}`}>{s}</span>
  }

  const pf = (k: string, v: any) => setPlanForm((p: any) => ({ ...p, [k]: v }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>🥬 Veggie Box Subscriptions</h1>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, borderBottom: '2px solid #eee', paddingBottom: 8 }}>
        <button className={`btn btn-sm ${tab === 'plans' ? 'btn-primary' : ''}`} onClick={() => setTab('plans')}>
          📋 Veggie Box Plans
        </button>
        <button className={`btn btn-sm ${tab === 'subscriptions' ? 'btn-primary' : ''}`} onClick={() => setTab('subscriptions')}>
          👥 Subscriptions
        </button>
        <button className={`btn btn-sm ${tab === 'deliveries' ? 'btn-primary' : ''}`} onClick={() => setTab('deliveries')}>
          🚚 Delivery Log
        </button>
      </div>

      {/* ═══ PLANS TAB ═══ */}
      {tab === 'plans' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>Create veggie box subscription packages that customers can subscribe to. Set pricing, discounts, and delivery options.</p>
            <button className="btn btn-primary btn-sm" onClick={openAddPlan}>+ Add Plan</button>
          </div>

          {loading ? <div className="loader">Loading…</div> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
              {plans.map(p => (
                <div key={p.id} className="card" style={{ borderTop: `3px solid ${p.is_active ? '#2e7d32' : '#ccc'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{p.name}</div>
                      {p.description && <div style={{ fontSize: '0.8rem', color: '#666', marginTop: 4 }}>{p.description}</div>}
                    </div>
                    <span className={`badge ${p.is_active ? 'badge-green' : 'badge-gray'}`}>{p.is_active ? 'Active' : 'Off'}</span>
                  </div>
                  <div style={{ margin: '12px 0' }}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2e7d32' }}>₹{p.monthly_price}<span style={{ fontSize: '0.8rem', fontWeight: 400, color: '#888' }}>/month</span></div>
                    {p.discount_percentage > 0 && (
                      <div style={{ fontSize: '0.8rem', color: '#16a34a', fontWeight: 600, marginTop: 2 }}>
                        🏷️ {p.discount_percentage}% off vs daily price (₹{p.base_price_per_day}/day)
                      </div>
                    )}
                    {!p.discount_percentage && (
                      <div style={{ fontSize: '0.8rem', color: '#888', marginTop: 2 }}>Base: ₹{p.base_price_per_day}/day</div>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#888', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <span>📅 {p.duration_months}mo</span>
                    <span>📦 {(p.quantity_options || []).map((q: number) => q + 'ml').join(', ')}</span>
                    <span>🕐 {(p.delivery_times || []).join(', ')}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEditPlan(p)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => deletePlan(p.id, p.name)}>Delete</button>
                  </div>
                </div>
              ))}
              {plans.length === 0 && <p style={{ color: '#888', padding: 20 }}>No veggie box plans yet. Create one to get started!</p>}
            </div>
          )}
        </>
      )}

      {/* ═══ SUBSCRIPTIONS TAB ═══ */}
      {tab === 'subscriptions' && (
        <>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customer, phone, product..."
                style={{ width: '100%', padding: '8px 12px 8px 34px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.85rem' }} />
              <Search style={{ position: 'absolute', left: 10, top: 10, width: 16, height: 16, color: '#999' }} />
            </div>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
              style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.85rem' }}>
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="paused">Paused</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(120px,1fr))', gap: 12, marginBottom: 20 }}>
            <div className="card" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f59e0b' }}>{subs.filter(s => s.status === 'pending').length}</div>
              <div style={{ fontSize: '0.72rem', color: '#888' }}>Pending</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#2e7d32' }}>{subs.filter(s => s.status === 'active').length}</div>
              <div style={{ fontSize: '0.72rem', color: '#888' }}>Active</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#d97706' }}>{subs.filter(s => s.status === 'paused').length}</div>
              <div style={{ fontSize: '0.72rem', color: '#888' }}>Paused</div>
            </div>
            <div className="card" style={{ textAlign: 'center', padding: 14 }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#666' }}>{subs.length}</div>
              <div style={{ fontSize: '0.72rem', color: '#888' }}>Total</div>
            </div>
          </div>

          {loading ? <div className="loader">Loading…</div> : (
            <div style={{ overflowX: 'auto' }}>
              <table className="table" style={{ width: '100%', fontSize: '0.82rem' }}>
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Plan / Product</th>
                    <th>Qty</th>
                    <th>Frequency</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subs.map(sub => (
                    <tr key={sub.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{sub.customer_name || '—'}</div>
                        <div style={{ fontSize: '0.75rem', color: '#888' }}>{sub.customer_phone || ''}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 500 }}>{sub.product_name || '—'}</div>
                        {sub.plan_id && <div style={{ fontSize: '0.72rem', color: '#16a34a' }}>Plan #{sub.plan_id}</div>}
                      </td>
                      <td>{sub.quantity_ml}g</td>
                      <td style={{ textTransform: 'capitalize' }}>{sub.frequency} · {sub.delivery_time}</td>
                      <td>
                        {sub.monthly_amount > 0 ? <span style={{ fontWeight: 700, color: '#2e7d32' }}>₹{sub.monthly_amount}/mo</span> : <span style={{ color: '#888' }}>₹{sub.price_per_unit}/day</span>}
                      </td>
                      <td>{statusBadge(sub.status)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {sub.status === 'pending' && (
                            <button className="btn btn-primary btn-sm" style={{ fontSize: '0.7rem' }} onClick={() => updateSubStatus(sub.id, 'active')} title="Activate">
                              ✓
                            </button>
                          )}
                          {sub.status === 'active' && (
                            <button className="btn btn-sm" style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.7rem' }} onClick={() => updateSubStatus(sub.id, 'paused')} title="Pause">
                              ⏸
                            </button>
                          )}
                          {sub.status === 'paused' && (
                            <button className="btn btn-sm" style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.7rem' }} onClick={() => updateSubStatus(sub.id, 'active')} title="Resume">
                              ▶
                            </button>
                          )}
                          {(sub.status === 'active' || sub.status === 'paused' || sub.status === 'pending') && (
                            <button className="btn btn-sm btn-danger" style={{ fontSize: '0.7rem' }} onClick={() => updateSubStatus(sub.id, 'cancelled')} title="Cancel">
                              ✕
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {subs.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 30, color: '#999' }}>No veggie box subscriptions found</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* ═══ DELIVERIES TAB ═══ */}
      {tab === 'deliveries' && (
        <>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Calendar style={{ width: 16, height: 16, color: '#666' }} />
              <input type="date" value={deliveryDate} onChange={e => setDeliveryDate(e.target.value)}
                style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, fontSize: '0.85rem' }} />
            </div>
            <button className="btn btn-primary btn-sm" onClick={bulkDeliver} disabled={bulkLoading}
              style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Truck style={{ width: 14, height: 14 }} />
              {bulkLoading ? 'Logging...' : 'Mark All Delivered'}
            </button>
            <button className="btn btn-sm" onClick={loadDeliveries}>🔄 Refresh</button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="table" style={{ width: '100%', fontSize: '0.82rem' }}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Delivered By</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.map(d => (
                  <tr key={d.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{d.customer_name || '—'}</div>
                      <div style={{ fontSize: '0.75rem', color: '#888' }}>{d.customer_phone || ''}</div>
                    </td>
                    <td>{d.product_name || '—'}</td>
                    <td>{d.quantity_ml}g</td>
                    <td>{new Date(d.delivery_date).toLocaleDateString('en-IN')}</td>
                    <td>{statusBadge(d.status)}</td>
                    <td>{d.delivered_by || '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        {d.status !== 'delivered' && (
                          <button className="btn btn-sm" style={{ background: '#d1fae5', color: '#065f46', fontSize: '0.7rem' }} onClick={() => updateDeliveryStatus(d.id, 'delivered')}>
                            ✓
                          </button>
                        )}
                        {d.status !== 'skipped' && (
                          <button className="btn btn-sm" style={{ background: '#fef3c7', color: '#92400e', fontSize: '0.7rem' }} onClick={() => updateDeliveryStatus(d.id, 'skipped')}>
                            Skip
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {deliveries.length === 0 && <tr><td colSpan={7} style={{ textAlign: 'center', padding: 30, color: '#999' }}>No deliveries logged for {deliveryDate}</td></tr>}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ═══ PLAN MODAL ═══ */}
      {planModal && (
        <div className="modal-overlay" onClick={() => setPlanModal(null)}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{planModal === 'add' ? 'Add Veggie Box Plan' : 'Edit Veggie Box Plan'}</h2>
              <button className="modal-close" onClick={() => setPlanModal(null)}>×</button>
            </div>
            <form onSubmit={savePlan} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: '70vh', overflowY: 'auto', padding: '0 4px' }}>
              <div className="form-group">
                <label>Plan Name *</label>
                <input value={planForm.name} onChange={e => pf('name', e.target.value)} required placeholder="e.g. Cow Milk 500g - Daily" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={planForm.description} onChange={e => pf('description', e.target.value)} rows={2} placeholder="Fresh farm cow milk delivered daily to your doorstep" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Base Price/Day (₹) *</label>
                  <input type="number" step="0.01" value={planForm.base_price_per_day} onChange={e => pf('base_price_per_day', e.target.value)} required placeholder="25" />
                  <small style={{ color: '#888', fontSize: '0.7rem' }}>Retail daily price</small>
                </div>
                <div className="form-group">
                  <label>Monthly Price (₹) *</label>
                  <input type="number" step="0.01" value={planForm.monthly_price} onChange={e => pf('monthly_price', e.target.value)} required placeholder="675" />
                  <small style={{ color: '#888', fontSize: '0.7rem' }}>What subscriber pays</small>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Discount %</label>
                  <input type="number" value={planForm.discount_percentage} onChange={e => pf('discount_percentage', Number(e.target.value))} placeholder="10" />
                  <small style={{ color: '#888', fontSize: '0.7rem' }}>Savings vs buying daily</small>
                </div>
                <div className="form-group">
                  <label>Duration (months)</label>
                  <select value={planForm.duration_months} onChange={e => pf('duration_months', Number(e.target.value))}>
                    <option value={1}>1 month</option>
                    <option value={3}>3 months</option>
                    <option value={6}>6 months</option>
                    <option value={12}>12 months</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Quantity Options (ml)</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[250, 500, 1000, 2000].map(q => (
                    <label key={q} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem', cursor: 'pointer' }}>
                      <input type="checkbox" checked={(planForm.quantity_options || []).includes(q)}
                        onChange={e => pf('quantity_options', e.target.checked ? [...(planForm.quantity_options || []), q] : (planForm.quantity_options || []).filter((x: number) => x !== q))} />
                      {q}g
                    </label>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Delivery Times</label>
                <div style={{ display: 'flex', gap: 12 }}>
                  {['morning', 'evening'].map(t => (
                    <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.82rem', cursor: 'pointer', textTransform: 'capitalize' }}>
                      <input type="checkbox" checked={(planForm.delivery_times || []).includes(t)}
                        onChange={e => pf('delivery_times', e.target.checked ? [...(planForm.delivery_times || []), t] : (planForm.delivery_times || []).filter((x: string) => x !== t))} />
                      {t} ({t === 'morning' ? '6-8 AM' : '5-7 PM'})
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={planForm.is_active} onChange={e => pf('is_active', e.target.checked)} /> Active
                </label>
                <div className="form-group" style={{ margin: 0 }}>
                  <label style={{ fontSize: '0.75rem' }}>Display Order</label>
                  <input type="number" value={planForm.display_order} onChange={e => pf('display_order', Number(e.target.value))} style={{ width: 60 }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setPlanModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save Plan'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
