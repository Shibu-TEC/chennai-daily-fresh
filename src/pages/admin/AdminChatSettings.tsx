import { useState, useEffect } from 'react'
import { MessageSquare, Save, Plus, X, Clock } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminChatSettings() {
  const [settings, setSettings] = useState<any>({
    welcome_message: '',
    auto_replies: [],
    auto_close_hours: 24
  })
  const [saving, setSaving] = useState(false)
  const [newReply, setNewReply] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    req('GET', '/accounts/support-settings').then(data => {
      setSettings({
        welcome_message: data.welcome_message || '',
        auto_replies: typeof data.auto_replies === 'string'
          ? JSON.parse(data.auto_replies)
          : data.auto_replies || [],
        auto_close_hours: data.auto_close_hours || 24
      })
    })
  }, [])

  const save = async () => {
    setSaving(true)
    try {
      await req('PUT', '/accounts/support-settings', settings)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  const addReply = () => {
    if (!newReply.trim()) return
    setSettings((s: any) => ({ ...s, auto_replies: [...s.auto_replies, newReply.trim()] }))
    setNewReply('')
  }

  const removeReply = (idx: number) => {
    setSettings((s: any) => ({ ...s, auto_replies: s.auto_replies.filter((_: any, i: number) => i !== idx) }))
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Chat Settings</h1>
          <p className="text-sm text-gray-500">Configure customer support chat behavior</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Welcome Message */}
        <div className="card">
          <h3 className="font-bold text-sm text-gray-900 mb-3">Welcome Message</h3>
          <p className="text-xs text-gray-500 mb-2">Shown to customers when they open the chat</p>
          <textarea
            value={settings.welcome_message}
            onChange={e => setSettings((s: any) => ({ ...s, welcome_message: e.target.value }))}
            rows={3}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none"
            placeholder="Hi! Welcome to Chennai Daily Fresh Support..."
          />
        </div>

        {/* Auto-Reply Templates */}
        <div className="card">
          <h3 className="font-bold text-sm text-gray-900 mb-3">Quick Reply Templates</h3>
          <p className="text-xs text-gray-500 mb-3">Pre-filled buttons shown below the welcome message</p>
          <div className="space-y-2 mb-3">
            {settings.auto_replies.map((reply: any, i: number) => (
              <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                <span className="flex-1 text-sm text-gray-700">{reply}</span>
                <button onClick={() => removeReply(i)} className="p-1 rounded hover:bg-red-50 text-red-400 hover:text-red-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={newReply} onChange={e => setNewReply(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addReply()}
              placeholder="Add a quick reply template..."
              className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
            <button onClick={addReply} className="btn btn-outline btn-sm"><Plus className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Auto-Close */}
        <div className="card">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-gray-500" />
            <h3 className="font-bold text-sm text-gray-900">Auto-Close Inactive Chats</h3>
          </div>
          <p className="text-xs text-gray-500 mb-2">Automatically close chat sessions after inactivity</p>
          <div className="flex items-center gap-2">
            <input type="number" min={1} max={168} value={settings.auto_close_hours}
              onChange={e => setSettings((s: any) => ({ ...s, auto_close_hours: parseInt(e.target.value) || 24 }))}
              className="w-24 px-3 py-2 border border-gray-200 rounded-xl text-sm text-center focus:ring-2 focus:ring-brand-500 outline-none" />
            <span className="text-sm text-gray-600">hours</span>
          </div>
        </div>

        {/* Save */}
        <div className="flex items-center gap-3">
          <button onClick={save} disabled={saving} className="btn btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings'}
          </button>
          {saved && <span className="text-sm text-brand-500 font-medium"> Saved successfully</span>}
        </div>
      </div>
    </div>
  )
}
