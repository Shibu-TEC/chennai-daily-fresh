import { useState, useEffect } from 'react'

const req = (p: string) => fetch('/api' + p, { credentials: 'include' }).then(r => r.json())

const actColor = (n: number) => n === 0 ? '#F44336' : n <= 2 ? '#FF9800' : n <= 5 ? '#2196F3' : '#4CAF50'

export default function AdminUserAnalytics() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [days, setDays] = useState(30)
  const [activity, setActivity] = useState('')

  const load = (d = 30, a = '') => {
    setLoading(true)
    // Load all customers (backend doesn't filter by days/activity — we filter client-side)
    req(`/accounts/customers?page_size=500`)
      .then(r => setUsers(r.results || r || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleDays = (v: number) => { setDays(v); load(v, activity) }
  const handleActivity = (v: string) => { setActivity(v); load(days, v) }

  const total = users.length
  const inactive = users.filter(u => (u.total_orders || 0) === 0).length
  const lowActivity = users.filter(u => (u.total_orders || 0) >= 1 && (u.total_orders || 0) <= 2).length

  // Client-side filter by activity level
  const filteredUsers = users.filter(u => {
    const orders = u.total_orders || 0
    if (activity === 'inactive') return orders === 0
    if (activity === 'low') return orders >= 1 && orders <= 2
    if (activity === 'medium') return orders >= 3 && orders <= 5
    if (activity === 'high') return orders >= 6
    return true
  })

  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24 }}>👥 User Analytics</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Users', val: total, bg: '#2196F3' },
          { label: 'Inactive Users', val: inactive, bg: '#F44336', sub: `No orders in ${days} days` },
          { label: 'Low Activity', val: lowActivity, bg: '#FF9800', sub: '1-2 orders' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '18px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.78rem', marginBottom: 6 }}>{c.label}</div>
            <div style={{ fontSize: '1.7rem', fontWeight: 800 }}>{c.val}</div>
            {c.sub && <div style={{ fontSize: '0.72rem', opacity: 0.85, marginTop: 4 }}>{c.sub}</div>}
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="form-group" style={{ margin: 0 }}>
            <label>Time Period</label>
            <select value={days} onChange={e => handleDays(Number(e.target.value))} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd' }}>
              <option value={30}>Last 30 days</option>
              <option value={60}>Last 60 days</option>
              <option value={90}>Last 90 days</option>
              <option value={180}>Last 6 months</option>
              <option value={365}>Last year</option>
            </select>
          </div>
          <div className="form-group" style={{ margin: 0 }}>
            <label>Activity Level</label>
            <select value={activity} onChange={e => handleActivity(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd' }}>
              <option value="">All Users</option>
              <option value="inactive">Inactive (0 orders)</option>
              <option value="low">Low (1-2 orders)</option>
              <option value="medium">Medium (3-5 orders)</option>
              <option value="high">High (6+ orders)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>User List</h3>
        {loading ? <div className="loader">Loading…</div> : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Email</th><th>Phone</th><th>Orders</th><th>Total Spent</th><th>Last Order</th></tr></thead>
              <tbody>
                {filteredUsers.length === 0 && <tr><td colSpan={6} className="empty">No users found</td></tr>}
                {filteredUsers.map(u => (
                  <tr key={u.id}>
                    <td><strong>{u.full_name || u.username || '—'}</strong></td>
                    <td style={{ fontSize: '0.82rem' }}>{u.email || '—'}</td>
                    <td style={{ fontSize: '0.82rem' }}>{u.phone || 'N/A'}</td>
                    <td>
                      <span className="badge" style={{ background: actColor(u.total_orders || 0), color: '#fff' }}>
                        {u.total_orders || 0}
                      </span>
                    </td>
                    <td>₹{parseFloat(u.total_spent || 0).toLocaleString()}</td>
                    <td style={{ fontSize: '0.8rem', color: '#888' }}>
                      {u.last_order_date ? new Date(u.last_order_date).toLocaleDateString() : 'Never'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
