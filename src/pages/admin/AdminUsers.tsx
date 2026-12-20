import { useState, useEffect } from 'react'
import { Users, User, Ban, MessageCircle, Shield, Search, X } from 'lucide-react'
import { getCustomers } from '../../services/api'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<any>(null)
  const [toggling, setToggling] = useState<any>(null)

  const load = (q = '') => {
    setLoading(true)
    getCustomers(q ? { search: q } : {})
      .then((r: any) => setUsers(r.results || r || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const toggleBan = async (userId: any, currentBanned: boolean) => {
    setToggling(userId)
    try {
      await req('PATCH', `/accounts/customers/${userId}/ban`, { is_banned: !currentBanned })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, is_banned: !currentBanned } : u))
      if (selected?.id === userId) setSelected((s: any) => ({ ...s, is_banned: !currentBanned }))
    } catch (e: any) { alert(e.message) }
    setToggling(null)
  }

  const toggleComment = async (userId: any, current: boolean) => {
    setToggling(userId)
    try {
      await req('PATCH', `/accounts/customers/${userId}/can-comment`, { can_comment: !current })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, can_comment: !current } : u))
      if (selected?.id === userId) setSelected((s: any) => ({ ...s, can_comment: !current }))
    } catch (e: any) { alert(e.message) }
    setToggling(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">User Management</h1>
            <p className="text-sm text-gray-500">{users.length} users</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4 relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          placeholder="Search by name, email or phone…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && load(search)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        />
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Contact</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && <tr><td colSpan={6} className="empty">No users found</td></tr>}
              {users.map(u => (
                <tr key={u.id} className={u.is_banned ? 'opacity-60' : ''}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{u.full_name || u.first_name || u.username}</p>
                        <p className="text-[11px] text-gray-400">{u.email || '—'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-xs text-gray-600">{u.phone || '—'}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'badge-green' : u.role === 'staff' ? 'badge-blue' : 'badge-gray'}`}>
                      {u.role === 'admin' ? 'Admin' : u.role === 'staff' ? 'POS Staff' : 'Customer'}
                    </span>
                  </td>
                  <td>
                    <div className="flex flex-col gap-1">
                      {u.is_banned && <span className="badge badge-red">Banned</span>}
                      {u.can_comment === false && <span className="badge badge-yellow">Muted</span>}
                      {!u.is_banned && u.can_comment !== false && <span className="badge badge-green">Active</span>}
                    </div>
                  </td>
                  <td className="text-xs text-gray-500">{u.date_joined ? new Date(u.date_joined).toLocaleDateString() : u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}</td>
                  <td>
                    <button className="btn btn-outline btn-sm" onClick={() => setSelected(u)}>Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* User Detail Modal */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-brand-500" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">{selected.full_name || selected.first_name || selected.username}</h2>
                  <p className="text-xs text-gray-500">{selected.email}</p>
                </div>
              </div>
              <button className="modal-close" onClick={() => setSelected(null)}>×</button>
            </div>

            {/* User Info */}
            <div className="space-y-2 mb-5">
              {[
                ['Phone', selected.phone || '—'],
                ['Role', selected.role === 'admin' ? 'Admin' : selected.role === 'staff' ? 'POS Staff' : 'Customer'],
                ['Joined', selected.date_joined ? new Date(selected.date_joined).toLocaleDateString() : selected.created_at ? new Date(selected.created_at).toLocaleDateString() : '—'],
                ['Orders', selected.total_orders || 0],
                ['Total Spent', `₹${parseFloat(selected.total_spent || 0).toLocaleString('en-IN')}`],
                ['Subscription', selected.subscription_status || selected.subscription_plan_name || 'None'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-sm text-gray-500">{k}</span>
                  <span className="text-sm font-medium text-gray-900">{v}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="text-sm font-semibold text-gray-900">Account Role</p>
                  <p className="text-[11px] text-gray-500">POS Staff can log in at /pos for counter billing</p>
                </div>
                <select
                  value={selected.role || 'buyer'}
                  onChange={async (e) => {
                    const role = e.target.value
                    const r = await req('PATCH', `/accounts/customers/${selected.id}/role`, { role })
                    if (r.ok) {
                      setSelected((s: any) => ({ ...s, role }))
                      setUsers(prev => prev.map(u => u.id === selected.id ? { ...u, role } : u))
                    }
                  }}
                  className="px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs font-bold bg-white"
                >
                  <option value="buyer">Customer</option>
                  <option value="staff">POS Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <Ban className="w-4 h-4 text-red-500" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Ban User</p>
                    <p className="text-[11px] text-gray-500">Prevent user from accessing the store</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleBan(selected.id, selected.is_banned)}
                  disabled={toggling === selected.id}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    selected.is_banned
                      ? 'bg-rose-100 text-brand-600 hover:bg-green-200'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  {toggling === selected.id ? '...' : selected.is_banned ? 'Unban' : 'Ban'}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-amber-500" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Comment Permission</p>
                    <p className="text-[11px] text-gray-500">Allow/block user from commenting on recipes</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleComment(selected.id, selected.can_comment !== false)}
                  disabled={toggling === selected.id}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    selected.can_comment !== false
                      ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      : 'bg-rose-100 text-brand-600 hover:bg-green-200'
                  }`}
                >
                  {toggling === selected.id ? '...' : selected.can_comment !== false ? 'Mute' : 'Unmute'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
