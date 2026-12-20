import { useState, useEffect } from 'react'
import { Star, Plus, Minus } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminLoyalty() {
  const [balances, setBalances] = useState<any[]>([])
  const [history, setHistory] = useState<any[]>([])
  const [cfg, setCfg] = useState<any>({ rewards_enabled: true, points_per_100: 1, point_value: 0.10, min_redeem_points: 10, referral_referrer_points: 100, referral_new_user_points: 50 })
  const [savingCfg, setSavingCfg] = useState(false)
  const [loading, setLoading] = useState(true)
  const [adjustModal, setAdjustModal] = useState<any>(null)
  const [adjustForm, setAdjustForm] = useState({ points: '', reason: 'bonus' })
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState<any>(null)

  const load = () => {
    setLoading(true)
    Promise.all([
      req('GET', '/loyalty/admin/balances').then(r => setBalances(r.results || [])),
      req('GET', '/loyalty/admin/history').then(r => setHistory(r.results || [])),
      req('GET', '/loyalty/admin/config').then(r => { if (r && r.points_per_100 !== undefined) setCfg(r) }),
    ]).catch(() => {}).finally(() => setLoading(false))
  }

  const saveConfig = async (e: any) => {
    e.preventDefault(); setSavingCfg(true)
    try {
      const r = await req('PUT', '/loyalty/admin/config', cfg)
      if (r.ok) setResult({ ok: true, message: 'Points calculation rules saved!' })
      else setResult({ ok: false, message: r.error || 'Failed to save rules' })
    } catch (err: any) { setResult({ ok: false, message: err.message }) }
    setSavingCfg(false)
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

  const ptVal = Number(cfg.point_value || 0.10)
  const totalPoints = balances.reduce((s, b) => s + parseInt(b.balance || 0), 0)
  const totalValue = (totalPoints * ptVal).toFixed(0)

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

      <form onSubmit={saveConfig} className="card" style={{ marginBottom: 20, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 10 }}>
          <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700 }}>Points Calculation &amp; Referral Rules</h3>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={cfg.rewards_enabled !== false} onChange={e => setCfg((p: any) => ({ ...p, rewards_enabled: e.target.checked }))} />
            Rewards Enabled
          </label>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          <div className="form-group"><label style={{ fontSize: '0.75rem' }}>Points per ₹100</label><input type="number" min="0" value={cfg.points_per_100} onChange={e => setCfg((p: any) => ({ ...p, points_per_100: e.target.value }))} /></div>
          <div className="form-group"><label style={{ fontSize: '0.75rem' }}>₹ Value per 1 pt</label><input type="number" step="0.01" min="0.01" value={cfg.point_value} onChange={e => setCfg((p: any) => ({ ...p, point_value: e.target.value }))} /></div>
          <div className="form-group"><label style={{ fontSize: '0.75rem' }}>Min Redeem (pts)</label><input type="number" min="1" value={cfg.min_redeem_points} onChange={e => setCfg((p: any) => ({ ...p, min_redeem_points: e.target.value }))} /></div>
          <div className="form-group"><label style={{ fontSize: '0.75rem' }}>Referrer Bonus (pts)</label><input type="number" min="0" value={cfg.referral_referrer_points} onChange={e => setCfg((p: any) => ({ ...p, referral_referrer_points: e.target.value }))} /></div>
          <div className="form-group"><label style={{ fontSize: '0.75rem' }}>New User Bonus (pts)</label><input type="number" min="0" value={cfg.referral_new_user_points} onChange={e => setCfg((p: any) => ({ ...p, referral_new_user_points: e.target.value }))} /></div>
        </div>
        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span style={{ fontSize: '0.75rem', color: '#666' }}>Preview: 100 pts = ₹{(100 * ptVal).toFixed(2)} discount</span>
          <button type="submit" className="btn btn-primary btn-sm" disabled={savingCfg}>{savingCfg ? 'Saving…' : 'Save Rules'}</button>
        </div>
      </form>

      {loading ? <div className="loader">Loading…</div> : (
        <>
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
                  <td style={{ fontSize: '0.85rem', color: '#2e7d32', fontWeight: 600 }}>₹{(b.balance * ptVal).toFixed(2)}</td>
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

          <div className="table-wrap" style={{ marginTop: 22 }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #eee', fontWeight: 700, fontSize: '0.95rem' }}>
              Customer Points History (Earned &amp; Reduced)
            </div>
            <table>
              <thead><tr><th>Customer</th><th>Phone</th><th>Points</th><th>Reason</th><th>Reference</th><th>Date</th></tr></thead>
              <tbody>
                {history.length === 0 && <tr><td colSpan={6} className="empty">No points transactions yet</td></tr>}
                {history.map((h: any) => (
                  <tr key={h.id}>
                    <td><strong>{h.first_name || h.username}</strong></td>
                    <td style={{ fontSize: '0.8rem' }}>{h.phone || '—'}</td>
                    <td>
                      <span style={{ color: Number(h.points) >= 0 ? '#2e7d32' : '#c62828', fontWeight: 700 }}>
                        {Number(h.points) >= 0 ? `+${h.points}` : h.points} pts
                      </span>
                    </td>
                    <td style={{ fontSize: '0.8rem', textTransform: 'capitalize' }}>{String(h.reason || 'points').replace(/_/g, ' ')}</td>
                    <td style={{ fontSize: '0.8rem', fontFamily: 'monospace' }}>{h.reference || '—'}</td>
                    <td style={{ fontSize: '0.78rem', color: '#666' }}>{h.created_at ? new Date(h.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {adjustModal && (
        <div className="modal-overlay" onClick={() => setAdjustModal(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Adjust Points: {adjustModal.first_name || adjustModal.username}</h2>
              <button className="modal-close" onClick={() => setAdjustModal(null)}>×</button>
            </div>
            <div style={{ marginBottom: 12, fontSize: '0.85rem', color: '#666' }}>
              Current balance: <strong>{adjustModal.balance} points</strong> (₹{(adjustModal.balance * ptVal).toFixed(2)})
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
