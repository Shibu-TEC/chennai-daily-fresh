import { useState, useEffect } from 'react'

const req = (m: any, p: any, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = { title: '', slug: '', content: '', meta_description: '', is_published: true }

export default function AdminLegal() {
  const [pages, setPages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null)
  const [form, setForm] = useState<any>(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    req('GET', '/settings/legal-pages').then((r: any) => setPages(r.results || r || [])).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      if (modal === 'add') await req('POST', '/settings/legal-pages', form)
      else await req('PUT', `/settings/legal-pages/${modal.id}`, form)
      setModal(null); load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, title: any) => {
    if (!confirm(`Delete "${title}"?`)) return
    await req('DELETE', `/settings/legal-pages/${id}`)
    load()
  }

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const openAdd = () => { setForm(EMPTY); setModal('add') }
  const openEdit = (p: any) => { setForm({ title: p.title, slug: p.slug, content: p.content, meta_description: p.meta_description || '', is_published: p.is_published }); setModal(p) }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>📄 Legal Pages</h1>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>+ Add Page</button>
      </div>

      {loading ? <div className="loader">Loading…</div> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Title</th><th>Slug</th><th>Status</th><th>Updated</th><th>Actions</th></tr></thead>
            <tbody>
              {pages.length === 0 && <tr><td colSpan={5} className="empty">No legal pages yet</td></tr>}
              {pages.map((p: any) => (
                <tr key={p.id}>
                  <td><strong>{p.title}</strong></td>
                  <td><code style={{ background: '#f5f5f5', padding: '2px 6px', borderRadius: 4, fontSize: '0.8rem' }}>/legal/{p.slug}</code></td>
                  <td><span className={`badge ${p.is_published ? 'badge-green' : 'badge-gray'}`}>{p.is_published ? 'Published' : 'Draft'}</span></td>
                  <td style={{ fontSize: '0.8rem', color: '#888' }}>{p.updated_at ? new Date(p.updated_at).toLocaleDateString() : '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(p.id, p.title)}>Del</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 600, maxHeight: '90vh', overflowY: 'auto' }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Legal Page' : 'Edit Legal Page'}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group"><label>Title *</label><input value={form.title} onChange={(e: any) => f('title', e.target.value)} required placeholder="e.g. Privacy Policy" /></div>
              <div className="form-group"><label>Slug *</label><input value={form.slug} onChange={(e: any) => f('slug', e.target.value.toLowerCase().replace(/\s+/g, '-'))} required placeholder="e.g. privacy-policy" /></div>
              <div className="form-group"><label>Meta Description</label><input value={form.meta_description} onChange={(e: any) => f('meta_description', e.target.value)} /></div>
              <div className="form-group">
                <label>Content (HTML allowed)</label>
                <textarea value={form.content} onChange={(e: any) => f('content', e.target.value)} rows={12} style={{ fontFamily: 'monospace', fontSize: '0.82rem' }} required />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.85rem', cursor: 'pointer' }}>
                <input type="checkbox" checked={form.is_published} onChange={(e: any) => f('is_published', e.target.checked)} /> Published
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
