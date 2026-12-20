import { useState, useEffect } from 'react'
import { Star, CheckCircle, Trash2, RefreshCw } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5">
      {[1,2,3,4,5].map(n => (
        <Star key={n} className={`w-3.5 h-3.5 ${n <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
      ))}
    </span>
  )
}

export default function AdminReviews() {
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    req('GET', '/reviews/admin/all')
      .then(r => setReviews(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const approve = async (id: number, approved: boolean) => {
    await req('PATCH', `/reviews/admin/${id}`, { is_approved: approved })
    setReviews(prev => prev.map(r => r.id === id ? { ...r, is_approved: approved } : r))
  }

  const del = async (id: number) => {
    if (!confirm('Delete this review?')) return
    await req('DELETE', `/reviews/admin/${id}`)
    setReviews(prev => prev.filter(r => r.id !== id))
  }

  const approved = reviews.filter(r => r.is_approved).length
  const pending = reviews.filter(r => !r.is_approved).length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">Product Reviews</h1>
        </div>
        <button onClick={load} className="p-2 rounded-lg hover:bg-gray-100"><RefreshCw className="w-4 h-4 text-gray-500" /></button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 20 }}>
        {[{ label: 'Total', val: reviews.length, bg: '#2196F3' }, { label: 'Approved', val: approved, bg: '#4CAF50' }, { label: 'Pending', val: pending, bg: '#FF9800' }].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '14px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.75rem' }}>{c.label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Customer</th>
                <th>Rating</th>
                <th>Review</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.length === 0 && <tr><td colSpan={7} className="empty">No reviews yet</td></tr>}
              {reviews.map(r => (
                <tr key={r.id}>
                  <td style={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.product_name || `#${r.product_id}`}</td>
                  <td style={{ fontSize: '0.82rem' }}>{r.customer_name || `User #${r.user_id}`}</td>
                  <td><Stars rating={r.rating} /></td>
                  <td style={{ maxWidth: 240 }}>
                    {r.title && <div style={{ fontWeight: 600, fontSize: '0.82rem' }}>{r.title}</div>}
                    <div style={{ fontSize: '0.78rem', color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220 }}>{r.body}</div>
                  </td>
                  <td style={{ fontSize: '0.78rem', color: '#888' }}>{r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—'}</td>
                  <td><span className={`badge ${r.is_approved ? 'badge-green' : 'badge-yellow'}`}>{r.is_approved ? 'Approved' : 'Pending'}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {!r.is_approved && (
                        <button className="btn btn-primary btn-sm" onClick={() => approve(r.id, true)}>
                          <CheckCircle className="w-3 h-3" /> Approve
                        </button>
                      )}
                      {r.is_approved && (
                        <button className="btn btn-outline btn-sm" onClick={() => approve(r.id, false)}>Hide</button>
                      )}
                      <button className="btn btn-danger btn-sm" onClick={() => del(r.id)}>
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
