import { useState, useEffect } from 'react'
import { getOrders, updateOrderStatus } from '../../services/api'

// Valid statuses that actually exist in the backend
const STATUS_FLOW = ['pending', 'confirmed', 'shipped', 'out_for_delivery', 'delivered']
const STATUS_COLORS: Record<string, string> = {
  pending: '#FF9800', confirmed: '#2196F3', shipped: '#00BCD4',
  out_for_delivery: '#9C27B0', delivered: '#4CAF50', cancelled: '#F44336'
}

export default function AdminDelivery() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('shipped')
  const [updating, setUpdating] = useState<any>(null)

  const load = (status = 'shipped') => {
    setLoading(true)
    getOrders(status ? { status } : {}).then((r: any) => setOrders(r.results || r || [])).finally(() => setLoading(false))
  }

  useEffect(() => { load(filter) }, [])

  const handleFilter = (v: string) => { setFilter(v); load(v) }

  const advance = async (order: any) => {
    const idx = STATUS_FLOW.indexOf(order.status)
    if (idx === -1 || idx >= STATUS_FLOW.length - 1) return
    const next = STATUS_FLOW[idx + 1]
    setUpdating(order.id)
    try {
      await updateOrderStatus(order.id, next)
      setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: next } : o))
    } catch (err: any) { alert(err.message) } finally { setUpdating(null) }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>🚚 Delivery Tracking</h1>
        <select value={filter} onChange={e => handleFilter(e.target.value)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }}>
          <option value="">All Active</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="out_for_delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
        </select>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {orders.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: '#888' }}>No orders found</div>}
          {orders.map((o: any) => {
            const idx = STATUS_FLOW.indexOf(o.status)
            const canAdvance = idx >= 0 && idx < STATUS_FLOW.length - 1
            return (
              <div key={o.id} className="card" style={{ borderLeft: `4px solid ${STATUS_COLORS[o.status] || '#888'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>#{o.order_number || o.id}</div>
                    <div style={{ fontSize: '0.85rem', color: '#555', marginTop: 2 }}>{o.customer_name || '—'} · {o.customer_phone || ''}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginTop: 2 }}>{o.shipping_address || '—'}</div>
                    {(() => {
                      const m = (o.notes || '').match(/q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)
                      return m ? (
                        <a href={`https://maps.google.com/?q=${m[1]},${m[2]}`} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.8rem', color: '#1565c0', marginTop: 2, display: 'inline-block' }}>
                          GPS: {m[1]}, {m[2]} — Open in Google Maps
                        </a>
                      ) : null
                    })()}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: '#2e7d32' }}>₹{parseFloat(o.total_amount || 0).toLocaleString()}</div>
                    <div style={{ fontSize: '0.8rem', color: '#888' }}>{o.created_at ? new Date(o.created_at).toLocaleDateString() : ''}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
                  {STATUS_FLOW.map((s, i) => (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <div style={{
                        padding: '4px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600,
                        background: i <= idx ? STATUS_COLORS[s] : '#f0f0f0',
                        color: i <= idx ? '#fff' : '#aaa'
                      }}>{s}</div>
                      {i < STATUS_FLOW.length - 1 && <div style={{ width: 16, height: 2, background: i < idx ? '#4CAF50' : '#e0e0e0' }} />}
                    </div>
                  ))}
                </div>

                {canAdvance && (
                  <div style={{ marginTop: 12 }}>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => advance(o)}
                      disabled={updating === o.id}
                    >
                      {updating === o.id ? 'Updating…' : `Mark as ${STATUS_FLOW[idx + 1]}`}
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
