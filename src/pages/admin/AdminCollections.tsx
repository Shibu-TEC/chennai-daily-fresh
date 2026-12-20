import { useEffect, useState } from 'react'
import { Layers, Plus, Pencil, Trash2, X, Search, Package, Sparkles } from 'lucide-react'

const req = async (m: string, p: string, body?: any) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY = {
  name: '',
  subtitle: '',
  description: '',
  icon: 'leaf',
  badge: '',
  home_section: 'shop_by_need',
  color_from: 'from-rose-50',
  color_to: 'to-amber-50',
  border_color: 'border-rose-100',
  display_order: 0,
  is_active: true,
}

const SECTION_LABELS: Record<string, { label: string; cls: string }> = {
  age_group: { label: 'Shop by Age', cls: 'bg-rose-100 text-brand-700' },
  shop_by_need: { label: 'Shop by Need', cls: 'bg-amber-100 text-amber-800' },
  general: { label: 'General', cls: 'bg-gray-100 text-gray-600' },
}

const ICON_PRESETS = [
  { key: 'sprout', label: 'Sprout' },
  { key: 'leaf', label: 'Leaf' },
  { key: 'utensils', label: 'Breakfast' },
  { key: 'shield', label: 'Immunity' },
  { key: 'wheat', label: 'Millet' },
  { key: 'droplet', label: 'Ghee / Oil' },
  { key: 'candy-off', label: 'Sweetener' },
  { key: 'heart', label: 'Mithai' },
  { key: 'sparkles', label: 'Sparkles' },
  { key: 'sun', label: 'Sun' },
]

const COLOR_PRESETS = [
  { label: 'Green', from: 'from-rose-50', to: 'to-amber-50', border: 'border-rose-200', bg: 'bg-rose-100' },
  { label: 'Amber', from: 'from-amber-50', to: 'to-orange-50', border: 'border-amber-200', bg: 'bg-amber-100' },
  { label: 'Sky', from: 'from-sky-50', to: 'to-blue-50', border: 'border-sky-200', bg: 'bg-sky-100' },
  { label: 'Lime', from: 'from-lime-50', to: 'to-rose-50', border: 'border-lime-200', bg: 'bg-lime-100' },
  { label: 'Yellow', from: 'from-yellow-50', to: 'to-amber-50', border: 'border-yellow-200', bg: 'bg-yellow-100' },
  { label: 'Purple', from: 'from-purple-50', to: 'to-indigo-50', border: 'border-purple-200', bg: 'bg-purple-100' },
  { label: 'Rose', from: 'from-rose-50', to: 'to-pink-50', border: 'border-rose-200', bg: 'bg-rose-100' },
]

export default function AdminCollections() {
  const [collections, setCollections] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [sectionFilter, setSectionFilter] = useState<string>('all')
  const [seeding, setSeeding] = useState(false)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)
  const [prodModal, setProdModal] = useState<any>(null)
  const [collProducts, setCollProducts] = useState<any[]>([])
  const [allProducts, setAllProducts] = useState<any[]>([])
  const [prodSearch, setProdSearch] = useState('')
  const [prodLoading, setProdLoading] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/collections/all')
      .then(r => setCollections(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const seedDefaults = async () => {
    setSeeding(true)
    try {
      const res = await req('POST', '/collections/seed-defaults')
      load()
      if (res.inserted === 0) alert('Default Age Group and Shop by Need tiles already exist.')
    } catch (err: any) { alert(err.message) }
    finally { setSeeding(false) }
  }

  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (c: any) => {
    setForm({
      name: c.name || '', subtitle: c.subtitle || '', description: c.description || '',
      icon: c.icon || 'leaf', badge: c.badge || '', home_section: c.home_section || 'general',
      color_from: c.color_from || 'from-rose-50',
      color_to: c.color_to || 'to-amber-50', border_color: c.border_color || 'border-rose-100',
      display_order: c.display_order || 0, is_active: c.is_active !== false
    })
    setModal(c)
  }

  const submit = async (e: any) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (modal === 'add') await req('POST', '/collections', form)
      else await req('PUT', `/collections/${modal.id}`, form)
      setModal(null)
      load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, name: string) => {
    if (!confirm(`Delete "${name}"? Products won't be deleted, just unlinked.`)) return
    await req('DELETE', `/collections/${id}`)
    load()
  }

  const openProducts = async (c: any) => {
    setProdModal(c)
    setProdLoading(true)
    try {
      const [cp, ap] = await Promise.all([
        req('GET', `/collections/${c.id}/products`),
        req('GET', '/products?page_size=200')
      ])
      setCollProducts(cp.results || [])
      setAllProducts(ap.results || [])
    } catch (err: any) { alert(err.message) }
    setProdLoading(false)
  }

  const addProduct = async (productId: any) => {
    await req('POST', `/collections/${prodModal.id}/products`, { product_id: productId })
    const cp = await req('GET', `/collections/${prodModal.id}/products`)
    setCollProducts(cp.results || [])
  }

  const removeProduct = async (productId: any) => {
    await req('DELETE', `/collections/${prodModal.id}/products/${productId}`)
    const cp = await req('GET', `/collections/${prodModal.id}/products`)
    setCollProducts(cp.results || [])
  }

  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const collProductIds = collProducts.map((p: any) => p.id)
  const filteredProducts = allProducts.filter((p: any) =>
    !collProductIds.includes(p.id) &&
    (p.name.toLowerCase().includes(prodSearch.toLowerCase()) || (p.name_tamil || '').includes(prodSearch))
  )

  const visibleCollections = collections.filter((c: any) =>
    sectionFilter === 'all' ? true : (c.home_section || 'general') === sectionFilter
  )

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Layers className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Homepage Categories &amp; Collections</h1>
            <p className="text-xs text-gray-500">Manage Shop by Age, Shop by Need, and curated storefront collections</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={seedDefaults} disabled={seeding}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-rose-50 text-brand-600 border border-rose-200 text-xs font-semibold rounded-xl hover:bg-rose-100 transition-colors disabled:opacity-50">
            <Sparkles className="w-3.5 h-3.5" /> {seeding ? 'Loading…' : 'Load Default Tiles'}
          </button>
          <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 transition-colors">
            <Plus className="w-4 h-4" /> Add Tile
          </button>
        </div>
      </div>

      {/* Section Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { key: 'all', label: `All (${collections.length})` },
          { key: 'age_group', label: `Shop by Age (${collections.filter(c => c.home_section === 'age_group').length})` },
          { key: 'shop_by_need', label: `Shop by Need (${collections.filter(c => c.home_section === 'shop_by_need').length})` },
          { key: 'general', label: `General (${collections.filter(c => !c.home_section || c.home_section === 'general').length})` },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setSectionFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              sectionFilter === tab.key
                ? 'bg-brand-500 text-white shadow-sm'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Collections Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-400">Loading…</div>
      ) : visibleCollections.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Layers className="w-12 h-12 mx-auto mb-3 text-gray-200" />
          <p className="font-medium">No collections in this section yet</p>
          <p className="text-sm mt-1">Click "Load Default Tiles" or "Add Tile" to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCollections.map((c: any) => {
            const sec = SECTION_LABELS[c.home_section || 'general'] || SECTION_LABELS.general
            return (
            <div key={c.id} className={`rounded-2xl border p-5 transition-all hover:shadow-md ${c.is_active ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-sm text-white bg-gradient-to-br from-brand-500 to-brand-600 flex-shrink-0">
                    {c.badge || c.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900">{c.name}</h3>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${sec.cls}`}>{sec.label}</span>
                    </div>
                    <p className="text-sm text-gray-500">{c.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  {!c.is_active && <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-600 rounded-full font-medium">Hidden</span>}
                  <span className="text-[10px] px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">#{c.display_order}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <button onClick={() => openProducts(c)} className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 text-brand-600 text-xs font-semibold rounded-lg hover:bg-rose-100 transition-colors">
                  <Package className="w-3.5 h-3.5" /> Manage Products
                </button>
                <button onClick={() => openEdit(c)} className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={() => del(c.id, c.name)} className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
            )
          })}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e: any) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="font-bold text-lg text-gray-900">{modal === 'add' ? 'Add Collection' : `Edit: ${modal.name}`}</h2>
              <button onClick={() => setModal(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={submit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Name *</label>
                <input value={form.name} onChange={(e: any) => f('name', e.target.value)} required placeholder="e.g. Breakfast Hub"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Subtitle</label>
                <input value={form.subtitle} onChange={(e: any) => f('subtitle', e.target.value)} placeholder="e.g. Healthy morning meals"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Homepage Section</label>
                  <select value={form.home_section} onChange={(e: any) => f('home_section', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none">
                    <option value="age_group">Shop by Age</option>
                    <option value="shop_by_need">Shop by Need</option>
                    <option value="general">General / Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Badge (e.g. 6m+)</label>
                  <input value={form.badge} onChange={(e: any) => f('badge', e.target.value)} placeholder="6m+, 12m+…"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Icon Style</label>
                  <select value={form.icon} onChange={(e: any) => f('icon', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none">
                    {ICON_PRESETS.map(ip => (
                      <option key={ip.key} value={ip.key}>{ip.label}</option>
                    ))}
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Order</label>
                  <input type="number" value={form.display_order} onChange={(e: any) => f('display_order', parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Color Theme</label>
                <div className="flex gap-2 flex-wrap">
                  {COLOR_PRESETS.map(cp => (
                    <button type="button" key={cp.label} onClick={() => { f('color_from', cp.from); f('color_to', cp.to); f('border_color', cp.border) }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border-2 transition-all ${form.color_from === cp.from ? 'border-brand-500 shadow-sm' : 'border-transparent'} ${cp.bg}`}>
                      {cp.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Description</label>
                <textarea value={form.description} onChange={(e: any) => f('description', e.target.value)} rows={2} placeholder="Optional longer description"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none resize-none" />
              </div>
              <div className="flex items-center gap-3">
                <label className="text-xs font-semibold text-gray-700">Active:</label>
                <button type="button" onClick={() => f('is_active', !form.is_active)}
                  className={`relative w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-brand-500' : 'bg-gray-300'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${form.is_active ? 'left-5' : 'left-0.5'}`} />
                </button>
                <span className="text-xs text-gray-500">{form.is_active ? 'Visible on storefront' : 'Hidden'}</span>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="flex-1 px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50">
                  {saving ? 'Saving…' : modal === 'add' ? 'Add Collection' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Management Modal */}
      {prodModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setProdModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col" onClick={(e: any) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm text-white bg-gradient-to-br from-brand-500 to-brand-600">
                  {prodModal.name.charAt(0)}
                </div>
                <h2 className="font-bold text-lg text-gray-900">{prodModal.name}</h2>
              </div>
              <button onClick={() => setProdModal(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            {prodLoading ? (
              <div className="flex items-center justify-center py-16 text-gray-400">Loading…</div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Current products */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">
                    Products in collection ({collProducts.length})
                  </h3>
                  {collProducts.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No products added yet — add some below</p>
                  ) : (
                    <div className="space-y-2">
                      {collProducts.map((p: any) => (
                        <div key={p.id} className="flex items-center gap-3 px-3 py-2.5 bg-rose-50 border border-rose-100 rounded-xl">
                          <span className="flex-1 text-sm font-medium text-gray-800">{p.name}</span>
                          <span className="text-xs text-gray-500">₹{p.offer_price_value || p.base_price_value}</span>
                          <button onClick={() => removeProduct(p.id)} className="px-2 py-1 bg-red-100 text-red-600 text-[10px] font-bold rounded-lg hover:bg-red-200 transition-colors">
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add products */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Add Products</h3>
                  <div className="relative mb-3">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      placeholder="Search products..."
                      value={prodSearch}
                      onChange={e => setProdSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    />
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1.5">
                    {filteredProducts.slice(0, 40).map((p: any) => (
                      <div key={p.id} className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <span className="flex-1 text-sm text-gray-700">{p.name}</span>
                        <span className="text-xs text-gray-400">₹{p.offer_price_value || p.base_price_value}</span>
                        <button onClick={() => addProduct(p.id)} className="px-2.5 py-1 bg-brand-500 text-white text-[10px] font-bold rounded-lg hover:bg-brand-600 transition-colors">
                          + Add
                        </button>
                      </div>
                    ))}
                    {filteredProducts.length > 40 && (
                      <p className="text-center text-xs text-gray-400 py-2">Showing 40 of {filteredProducts.length} — search to filter</p>
                    )}
                    {filteredProducts.length === 0 && prodSearch && (
                      <p className="text-center text-xs text-gray-400 py-4">No matching products</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
