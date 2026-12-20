import { useState, useEffect } from 'react'

const req = (m: any, p: any, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = {
  email_host: '', email_port: 587, email_host_user: '', email_host_password: '',
  email_use_tls: true, default_from_email: '', email_subject_prefix: '[Chennai Daily Fresh] ',
  order_confirmation_enabled: true, shipping_notification_enabled: true,
  delivery_notification_enabled: true, welcome_email_enabled: true,
}

export default function AdminEmailConfig() {
  const [form, setForm] = useState<any>(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [testing, setTesting] = useState(false)
  const [saved, setSaved] = useState(false)
  const [testResult, setTestResult] = useState<any>(null)
  const [testEmail, setTestEmail] = useState('')

  useEffect(() => {
    req('GET', '/notifications/email-config')
      .then((r: any) => { if (r && r.email_host !== undefined) setForm((f: any) => ({ ...f, ...r })) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      await req('POST', '/notifications/email-config', form)
      setSaved(true); setTimeout(() => setSaved(false), 3000)
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  const sendTest = async () => {
    if (!testEmail) return alert('Enter a test email address')
    setTesting(true); setTestResult(null)
    try {
      const res = await req('POST', '/notifications/email-config/test', { email: testEmail })
      setTestResult({ ok: true, message: res.message || 'Test email sent!' })
    } catch (err: any) { setTestResult({ ok: false, message: err.message }) } finally { setTesting(false) }
  }

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))

  if (loading) return <div className="loader">Loading...</div>

  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24 }}>Email Configuration</h1>
      {saved && <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>Email Configuration saved!</div>}

      <form onSubmit={submit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>SMTP Settings</h3>
            <div className="form-group"><label>Email Host (SMTP Server)</label><input value={form.email_host} onChange={(e: any) => f('email_host', e.target.value)} placeholder="smtp.gmail.com" /></div>
            <div className="form-group"><label>Port</label><input type="number" value={form.email_port} onChange={(e: any) => f('email_port', e.target.value)} /></div>
            <div className="form-group"><label>Username / Email</label><input value={form.email_host_user} onChange={(e: any) => f('email_host_user', e.target.value)} placeholder="admin@chennaidailyfresh.in" /></div>
            <div className="form-group"><label>Password / App Password</label><input type="password" value={form.email_host_password} onChange={(e: any) => f('email_host_password', e.target.value)} placeholder="••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••" /></div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginTop: 4 }}>
              <input type="checkbox" checked={form.email_use_tls} onChange={(e: any) => f('email_use_tls', e.target.checked)} />
              <span style={{ fontSize: '0.88rem' }}>Use TLS (recommended)</span>
            </label>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Sender Settings</h3>
            <div className="form-group"><label>Default From Email</label><input value={form.default_from_email} onChange={(e: any) => f('default_from_email', e.target.value)} placeholder="Chennai Daily Fresh &lt;noreply@chennaidailyfresh.in&gt;" /></div>
            <div className="form-group"><label>Subject Prefix</label><input value={form.email_subject_prefix} onChange={(e: any) => f('email_subject_prefix', e.target.value)} /></div>

            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: '16px 0 10px' }}>Notification Triggers</h3>
            {[
              ['order_confirmation_enabled', 'Order Confirmation'],
              ['shipping_notification_enabled', 'Shipping Notification'],
              ['delivery_notification_enabled', 'Delivery Notification'],
              ['welcome_email_enabled', 'Welcome Email (new users)'],
            ].map(([key, label]) => (
              <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 8 }}>
                <input type="checkbox" checked={form[key]} onChange={(e: any) => f(key, e.target.checked)} />
                <span style={{ fontSize: '0.88rem' }}>{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Test Email</h3>
          {testResult && (
            <div style={{ background: testResult.ok ? '✓' : '✕', color: testResult.ok ? '✓' : '✕', padding: '8px 14px', borderRadius: 8, marginBottom: 12, fontWeight: 600, fontSize: '0.88rem' }}>
              {testResult.ok ? '✓' : '✕'} {testResult.message}
            </div>
          )}
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
            <div className="form-group" style={{ margin: 0, flex: 1 }}>
              <label>Send test email to</label>
              <input type="email" value={testEmail} onChange={(e: any) => setTestEmail(e.target.value)} placeholder="test@example.com" />
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={sendTest} disabled={testing} style={{ marginBottom: 0 }}>
              {testing ? 'Sending...' : 'Send Test'}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Email Configuration'}</button>
      </form>
    </div>
  )
}
