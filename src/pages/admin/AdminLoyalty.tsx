import { useState, useEffect } from 'react'
import { Star, Plus, Minus } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminLoyalty() {
  const [balances, setBalances] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [adjustModal, setAdjustModal] = useState<any>(null)
  const [adjustForm, setAdjustForm] = useState({ points: '', reason: 'bonus' })
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<any>(null)

  const load = () => {
    setLoading(true)
    req('GET', '/loyalty/admin/balances')
      .then(r => setBalances(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const adjust = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const res = await req('POST', '/loyalty/admin/adjust', {
        user_id: adjustModal.id,
        points: parseInt(adjustForm.points),
        reason: adjustForm.reason
      })
      setResult({ ok: true, message: res.message })
      setAdjustModal(null)
      load()
    } catch (err: any) { setResult({ ok: false, message: err.message }) }
    setSaving(false)
  }

  const totalPoints = balances.reduce((s, b) => s + parseInt(b.balance || 0), 0)
  const totalValue = (totalPoints * 0.10).toFixed(0)

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
          <Star className="w-5 h-5 text-yellow-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">Loyalty Points</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Active Users', val: balances.filter(b => b.balance > 0).length, bg: '#2196F3' },
          { label: 'Total Points Issued', val: totalPoints.toLocaleString(), bg: '#FF9800' },
          { label: 'Total Value (₹)', val: `₹${totalValue}`, bg: '#9C27B0' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '14px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.75rem' }}>{c.label}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      {result && (
        <div style={{ background: result.ok ? '#e8f5e9' : '#ffebee', color: result.ok ? '#2e7d32' : '#c62828', padding: '10px 14px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>
          {result.ok ? '✅' : '❌'} {result.message}
        </div>
      )}

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Customer</th><th>Phone</th><th>Points Balance</th><th>Value (₹)</th><th>Actions</th></tr></thead>
            <tbody>
              {balances.length === 0 && <tr><td colSpan={5} className="empty">No loyalty data yet</td></tr>}
              {balances.map(b => (
                <tr key={b.id}>
                  <td><strong>{b.first_name || b.username}</strong></td>
                  <td style={{ fontSize: '0.82rem' }}>{b.phone || '—'}</td>
                  <td>
                    <span style={{ background: b.balance > 0 ? '#e8f5e9' : '#f5f5f5', color: b.balance > 0 ? '#2e7d32' : '#888', padding: '3px 10px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 700 }}>
                      {b.balance} pts
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem', color: '#2e7d32', fontWeight: 600 }}>₹{(b.balance * 0.10).toFixed(2)}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => { setAdjustModal(b); setAdjustForm({ points: '', reason: 'bonus' }); setResult(null) }}>
                      Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {adjustModal && (
        <div className="modal-overlay" onClick={() => setAdjustModal(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Adjust Points: {adjustModal.first_name || adjustModal.username}</h2>
              <button className="modal-close" onClick={() => setAdjustModal(null)}>×</button>
            </div>
            <div style={{ marginBottom: 12, fontSize: '0.85rem', color: '#666' }}>
              Current balance: <strong>{adjustModal.balance} points</strong> (₹{(adjustModal.balance * 0.10).toFixed(2)})
            </div>
            <form onSubmit={adjust} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group">
                <label>Points to Add/Remove</label>
                <input type="number" value={adjustForm.points} onChange={e => setAdjustForm(p => ({ ...p, points: e.target.value }))} placeholder="e.g. 100 to add, -50 to remove" required />
                <small style={{ color: '#888', fontSize: '0.72rem' }}>Positive = add points. Negative = deduct.</small>
              </div>
              <div className="form-group">
                <label>Reason</label>
                <select value={adjustForm.reason} onChange={e => setAdjustForm(p => ({ ...p, reason: e.target.value }))} style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}>
                  <option value="bonus">Bonus</option>
                  <option value="correction">Correction</option>
                  <option value="refund">Refund</option>
                  <option value="manual">Manual</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setAdjustModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save Adjustment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
