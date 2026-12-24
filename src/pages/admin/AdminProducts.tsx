import { useEffect, useState } from 'react'
import { Package, Plus, Pencil, Trash2, Star, Search } from 'lucide-react'
import { getCategories, createProduct, updateProduct, deleteProduct } from '../../services/api'
import RichEditor from '../../components/RichEditor'

const BASE = '/api'

async function adminGetProducts(search = '') {
  const params = new URLSearchParams({ page_size: '200' })
  if (search) params.set('search', search)
  const res = await fetch(`${BASE}/products?${params}`, { credentials: 'include' })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(`${res.status}: ${err.error || res.statusText}`)
  }
  return res.json()
}

const EMPTY = { name: '', name_tamil: '', sourced_from: '', category: '', base_price_value: '',
  base_price_unit: 'kg', display_quantity: '', display_unit: 'kg', stock_kg: '',
  featured: false, is_active: true, description: '', offer_price_value: '', discount_percentage: '' }

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const PAGE_SIZE = 50
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [imageFile, setImageFile] = useState<any>(null)
  const [gallery, setGallery] = useState<any[]>([])
  const [galleryLoading, setGalleryLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const load = (p = 1) => {
    setLoading(true)
    setError('')
    const params = new URLSearchParams({ page_size: String(PAGE_SIZE), page: String(p) })
    if (search) params.set('search', search)
    fetch(`/api/products?${params}`, { credentials: 'include' })
      .then(r => r.json())
      .then((r: any) => {
        const results = r.results || []
        setProducts(results)
        setHasMore(results.length === PAGE_SIZE)
        setPage(p)
      })
      .catch((err: any) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { getCategories().then((r: any) => setCategories(r.results || [])).catch(() => {}) }, [])
  useEffect(() => { load(1) }, [search])

  const openAdd = () => { setForm(EMPTY); setImageFile(null); setGallery([]); setModal('add') }
  const openEdit = (p: any) => {
    setForm({ name: p.name, name_tamil: p.name_tamil || '', sourced_from: p.sourced_from || '',
      category: p.category_id || '', base_price_value: p.base_price_value || '',
      base_price_unit: p.base_price_unit || 'kg', display_quantity: p.display_quantity || '',
      display_unit: p.display_unit || 'kg', stock_kg: p.stock_kg || '',
      featured: p.featured || false, is_active: p.is_active !== false, description: p.description || '',
      offer_price_value: p.offer_price_value ?? '', discount_percentage: p.discount_percentage ?? '' })
    setImageFile(null)
    setModal(p)
    // Load gallery
    setGalleryLoading(true)
    fetch(`${BASE}/products/${p.id}/images`, { credentials: 'include' })
      .then(r => r.json())
      .then(d => setGallery(d.images || []))
      .catch(() => setGallery([]))
      .finally(() => setGalleryLoading(false))
  }

  const submit = async (e: any) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: any) => { if (k !== 'remove_image') fd.append(k, v) })
      if (imageFile) fd.append('image', imageFile)
      if (form.remove_image && !imageFile) fd.append('remove_image', 'true')
      if (modal === 'add') await createProduct(fd)
      else await updateProduct(modal.id, fd)
      setModal(null); load(1)
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, name: any) => {
    if (!confirm(`Delete "${name}"?`)) return
    await deleteProduct(id)
    load()
  }

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Package className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 m-0">Products</h1>
            <p className="text-xs text-gray-500">{products.length} total</p>
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus className="w-3.5 h-3.5" /> Add Product</button>
      </div>

      <div className="table-wrap">
        <div className="table-toolbar">
          <input placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1, minWidth: 200 }} />
          <span style={{ fontSize: '0.82rem', color: '#888' }}>{products.length} products</span>
        </div>
        {error && (
          <div style={{ padding: '12px 16px', background: '#fff5f5', color: '#c53030', fontSize: '0.85rem', borderBottom: '1px solid #fed7d7', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>⚠️ {error}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              {error.includes('401') && (
                <a href="/login" style={{ color: '#2e7d32', fontWeight: 700, fontSize: '0.82rem' }}>→ Login again</a>
              )}
              <button style={{ background: 'none', border: 'none', color: '#2e7d32', cursor: 'pointer', fontWeight: 700 }} onClick={() => { setError(''); load() }}>Retry</button>
            </div>
          </div>
        )}
        {loading ? <div className="loader">Loading…</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Featured</th><th>Active</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {products.length === 0 && <tr><td colSpan={8} className="empty">No products found</td></tr>}
                {products.map((p: any) => (
                  <tr key={p.id}>
                    <td>
                      {p.image_url
                        ? <img src={p.image_url} alt={p.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 8 }} onError={(e: any) => e.target.style.display = 'none'} />
                        : <div style={{ width: 44, height: 44, background: '#f0fdf4', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Package className="w-5 h-5 text-green-300" /></div>}
                    </td>
                    <td>
                      <strong style={{ fontSize: '0.88rem' }}>{p.name}</strong>
                      {p.name_tamil && <div style={{ fontSize: '0.72rem', color: '#888' }}>{p.name_tamil}</div>}
                    </td>
                    <td style={{ fontSize: '0.82rem' }}>{p.category_name || '—'}</td>
                    <td style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2e7d32' }}>₹{p.base_price_value} / {p.base_price_unit}</td>
                    <td><span className={`badge ${p.stock_kg > 5 ? 'badge-green' : p.stock_kg > 0 ? 'badge-yellow' : 'badge-red'}`}>{p.stock_kg} kg</span></td>
                    <td>
                      <button
                        type="button"
                        title={p.featured ? 'Remove from Featured' : 'Mark as Featured'}
                        onClick={async () => {
                          const next = !p.featured
                          await fetch(`${BASE}/products/${p.id}/featured`, { method: 'PATCH', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ featured: next }) })
                          setProducts(prev => prev.map(x => x.id === p.id ? { ...x, featured: next } : x))
                        }}
                        className={`px-2 py-1 rounded-lg text-xs font-bold transition-colors ${p.featured ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                      >
                        {p.featured ? '⭐ Featured' : '☆ Add'}
                      </button>
                    </td>
                    <td><span className={`badge ${p.is_active ? 'badge-green' : 'badge-gray'}`}>{p.is_active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => del(p.id, p.name)}>Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {(page > 1 || hasMore) && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '12px 0' }}>
          <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => load(page - 1)}>
            ← Prev
          </button>
          <span style={{ fontSize: '0.85rem', color: '#666' }}>Page {page}</span>
          <button className="btn btn-outline btn-sm" disabled={!hasMore} onClick={() => load(page + 1)}>
            Next →
          </button>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 600 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Product' : `Edit: ${modal.name}`}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Name *</label>
                <input value={form.name} onChange={(e: any) => f('name', e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Tamil Name</label>
                <input value={form.name_tamil} onChange={(e: any) => f('name_tamil', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Sourced From</label>
                <input value={form.sourced_from} onChange={(e: any) => f('sourced_from', e.target.value)} placeholder="e.g. Ooty, Pollachi, Kodaikanal" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select value={form.category} onChange={(e: any) => f('category', e.target.value)}>
                  <option value="">— Select —</option>
                  {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Price *</label>
                <input type="number" step="0.01" value={form.base_price_value} onChange={(e: any) => f('base_price_value', e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Offer price (₹)</label>
                <input type="number" step="0.01" min="0" value={form.offer_price_value} onChange={(e: any) => f('offer_price_value', e.target.value)} placeholder="Blank = no offer" />
              </div>
              <div className="form-group">
                <label>Discount %</label>
                <input type="number" step="0.01" min="0" max="99" value={form.discount_percentage} onChange={(e: any) => f('discount_percentage', e.target.value)} placeholder="Optional" />
              </div>
              <div className="form-group">
                <label>Unit</label>
                <select value={form.base_price_unit} onChange={(e: any) => f('base_price_unit', e.target.value)}>
                  {['kg', 'g', 'pcs', 'pack', 'bunch', 'piece', 'l', 'ml'].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Display Qty</label>
                <input type="number" step="0.001" value={form.display_quantity} onChange={(e: any) => f('display_quantity', e.target.value)} placeholder="e.g. 0.5" />
              </div>
              <div className="form-group">
                <label>Display Unit</label>
                <select value={form.display_unit} onChange={(e: any) => f('display_unit', e.target.value)}>
                  {['kg', 'g', 'pcs', 'pack', 'bunch', 'piece', 'l', 'ml'].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Stock (kg)</label>
                <input type="number" step="0.01" value={form.stock_kg} onChange={(e: any) => f('stock_kg', e.target.value)} />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Description</label>
                <RichEditor value={form.description} onChange={(v: any) => f('description', v)} placeholder="Product description, freshness & storage tips..." />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Images</label>
                {/* Gallery - existing images */}
                {gallery.length > 0 && (
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                    {gallery.map((img: any) => (
                      <div key={img.id} style={{ position: 'relative', display: 'inline-block' }}>
                        <img src={img.image_url} alt="" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: img.is_primary ? '3px solid #16a34a' : '2px solid #e5e7eb' }}
                          onError={(e: any) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>' }} />
                        {img.is_primary && <span style={{ position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)', fontSize: '0.6rem', background: '#16a34a', color: '#fff', padding: '1px 5px', borderRadius: 4, whiteSpace: 'nowrap' }}>Primary</span>}
                        <button type="button" onClick={async () => {
                          await fetch(`${BASE}/products/${modal.id}/images/${img.id}`, { method: 'DELETE', credentials: 'include' })
                          setGallery((g: any) => g.filter((i: any) => i.id !== img.id))
                          load(page)
                        }} style={{ position: 'absolute', top: -6, right: -6, width: 18, height: 18, borderRadius: '50%', background: '#dc2626', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
                        {!img.is_primary && (
                          <button type="button" onClick={async () => {
                            await fetch(`${BASE}/products/${modal.id}/images/${img.id}/primary`, { method: 'PUT', credentials: 'include' })
                            setGallery((g: any) => g.map((i: any) => ({ ...i, is_primary: i.id === img.id })))
                            load(page)
                          }} style={{ position: 'absolute', top: -6, left: -4, width: 18, height: 18, borderRadius: '50%', background: '#f59e0b', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>★</button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {galleryLoading && <p style={{ fontSize: '0.75rem', color: '#888' }}>Loading images...</p>}
                {/* Show main product image if no gallery images */}
                {!gallery.length && modal !== 'add' && modal?.image_url && (
                  <div style={{ marginBottom: 8 }}>
                    <img src={modal.image_url} alt="Current" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '2px solid #e5e7eb' }}
                      onError={(e: any) => { e.target.style.display = 'none' }} />
                  </div>
                )}
                {/* Upload new images */}
                <input type="file" accept="image/*" multiple onChange={async (e: any) => {
                  const files = e.target.files
                  if (!files?.length) return
                  if (modal === 'add') { setImageFile(files[0]); if (files.length > 1) alert('Only the first image is used for a new product. Save it, then add more images from Edit.'); return }
                  // Upload directly to gallery
                  const fd = new FormData()
                  for (let i = 0; i < files.length; i++) fd.append('images', files[i])
                  const res = await fetch(`${BASE}/products/${modal.id}/images`, { method: 'POST', credentials: 'include', body: fd }).catch(() => null)
                  if (!res) { alert('Network error: the images were not uploaded. Please try again.'); e.target.value = ''; return }
                  const data = await res.json().catch(() => ({}))
                  if (!res.ok) {
                    alert(data.error || `Image upload failed (${res.status})`)
                  } else if (data.images) {
                    setGallery((g: any) => [...g, ...data.images])
                    load(page)
                  }
                  e.target.value = ''
                }} />
                <p style={{ fontSize: '0.68rem', color: '#888', marginTop: 4 }}>Upload multiple images. Click ★ to set primary. Click ✕ to remove.</p>
              </div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.featured} onChange={(e: any) => f('featured', e.target.checked)} /> Featured
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_active} onChange={(e: any) => f('is_active', e.target.checked)} /> Active
                </label>
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
