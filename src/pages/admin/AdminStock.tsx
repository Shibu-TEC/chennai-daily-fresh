import { useState, useEffect } from 'react'
import { Package, IndianRupee } from 'lucide-react'
import { getProducts, getCategories } from '../../services/api'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const stockStatus = (kg: number) => {
  if (kg <= 0) return { label: 'Out of Stock', color: '#F44336', bg: '#ffebee' }
  if (kg < 10) return { label: 'Low Stock', color: '#FF9800', bg: '#fff3e0' }
  return { label: 'In Stock', color: '#4CAF50', bg: '#e8f5e9' }
}

export default function AdminStock() {
  const [products, setProducts] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [modal, setModal] = useState<any>(null)
  const [action, setAction] = useState('add')
  const [amount, setAmount] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    Promise.all([getProducts({ page_size: 200 }), getCategories()])
      .then(([p, c]: any) => { setProducts(p.results || p || []); setCategories(c.results || c || []) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const updateStock = async () => {
    if (!amount || parseFloat(amount) < 0) return alert('Enter a valid amount')
    setSaving(true)
    try {
      const res = await req('PATCH', `/products/${modal.id}/stock`, { action, amount: parseFloat(amount) })
      if (res.new_stock !== undefined) {
        setProducts(prev => prev.map(p => p.id === modal.id ? { ...p, stock_kg: res.new_stock } : p))
        setModal(null); setAmount('')
      } else { alert(res.error || 'Failed') }
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const filtered = products.filter(p => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    if (catFilter && String(p.category_id) !== catFilter) return false
    if (statusFilter === 'in_stock' && p.stock_kg < 10) return false
    if (statusFilter === 'low_stock' && (p.stock_kg <= 0 || p.stock_kg >= 10)) return false
    if (statusFilter === 'out_of_stock' && p.stock_kg > 0) return false
    return true
  })

  const total = products.length
  const inStock = products.filter(p => p.stock_kg >= 10).length
  const lowStock = products.filter(p => p.stock_kg > 0 && p.stock_kg < 10).length
  const outOfStock = products.filter(p => p.stock_kg <= 0).length
  const totalValue = products.reduce((a, p) => a + (parseFloat(p.stock_kg || 0) * parseFloat(p.price || 0)), 0)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Package className="w-5 h-5 text-brand-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 m-0">Stock Management</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Products', val: total, bg: '#2196F3' },
          { label: 'In Stock', val: inStock, bg: '#4CAF50' },
          { label: 'Low Stock', val: lowStock, bg: '#FF9800' },
          { label: 'Out of Stock', val: outOfStock, bg: '#F44336' },
        ].map(c => (
          <div key={c.label} style={{ background: c.bg, color: '#fff', padding: '14px 16px', borderRadius: 10 }}>
            <div style={{ fontSize: '0.75rem', marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{c.val}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2" style={{ background: '#e3f2fd', color: '#1565c0', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>
        <IndianRupee className="w-4 h-4" /> Total Stock Value: ₹{totalValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input placeholder="Search product…" value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: 160, padding: '7px 12px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }} />
          <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }}>
            <option value="">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            style={{ padding: '7px 10px', borderRadius: 6, border: '1px solid #ddd', fontSize: '0.85rem' }}>
            <option value="">All Status</option>
            <option value="in_stock">In Stock</option>
            <option value="low_stock">Low Stock</option>
            <option value="out_of_stock">Out of Stock</option>
          </select>
        </div>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>ID</th><th>Product</th><th>Category</th><th>Stock</th><th>Price/kg</th><th>Value</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8} className="empty">No products found</td></tr>}
              {filtered.map(p => {
                const s = stockStatus(p.stock_kg || 0)
                return (
                  <tr key={p.id}>
                    <td style={{ color: '#888', fontSize: '0.8rem' }}>{p.id}</td>
                    <td>
                      <strong>{p.name}</strong>
                      {p.name_tamil && <div style={{ fontSize: '0.78rem', color: '#888' }}>{p.name_tamil}</div>}
                    </td>
                    <td style={{ fontSize: '0.82rem', color: '#666' }}>{p.category_name || '—'}</td>
                    <td style={{ fontWeight: 700 }}>{p.stock_kg || 0} kg</td>
                    <td>₹{p.price || 0}</td>
                    <td style={{ fontSize: '0.85rem' }}>₹{((p.stock_kg || 0) * (p.price || 0)).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                    <td>
                      <span style={{ background: s.bg, color: s.color, padding: '3px 10px', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>
                        {s.label}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-primary btn-sm" onClick={() => { setModal(p); setAction('add'); setAmount('') }}>
                        Update
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 380 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Update Stock: {modal.name}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group">
                <label>Current Stock</label>
                <input value={`${modal.stock_kg || 0} kg`} readOnly style={{ background: '#f5f5f5' }} />
              </div>
              <div className="form-group">
                <label>Action</label>
                <select value={action} onChange={e => setAction(e.target.value)} style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}>
                  <option value="add">Add Stock</option>
                  <option value="remove">Remove Stock</option>
                  <option value="set">Set Stock</option>
                </select>
              </div>
              <div className="form-group">
                <label>Amount (kg)</label>
                <input type="number" step="0.01" min="0" value={amount} onChange={e => setAmount(e.target.value)} autoFocus />
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button className="btn btn-primary btn-sm" onClick={updateStock} disabled={saving}>{saving ? 'Saving…' : 'Update Stock'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
