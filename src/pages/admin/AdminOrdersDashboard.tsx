import { useState, useEffect } from 'react'
import { ShoppingCart, Package, Clock, CheckCircle, IndianRupee, Calendar, TrendingUp, CreditCard, History } from 'lucide-react'
import { getDashboardStats, getOrders } from '../../services/api'

const STATUS_COLORS: any = { pending: '#FF9800', confirmed: '#2196F3', shipped: '#00BCD4', out_for_delivery: '#9C27B0', delivered: '#4CAF50', cancelled: '#F44336' }

export default function AdminOrdersDashboard() {
  const [stats, setStats] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [todayOrders, setTodayOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      getDashboardStats(),
      getOrders({ page_size: 20 }),
      getOrders({ today: true, page_size: 50 })
    ]).then(([s, o, t]: any) => {
      setStats(s)
      setOrders(o.results || o || [])
      setTodayOrders(t.results || t || [])
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="loader">Loading…</div>

  const statusCounts = orders.reduce((acc: any, o: any) => { acc[o.status] = (acc[o.status] || 0) + 1; return acc }, {})
  const paymentBreakdown = orders.reduce((acc: any, o: any) => {
    const pm = o.payment_method || 'unknown'
    if (!acc[pm]) acc[pm] = { count: 0, revenue: 0 }
    acc[pm].count++
    acc[pm].revenue += parseFloat(o.total_amount || 0)
    return acc
  }, {})

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <ShoppingCart className="w-5 h-5 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 m-0">Orders Dashboard</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Orders', val: stats?.total_orders || orders.length, bg: '#2196F3' },
          { label: 'Pending', val: stats?.pending_orders || statusCounts.pending || 0, bg: '#FF9800' },
          { label: 'Delivered', val: stats?.delivered_orders || statusCounts.delivered || 0, bg: '#4CAF50' },
          { label: 'Total Revenue', val: `₹${Number(stats?.total_revenue || 0).toLocaleString()}`, bg: '#9C27B0' },
          { label: "Today's Revenue", val: `₹${Number(stats?.today_revenue || 0).toLocaleString()}`, bg: '#FF5722' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '18px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.78rem', marginBottom: 6 }}>{c.label}</div>
            <div style={{ fontSize: '1.7rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="card">
          <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><TrendingUp className="w-4 h-4 text-brand-500" /> Orders by Status</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {Object.entries(statusCounts).map(([s, c]: any) => (
              <div key={s} style={{ background: STATUS_COLORS[s] || '#888', color: '#fff', padding: '10px 16px', borderRadius: 8, textAlign: 'center', minWidth: 90 }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'capitalize' }}>{s}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{c}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><CreditCard className="w-4 h-4 text-blue-600" /> Payment Methods</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead><tr style={{ background: '#f5f5f5' }}><th style={{ padding: '8px', textAlign: 'left' }}>Method</th><th style={{ padding: '8px' }}>Orders</th><th style={{ padding: '8px' }}>Revenue</th></tr></thead>
            <tbody>
              {Object.entries(paymentBreakdown).map(([pm, d]: any) => (
                <tr key={pm} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '8px', textTransform: 'uppercase' }}>{pm}</td>
                  <td style={{ padding: '8px', textAlign: 'center' }}>{d.count}</td>
                  <td style={{ padding: '8px' }}>₹{d.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Calendar className="w-4 h-4 text-orange-600" /> Today's Orders ({todayOrders.length})</h3>
        <OrderTable orders={todayOrders} />
      </div>

      <div className="card">
        <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><History className="w-4 h-4 text-gray-600" /> Recent Orders</h3>
        <OrderTable orders={orders} />
      </div>
    </div>
  )
}

function OrderTable({ orders }: { orders: any[] }) {
  if (!orders.length) return <p style={{ color: '#888', fontSize: '0.85rem' }}>No orders</p>
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Order #</th><th>Customer</th><th>Status</th><th>Amount</th><th>Payment</th><th>Date</th></tr></thead>
        <tbody>
          {orders.map((o: any) => (
            <tr key={o.id}>
              <td><strong>{o.order_number || `#${o.id}`}</strong></td>
              <td>{o.customer_name || o.user_name || '—'}</td>
              <td><span className="badge" style={{ background: STATUS_COLORS[o.status] || '#888', color: '#fff' }}>{o.status}</span></td>
              <td>₹{parseFloat(o.total_amount || 0).toLocaleString()}</td>
              <td style={{ textTransform: 'uppercase', fontSize: '0.8rem' }}>{o.payment_method || '—'}</td>
              <td style={{ fontSize: '0.8rem', color: '#888' }}>{o.created_at ? new Date(o.created_at).toLocaleDateString() : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
