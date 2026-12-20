import { useState, useEffect } from 'react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = { meta_title: '', meta_description: '', meta_keywords: '', og_title: '', og_description: '', google_analytics_id: '', google_search_console: '' }

export default function AdminSEO() {
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    req('GET', '/settings/seo').then(r => { if (r && r.meta_title !== undefined) setForm(f => ({ ...f, ...r })) }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try { await req('POST', '/settings/seo', form); setSaved(true); setTimeout(() => setSaved(false), 3000) }
    catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))

  if (loading) return <div className="loader">Loading...</div>

  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24 }}>SEO Settings</h1>
      {saved && <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>✓ SEO settings saved!</div>}

      <form onSubmit={submit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Meta Tags</h3>
            <div className="form-group"><label>Meta Title</label><input value={form.meta_title} onChange={e => f('meta_title', e.target.value)} placeholder="Chennai Daily Fresh - Fresh Fresh Produce" /></div>
            <div className="form-group"><label>Meta Description</label><textarea value={form.meta_description} onChange={e => f('meta_description', e.target.value)} rows={3} placeholder="Farm-fresh vegetables & fruits delivered in 15 mins" /></div>
            <div className="form-group"><label>Meta Keywords</label><input value={form.meta_keywords} onChange={e => f('meta_keywords', e.target.value)} placeholder="fresh produce, farm-fresh, fresh, vegetables" /></div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Open Graph (Social)</h3>
            <div className="form-group"><label>OG Title</label><input value={form.og_title} onChange={e => f('og_title', e.target.value)} /></div>
            <div className="form-group"><label>OG Description</label><textarea value={form.og_description} onChange={e => f('og_description', e.target.value)} rows={3} /></div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Analytics & Verification</h3>
            <div className="form-group"><label>Google Analytics ID</label><input value={form.google_analytics_id} onChange={e => f('google_analytics_id', e.target.value)} placeholder="G-XXXXXXXXXX" /></div>
            <div className="form-group"><label>Google Search Console Verification</label><input value={form.google_search_console} onChange={e => f('google_search_console', e.target.value)} placeholder="verification code" /></div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save SEO Settings'}</button>
        </div>
      </form>
    </div>
  )
}
