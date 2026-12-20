import { useState } from 'react'
import { Mail, Send, Info } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminSendEmail() {
  const [form, setForm] = useState({ recipient_type: 'all', subject: '', message: '', specific_email: '' })
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<any>(null)

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))

  const submit = async (e: any) => {
    e.preventDefault(); setSending(true); setResult(null)
    try {
      const res = await req('POST', '/notifications/send-email', form)
      setResult({ ok: true, message: res.message || `Email sent to ${res.count || 'all'} users` })
      setForm(p => ({ ...p, subject: '', message: '', specific_email: '' }))
    } catch (err: any) { setResult({ ok: false, message: err.message }) } finally { setSending(false) }
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <Mail className="w-5 h-5 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 m-0">Send Email to Users</h1>
      </div>

      {result && (
        <div style={{ background: result.ok ? '#e8f5e9' : '#ffebee', color: result.ok ? '#2e7d32' : '#c62828', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>
          {result.ok ? '✅' : '❌'} {result.message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Compose Email</h3>

            <div className="form-group">
              <label>Send To</label>
              <select value={form.recipient_type} onChange={e => f('recipient_type', e.target.value)} style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}>
                <option value="all">All Users</option>
                <option value="active">Active Users (ordered in last 30 days)</option>
                <option value="inactive">Inactive Users (no orders in 30 days)</option>
                <option value="subscribers">Subscribers only</option>
                <option value="specific">Specific Email</option>
              </select>
            </div>

            {form.recipient_type === 'specific' && (
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" value={form.specific_email} onChange={e => f('specific_email', e.target.value)} required={form.recipient_type === 'specific'} placeholder="customer@email.com" />
              </div>
            )}

            <div className="form-group">
              <label>Subject *</label>
              <input value={form.subject} onChange={e => f('subject', e.target.value)} required placeholder="e.g. Special offer just for you!" />
            </div>

            <div className="form-group">
              <label>Message *</label>
              <textarea value={form.message} onChange={e => f('message', e.target.value)} rows={8} required placeholder="Write your email message here…" />
            </div>

            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Sending…' : 'Send Email'}
            </button>
          </div>
        </form>

        <div className="card">
          <h3 className="flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}><Info className="w-4 h-4 text-blue-600" /> Tips</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.85rem', color: '#555' }}>
            {[
              ['All Users', 'Sends to every registered customer'],
              ['Active Users', 'Customers who ordered in the last 30 days — great for upsells'],
              ['Inactive Users', 'Customers who haven\'t ordered recently — great for win-back campaigns'],
              ['Subscribers', 'Only premium subscription holders'],
              ['Specific Email', 'Send to one specific customer'],
            ].map(([title, desc]) => (
              <div key={title} style={{ padding: '10px 12px', background: '#f9f9f9', borderRadius: 8, borderLeft: '3px solid #2e7d32' }}>
                <div style={{ fontWeight: 700, marginBottom: 2 }}>{title}</div>
                <div style={{ color: '#888' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
