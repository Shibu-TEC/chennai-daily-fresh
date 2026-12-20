import { useState, useEffect } from 'react'

const req = (m: string, p: string, b?: any, fd?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: fd ? {} : { 'Content-Type': 'application/json' },
  body: fd ? fd : b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = { name: '', designation: '', message: '', rating: 5, is_active: true }

export default function AdminTestimonials() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState(EMPTY)
  const [photoFile, setPhotoFile] = useState<any>(null)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/settings/testimonials').then(r => setItems(r.results || r || [])).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)))
      if (photoFile) fd.append('photo', photoFile)
      if (modal === 'add') await req('POST', '/settings/testimonials', null, fd)
      else await req('PUT', `/settings/testimonials/${modal.id}`, null, fd)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any) => {
    if (!confirm('Delete this testimonial?')) return
    await req('DELETE', `/settings/testimonials/${id}`)
    load()
  }

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))
  const openAdd = () => { setForm(EMPTY); setPhotoFile(null); setModal('add') }
  const openEdit = (t: any) => { setForm({ name: t.name, designation: t.designation || '', message: t.message, rating: t.rating || 5, is_active: t.is_active }); setPhotoFile(null); setModal(t) }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>⭐ Testimonials</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add Testimonial</button>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
          {items.length === 0 && <p style={{ color: '#888' }}>No testimonials yet</p>}
          {items.map(t => (
            <div key={t.id} className="card" style={{ borderTop: `3px solid ${t.is_active ? '#2e7d32' : '#ccc'}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                {t.photo
                  ? <img src={t.photo.startsWith('/') ? t.photo : `/media/${t.photo}`} alt={t.name} style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} onError={(e: any) => e.target.style.display = 'none'} />
                  : <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#e8f5e9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>👤</div>
                }
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  {t.designation && <div style={{ fontSize: '0.75rem', color: '#888' }}>{t.designation}</div>}
                </div>
                <span style={{ marginLeft: 'auto', color: '#FFB300', fontSize: '0.85rem' }}>{'★'.repeat(t.rating || 5)}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.5, margin: '0 0 12px' }}>"{t.message}"</p>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'space-between', alignItems: 'center' }}>
                <span className={`badge ${t.is_active ? 'badge-green' : 'badge-gray'}`}>{t.is_active ? 'Active' : 'Hidden'}</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-outline btn-sm" onClick={() => openEdit(t)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => del(t.id)}>Del</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Testimonial' : 'Edit Testimonial'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group"><label>Name *</label><input value={form.name} onChange={e => f('name', e.target.value)} required /></div>
              <div className="form-group"><label>Designation</label><input value={form.designation} onChange={e => f('designation', e.target.value)} placeholder="e.g. Regular Customer" /></div>
              <div className="form-group"><label>Message *</label><textarea value={form.message} onChange={e => f('message', e.target.value)} rows={3} required /></div>
              <div className="form-group">
                <label>Rating</label>
                <select value={form.rating} onChange={e => f('rating', Number(e.target.value))} style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}>
                  {[5,4,3,2,1].map(n => <option key={n} value={n}>{'★'.repeat(n)} ({n})</option>)}
                </select>
              </div>
              <div className="form-group"><label>Photo</label><input type="file" accept="image/*" onChange={e => setPhotoFile(e.target.files?.[0])} /></div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_active} onChange={e => f('is_active', e.target.checked)} /> Active (show on homepage)
              </label>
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
