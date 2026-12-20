import { useState, useEffect } from 'react'
import { Shield, FileText, Ban, Bell, KeyRound } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminSecurity() {
  const [tab, setTab] = useState('logs')
  const [logs, setLogs] = useState<any[]>([])
  const [blacklist, setBlacklist] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [newIP, setNewIP] = useState('')
  const [ipReason, setIpReason] = useState('')
  const [saving, setSaving] = useState(false)

  // Change password state
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwLoading, setPwLoading] = useState(false)
  const [pwMsg, setPwMsg] = useState<any>(null)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      req('GET', '/security/access-logs').catch(() => []),
      req('GET', '/security/ip-blacklist').catch(() => []),
      req('GET', '/security/alerts').catch(() => []),
    ]).then(([l, b, a]) => {
      setLogs(l.results || l || [])
      setBlacklist(b.results || b || [])
      setAlerts(a.results || a || [])
    }).finally(() => setLoading(false))
  }, [])

  const handleChangePw = async (e: any) => {
    e.preventDefault()
    setPwMsg(null)
    if (pw.next !== pw.confirm) { setPwMsg({ type: 'error', text: 'Passwords do not match' }); return }
    if (pw.next.length < 8) { setPwMsg({ type: 'error', text: 'New password must be at least 8 characters' }); return }
    setPwLoading(true)
    try {
      const res = await req('POST', '/auth/change-password', { currentPassword: pw.current, newPassword: pw.next })
      if (res.ok) {
        setPwMsg({ type: 'success', text: 'Password updated successfully!' })
        setPw({ current: '', next: '', confirm: '' })
      } else {
        setPwMsg({ type: 'error', text: res.error || 'Failed to update password' })
      }
    } catch { setPwMsg({ type: 'error', text: 'Something went wrong' }) }
    setPwLoading(false)
  }

  const addToBlacklist = async () => {
    if (!newIP.trim()) return
    setSaving(true)
    try {
      const res = await req('POST', '/security/ip-blacklist', { ip_address: newIP, reason: ipReason })
      setBlacklist(prev => [res, ...prev])
      setNewIP(''); setIpReason('')
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const removeFromBlacklist = async (id: any) => {
    if (!confirm('Remove this IP from blacklist?')) return
    await req('DELETE', `/security/ip-blacklist/${id}`)
    setBlacklist(prev => prev.filter(b => b.id !== id))
  }

  const TABS = [
    { key: 'logs', label: 'Access Logs', count: logs.length },
    { key: 'blacklist', label: 'IP Blacklist', count: blacklist.length },
    { key: 'alerts', label: 'Alerts', count: alerts.filter(a => !a.is_resolved).length },
    { key: 'password', label: '🔑 Change Password', count: 0 },
  ]

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <Shield className="w-5 h-5 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 m-0">Security & Monitoring</h1>
      </div>

      <div style={{ display: 'flex', gap: 4, marginBottom: 20, borderBottom: '2px solid #e0e0e0' }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '8px 16px', border: 'none', cursor: 'pointer', fontSize: '0.88rem', fontWeight: 600,
            background: 'transparent', borderBottom: tab === t.key ? '2px solid #2e7d32' : '2px solid transparent',
            color: tab === t.key ? '#2e7d32' : '#666', marginBottom: -2,
          }}>
            {t.label} {t.count > 0 && <span style={{ background: tab === t.key ? '#2e7d32' : '#888', color: '#fff', borderRadius: 10, padding: '1px 6px', fontSize: '0.72rem', marginLeft: 4 }}>{t.count}</span>}
          </button>
        ))}
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <>
          {tab === 'logs' && (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Time</th><th>User</th><th>IP</th><th>Action</th><th>Path</th></tr></thead>
                <tbody>
                  {logs.length === 0 && <tr><td colSpan={5} className="empty">No access logs</td></tr>}
                  {logs.map((l, i) => (
                    <tr key={l.id || i}>
                      <td style={{ fontSize: '0.78rem', color: '#888', whiteSpace: 'nowrap' }}>{l.created_at ? new Date(l.created_at).toLocaleString() : '—'}</td>
                      <td style={{ fontSize: '0.82rem' }}>{l.username || l.user || '—'}</td>
                      <td><code style={{ fontSize: '0.78rem', background: '#f5f5f5', padding: '1px 6px', borderRadius: 4 }}>{l.ip_address || '—'}</code></td>
                      <td style={{ fontSize: '0.82rem' }}>{l.action || '—'}</td>
                      <td style={{ fontSize: '0.78rem', color: '#888' }}>{l.path || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tab === 'blacklist' && (
            <>
              <div className="card" style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end' }}>
                  <div className="form-group" style={{ margin: 0, flex: 1, minWidth: 140 }}>
                    <label>IP Address</label>
                    <input value={newIP} onChange={e => setNewIP(e.target.value)} placeholder="e.g. 192.168.1.1" />
                  </div>
                  <div className="form-group" style={{ margin: 0, flex: 2, minWidth: 200 }}>
                    <label>Reason</label>
                    <input value={ipReason} onChange={e => setIpReason(e.target.value)} placeholder="Reason for blocking" />
                  </div>
                  <button className="btn btn-danger btn-sm" onClick={addToBlacklist} disabled={saving || !newIP.trim()}>
                    {saving ? '…' : 'Block IP'}
                  </button>
                </div>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>IP Address</th><th>Reason</th><th>Blocked At</th><th>Actions</th></tr></thead>
                  <tbody>
                    {blacklist.length === 0 && <tr><td colSpan={4} className="empty">No blocked IPs</td></tr>}
                    {blacklist.map(b => (
                      <tr key={b.id}>
                        <td><code style={{ background: '#ffebee', color: '#c62828', padding: '2px 8px', borderRadius: 4, fontSize: '0.85rem' }}>{b.ip_address}</code></td>
                        <td style={{ fontSize: '0.85rem' }}>{b.reason || '—'}</td>
                        <td style={{ fontSize: '0.8rem', color: '#888' }}>{b.created_at ? new Date(b.created_at).toLocaleDateString() : '—'}</td>
                        <td><button className="btn btn-outline btn-sm" onClick={() => removeFromBlacklist(b.id)}>Unblock</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === 'alerts' && (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Alert</th><th>Severity</th><th>IP</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {alerts.length === 0 && <tr><td colSpan={6} className="empty">No security alerts</td></tr>}
                  {alerts.map((a, i) => (
                    <tr key={a.id || i}>
                      <td style={{ fontSize: '0.85rem' }}>{a.message || a.alert_type || '—'}</td>
                      <td>
                        <span style={{
                          background: a.severity === 'high' ? '#ffebee' : a.severity === 'medium' ? '#fff3e0' : '#f5f5f5',
                          color: a.severity === 'high' ? '#c62828' : a.severity === 'medium' ? '#e65100' : '#666',
                          padding: '2px 8px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700, textTransform: 'capitalize'
                        }}>{a.severity || 'low'}</span>
                      </td>
                      <td><code style={{ fontSize: '0.78rem' }}>{a.ip_address || '—'}</code></td>
                      <td style={{ fontSize: '0.78rem', color: '#888' }}>{a.created_at ? new Date(a.created_at).toLocaleString() : '—'}</td>
                      <td><span className={`badge ${a.is_resolved ? 'badge-green' : 'badge-gray'}`}>{a.is_resolved ? 'Resolved' : 'Open'}</span></td>
                      <td>
                        {!a.is_resolved && (
                          <button className="btn btn-outline btn-sm" onClick={async () => {
                            await req('PATCH', `/security/alerts/${a.id}/resolve`)
                            setAlerts(prev => prev.map(x => x.id === a.id ? { ...x, is_resolved: true } : x))
                          }}>Resolve</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {tab === 'password' && (
            <div className="card" style={{ maxWidth: 480 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16, color: '#1a1a1a' }}>Change Admin Password</h3>
              {pwMsg && (
                <div style={{
                  padding: '10px 14px', borderRadius: 8, marginBottom: 14,
                  background: pwMsg.type === 'success' ? '#e8f5e9' : '#ffebee',
                  color: pwMsg.type === 'success' ? '#2e7d32' : '#c62828',
                  fontSize: '0.88rem', fontWeight: 600,
                }}>{pwMsg.text}</div>
              )}
              <form onSubmit={handleChangePw} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Current Password</label>
                  <input type="password" value={pw.current} onChange={e => setPw(p => ({ ...p, current: e.target.value }))} required placeholder="Enter current password" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>New Password</label>
                  <input type="password" value={pw.next} onChange={e => setPw(p => ({ ...p, next: e.target.value }))} required placeholder="Min 8 characters" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Confirm New Password</label>
                  <input type="password" value={pw.confirm} onChange={e => setPw(p => ({ ...p, confirm: e.target.value }))} required placeholder="Repeat new password" />
                </div>
                <button type="submit" className="btn btn-primary" disabled={pwLoading} style={{ marginTop: 4 }}>
                  {pwLoading ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </div>
          )}
        </>
      )}
    </div>
  )
}
