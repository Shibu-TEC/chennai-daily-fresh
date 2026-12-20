import { useEffect, useState } from 'react'
import { Tag, Plus } from 'lucide-react'
import { getCategories, deleteCategory } from '../../services/api'

const req = async (m: string, p: string, fd?: FormData) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: fd ? {} : { 'Content-Type': 'application/json' },
    body: fd || undefined
  })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const EMPTY = { name: '', name_tamil: '', description: '', display_order: 0 }

export default function AdminCategories() {
  const [cats, setCats] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<any>(null) // null | 'add' | category obj
  const [form, setForm] = useState<any>(EMPTY)
  const [imageFile, setImageFile] = useState<any>(null)
  const [saving, setSaving] = useState(false)

  const load = () => {
    setLoading(true)
    getCategories()
      .then((r: any) => setCats(r.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openAdd = () => {
    setForm(EMPTY)
    setImageFile(null)
    setModal('add')
  }

  const openEdit = (c: any) => {
    setForm({
      name: c.name || '',
      name_tamil: c.name_tamil || '',
      description: c.description || '',
      display_order: c.display_order || 0,
    })
    setImageFile(null)
    setModal(c)
  }

  const submit = async (e: any) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: [string, any]) => fd.append(k, v))
      if (imageFile) fd.append('image', imageFile)
      if (modal === 'add') {
        await req('POST', '/categories', fd)
      } else {
        await req('PUT', `/categories/${modal.id}`, fd)
      }
      setModal(null)
      load()
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const del = async (id: any, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
    await deleteCategory(id)
    load()
  }

  const f = (k: string, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Tag className="w-5 h-5 text-brand-600" />
          </div>
          <h1 className="text-xl font-bold text-gray-900 m-0">Categories</h1>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}><Plus className="w-3.5 h-3.5" /> Add Category</button>
      </div>

      <div className="table-wrap">
        {loading ? <div className="loader">Loading…</div> : (
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Tamil Name</th>
                <th>Order</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {cats.length === 0 && (
                <tr><td colSpan={5} className="empty">No categories</td></tr>
              )}
              {cats.map((c: any) => (
                <tr key={c.id}>
                  <td>
                    {c.image
                      ? <img src={c.image} alt={c.name}
                          style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8 }}
                          onError={(e: any) => e.target.style.display = 'none'} />
                      : <div style={{ width: 48, height: 48, background: '#e8f5e9', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>📂</div>
                    }
                  </td>
                  <td><strong>{c.name}</strong></td>
                  <td style={{ fontSize: '0.85rem', color: '#666' }}>{c.name_tamil || '—'}</td>
                  <td>{c.display_order}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(c)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => del(c.id, c.name)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" style={{ maxWidth: 480 }} onClick={(e: any) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'add' ? 'Add Category' : `Edit: ${modal.name}`}</h2>
              <button className="modal-close" onClick={() => setModal(null)}>×</button>
            </div>

            {/* Current image preview when editing */}
            {modal !== 'add' && modal.image && (
              <div style={{ marginBottom: 14, textAlign: 'center' }}>
                <img src={modal.image} alt={modal.name}
                  style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 10, border: '2px solid #e8e8e8' }}
                  onError={(e: any) => e.target.style.display = 'none'} />
                <div style={{ fontSize: '0.72rem', color: '#888', marginTop: 4 }}>Current image</div>
              </div>
            )}

            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="form-group">
                <label>Name *</label>
                <input value={form.name} onChange={(e: any) => f('name', e.target.value)} required placeholder="e.g. Fruits" />
              </div>
              <div className="form-group">
                <label>Tamil Name</label>
                <input value={form.name_tamil} onChange={(e: any) => f('name_tamil', e.target.value)} placeholder="e.g. பழங்கள்" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input value={form.description} onChange={(e: any) => f('description', e.target.value)} placeholder="Short description" />
              </div>
              <div className="form-group">
                <label>Display Order</label>
                <input type="number" value={form.display_order} onChange={(e: any) => f('display_order', e.target.value)} />
              </div>
              <div className="form-group">
                <label>{modal === 'add' ? 'Image' : 'Replace Image'}</label>
                <input type="file" accept="image/*" onChange={(e: any) => setImageFile(e.target.files[0])} />
                {modal !== 'add' && (
                  <div style={{ fontSize: '0.72rem', color: '#888', marginTop: 3 }}>
                    Leave empty to keep current image
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-sm" style={{ background: '#eee' }} onClick={() => setModal(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                  {saving ? 'Saving…' : modal === 'add' ? 'Add Category' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
