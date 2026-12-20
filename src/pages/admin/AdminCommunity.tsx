import { useState, useEffect } from 'react'
import { CheckCircle, XCircle, Pin, Trash2, Clock, Eye } from 'lucide-react'

export default function AdminCommunity() {
  const [posts, setPosts] = useState<any[]>([])
  const [filter, setFilter] = useState('PENDING')
  const [loading, setLoading] = useState(true)
  const [pendingCount, setPendingCount] = useState(0)

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/community?status=${filter}`)
      if (res.ok) {
        const data = await res.json()
        setPosts(data.posts || [])
        setPendingCount(data.pendingCount || 0)
      }
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  useEffect(() => { fetchPosts() }, [filter])

  const moderate = async (id: any, action: string, rejectReason?: string) => {
    const res = await fetch(`/api/community/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ action, rejectReason })
    })
    if (res.ok) fetchPosts()
  }

  const statusColor = (s: string) => {
    if (s === 'PENDING') return 'bg-amber-100 text-amber-700'
    if (s === 'APPROVED') return 'bg-rose-100 text-brand-600'
    return 'bg-red-100 text-red-700'
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Community Moderation</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage posts from communities.buildinblocz.com/chennaidailyfresh
            {pendingCount > 0 && <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">{pendingCount} pending</span>}
          </p>
        </div>
        <a href="https://communities.buildinblocz.com/chennaidailyfresh" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-brand-500 text-white text-sm rounded-lg hover:bg-brand-600">
          <Eye size={16} /> View Community
        </a>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {['PENDING', 'APPROVED', 'REJECTED'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === s ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {s === 'PENDING' && '⏳ '}
            {s === 'APPROVED' && '✅ '}
            {s === 'REJECTED' && '❌ '}
            {s.charAt(0) + s.slice(1).toLowerCase()}
            {s === 'PENDING' && pendingCount > 0 && ` (${pendingCount})`}
          </button>
        ))}
      </div>

      {/* Posts */}
      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg">No {filter.toLowerCase()} posts</p>
          <p className="text-sm mt-1">Community posts will appear here for moderation</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post: any) => (
            <div key={post.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(post.status)}`}>{post.status}</span>
                    <span className="text-xs text-gray-500 capitalize">📝 {post.type}</span>
                    {post.is_pinned && <span className="text-xs text-amber-600">📌 Pinned</span>}
                    <span className="text-xs text-gray-400">{new Date(post.created_at).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">By <strong>{post.author_name}</strong>{post.author_email && ` · ${post.author_email}`}</p>
                  <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{post.content}</p>
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {post.tags.map((tag: string) => <span key={tag} className="text-[10px] px-2 py-0.5 bg-rose-50 text-brand-600 rounded-full">{tag}</span>)}
                    </div>
                  )}
                  {post.status === 'REJECTED' && post.reject_reason && (
                    <p className="text-xs text-red-500 mt-2 italic">Reason: {post.reject_reason}</p>
                  )}
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  {post.status === 'PENDING' && (
                    <>
                      <button onClick={() => moderate(post.id, 'approve')}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-brand-600 rounded-lg text-xs font-medium hover:bg-rose-100">
                        <CheckCircle size={14} /> Approve
                      </button>
                      <button onClick={() => { const r = prompt('Reason (optional):'); moderate(post.id, 'reject', r || '') }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-medium hover:bg-red-100">
                        <XCircle size={14} /> Reject
                      </button>
                    </>
                  )}
                  {post.status === 'APPROVED' && (
                    <button onClick={() => moderate(post.id, post.is_pinned ? 'unpin' : 'pin')}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-lg text-xs font-medium hover:bg-amber-100">
                      <Pin size={14} /> {post.is_pinned ? 'Unpin' : 'Pin'}
                    </button>
                  )}
                  <button onClick={() => { if (confirm('Delete?')) moderate(post.id, 'delete') }}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-100">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
