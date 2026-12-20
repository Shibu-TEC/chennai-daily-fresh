import { useState, useEffect } from 'react'
import { Star, ThumbsUp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

interface Props { productId: string | number }

function Stars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'w-5 h-5' : 'w-3.5 h-3.5'
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(n => (
        <Star key={n} className={`${cls} ${n <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`} />
      ))}
    </div>
  )
}

export default function ProductReviews({ productId }: Props) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<any[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ rating: 5, title: '', body: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetch(`/api/reviews/product/${productId}`)
      .then(r => r.json())
      .then(d => { setReviews(d.results || []); setStats(d.stats) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [productId, submitted])

  const submitReview = async (e: any) => {
    e.preventDefault()
    if (!user) { alert('Please login to write a review'); return }
    setSubmitting(true)
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: productId, ...form })
      })
      const data = await res.json()
      if (data.ok) {
        setShowForm(false)
        setSubmitted(s => !s)
        setForm({ rating: 5, title: '', body: '' })
        alert('Review submitted!')
      } else {
        alert(data.error || 'Failed to submit review')
      }
    } catch (e: any) { alert('Error: ' + e.message) }
    setSubmitting(false)
  }

  if (loading) return <div className="text-sm text-gray-400 py-4">Loading reviews...</div>

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-base text-gray-900">Customer Reviews</h3>
        {user && !showForm && (
          <button onClick={() => setShowForm(true)}
            className="text-xs font-semibold text-brand-500 hover:text-brand-600 px-3 py-1.5 border border-rose-200 rounded-lg">
            Write a Review
          </button>
        )}
      </div>

      {/* Stats */}
      {stats && stats.total > 0 && (
        <div className="flex items-center gap-4 p-4 bg-yellow-50 border border-yellow-100 rounded-2xl mb-4">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-gray-900">{stats.avg_rating}</p>
            <Stars rating={Math.round(parseFloat(stats.avg_rating))} size="sm" />
            <p className="text-xs text-gray-400 mt-0.5">{stats.total} reviews</p>
          </div>
          <div className="flex-1 space-y-1">
            {stats.distribution.map((d: any) => (
              <div key={d.rating} className="flex items-center gap-2">
                <span className="text-[10px] text-gray-500 w-4">{d.rating}★</span>
                <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full" style={{ width: stats.total ? `${(d.count / stats.total) * 100}%` : '0%' }} />
                </div>
                <span className="text-[10px] text-gray-400 w-4">{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Write Review Form */}
      {showForm && (
        <form onSubmit={submitReview} className="p-4 bg-rose-50 border border-rose-200 rounded-2xl mb-4 space-y-3">
          <h4 className="font-semibold text-sm text-gray-900">Write Your Review</h4>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Rating *</label>
            <div className="flex gap-1">
              {[1,2,3,4,5].map(n => (
                <button key={n} type="button" onClick={() => setForm(f => ({ ...f, rating: n }))}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${n <= form.rating ? 'bg-yellow-400 text-white' : 'bg-gray-100 text-gray-300'}`}>
                  <Star className="w-4 h-4 fill-current" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Title</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Summary of your experience" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Your Review</label>
            <textarea value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} rows={3} placeholder="Share your experience with this product..." className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-none" />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl">Cancel</button>
            <button type="submit" disabled={submitting} className="flex-1 py-2 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50">
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <ThumbsUp className="w-8 h-8 mx-auto mb-2 text-gray-200" />
          <p className="text-sm">No reviews yet. Be the first to review!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r: any) => (
            <div key={r.id} className="p-4 bg-white border border-gray-100 rounded-2xl shadow-sm">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <Stars rating={r.rating} size="sm" />
                  {r.title && <p className="text-sm font-semibold text-gray-900 mt-1">{r.title}</p>}
                </div>
                <span className="text-[10px] text-gray-400">{new Date(r.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
              </div>
              {r.body && <p className="text-sm text-gray-600 leading-relaxed">{r.body}</p>}
              <p className="text-[10px] text-gray-400 mt-2">— {r.display_name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
