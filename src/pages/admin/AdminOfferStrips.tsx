import { useState, useEffect } from 'react'

// Built-in offer strips from public/media/offer_strip_banners/
const BUILTIN_STRIPS = [
  {
    id: 'builtin-1',
    title: 'Welcome Offer',
    subtitle: 'Fresh farm-fresh produce at your doorstep',
    link_url: '/',
    image: '/media/offer_strip_banners/strip_welcome.webp',
    is_active: true,
    is_builtin: true,
  },
]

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

const EMPTY = { title: '', subtitle: '', link_url: '', is_active: true }

export default function AdminOfferStrips() {
  const [dbItems, setDbItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [imageFile, setImageFile] = useState<any>(null)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/banners/offer-strips')
      .then((r: any) => setDbItems(r.results || r || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const allItems = dbItems.length > 0 ? dbItems : BUILTIN_STRIPS

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: any) => fd.append(k, v))
      if (imageFile) fd.append('image', imageFile)
      if (modal === 'add') await req('POST', '/banners/offer-strips', null, fd)
      else await req('PUT', `/banners/offer-strips/${modal.id}`, null, fd)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, title: any) => {
    if (!confirm(`Delete "${title}"?`)) return
    await req('DELETE', `/banners/offer-strips/${id}`)
    load()
  }

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const openAdd = () => { setForm(EMPTY); setImageFile(null); setModal('add') }
  const openEdit = (b: any) => {
    setForm({ title: b.title || '', subtitle: b.subtitle || '', link_url: b.link_url || '', is_active: b.is_active })
    setImageFile(null); setModal(b)
  }
  const cloneBuiltin = (b: any) => {
    setForm({ title: b.title || '', subtitle: b.subtitle || '', link_url: b.link_url || '', is_active: true })
    setImageFile(null); setModal('add')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>🎯 Offer Strip Banners</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add Strip</button>
      </div>

      <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: 16 }}>
        Offer strips are wide banner images shown below the promotional banners on the home page.
        Ideal size: <strong>1200 × 100px</strong>
      </p>

      {dbItems.length === 0 && !loading && (
        <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: '0.85rem', color: '#92400e' }}>
          ℹ️ Showing <strong>built-in strip</strong> currently used on the home page. Add a custom strip above to replace it.
        </div>
      )}

      {/* Strip preview cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {loading ? <div className="loader">Loading…</div> : allItems.map((b: any) => {
          const imgSrc = b.image?.startsWith('/') ? b.image : b.image ? `/uploads/banners/${b.image}` : null
          return (
            <div key={b.id} style={{
              borderRadius: 12, overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
              border: b.is_builtin ? '2px dashed #fcd34d' : '2px solid #e8e8e8',
            }}>
              {/* Strip image preview */}
              {imgSrc ? (
                <div style={{ position: 'relative' }}>
                  <img
                    src={imgSrc}
                    alt={b.title}
                    style={{ width: '100%', height: 100, objectFit: 'cover', display: 'block' }}
                    onError={(e: any) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
                  />
                  <div style={{ display: 'none', width: '100%', height: 100, background: 'linear-gradient(135deg, #e8f5e9, #f1f8e9)', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', color: '#888' }}>
                    No image preview
                  </div>
                  {/* Badges */}
                  <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 6 }}>
                    <span className={`badge ${b.is_active ? 'badge-green' : 'badge-gray'}`}>
                      {b.is_active ? 'Active' : 'Inactive'}
                    </span>
                    {b.is_builtin && (
                      <span style={{ background: '#fcd34d', color: '#92400e', fontSize: '0.62rem', fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>
                        Built-in
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ width: '100%', height: 100, background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa', fontSize: '0.85rem' }}>
                  No image — upload one
                </div>
              )}

              {/* Info + actions */}
              <div style={{ background: 'white', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1a1a1a' }}>{b.title || '—'}</div>
                  {b.subtitle && <div style={{ fontSize: '0.78rem', color: '#888', marginTop: 2 }}>{b.subtitle}</div>}
                  {b.link_url && (
                    <div style={{ fontSize: '0.75rem', color: '#2e7d32', marginTop: 2 }}>→ {b.link_url}</div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  {b.is_builtin ? (
                    <button className="btn btn-outline btn-sm" onClick={() => cloneBuiltin(b)}>Customise</button>
                  ) : (
                    <>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(b)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(b.id, b.title)}>Del</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Add/Edit modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Offer Strip' : 'Edit Offer Strip'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>

            {/* Current image preview when editing */}
            {modal !== 'add' && modal.image && (
              <div style={{ marginBottom: 14 }}>
                <img
                  src={modal.image?.startsWith('/') ? modal.image : `/uploads/banners/${modal.image}`}
                  alt="Current"
                  style={{ width: '100%', height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #e8e8e8' }}
                  onError={(e: any) => e.target.style.display = 'none'}
                />
                <div style={{ fontSize: '0.72rem', color: '#888', marginTop: 4 }}>Current image</div>
              </div>
            )}

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group">
                <label>Title</label>
                <input value={form.title} onChange={(e: any) => f('title', e.target.value)} placeholder="e.g. Welcome Offer" />
              </div>
              <div className="form-group">
                <label>Subtitle</label>
                <input value={form.subtitle} onChange={(e: any) => f('subtitle', e.target.value)} placeholder="Short description" />
              </div>
              <div className="form-group">
                <label>Link URL</label>
                <input value={form.link_url} onChange={(e: any) => f('link_url', e.target.value)} placeholder="/category/202" />
              </div>
              <div className="form-group">
                <label>{modal === 'add' ? 'Image' : 'Replace Image'}</label>
                <input type="file" accept="image/*" onChange={(e: any) => setImageFile(e.target.files[0])} />
                <div style={{ fontSize: '0.72rem', color: '#888', marginTop: 3 }}>
                  Recommended: 1200×100px wide strip image
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active} onChange={(e: any) => f('is_active', e.target.checked)} />
                Active (show on home page)
              </label>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Strip'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
