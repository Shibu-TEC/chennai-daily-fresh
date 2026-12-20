import { useState, useEffect } from 'react'
import { Gift } from 'lucide-react'

const req = (p: string) => fetch('/api' + p, { credentials: 'include' }).then(r => r.json())

export default function AdminReferrals() {
  const [referrals, setReferrals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    req('/referrals/admin/all')
      .then(r => setReferrals(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const totalUses = referrals.reduce((s, r) => s + parseInt(r.uses || 0), 0)
  const totalRewarded = referrals.reduce((s, r) => s + parseInt(r.rewarded_uses || 0), 0)
  const pointsAwarded = totalRewarded * 100

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <Gift className="w-5 h-5 text-brand-500" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">Referral Codes</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Referral Codes', val: referrals.length, bg: '#2196F3' },
          { label: 'Total Referrals Made', val: totalUses, bg: '#4CAF50' },
          { label: 'Points Awarded', val: `${pointsAwarded.toLocaleString()} pts`, bg: '#FF9800' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '14px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.75rem' }}>{c.label}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Referral Code</th>
                <th>Times Used</th>
                <th>Rewarded Uses</th>
                <th>Points Earned</th>
              </tr>
            </thead>
            <tbody>
              {referrals.length === 0 && <tr><td colSpan={5} className="empty">No referral codes yet</td></tr>}
              {referrals.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.first_name || r.username}</strong></td>
                  <td>
                    <code style={{ background: '#e8f5e9', color: '#2e7d32', padding: '2px 8px', borderRadius: 6, fontSize: '0.9rem', fontWeight: 700, letterSpacing: 2 }}>
                      {r.code}
                    </code>
                  </td>
                  <td style={{ textAlign: 'center', fontWeight: 700 }}>{r.uses || 0}</td>
                  <td style={{ textAlign: 'center' }}>{r.rewarded_uses || 0}</td>
                  <td style={{ color: '#2e7d32', fontWeight: 600 }}>{(r.rewarded_uses || 0) * r.reward_points} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ marginTop: 20, padding: '14px 16px', background: '#e3f2fd', borderRadius: 10, fontSize: '0.82rem', color: '#1565c0' }}>
        <strong>How it works:</strong> Each customer gets a unique referral code. When a new user signs up using their code, the referrer earns <strong>100 loyalty points</strong> and the new user gets <strong>50 bonus points</strong>.
      </div>
    </div>
  )
}
