import { useEffect, useState } from 'react'
import { getProducts } from '../../services/api'

const BASE = '/api'
const req = (m: string, p: string, b?: any) => fetch(BASE + p, { method: m, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined }).then(r => r.json())

export default function AdminSKUs() {
  const [skus, setSkus] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState({ product_id: '', sku_code: '', weight_kg: '', price: '', stock_units: 0, unit: 'kg', is_active: true })
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', `/skus?search=${search}&page_size=100`)
      .then(r => setSkus(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { getProducts({ page_size: 200 }).then((r: any) => setProducts(r.results || [])).catch(() => {}) }, [])
  useEffect(() => { load() }, [search])

  const submit = async (e: any) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (modal === 'add') await req('POST', '/skus', form)
      else await req('PUT', `/skus/${modal.id}`, form)
      setModal(null)
      load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any) => {
    if (!confirm('Delete this SKU?')) return
    await req('DELETE', `/skus/${id}`)
    load()
  }

  const openAdd = () => { setForm({ product_id: '', sku_code: '', weight_kg: '', price: '', stock_units: 0, unit: 'kg', is_active: true }); setModal('add') }
  const openEdit = (s: any) => { setForm({ product_id: s.product_id, sku_code: s.sku_code, weight_kg: s.weight_kg, price: s.price, stock_units: s.stock_units, unit: s.unit, is_active: s.is_active }); setModal(s) }
  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))

  // Auto-generate SKU code when product is selected
  const onProductChange = (productId: string) => {
    const product = products.find(p => String(p.id) === String(productId))
    const autoCode = product
      ? product.name.toUpperCase().replace(/[^A-Z0-9]/g, '_').substring(0, 12) + '_' + Date.now().toString().slice(-4)
      : ''
    f('product_id', productId)
    if (!form.sku_code) f('sku_code', autoCode)
    if (product && !form.price) f('price', product.base_price_value || '')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>🏷️ SKUs</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add SKU</button>
      </div>
      <div className="table-wrap">
        <div className="table-toolbar">
          <input placeholder="Search SKUs…" value={search} onChange={e => setSearch(e.target.value)} style={{ flex: 1 }} />
        </div>
        {loading ? <div className="loader">Loading…</div> : (
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead><tr><th>SKU Code</th><th>Product</th><th>Weight</th><th>Unit</th><th>Price</th><th>Stock</th><th>Active</th><th>Actions</th></tr></thead>
              <tbody>
                {skus.length === 0 && (
                  <tr>
                    <td colSpan={8}>
                      <div style={{ textAlign: 'center', padding: '32px 16px', color: '#888' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 8 }}>🏷️</div>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>No SKUs yet</div>
                        <div style={{ fontSize: '0.82rem', marginBottom: 12 }}>
                          SKUs are product variants (e.g. 500g, 1kg, 2kg packs of the same product)
                        </div>
                        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add First SKU</button>
                      </div>
                    </td>
                  </tr>
                )}
                {skus.map(s => (
                  <tr key={s.id}>
                    <td><strong style={{ color: '#2e7d32' }}>{s.sku_code}</strong></td>
                    <td style={{ fontSize: '0.85rem' }}>{s.product_name || `#${s.product_id}`}</td>
                    <td>{s.weight_kg}</td>
                    <td>{s.unit}</td>
                    <td style={{ fontWeight: 600 }}>₹{s.price}</td>
                    <td><span className={`badge ${s.stock_units > 0 ? 'badge-green' : 'badge-red'}`}>{s.stock_units}</span></td>
                    <td><span className={`badge ${s.is_active ? 'badge-green' : 'badge-gray'}`}>{s.is_active ? 'Yes' : 'No'}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => openEdit(s)}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => del(s.id)}>Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add SKU' : 'Edit SKU'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Product *</label>
                <select value={form.product_id} onChange={e => onProductChange(e.target.value)} required>
                  <option value="">— Select Product —</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="form-group"><label>SKU Code *</label><input value={form.sku_code} onChange={e => f('sku_code', e.target.value)} required /></div>
              <div className="form-group"><label>Weight/Qty *</label><input type="number" step="0.01" value={form.weight_kg} onChange={e => f('weight_kg', e.target.value)} required /></div>
              <div className="form-group">
                <label>Unit</label>
                <select value={form.unit} onChange={e => f('unit', e.target.value)}>
                  {['kg', 'g', 'pcs', 'pack', 'bunch', 'piece', 'l', 'ml'].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="form-group"><label>Price *</label><input type="number" step="0.01" value={form.price} onChange={e => f('price', e.target.value)} required /></div>
              <div className="form-group"><label>Stock Units</label><input type="number" value={form.stock_units} onChange={e => f('stock_units', e.target.value as any)} /></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={form.is_active} onChange={e => f('is_active', e.target.checked)} /> Active
                </label>
              </div>
              <div style={{ gridColumn: '1/-1', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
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
