import { useState, useEffect } from 'react'
import { MessageSquare, Send, Settings, Phone, FileText, Copy, Bell } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminWhatsApp() {
  const [tab, setTab] = useState('broadcast')
  const [twilioConfig, setTwilioConfig] = useState<any>({ configured: false, phone_number: '', whatsapp_number: '' })
  const [templates, setTemplates] = useState<any[]>([])
  const [msgForm, setMsgForm] = useState<any>({ recipient_type: 'all', phone: '', message: '', template_name: '', template_vars: {} })
  const [smsForm, setSmsForm] = useState({ recipient_type: 'specific', phone: '', message: '' })
  const [pushForm, setPushForm] = useState({ recipient_type: 'all', user_id: '', title: '', body: '', url: '' })
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)

  useEffect(() => {
    Promise.all([
      req('GET', '/notifications/twilio-config'),
      req('GET', '/notifications/whatsapp-templates'),
    ]).then(([config, tmpl]) => {
      setTwilioConfig(config)
      setTemplates(tmpl.templates || [])
      setTemplateSource(tmpl.source || 'static')
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const selectTemplate = (tmpl: any) => {
    setSelectedTemplate(tmpl)
    const vars: any = {}
    tmpl.variables.forEach((v: string) => { vars[v] = '' })
    setMsgForm((p: any) => ({ ...p, template_name: tmpl.id, template_vars: vars, message: '' }))
  }

  const clearTemplate = () => {
    setSelectedTemplate(null)
    setMsgForm((p: any) => ({ ...p, template_name: '', template_vars: {}, message: '' }))
  }

  const setTemplateVar = (key: string, val: string) => {
    setMsgForm((p: any) => ({ ...p, template_vars: { ...p.template_vars, [key]: val } }))
  }

  const sendWhatsApp = async (e: any) => {
    e.preventDefault(); setSending(true); setResult(null)
    try {
      const payload = { ...msgForm }
      if (!payload.template_name) delete payload.template_name
      if (!payload.template_name) delete payload.template_vars
      const res = await req('POST', '/notifications/send-whatsapp', payload)
      setResult({ ok: true, message: res.message || 'Message sent!' })
    } catch (err: any) { setResult({ ok: false, message: err.message }) } finally { setSending(false) }
  }

  const sendSMS = async (e: any) => {
    e.preventDefault(); setSending(true); setResult(null)
    try {
      const res = await req('POST', '/notifications/send-sms', smsForm)
      setResult({ ok: true, message: res.message || 'SMS sent!' })
      setSmsForm(p => ({ ...p, message: '' }))
    } catch (err: any) { setResult({ ok: false, message: err.message || err.error }) } finally { setSending(false) }
  }

  const [broadcastForm, setBroadcastForm] = useState({
    message: '', template_sid: '', segment: 'all',
    use_template: false,
    var1: '', var2: '', var3: '', var4: ''  // template variables {{1}}, {{2}}, {{3}}, {{4}}
  })
  const [broadcastSending, setBroadcastSending] = useState(false)
  const [broadcastResult, setBroadcastResult] = useState<any>(null)
  const [templateSource, setTemplateSource] = useState<string>('static')

  const sendBroadcast = async (e: any) => {
    e.preventDefault()
    if (!broadcastForm.message && !broadcastForm.template_sid) {
      alert('Enter a message or select a template'); return
    }
    if (!confirm(`Send WhatsApp to ALL ${broadcastForm.segment === 'all' ? 'customers' : broadcastForm.segment + ' customers'}? This cannot be undone.`)) return
    setBroadcastSending(true); setBroadcastResult(null)
    try {
      const payload: any = { segment: broadcastForm.segment }
      if (broadcastForm.use_template && broadcastForm.template_sid) {
        payload.template_sid = broadcastForm.template_sid
        // Build template_vars from var1, var2, var3, var4
        const vars: any = {}
        if (broadcastForm.var1) vars['1'] = broadcastForm.var1
        if (broadcastForm.var2) vars['2'] = broadcastForm.var2
        if (broadcastForm.var3) vars['3'] = broadcastForm.var3
        if (broadcastForm.var4) vars['4'] = broadcastForm.var4
        if (Object.keys(vars).length) payload.template_vars = vars
      } else {
        payload.message = broadcastForm.message
      }
      const res = await req('POST', '/whatsapp/broadcast', payload)
      setBroadcastResult(res)
    } catch (err: any) { setBroadcastResult({ ok: false, message: err.message }) }
    setBroadcastSending(false)
  }

  const SAMPLE_MESSAGES = [
    { label: '🍅 Tomato & Onion Offer', text: '🌟 Instant 20% OFF on Country Tomato & Sambar Shallots!\n\nDelivered in 15 mins at Chennai Daily Fresh 🚚' },
    { label: '🥭 Fresh Mango Harvest', text: '🥭 Naturally Ripened Banganapalli Mangoes — morning harvest batch ready!\n\nOrder now at chennaidailyfresh.in' },
    { label: 'Broiler & Eggs', text: 'Fresh Broiler Skinless Curry Cut + Farm Fresh Eggs Combo!\n\nHygienic • Fresh • Premium Quality → chennaidailyfresh.in' },
    { label: '🥬 Weekend Veggie & Fruit Combo', text: '🎉 Weekend Special: Fresh Vegetables, Leafy Greens & Seasonal Fruits!\n\n15-Min Delivery from 6am–10pm. Order now!' },
  ]

  const fm = (k: string, v: any) => setMsgForm((p: any) => ({ ...p, [k]: v }))
  const fs = (k: string, v: any) => setSmsForm(p => ({ ...p, [k]: v }))

  if (loading) return <div className="flex items-center justify-center py-20 text-gray-400">Loading...</div>

  const sendPush = async (e: any) => {
    e.preventDefault(); setSending(true); setResult(null)
    try {
      const r = await req('POST', '/notifications/send-push', pushForm)
      setResult(r)
    } catch { setResult({ error: 'Failed to send push' }) }
    setSending(false)
  }

  const tabs = [
    { id: 'broadcast', label: 'Broadcast', icon: MessageSquare },
    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
    { id: 'push', label: 'Push', icon: Bell },
    { id: 'templates', label: 'Templates', icon: FileText },
    { id: 'sms', label: 'SMS', icon: Phone },
    { id: 'config', label: 'Config', icon: Settings },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Messaging</h1>
          <p className="text-xs text-gray-500">Send WhatsApp & SMS via Twilio</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
        {tabs.map(t => (
          <button key={t.id} onClick={() => { setTab(t.id); setResult(null) }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.id ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}>
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {!twilioConfig.configured && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
          Twilio not configured. Add credentials to server .env and restart.
        </div>
      )}

      {result && (
        <div className={`p-4 rounded-xl border ${result.ok ? 'bg-rose-50 border-rose-200 text-brand-700' : 'bg-red-50 border-red-200 text-red-800'}`}>
          <p className="text-sm font-medium">{result.ok ? '' : ''} {result.message}</p>
        </div>
      )}

      {/* Broadcast Tab */}
      {tab === 'broadcast' && (
        <div className="space-y-5 max-w-2xl">
          {/* Info Banner */}
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-sm text-amber-800 space-y-1.5">
            <p className="font-bold text-amber-900">WhatsApp Marketing Broadcast</p>
            <p>Send promotional messages to your customers. Two options:</p>
            <ul className="list-disc list-inside space-y-1 text-xs">
              <li><strong>Free-form</strong> — works only within 24h after customer last messaged you</li>
              <li><strong>Template</strong> — works anytime (needs Meta-approved template in Twilio). Best for cold outreach.</li>
            </ul>
            <p className="text-xs text-amber-700 mt-1"> Bulk WhatsApp requires customers to have opted-in to receive messages from you (WhatsApp Business API policy).</p>
          </div>

          {!twilioConfig.configured && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl text-sm text-red-700 font-medium">
               Twilio not configured. Add TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER to server .env and restart.
            </div>
          )}

          {broadcastResult && (
            <div className={`p-4 rounded-2xl border text-sm font-medium ${broadcastResult.ok ? 'bg-rose-50 border-rose-200 text-brand-700' : 'bg-red-50 border-red-200 text-red-800'}`}>
              {broadcastResult.ok ? '✓' : ''} {broadcastResult.message || broadcastResult.error}
              {broadcastResult.ok && (
                <div className="mt-2 grid grid-cols-3 gap-2 text-xs">
                  <div className="bg-rose-100 rounded-lg p-2 text-center"><div className="font-bold text-lg text-brand-600">{broadcastResult.sent}</div><div>Sent</div></div>
                  <div className="bg-red-50 rounded-lg p-2 text-center"><div className="font-bold text-lg text-red-600">{broadcastResult.failed}</div><div>Failed</div></div>
                  <div className="bg-gray-100 rounded-lg p-2 text-center"><div className="font-bold text-lg text-gray-600">{broadcastResult.skipped}</div><div>Skipped</div></div>
                </div>
              )}
            </div>
          )}

          <form onSubmit={sendBroadcast} className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h3 className="font-bold text-gray-900 text-base">Compose Broadcast</h3>

            {/* Segment */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Send To</label>
              <select value={broadcastForm.segment} onChange={e => setBroadcastForm(p => ({ ...p, segment: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500">
                <option value="all">All Customers (with phone)</option>
                <option value="active">Active (ordered in last 30 days)</option>
                <option value="inactive">Inactive (no order in 30 days)</option>
                <option value="subscribers">Premium Subscribers only</option>
              </select>
            </div>

            {/* Message Type Toggle */}
            <div className="flex gap-3">
              <button type="button" onClick={() => setBroadcastForm(p => ({ ...p, use_template: false }))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-colors ${!broadcastForm.use_template ? 'border-brand-500 bg-rose-50 text-brand-600' : 'border-gray-200 text-gray-500'}`}>
                Free-form Message
              </button>
              <button type="button" onClick={() => setBroadcastForm(p => ({ ...p, use_template: true }))}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border-2 transition-colors ${broadcastForm.use_template ? 'border-brand-500 bg-rose-50 text-brand-600' : 'border-gray-200 text-gray-500'}`}>
                Use Template (HX...)
              </button>
            </div>

            {!broadcastForm.use_template ? (
              <div>
                {/* Quick message presets */}
                <div className="mb-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Quick Presets</label>
                  <div className="flex flex-wrap gap-2">
                    {SAMPLE_MESSAGES.map(s => (
                      <button key={s.label} type="button"
                        onClick={() => setBroadcastForm(p => ({ ...p, message: s.text }))}
                        className="px-2.5 py-1.5 bg-gray-100 hover:bg-rose-50 hover:text-brand-600 text-gray-600 text-xs font-medium rounded-lg border border-gray-200 hover:border-rose-300 transition-colors">
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Message *</label>
                <textarea
                  value={broadcastForm.message}
                  onChange={e => setBroadcastForm(p => ({ ...p, message: e.target.value }))}
                  rows={8}
                  required={!broadcastForm.use_template}
                  placeholder={'Special offer for you!\n\nFresh farm-fresh produce now available:\n• A2 Cow Ghee ˆ - 10% OFF\n• Fresh Vegetables \n• Health Mix \n\nOrder now at chennaidailyfresh.in'}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-none font-mono"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>{broadcastForm.message.length} characters</span>
                  <span> Free-form only works if customer messaged you within 24 hours</span>
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Template Content SID *</label>
                <input
                  value={broadcastForm.template_sid}
                  onChange={e => setBroadcastForm(p => ({ ...p, template_sid: e.target.value }))}
                  placeholder="HXxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                  required={broadcastForm.use_template}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-brand-500"
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Get the Content SID from your Twilio Console → Content Template Builder.
                  Use the <button type="button" onClick={() => setTab('templates')} className="text-brand-500 underline">Templates tab</button> to see available SIDs.
                </p>

                {/* Quick fill for promo_offer template */}
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-800">
                  <p className="font-bold mb-1">Your approved template: <code className="bg-blue-100 px-1 rounded">promo_offer</code></p>
                  <p className="text-[10px] mb-2 text-blue-600">Hi {'{{1}}'}, {'{{2}}'}. Use code {'{{3}}'} at checkout on chennaidailyfresh.in</p>
                  <p className="text-[10px] mb-2 text-amber-700 font-medium"> Paste the Content SID from your Twilio Console → Content Template Builder. Make sure it's from the <strong>same sub-account</strong> your server uses (ACd879...)</p>
                  <div className="flex gap-2 flex-wrap">
                    <button type="button" onClick={() => setBroadcastForm(p => ({ ...p, template_sid: 'HXfc3304e1f391726d5e82c6fcc38aad7d' }))}
                      className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700">
                      Fill promo_offer SID
                    </button>
                    <a href="https://console.twilio.com/us1/develop/sms/content-template-builder" target="_blank" rel="noreferrer"
                      className="px-3 py-1.5 bg-white border border-blue-300 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-50">
                      Open Template Builder ←—
                    </a>
                  </div>
                </div>

                {/* Template variables */}
                <div className="mt-3 space-y-2">
                  <p className="text-xs font-semibold text-gray-700">Template Variables</p>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-gray-500">{'{{1}}'} Customer Name</label>
                      <input value={broadcastForm.var1} onChange={e => setBroadcastForm(p => ({ ...p, var1: e.target.value }))}
                        placeholder="e.g. Rajesh"
                        className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-brand-500" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-gray-500">{'{{2}}'} Offer Details</label>
                      <input value={broadcastForm.var2} onChange={e => setBroadcastForm(p => ({ ...p, var2: e.target.value }))}
                        placeholder="e.g. 🍅 Weekend Fresh Veggies - 20% OFF"
                        className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-brand-500" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-gray-500">{'{{3}}'} Promo Code</label>
                      <input value={broadcastForm.var3} onChange={e => setBroadcastForm(p => ({ ...p, var3: e.target.value.toUpperCase() }))}
                        placeholder="e.g. VEGGIE20"
                        className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs font-mono outline-none focus:ring-1 focus:ring-brand-500" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-gray-500">{'{{4}}'} Valid Until</label>
                      <input value={broadcastForm.var4} onChange={e => setBroadcastForm(p => ({ ...p, var4: e.target.value }))}
                        placeholder="e.g. This Sunday, 31 August, End of month"
                        className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-brand-500" />
                    </div>
                  </div>
                  {broadcastForm.var1 || broadcastForm.var2 || broadcastForm.var3 || broadcastForm.var4 ? (
                    <div className="p-2 bg-gray-50 rounded-lg text-xs text-gray-600 italic">
                      Preview: "Hi {broadcastForm.var1 || '[Customer Name]'}, {broadcastForm.var2 || '[Offer]'}. Use code {broadcastForm.var3 || '[CODE]'} Valid: {broadcastForm.var4 || '[Date]'}"
                    </div>
                  ) : null}
                </div>
              </div>
            )}

            {/* Preview */}
            {broadcastForm.message && !broadcastForm.use_template && (
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
                <p className="text-[10px] text-gray-400 uppercase font-semibold mb-2">Preview</p>
                <div className="bg-white rounded-xl px-4 py-3 border border-gray-200 text-sm text-gray-700 whitespace-pre-wrap max-h-40 overflow-y-auto">
                  {broadcastForm.message}
                </div>
              </div>
            )}

            <button type="submit" disabled={broadcastSending || !twilioConfig.configured}
              className="w-full py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              {broadcastSending ? 'Sending...' : 'Send WhatsApp Broadcast'}
            </button>
          </form>

          {/* How to set up for cold outreach */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-xs text-blue-800 space-y-2">
            <p className="font-bold text-blue-900 text-sm">How to Send to Cold Contacts</p>
            <p>For customers who haven't messaged you, WhatsApp Business API requires approved templates. Here's how:</p>
            <ol className="list-decimal list-inside space-y-1.5">
              <li>Go to <a href="https://console.twilio.com/us1/develop/sms/content-template-builder" target="_blank" rel="noreferrer" className="underline text-blue-700">Twilio Content Template Builder</a></li>
              <li>Create a new template — e.g. "Hi {'{{1}}'}, we have a special offer for you: {'{{2}}'}. Shop at chennaidailyfresh.in"</li>
              <li>Submit for WhatsApp approval (takes 24-48 hours)</li>
              <li>Once approved, copy the Content SID (starts with HX...)</li>
              <li>Paste it in the Template SID field above and broadcast</li>
            </ol>
            <p className="mt-1">The PROMO template is already configured in your account — use SID: <code className="bg-blue-100 px-1 rounded">{templates.find((t: any) => t.name === 'Promo Offer')?.id || 'see Templates tab'}</code></p>
          </div>
        </div>
      )}

      {/* WhatsApp Tab */}
      {tab === 'whatsapp' && (
        <form onSubmit={sendWhatsApp} className="max-w-lg space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-brand-500" /> Send WhatsApp
            </h3>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Send To</label>
              <select value={msgForm.recipient_type} onChange={e => fm('recipient_type', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none">
                <option value="all">All Users with Phone</option>
                <option value="specific">Specific Number</option>
              </select>
            </div>
            {msgForm.recipient_type === 'specific' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input value={msgForm.phone} onChange={e => fm('phone', e.target.value)} placeholder="+919876543210"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none" required />
              </div>
            )}
            {/* Template or Free text */}
            {selectedTemplate ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand-600">Using template: {selectedTemplate.name}</span>
                  <button type="button" onClick={clearTemplate} className="text-xs text-red-500 hover:underline">Clear</button>
                </div>
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-brand-700">
                  {selectedTemplate.sample}
                </div>
                {selectedTemplate.variables.map((v: string) => (
                  <div key={v}>
                    <label className="block text-xs font-semibold text-gray-700 mb-1 capitalize">{v.replace(/_/g, ' ')}</label>
                    <input value={msgForm.template_vars[v] || ''} onChange={e => setTemplateVar(v, e.target.value)}
                      placeholder={v} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none" />
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700">Message (free-form)</label>
                  <button type="button" onClick={() => setTab('templates')} className="text-[10px] text-brand-500 font-medium hover:underline">
                    Or use a template →
                  </button>
                </div>
                <textarea value={msgForm.message} onChange={e => fm('message', e.target.value)} rows={4}
                  placeholder="Write message... (free-form only works within 24h reply window)"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none resize-none" />
                <p className="text-[10px] text-amber-600 mt-1">Free-form messages only work if customer messaged you within 24 hours. For outbound, use templates.</p>
              </div>
            )}
            <button type="submit" disabled={sending || (!msgForm.message && !selectedTemplate)}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-50">
              <Send className="w-4 h-4" /> {sending ? 'Sending...' : 'Send WhatsApp'}
            </button>
          </div>
        </form>
      )}

      {/* Templates Tab */}
      {tab === 'templates' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-gray-900">WhatsApp Message Templates</h3>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${templateSource === 'live' ? 'bg-rose-100 text-brand-600' : 'bg-amber-100 text-amber-700'}`}>
                  {templateSource === 'live' ? 'Live from Twilio' : 'Static fallback'}
                </span>
                <button type="button" onClick={() => {
                  setLoading(true)
                  req('GET', '/notifications/whatsapp-templates').then(tmpl => {
                    setTemplates(tmpl.templates || [])
                    setTemplateSource(tmpl.source || 'static')
                  }).finally(() => setLoading(false))
                }} className="text-xs text-brand-500 font-medium hover:underline">←» Refresh</button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              {templateSource === 'live'
                ? 'Showing templates live from your Twilio account. These SIDs are confirmed valid.'
                : 'Could not fetch live templates — showing stored SIDs. Click Refresh to retry.'
              } Templates must be approved by Meta before use.
            </p>
            <div className="space-y-3">
              {templates.map((t: any) => (
                <div key={t.id} className="border border-gray-200 rounded-xl p-4 hover:border-rose-200 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-sm font-bold text-gray-900">{t.name}</h4>
                        {t.approval_status === 'approved' && <span className="text-[10px] bg-rose-100 text-brand-600 px-2 py-0.5 rounded-full font-medium"> Approved</span>}
                        {t.approval_status === 'pending' && <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium"> Pending</span>}
                        {t.approval_status === 'rejected' && <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium"> Rejected</span>}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
                    </div>
                    <button onClick={() => { selectTemplate(t); setTab('whatsapp') }}
                      className="shrink-0 px-3 py-1.5 bg-rose-50 text-brand-600 text-xs font-semibold rounded-lg hover:bg-rose-100">
                      Use
                    </button>
                  </div>
                  <div className="mt-2 p-2.5 bg-gray-50 rounded-lg text-xs text-gray-600 italic">
                    "{t.sample}"
                  </div>
                  {/* SID with copy button */}
                  <div className="mt-2 flex items-center gap-2">
                    <code className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded font-mono flex-1 truncate">{t.id}</code>
                    <button type="button" onClick={() => {
                      navigator.clipboard.writeText(t.id)
                      setBroadcastForm(p => ({ ...p, template_sid: t.id, use_template: true }))
                      setTab('broadcast')
                    }} className="shrink-0 px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded hover:bg-blue-100 flex items-center gap-1">
                      <Copy className="w-3 h-3" /> Use in Broadcast
                    </button>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {t.variables.map((v: string) => (
                      <span key={v} className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-medium rounded-full">
                        {`{{${v}}}`}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 space-y-2">
              <p className="font-semibold">How to set up templates:</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to <a href="https://console.twilio.com/us1/develop/sms/content-template-builder" target="_blank" rel="noreferrer" className="underline text-blue-700">Twilio Content Template Builder</a></li>
                <li>Create a new template — e.g. "Hi {'{{1}}'}, we have a special offer for you: {'{{2}}'}. Shop at chennaidailyfresh.in"</li>
                <li>Submit for WhatsApp approval (takes 1-24 hours)</li>
                <li>Once approved, click <strong>Refresh</strong> above to see the new SID</li>
                <li>Click <strong>"Use in Broadcast"</strong> next to the template to send it</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* SMS Tab */}
      {tab === 'sms' && (
        <form onSubmit={sendSMS} className="max-w-lg">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" /> Send SMS
            </h3>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Send To</label>
              <select value={smsForm.recipient_type} onChange={e => fs('recipient_type', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none">
                <option value="specific">Specific Number</option>
                <option value="all">All Users with Phone</option>
              </select>
            </div>
            {smsForm.recipient_type === 'specific' && (
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input value={smsForm.phone} onChange={e => fs('phone', e.target.value)} placeholder="+919876543210"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none" required />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Message *</label>
              <textarea value={smsForm.message} onChange={e => fs('message', e.target.value)} rows={4} required
                placeholder="Write SMS message..."
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none resize-none" />
            </div>
            <button type="submit" disabled={sending}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50">
              <Send className="w-4 h-4" /> {sending ? 'Sending...' : 'Send SMS'}
            </button>
          </div>
        </form>
      )}

      {/* Push Notification Tab */}
      {tab === 'push' && (
        <form onSubmit={sendPush} className="max-w-lg space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h2 className="font-semibold text-gray-900 flex items-center gap-2"><Bell className="w-4 h-4 text-brand-500" /> Send Push Notification</h2>
            <p className="text-xs text-gray-500">Sends a push notification to customers who have installed the Chennai Daily Fresh PWA and enabled notifications.</p>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">Recipients</label>
              <select value={pushForm.recipient_type} onChange={e => setPushForm(p => ({ ...p, recipient_type: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm">
                <option value="all">All subscribers</option>
                <option value="specific">Specific user (by ID)</option>
              </select>
            </div>
            {pushForm.recipient_type === 'specific' && (
              <div>
                <label className="text-xs font-semibold text-gray-700 mb-1 block">User ID</label>
                <input value={pushForm.user_id} onChange={e => setPushForm(p => ({ ...p, user_id: e.target.value }))} placeholder="User ID" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
              </div>
            )}
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">Title *</label>
              <input value={pushForm.title} onChange={e => setPushForm(p => ({ ...p, title: e.target.value }))} required placeholder="Chennai Daily Fresh — Fresh delivery today!" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">Message *</label>
              <textarea value={pushForm.body} onChange={e => setPushForm(p => ({ ...p, body: e.target.value }))} required rows={3} placeholder="Your order is confirmed and will be delivered tomorrow 6-9 AM." className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm resize-none" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 mb-1 block">URL (optional — where to open when tapped)</label>
              <input value={pushForm.url} onChange={e => setPushForm(p => ({ ...p, url: e.target.value }))} placeholder="/" className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm" />
            </div>
            <button type="submit" disabled={sending} className="w-full py-2.5 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2">
              <Bell className="w-4 h-4" /> {sending ? 'Sending...' : 'Send Push Notification'}
            </button>
            {result && (
              <div className={`px-4 py-3 rounded-xl text-sm ${result.error ? 'bg-red-50 text-red-600' : 'bg-rose-50 text-brand-600'}`}>
                {result.error || result.message}
              </div>
            )}
          </div>
        </form>
      )}

      {/* Config Tab */}
      {tab === 'config' && (
        <div className="max-w-lg space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Settings className="w-4 h-4 text-gray-600" /> Twilio Configuration
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-700">Status</span>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${twilioConfig.configured ? 'bg-rose-100 text-brand-600' : 'bg-red-100 text-red-600'}`}>
                  {twilioConfig.configured ? ' Connected' : ' Not Configured'}
                </span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-700">Account SID</span>
                <span className="text-sm text-gray-500 font-mono">{twilioConfig.account_sid || '—'}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-700">WhatsApp Number</span>
                <span className="text-sm text-gray-500 font-mono">{twilioConfig.whatsapp_number || '—'}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">Credentials managed via <code className="bg-gray-100 px-1 rounded">.env</code> file on the server.</p>
            </div>
          </div>

          {/* Webhook Configuration */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4">
            <h3 className="font-bold text-gray-900">Webhook URLs</h3>
            <p className="text-xs text-gray-500">These URLs must be configured in your Twilio WhatsApp sender settings so Twilio can deliver incoming messages and status callbacks to your server. Error 11200 means these aren't set.</p>
            <div className="space-y-2">
              <div>
                <label className="text-[10px] text-gray-400 uppercase font-semibold">Incoming Messages (When a customer WhatsApps you)</label>
                <div className="flex items-center gap-2 mt-1">
                  <code className="flex-1 text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 font-mono text-gray-700 truncate">
                    {twilioConfig.webhook_url || 'https://chennaidailyfresh.in/api/whatsapp/incoming'}
                  </code>
                  <button type="button" onClick={() => navigator.clipboard.writeText(twilioConfig.webhook_url || 'https://chennaidailyfresh.in/api/whatsapp/incoming')}
                    className="shrink-0 px-2 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                    <Copy className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-400 uppercase font-semibold">Status Callbacks (Delivered / Failed updates)</label>
                <div className="flex items-center gap-2 mt-1">
                  <code className="flex-1 text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 font-mono text-gray-700 truncate">
                    {twilioConfig.status_url || 'https://chennaidailyfresh.in/api/whatsapp/status'}
                  </code>
                  <button type="button" onClick={() => navigator.clipboard.writeText(twilioConfig.status_url || 'https://chennaidailyfresh.in/api/whatsapp/status')}
                    className="shrink-0 px-2 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                    <Copy className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 space-y-1">
              <p className="font-bold">How to configure in Twilio (manual):</p>
              <ol className="list-decimal list-inside space-y-1">
                <li>Go to <a href="https://console.twilio.com/us1/develop/phone-numbers/manage/incoming" target="_blank" rel="noreferrer" className="underline text-blue-600">Twilio Console → Phone Numbers</a></li>
                <li>Click on <strong>+918825503279</strong></li>
                <li>Under <strong>Messaging Configuration</strong>, set:
                  <ul className="list-disc list-inside ml-3 mt-1">
                    <li>A message comes in → Webhook → paste Incoming URL above</li>
                    <li>Primary handler fails → leave blank</li>
                  </ul>
                </li>
                <li>Save — Twilio will now forward messages to your server</li>
              </ol>
            </div>
          </div>

          {/* Opt-in requirement explanation */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
            <h3 className="font-bold text-gray-900">Why are messages "Undelivered"?</h3>
            <div className="space-y-2 text-xs text-gray-600">
              <p>WhatsApp requires <strong>explicit opt-in</strong> before you can send Marketing templates to a number. "Undelivered" usually means:</p>
              <ul className="list-disc list-inside space-y-1g-1">
                <li>The recipient hasn't opted in to receive messages from your business</li>
                <li>The recipient's number isn't on WhatsApp</li>
                <li>The recipient has blocked your number</li>
              </ul>
              <p className="mt-2 font-medium text-gray-700">To test with your own number:</p>
              <ol className="list-decimal list-inside space-y-1g-1">
                <li>Open WhatsApp on <strong>+918124610682</strong></li>
                <li>Send any message to <strong>+918825503279</strong></li>
                <li>Now try the broadcast — it should deliver</li>
              </ol>
              <p className="mt-2 text-amber-700 font-medium">For production: collect opt-in consent on your website checkout page.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
