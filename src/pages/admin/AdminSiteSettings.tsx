import { useState, useEffect } from 'react'
import { Settings, Leaf, Phone, Truck, Share2 } from 'lucide-react'

const req = (m: string, p: string, b?: any, fd?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: fd ? {} : { 'Content-Type': 'application/json' },
  body: fd ? fd : b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = { site_name: 'Chennai Daily Fresh', tagline: '', phone: '', email: '', address: '', whatsapp: '', facebook_url: '', instagram_url: '', delivery_charge: 0, free_delivery_above: 0, gst_percentage: 0, maintenance_mode: false, rewards_enabled: true }

export default function AdminSiteSettings() {
  const [form, setForm] = useState(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [logoFile, setLogoFile] = useState<any>(null)

  useEffect(() => {
    req('GET', '/settings/site').then(r => {
      if (r && r.site_name) setForm(f => ({ ...f, ...r }))
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)))
      if (logoFile) fd.append('logo', logoFile)
      await req('POST', '/settings/site', null, fd)
      setSaved(true); setTimeout(() => setSaved(false), 3000)
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))

  if (loading) return <div className="loader">Loading...</div>

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <Settings className="w-5 h-5 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 m-0">Site Settings</h1>
      </div>
      {saved && <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>Settings saved!</div>}

      <form onSubmit={submit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Leaf className="w-4 h-4 text-brand-500" /> General</h3>
            <div className="form-group"><label>Site Name</label><input value={form.site_name} onChange={e => f('site_name', e.target.value)} /></div>
            <div className="form-group"><label>Tagline</label><input value={form.tagline} onChange={e => f('tagline', e.target.value)} /></div>
            <div className="form-group"><label>Logo</label><input type="file" accept="image/*" onChange={e => setLogoFile(e.target.files?.[0])} /></div>
          </div>

          <div className="card">
            <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Phone className="w-4 h-4 text-blue-600" /> Contact</h3>
            <div className="form-group"><label>Phone</label><input value={form.phone} onChange={e => f('phone', e.target.value)} /></div>
            <div className="form-group"><label>WhatsApp</label><input value={form.whatsapp} onChange={e => f('whatsapp', e.target.value)} /></div>
            <div className="form-group"><label>Email</label><input type="email" value={form.email} onChange={e => f('email', e.target.value)} /></div>
            <div className="form-group"><label>Address</label><textarea value={form.address} onChange={e => f('address', e.target.value)} rows={2} /></div>
          </div>

          <div className="card">
            <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Truck className="w-4 h-4 text-orange-600" /> Delivery & Pricing</h3>
            <div className="form-group"><label>Delivery Charge (₹)</label><input type="number" step="0.01" value={form.delivery_charge} onChange={e => f('delivery_charge', e.target.value)} /></div>
            <div className="form-group"><label>Free Delivery Above (₹)</label><input type="number" step="0.01" value={form.free_delivery_above} onChange={e => f('free_delivery_above', e.target.value)} /></div>
            <div className="form-group"><label>GST %</label><input type="number" step="0.01" value={form.gst_percentage} onChange={e => f('gst_percentage', e.target.value)} /></div>
          </div>

          <div className="card">
            <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Share2 className="w-4 h-4 text-purple-600" /> Social Media</h3>
            <div className="form-group"><label>Facebook URL</label><input value={form.facebook_url} onChange={e => f('facebook_url', e.target.value)} /></div>
            <div className="form-group"><label>Instagram URL</label><input value={form.instagram_url} onChange={e => f('instagram_url', e.target.value)} /></div>
            <div style={{ marginTop: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.rewards_enabled !== false} onChange={e => f('rewards_enabled', e.target.checked)} />
                <span style={{ fontWeight: 600 }}>Enable Rewards &amp; Loyalty Points</span>
              </label>
              <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 4 }}>When enabled, customers earn 1 point per ₹100 on delivered orders and can redeem points &amp; referrals.</p>
            </div>
            <div style={{ marginTop: 14 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.maintenance_mode} onChange={e => f('maintenance_mode', e.target.checked)} />
                <span style={{ fontWeight: 600 }}>Maintenance Mode</span>
              </label>
              <p style={{ fontSize: '0.78rem', color: '#888', marginTop: 4 }}>When enabled, the site shows a maintenance page to visitors.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Settings'}</button>
        </div>
      </form>
    </div>
  )
}
