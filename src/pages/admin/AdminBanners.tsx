import { useEffect, useState } from 'react'
import { Image, Info, Plus } from 'lucide-react'

// Built-in fallback banners matching the 3 Hero slides
const BUILTIN_BANNERS = [
  { id: 'builtin-1', title: 'FRESH PRODUCE IN', eyebrow: 'CHENNAI DAILY FRESH · EXPRESS', highlight: '15 mins', subtitle: 'Farm-fresh vegetables, crisp keerai, and naturally ripened fruits at your doorstep.', button_text: 'Shop Fresh Now', link_url: '/categories', background_color: '#3B007A', image: '/images/chennai-daily-fresh-logo.jpg', is_active: true, is_builtin: true },
  { id: 'builtin-2', title: 'HARVESTED AT DAWN, DELIVERED FRESH', eyebrow: 'KOYAMBEDU & HOSUR MORNING HARVEST', highlight: '6:00 AM – 10:00 PM Daily', subtitle: 'Direct from Tamil Nadu farms. Triple-checked for crispness and zero chemicals.', button_text: 'Browse Vegetables', link_url: '/search?q=Tomato', background_color: '#064E3B', image: '/images/chennai-daily-fresh-logo.jpg', is_active: true, is_builtin: true },
  { id: 'builtin-3', title: 'Sweet Seasonal Fruits & Exotic Salads', eyebrow: '100% CARBIDE-FREE FRUITS', highlight: 'Up to 30% OFF Today', subtitle: 'Banganapalli mangoes, Yelakki bananas, pomegranates, broccoli & avocados.', button_text: 'Explore Fruits', link_url: '/search?q=Banana', background_color: '#831843', image: '/images/chennai-daily-fresh-logo.jpg', is_active: true, is_builtin: true },
]

const req = async (m: string, p: string, b?: any, fd?: FormData) => {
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
  title: '', subtitle: '', button_text: 'Shop now',
  link_url: '', background_color: '#1b5e20', is_active: true
}

export default function AdminBanners() {
  const [dbBanners, setDbBanners] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [imageFile, setImageFile] = useState<any>(null)
  const [saving, setSaving] = useState(false)
  const [preview, setPreview] = useState<any>(null) // banner being previewed

  const load = () => {
    setLoading(true)
    req('GET', '/banners')
      .then(r => setDbBanners(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  // All banners = DB banners first, then built-ins as fallback display
  const allBanners = dbBanners.length > 0
    ? dbBanners
    : BUILTIN_BANNERS

  const submit = async (e: any) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: [string, any]) => fd.append(k, v))
      if (imageFile) fd.append('image', imageFile)
      if (modal === 'add') await req('POST', '/banners', null, fd)
      else await req('PUT', `/banners/${modal.id}`, null, fd)
      setModal(null)
      load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return
    await req('DELETE', `/banners/${id}`)
    load()
  }

  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  const openAdd = () => { setForm(EMPTY); setImageFile(null); setModal('add') }

  const openEdit = (b: any) => {
    setForm({
      eyebrow: b.eyebrow || '',
      title: b.title,
      highlight: b.highlight || '',
      subtitle: b.subtitle || '',
      button_text: b.button_text || 'Order Fresh Now',
      link_url: b.link_url || '',
      background_color: b.background_color || '#12172d',
      is_active: b.is_active !== false
    })
    setImageFile(null)
    setModal(b)
  }

  // Clone a built-in banner into the DB
  const cloneBuiltin = (b: any) => {
    setForm({
      title: b.title, subtitle: b.subtitle || '',
      button_text: b.button_text || 'Shop now',
      link_url: b.link_url || '',
      background_color: b.background_color || '#1b5e20',
      is_active: true
    })
    setImageFile(null)
    setModal('add')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Image className="w-5 h-5 text-brand-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 m-0">Promotional Banners</h1>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus className="w-3.5 h-3.5" /> Add Banner</button>
      </div>

      {dbBanners.length === 0 && !loading && (
        <div className="flex items-center gap-2" style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: '0.85rem', color: '#92400e' }}>
          <Info className="w-4 h-4 flex-shrink-0" /> Showing <strong>built-in banners</strong> currently used on the home page. Add a banner above to replace them with custom ones.
        </div>
      )}

      {/* Banner preview cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 24 }}>
        {loading ? <div className="loader">Loading…</div> : allBanners.map((b: any) => {
          const imgSrc = b.image?.startsWith('/') ? b.image : b.image ? `/uploads/banners/${b.image}` : null
          return (
            <div key={b.id} style={{
              borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
              border: b.is_builtin ? '2px dashed #fcd34d' : '2px solid #e8e8e8',
              position: 'relative',
            }}>
              {/* Banner preview */}
              <div style={{
                height: 120, position: 'relative',
                background: `linear-gradient(to right, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.1) 100%), ${b.background_color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', gap: 12,
              }}>
                <div style={{ position: 'relative', zIndex: 1, color: 'white', minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: '0.58rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85, marginBottom: 3 }}>
                    {b.eyebrow || 'Chennai Daily Fresh'}
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, marginBottom: 2, textShadow: '0 2px 4px rgba(0,0,0,0.8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {b.title}{b.highlight ? ` · ${b.highlight}` : ''}
                  </div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.9, marginBottom: 8, textShadow: '0 1px 3px rgba(0,0,0,0.8)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {b.subtitle}
                  </div>
                  <span style={{
                    background: 'white', color: b.background_color,
                    padding: '3px 12px', borderRadius: 20,
                    fontSize: '0.65rem', fontWeight: 700,
                  }}>
                    {b.button_text} →
                  </span>
                </div>
                <img
                  src={imgSrc || '/images/chennai-daily-fresh-logo.jpg'}
                  alt={b.title}
                  style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fbbf24', flexShrink: 0, position: 'relative', zIndex: 1 }}
                  onError={(e: any) => { e.currentTarget.src = '/images/chennai-daily-fresh-logo.jpg' }}
                />

                {/* Status badge */}
                <div style={{ position: 'absolute', top: 8, right: 8 }}>
                  <span className={`badge ${b.is_active ? 'badge-green' : 'badge-gray'}`}>
                    {b.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>

                {/* Built-in label */}
                {b.is_builtin && (
                  <div style={{
                    position: 'absolute', bottom: 8, right: 8,
                    background: '#fcd34d', color: '#92400e',
                    fontSize: '0.62rem', fontWeight: 700,
                    padding: '2px 8px', borderRadius: 20,
                  }}>
                    Built-in
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ background: 'white', padding: '10px 12px', display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ flex: 1, fontSize: '0.82rem', color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {b.link_url || 'No link set'}
                </div>
                {b.is_builtin ? (
                  <button className="btn btn-outline btn-sm" onClick={() => cloneBuiltin(b)}>
                    Customise
                  </button>
                ) : (
                  <>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(b)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => del(b.id, b.title)}>Del</button>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Add/Edit modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 520 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Banner' : `Edit: ${modal.title}`}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>

            {/* Live preview */}
            <div style={{
              height: 112, borderRadius: 12, overflow: 'hidden', marginBottom: 16,
              background: `linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.15) 100%), ${form.background_color}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', position: 'relative', gap: 12,
            }}>
              <div style={{ color: 'white', position: 'relative', zIndex: 1, minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: '0.58rem', textTransform: 'uppercase', opacity: 0.85, marginBottom: 2 }}>{form.eyebrow || 'Chennai Daily Fresh'}</div>
                <div style={{ fontSize: '1rem', fontWeight: 800, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.title || 'Banner Title'}{form.highlight ? ` · ${form.highlight}` : ''}</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.88, marginBottom: 6, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{form.subtitle || 'Subtitle text'}</div>
                <span style={{ background: 'white', color: form.background_color, padding: '2px 10px', borderRadius: 20, fontSize: '0.62rem', fontWeight: 700 }}>
                  {form.button_text || 'Order Fresh Now'} →
                </span>
              </div>
              <img
                src={
                  imageFile
                    ? URL.createObjectURL(imageFile)
                    : (modal?.image ? (modal.image.startsWith('/') ? modal.image : `/uploads/banners/${modal.image}`) : '/images/chennai-daily-fresh-logo.jpg')
                }
                alt="Banner preview"
                style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fbbf24', flexShrink: 0, position: 'relative', zIndex: 1 }}
                onError={(e: any) => { e.currentTarget.src = '/images/chennai-daily-fresh-logo.jpg' }}
              />
              <div style={{ position: 'absolute', top: 6, right: 10, fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)' }}>Live Preview</div>
            </div>

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Top Eyebrow Tag</label>
                  <input value={form.eyebrow || ''} onChange={(e: any) => f('eyebrow', e.target.value)} placeholder="e.g. Chennai Daily Fresh" />
                </div>
                <div className="form-group">
                  <label>Highlight Pill</label>
                  <input value={form.highlight || ''} onChange={(e: any) => f('highlight', e.target.value)} placeholder="e.g. 15 mins" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Title *</label>
                  <input value={form.title} onChange={(e: any) => f('title', e.target.value)} required placeholder="e.g. DELIVERY IN" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Subtitle</label>
                  <input value={form.subtitle} onChange={(e: any) => f('subtitle', e.target.value)} placeholder="e.g. Farm-picked, naturally ripened" />
                </div>
                <div className="form-group">
                  <label>Button Text</label>
                  <input value={form.button_text} onChange={(e: any) => f('button_text', e.target.value)} placeholder="Shop now" />
                </div>
                <div className="form-group">
                  <label>Background Color</label>
                  <input type="color" value={form.background_color} onChange={(e: any) => f('background_color', e.target.value)} style={{ height: 40, padding: '2px 4px' }} />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Link URL</label>
                  <input value={form.link_url} onChange={(e: any) => f('link_url', e.target.value)} placeholder="/category/202" />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Banner Picture / Logo</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img
                      src={
                        imageFile
                          ? URL.createObjectURL(imageFile)
                          : (modal?.image ? (modal.image.startsWith('/') ? modal.image : `/uploads/banners/${modal.image}`) : '/images/chennai-daily-fresh-logo.jpg')
                      }
                      alt="Current banner"
                      style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', border: '2px solid #e5e7eb', flexShrink: 0 }}
                      onError={(e: any) => { e.currentTarget.src = '/images/chennai-daily-fresh-logo.jpg' }}
                    />
                    <div style={{ flex: 1 }}>
                      <input type="file" accept="image/*" onChange={(e: any) => setImageFile(e.target.files[0])} />
                      <div style={{ fontSize: '0.74rem', color: '#888', marginTop: 4 }}>
                        {imageFile ? `Selected: ${imageFile.name}` : modal?.image ? 'Custom image set — upload new file to replace' : 'Using Shop Logo by default — upload any image to replace'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active} onChange={(e: any) => f('is_active', e.target.checked)} />
                Active (show on home page)
              </label>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Banner'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
