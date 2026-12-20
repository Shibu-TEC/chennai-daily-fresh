import { useState, useEffect } from 'react'

const req = async (m: string, p: string, b?: any) => {
  const r = await fetch('/api' + p, { method: m, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const STATUS_COLORS: Record<string, string> = { active: '#4CAF50', pending: '#FF9800', expired: '#F44336', cancelled: '#9E9E9E', upgraded: '#2196F3', rejected: '#F44336' }

export default function AdminSubscriptionDashboard() {
  const [subs, setSubs] = useState<any[]>([])
  const [plans, setPlans] = useState<any[]>([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)
  const [proofModal, setProofModal] = useState<any>(null)

  const load = async (status = '') => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (status) params.set('status', status)
      const [s, p] = await Promise.all([
        req('GET', '/accounts/subscriptions?' + params),
        req('GET', '/subscriptions/plans'),
      ])
      setSubs(s.results || [])
      setPlans(p.results || [])
    } catch {}
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleFilter = (v: string) => { setFilter(v); load(v) }

  const activate = async (id: number) => {
    if (!confirm('Activate this subscription? Payment verified?')) return
    try {
      await req('POST', `/subscriptions/admin/activate/${id}`)
      alert('✅ Subscription activated!')
      load(filter)
    } catch (e: any) { alert(e.message) }
  }

  const reject = async (id: number) => {
    const reason = prompt('Reason for rejection:')
    if (reason === null) return
    try {
      await req('POST', `/subscriptions/admin/reject/${id}`, { reason: reason || 'Payment not verified' })
      alert('Subscription rejected')
      load(filter)
    } catch (e: any) { alert(e.message) }
  }

  const total = subs.length
  const active = subs.filter(s => s.status === 'active').length
  const pending = subs.filter(s => s.status === 'pending').length
  const revenue = subs.filter(s => s.status === 'active').reduce((a, s) => a + parseFloat(s.amount_paid || 0), 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>⭐ Subscription Dashboard</h1>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total', val: total, bg: '#2196F3' },
          { label: 'Active', val: active, bg: '#4CAF50' },
          { label: 'Pending Approval', val: pending, bg: '#FF9800' },
          { label: 'Revenue', val: `₹${revenue.toLocaleString()}`, bg: '#9C27B0' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '18px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.78rem', marginBottom: 6 }}>{c.label}</div>
            <div style={{ fontSize: '1.7rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      {/* Pending Approvals Section */}
      {subs.filter(s => s.status === 'pending').length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 12, color: '#f59e0b' }}>⏳ Pending Approvals ({subs.filter(s => s.status === 'pending').length})</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 14 }}>
            {subs.filter(s => s.status === 'pending').map(s => (
              <div key={s.id} className="card" style={{ borderLeft: '4px solid #f59e0b' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{s.customer_name || '—'}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>{s.customer_phone || ''}</div>
                  </div>
                  <span style={{ padding: '2px 8px', background: s.payment_status === 'pending_verification' ? '#dbeafe' : '#fef3c7', color: s.payment_status === 'pending_verification' ? '#1d4ed8' : '#92400e', fontSize: '0.7rem', fontWeight: 700, borderRadius: 12 }}>
                    {s.payment_status === 'pending_verification' ? 'PROOF UPLOADED' : 'AWAITING PAYMENT'}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
                  <strong>{s.plan_name}</strong> — ₹{s.amount_paid}
                  {s.admin_notes && <div style={{ fontSize: '0.75rem', color: '#666', marginTop: 2 }}>{s.admin_notes}</div>}
                </div>

                {/* Payment Proof */}
                {s.payment_proof && (
                  <div style={{ marginBottom: 12 }}>
                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#555', marginBottom: 4 }}>Payment Proof:</p>
                    <img src={s.payment_proof} alt="Payment proof"
                      onClick={() => setProofModal(s.payment_proof)}
                      style={{ width: '100%', maxHeight: 140, objectFit: 'contain', borderRadius: 8, border: '1px solid #eee', cursor: 'pointer' }} />
                  </div>
                )}

                {!s.payment_proof && (
                  <div style={{ padding: '10px', background: '#fef3c7', borderRadius: 8, marginBottom: 12, fontSize: '0.78rem', color: '#92400e' }}>
                    ⚠️ No payment proof uploaded yet
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary btn-sm" style={{ flex: 1 }} onClick={() => activate(s.id)}>
                    ✓ Activate
                  </button>
                  <button className="btn btn-danger btn-sm" style={{ flex: 1 }} onClick={() => reject(s.id)}>
                    ✕ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All Subscriptions Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>All Subscriptions</h3>
          <select value={filter} onChange={e => handleFilter(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }}>
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="upgraded">Upgraded</option>
            <option value="expired">Expired</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
        {loading ? <div className="loader">Loading…</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="table" style={{ width: '100%', fontSize: '0.82rem' }}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Plan</th>
                  <th>Amount</th>
                  <th>Start</th>
                  <th>End</th>
                  <th>Days Left</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {subs.length === 0 && <tr><td colSpan={8} style={{ textAlign: 'center', padding: 30, color: '#999' }}>No subscriptions found</td></tr>}
                {subs.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{s.customer_name || '—'}</div>
                      <div style={{ fontSize: '0.72rem', color: '#888' }}>{s.customer_phone || ''}</div>
                    </td>
                    <td><span style={{ fontWeight: 600 }}>{s.plan_name}</span></td>
                    <td>₹{parseFloat(s.amount_paid || 0).toFixed(0)}</td>
                    <td style={{ fontSize: '0.78rem' }}>{s.start_date ? new Date(s.start_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—'}</td>
                    <td style={{ fontSize: '0.78rem' }}>{s.end_date ? new Date(s.end_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—'}</td>
                    <td>{s.status === 'active' ? s.days_remaining : '—'}</td>
                    <td><span style={{ padding: '2px 8px', background: STATUS_COLORS[s.status] || '#888', color: '#fff', borderRadius: 10, fontSize: '0.72rem', fontWeight: 700 }}>{s.status}</span></td>
                    <td>
                      {s.status === 'pending' && (
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button className="btn btn-primary btn-sm" style={{ fontSize: '0.7rem' }} onClick={() => activate(s.id)}>✓</button>
                          <button className="btn btn-danger btn-sm" style={{ fontSize: '0.7rem' }} onClick={() => reject(s.id)}>✕</button>
                        </div>
                      )}
                      {s.payment_proof && s.status === 'pending' && (
                        <button className="btn btn-sm" style={{ fontSize: '0.68rem', marginTop: 4 }} onClick={() => setProofModal(s.payment_proof)}>
                          📷 Proof
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Proof Modal */}
      {proofModal && (
        <div className="modal-overlay" onClick={() => setProofModal(null)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 16, maxWidth: '90vw', maxHeight: '80vh' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>Payment Proof</h3>
              <button onClick={() => setProofModal(null)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer' }}>×</button>
            </div>
            <img src={proofModal} alt="Payment proof" style={{ maxWidth: '100%', maxHeight: '60vh', objectFit: 'contain', borderRadius: 8 }} />
          </div>
        </div>
      )}
    </div>
  )
}
