import { useState, useEffect } from 'react'

const req = (m: any, p: any, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: b instanceof FormData ? {} : { 'Content-Type': 'application/json' },
  body: b instanceof FormData ? b : b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const EMPTY = { razorpay_key_id: '', razorpay_key_secret: '', cod_enabled: true, online_payment_enabled: true, upi_id: '', upi_name: '', payment_qr_code: '', bank_name: '', account_number: '', ifsc_code: '' }

export default function AdminPaymentSettings() {
  const [form, setForm] = useState<any>(EMPTY)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [qrFile, setQrFile] = useState<any>(null)
  const [qrPreview, setQrPreview] = useState('')

  useEffect(() => {
    req('GET', '/settings/payment').then((r: any) => { if (r) setForm((f: any) => ({ ...f, ...r })) }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const f = (k: any, v: any) => setForm((p: any) => ({ ...p, [k]: v }))
  const handleQr = (e: any) => {
    const file = e.target.files[0]
    if (!file) return
    setQrFile(file)
    setQrPreview(URL.createObjectURL(file))
  }

  const submit = async (e: any) => {
    e.preventDefault(); setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]: any) => { if (k !== 'payment_qr_code') fd.append(k, v) })
      if (qrFile) fd.append('payment_qr_code', qrFile)
      await req('POST', '/settings/payment', fd)
      setSaved(true); setTimeout(() => setSaved(false), 3000)
    } catch (err: any) { alert(err.message) } finally { setSaving(false) }
  }

  if (loading) return <div className="loader">Loading...</div>

  return (
    <div>
      <h1 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: 24 }}>Payment Settings</h1>
      {saved && <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px 16px', borderRadius: 8, marginBottom: 16, fontWeight: 600 }}>✓ Payment settings saved!</div>}

      <form onSubmit={submit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Razorpay</h3>
            <div className="form-group"><label>Key ID</label><input value={form.razorpay_key_id} onChange={(e: any) => f('razorpay_key_id', e.target.value)} placeholder="rzp_live_..." /></div>
            <div className="form-group"><label>Key Secret</label><input type="password" value={form.razorpay_key_secret} onChange={(e: any) => f('razorpay_key_secret', e.target.value)} placeholder="••••••••" /></div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}> Payment Methods</h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.cod_enabled} onChange={(e: any) => f('cod_enabled', e.target.checked)} />
              <span>Cash on Delivery (COD)</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input type="checkbox" checked={form.online_payment_enabled} onChange={(e: any) => f('online_payment_enabled', e.target.checked)} />
              <span>Online Payment (Razorpay)</span>
            </label>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>UPI</h3>
            <div className="form-group"><label>UPI ID</label><input value={form.upi_id} onChange={(e: any) => f('upi_id', e.target.value)} placeholder="chennaidailyfresh@upi" /></div>
            <div className="form-group"><label>UPI Name (shown to customer)</label><input value={form.upi_name} onChange={(e: any) => f('upi_name', e.target.value)} placeholder="Chennai Daily Fresh" /></div>
            <div className="form-group">
              <label>Payment QR Code</label>
              {(qrPreview || form.payment_qr_code) && <img src={qrPreview || form.payment_qr_code} alt="QR" style={{ width: 120, height: 120, objectFit: 'contain', border: '1px solid #eee', borderRadius: 8, marginBottom: 8, display: 'block' }} />}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleQr} />
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 14 }}>Bank Transfer</h3>
            <div className="form-group"><label>Bank Name</label><input value={form.bank_name} onChange={(e: any) => f('bank_name', e.target.value)} /></div>
            <div className="form-group"><label>Account Number</label><input value={form.account_number} onChange={(e: any) => f('account_number', e.target.value)} /></div>
            <div className="form-group"><label>IFSC Code</label><input value={form.ifsc_code} onChange={(e: any) => f('ifsc_code', e.target.value)} /></div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Payment Settings'}</button>
        </div>
      </form>
    </div>
  )
}
