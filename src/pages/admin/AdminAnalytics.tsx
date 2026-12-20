import { useState, useEffect } from 'react'
import { TrendingUp, ShoppingCart, IndianRupee, Clock, Package, Users, Eye, Calendar, BarChart3 } from 'lucide-react'

const req = (p: string) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  return fetch('/api' + p, { credentials: 'include', signal: controller.signal })
    .then(r => { clearTimeout(timeout); return r.json() })
    .catch(() => { clearTimeout(timeout); return {} })
}

const STAT_CARDS = [
  { key: 'total_orders', label: 'Total Orders', icon: ShoppingCart, color: 'bg-blue-50 text-blue-600' },
  { key: 'total_revenue', label: 'Total Revenue', icon: IndianRupee, color: 'bg-rose-50 text-brand-500', format: (v: any) => `₹${Number(v || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` },
  { key: 'pending_orders', label: 'Pending Orders', icon: Clock, color: 'bg-amber-50 text-amber-600' },
  { key: 'total_products', label: 'Total Products', icon: Package, color: 'bg-purple-50 text-purple-600' },
  { key: 'total_customers', label: 'Total Customers', icon: Users, color: 'bg-rose-50 text-rose-600' },
]

export default function AdminAnalytics() {
  const [stats, setStats] = useState<any>(null)
  const [daily, setDaily] = useState<any[]>([])
  const [pageViews, setPageViews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState(30)

  useEffect(() => {
    setLoading(true)
    Promise.all([
      req('/orders/dashboard-stats').catch(() => ({})),
      req(`/orders/analytics/daily-stats?days=${range}`).catch(() => ({})),
      req(`/orders/analytics/page-views?days=${range}`).catch(() => ({})),
    ]).then(([s, d, p]) => {
      setStats(s)
      setDaily(d.results || [])
      setPageViews(p.results || [])
    }).finally(() => setLoading(false))
  }, [range])

  const totalViews = pageViews.reduce((a: number, p: any) => a + (p.views || 0), 0)
  const maxRevenue = Math.max(...daily.map(d => parseFloat(d.revenue || 0)), 1)
  const maxViews = Math.max(...pageViews.map(p => p.views || 0), 1)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Analytics & Reports</h1>
            <p className="text-xs text-gray-500">Performance overview for your store</p>
          </div>
        </div>
        <select value={range} onChange={e => setRange(Number(e.target.value))}
          className="px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none">
          <option value={7}>Last 7 days</option>
          <option value={30}>Last 30 days</option>
          <option value={60}>Last 60 days</option>
          <option value={90}>Last 90 days</option>
        </select>
      </div>

      {loading ? <div className="flex items-center justify-center py-20 text-gray-400">Loading...</div> : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {STAT_CARDS.map(card => {
              const Icon = card.icon
              const value = stats ? (card.format ? card.format(stats[card.key]) : (stats[card.key] ?? '0')) : '—'
              return (
                <div key={card.key} className="bg-white rounded-2xl border border-gray-100 p-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{card.label}</p>
                      <p className="text-xl font-bold text-gray-900 mt-0.5">{value}</p>
                    </div>
                  </div>
                </div>
              )
            })}
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-cyan-50 text-cyan-600">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Page Views</p>
                  <p className="text-xl font-bold text-gray-900 mt-0.5">{totalViews.toLocaleString()}</p>
                  <p className="text-[10px] text-gray-400">Last {range} days</p>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Chart */}
          {daily.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-brand-500" />
                <h3 className="font-bold text-sm text-gray-900">Daily Revenue (Last {range} days)</h3>
              </div>
              <div className="flex items-end gap-1 h-28 overflow-x-auto pb-1">
                {daily.slice(-30).map((d, i) => {
                  const h = Math.max(4, (parseFloat(d.revenue || 0) / maxRevenue) * 100)
                  return (
                    <div key={i} className="flex flex-col items-center gap-1 min-w-[14px] flex-1" title={`₹${parseFloat(d.revenue || 0).toLocaleString()}`}>
                      <div className="w-full bg-brand-500 rounded-t hover:bg-green-400 transition-colors cursor-pointer" style={{ height: `${h}%` }} />
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Daily Stats + Top Pages */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100">
                <Calendar className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-sm text-gray-900">Daily Stats</h3>
              </div>
              {daily.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-gray-400">No data available</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                        <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-500 uppercase">Orders</th>
                        <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500 uppercase">Revenue</th>
                        <th className="px-4 py-2.5 text-center text-xs font-semibold text-gray-500 uppercase">New Users</th>
                      </tr>
                    </thead>
                    <tbody>
                      {daily.slice().reverse().slice(0, 15).map((d, i) => (
                        <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="px-4 py-2.5 text-xs text-gray-600">{d.date ? new Date(d.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—'}</td>
                          <td className="px-4 py-2.5 text-center text-sm font-medium">{d.orders || 0}</td>
                          <td className="px-4 py-2.5 text-sm font-semibold text-brand-600">₹{parseFloat(d.revenue || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                          <td className="px-4 py-2.5 text-center text-sm text-gray-500">{d.new_users || 0}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100">
                <Eye className="w-4 h-4 text-cyan-600" />
                <h3 className="font-bold text-sm text-gray-900">Top Pages</h3>
              </div>
              {pageViews.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-gray-400">No page view data available</p>
              ) : (
                <div className="p-4 space-y-3">
                  {pageViews.slice(0, 10).map((p, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700 truncate max-w-[70%]">{p.path || p.page || '/'}</span>
                        <span className="font-bold text-brand-600">{(p.views || 0).toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full">
                        <div className="h-full bg-brand-500 rounded-full" style={{ width: `${((p.views || 0) / maxViews) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
