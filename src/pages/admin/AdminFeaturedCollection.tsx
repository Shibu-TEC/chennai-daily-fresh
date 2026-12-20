import { useState, useEffect } from 'react'
import { getProducts } from '../../services/api'

const req = (m: any, p: any, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminFeaturedCollection() {
  const [featured, setFeatured] = useState<any[]>([])
  const [allProducts, setAllProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [saving, setSaving] = useState<any>(null)

  const load = () => {
    setLoading(true)
    Promise.all([
      getProducts({ featured: true, page_size: 50 }),
      getProducts({ page_size: 50 })
    ]).then(([f, a]: any) => {
      setFeatured((f.results || f || []).map((p: any) => p.id))
      setAllProducts(a.results || a || [])
    }).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const toggle = async (productId: any, isFeatured: any) => {
    setSaving(productId)
    try {
      await req('PATCH', `/products/${productId}/featured`, { featured: !isFeatured })
      setFeatured(prev => isFeatured ? prev.filter(id => id !== productId) : [...prev, productId])
    } catch (err: any) { alert(err.message) } finally { setSaving(null) }
  }

  const filtered = allProducts.filter((p: any) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || (p.name_tamil || '').includes(search)
  )

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>⭐ Featured Collection</h1>
        <span style={{ background: '#2e7d32', color: '#fff', padding: '4px 12px', borderRadius: 20, fontSize: '0.82rem', fontWeight: 600 }}>
          {featured.length} featured
        </span>
      </div>

      <div style={{ marginBottom: 16 }}>
        <input
          placeholder="Search products…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '8px 14px', borderRadius: 8, border: '1px solid #ddd', width: '100%', maxWidth: 360, fontSize: '0.9rem' }}
        />
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 14 }}>
          {filtered.map((p: any) => {
            const isFeatured = featured.includes(p.id)
            return (
              <div key={p.id} className="card" style={{ border: isFeatured ? '2px solid #2e7d32' : '2px solid #eee', position: 'relative' }}>
                {isFeatured && (
                  <div style={{ position: 'absolute', top: 8, right: 8, background: '#2e7d32', color: '#fff', borderRadius: 20, padding: '2px 8px', fontSize: '0.72rem', fontWeight: 700 }}>
                    ⭐ Featured
                  </div>
                )}
                {p.image_url && (
                  <img src={p.image_url} alt={p.name} style={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 6, marginBottom: 8 }} onError={(e: any) => e.target.style.display = 'none'} />
                )}
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>{p.name}</div>
                {p.name_tamil && <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: 4 }}>{p.name_tamil}</div>}
                <div style={{ fontSize: '0.85rem', color: '#2e7d32', fontWeight: 700, marginBottom: 10 }}>₹{p.price}</div>
                <button
                  className={`btn btn-sm ${isFeatured ? 'btn-danger' : 'btn-primary'}`}
                  style={{ width: '100%' }}
                  onClick={() => toggle(p.id, isFeatured)}
                  disabled={saving === p.id}
                >
                  {saving === p.id ? '…' : isFeatured ? 'Remove from Featured' : 'Add to Featured'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
