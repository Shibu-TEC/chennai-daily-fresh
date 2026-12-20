import { useState, useEffect } from 'react'
import { Gift, Plus } from 'lucide-react'
import { getProducts } from '../../services/api'
import RichEditor from '../../components/RichEditor'

const req = async (m: any, p: any, b?: any, fd?: any) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: fd ? {} : { 'Content-Type': 'application/json' },
    body: fd ? fd : b ? JSON.stringify(b) : undefined
  })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY = {
  name: '', description: '', base_price: '', discount_percentage: 0,
  min_weight_kg: 0, max_weight_kg: '', free_delivery: false,
  is_active: true, display_order: 0
}

export default function AdminPackageDeals() {
  const [packages, setPackages] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [selectedProducts, setSelectedProducts] = useState<any[]>([])
  const [productSearch, setProductSearch] = useState('')
  const [imageFile, setImageFile] = useState<any>(null)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    Promise.all([
      req('GET', '/packages/all'),
      getProducts({ page_size: 500 })
    ]).then(([pkgs, prods]: any) => {
      setPackages(pkgs.results || [])
      setProducts(prods.results || prods || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const finalPrice = form.base_price && form.discount_percentage
    ? (parseFloat(form.base_price) * (1 - parseFloat(form.discount_percentage) / 100)).toFixed(2)
    : form.base_price || ''
  const discountAmount = form.base_price && form.discount_percentage
    ? (parseFloat(form.base_price) * parseFloat(form.discount_percentage) / 100).toFixed(2)
    : 0

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: any) => fd.append(k, v))
      selectedProducts.forEach(id => fd.append('allowed_product_ids', id))
      if (imageFile) fd.append('image', imageFile)
      if (modal === 'add') await req('POST', '/packages', null, fd)
      else await req('PUT', `/packages/${modal.id}`, null, fd)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, name: any) => {
    if (!confirm(`Delete package "${name}"?`)) return
    await req('DELETE', `/packages/${id}`)
    load()
  }

  const openAdd = () => { setForm(EMPTY); setSelectedProducts([]); setImageFile(null); setModal('add') }
  const openEdit = (p: any) => {
    setForm({ name: p.name, description: p.description || '', base_price: p.base_price,
      discount_percentage: p.discount_percentage || 0, min_weight_kg: p.min_weight_kg || 0,
      max_weight_kg: p.max_weight_kg || '', free_delivery: p.free_delivery || false,
      is_active: p.is_active, display_order: p.display_order || 0 })
    setSelectedProducts((p.allowed_products || []).map((ap: any) => ap.id))
    setImageFile(null); setModal(p)
  }
  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  const filteredProducts = products.filter((p: any) =>
    !productSearch || p.name.toLowerCase().includes(productSearch.toLowerCase())
  )

  const toggleProduct = (id: any) => {
    setSelectedProducts(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const STATUS_COLORS: any = { active: '#4CAF50', pending: '#FF9800', expired: '#F44336', used: '#9E9E9E' }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Gift className="w-5 h-5 text-brand-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 m-0">Package Deals</h1>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus className="w-3.5 h-3.5" /> Add Package Deal</button>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
          {packages.length === 0 && <p style={{ color: '#888' }}>No package deals yet. Add one!</p>}
          {packages.map((p: any) => (
            <div key={p.id} className="card" style={{ borderTop: `3px solid ${p.is_active ? '#2e7d32' : '#ccc'}` }}>
              {p.image && <img src={p.image} alt={p.name} style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 6, marginBottom: 10 }} onError={(e: any) => e.target.style.display = 'none'} />}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{p.name}</div>
                <span className={`badge ${p.is_active ? 'badge-green' : 'badge-gray'}`}>{p.is_active ? 'Active' : 'Off'}</span>
              </div>
              {p.description && <div style={{ fontSize: '0.82rem', color: '#666', margin: '6px 0', lineHeight: 1.4 }}>{p.description.replace(/<[^>]*>/g, '')}</div>}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
                <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '2px 8px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>
                  {p.min_weight_kg}–{p.max_weight_kg || '?'} kg
                </span>
                {p.free_delivery && <span style={{ background: '#e3f2fd', color: '#1565c0', padding: '2px 8px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 600 }}>Free Delivery</span>}
              </div>
              <div style={{ marginBottom: 10 }}>
                {p.discount_percentage > 0 ? (
                  <>
                    <span style={{ textDecoration: 'line-through', color: '#aaa', fontSize: '0.9rem' }}>₹{p.base_price}</span>
                    <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#2e7d32', marginLeft: 8 }}>₹{p.final_price}</span>
                    <span style={{ background: '#ffebee', color: '#c62828', padding: '2px 6px', borderRadius: 4, fontSize: '0.72rem', fontWeight: 700, marginLeft: 6 }}>{p.discount_percentage}% OFF</span>
                  </>
                ) : (
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#2e7d32' }}>₹{p.base_price}</span>
                )}
              </div>
              {p.allowed_products?.length > 0 && (
                <div style={{ fontSize: '0.78rem', color: '#888', marginBottom: 10 }}>
                  {p.allowed_products.length} specific products allowed
                </div>
              )}
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => del(p.id, p.name)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 640, maxHeight: '92vh', overflowY: 'auto' }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Package Deal' : `Edit: ${modal.name}`}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>

              {/* Package Information */}
              <div style={{ background: '#f9fdf9', padding: '14px 16px', borderRadius: 8, marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#2e7d32', marginBottom: 12 }}>Package Information</div>
                <div className="form-group"><label>Name *</label><input value={form.name} onChange={(e: any) => f('name', e.target.value)} required placeholder="e.g. Family Pack, Weekly Farm-Fresh Bundle" /></div>
                <div className="form-group"><label>Description</label><RichEditor value={form.description} onChange={(v: any) => f('description', v)} placeholder="Describe what's included in this package" /></div>
                <div className="form-group"><label>Image</label><input type="file" accept="image/*" onChange={(e: any) => setImageFile(e.target.files[0])} /></div>
              </div>

              {/* Pricing */}
              <div style={{ background: '#f9fdf9', padding: '14px 16px', borderRadius: 8, marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#2e7d32', marginBottom: 12 }}>Pricing</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group"><label>Base Price (₹) *</label><input type="number" step="0.01" value={form.base_price} onChange={(e: any) => f('base_price', e.target.value)} required placeholder="Base price" /></div>
                  <div className="form-group"><label>Discount %</label><input type="number" step="0.01" min="0" max="100" value={form.discount_percentage} onChange={(e: any) => f('discount_percentage', e.target.value)} /></div>
                </div>
                {form.base_price && (
                  <div style={{ display: 'flex', gap: 16, fontSize: '0.85rem', marginTop: 4 }}>
                    <span>Final price: <strong style={{ color: '#2e7d32' }}>₹{finalPrice}</strong></span>
                    <span>Discount amount: <strong>₹{discountAmount}</strong></span>
                  </div>
                )}
              </div>

              {/* Weight Limits */}
              <div style={{ background: '#f9fdf9', padding: '14px 16px', borderRadius: 8, marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#2e7d32', marginBottom: 12 }}>Weight Limits</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="form-group"><label>Min Weight (kg)</label><input type="number" step="0.01" value={form.min_weight_kg} onChange={(e: any) => f('min_weight_kg', e.target.value)} /></div>
                  <div className="form-group"><label>Max Weight (kg)</label><input type="number" step="0.01" value={form.max_weight_kg} onChange={(e: any) => f('max_weight_kg', e.target.value)} placeholder="e.g. 10 or 20" /></div>
                </div>
              </div>

              {/* Products */}
              <div style={{ background: '#f9fdf9', padding: '14px 16px', borderRadius: 8, marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#2e7d32', marginBottom: 4 }}>Allowed Products</div>
                <div style={{ fontSize: '0.78rem', color: '#888', marginBottom: 10 }}>Leave empty to allow all products</div>
                <input placeholder="Filter products…" value={productSearch} onChange={e => setProductSearch(e.target.value)}
                  style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd', width: '100%', fontSize: '0.85rem', marginBottom: 8 }} />
                <div style={{ maxHeight: 180, overflowY: 'auto', border: '1px solid #ddd', borderRadius: 6, background: '#fff' }}>
                  {filteredProducts.map((p: any) => (
                    <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', cursor: 'pointer', borderBottom: '1px solid #f5f5f5', fontSize: '0.85rem' }}>
                      <input type="checkbox" checked={selectedProducts.includes(p.id)} onChange={() => toggleProduct(p.id)} />
                      <span>{p.name}</span>
                      {p.name_tamil && <span style={{ color: '#888', fontSize: '0.78rem' }}>{p.name_tamil}</span>}
                    </label>
                  ))}
                </div>
                {selectedProducts.length > 0 && (
                  <div style={{ marginTop: 6, fontSize: '0.78rem', color: '#2e7d32', fontWeight: 600 }}>
                    {selectedProducts.length} product(s) selected
                    <button type="button" onClick={() => setSelectedProducts([])} style={{ marginLeft: 8, background: 'none', border: 'none', color: '#c62828', cursor: 'pointer', fontSize: '0.78rem' }}>Clear all</button>
                  </div>
                )}
              </div>

              {/* Benefits & Display */}
              <div style={{ background: '#f9fdf9', padding: '14px 16px', borderRadius: 8, marginBottom: 14 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#2e7d32', marginBottom: 12 }}>Benefits & Display</div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, cursor: 'pointer', fontSize: '0.88rem' }}>
                  <input type="checkbox" checked={form.free_delivery} onChange={(e: any) => f('free_delivery', e.target.checked)} />
                  Free Delivery
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, cursor: 'pointer', fontSize: '0.88rem' }}>
                  <input type="checkbox" checked={form.is_active} onChange={(e: any) => f('is_active', e.target.checked)} />
                  Is Active (show to customers)
                </label>
                <div className="form-group"><label>Display Order</label><input type="number" value={form.display_order} onChange={(e: any) => f('display_order', e.target.value)} /></div>
              </div>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>{saving ? 'Saving…' : 'Save Package'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
