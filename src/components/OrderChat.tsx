import { useEffect, useRef, useState, FormEvent } from 'react'

type Msg = {
  id: number
  sender_role: 'customer' | 'rider' | 'admin'
  body: string
  created_at: string
  first_name?: string | null
  username?: string | null
}

const LABEL: Record<string, string> = { customer: 'Customer', rider: 'Rider', admin: 'Shop' }

interface Props {
  // e.g. /api/order-chat/order/12 (one order) or /api/order-chat/rider/7 (admin <-> rider)
  endpoint: string
  myRole: 'customer' | 'rider' | 'admin'
  title: string
  // Admin on an order chat: choose whether the message goes to the rider or the customer
  showTarget?: boolean
}

export default function OrderChat({ endpoint, myRole, title, showTarget = false }: Props) {
  const [messages, setMessages] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const [to, setTo] = useState<'rider' | 'customer'>('rider')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const lastCount = useRef(0)

  const headers = (): HeadersInit => {
    const t = localStorage.getItem('auth_token')
    return { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) }
  }

  const load = async () => {
    try {
      const r = await fetch(endpoint, { credentials: 'include', headers: headers() })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) { setError(j.error || 'Could not load messages'); return }
      setError('')
      setMessages(j.messages || [])
    } catch {
      setError('Could not load messages. Check your connection.')
    }
  }

  useEffect(() => {
    load()
    const t = window.setInterval(load, 5000)
    return () => window.clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint])

  // Scroll down only when a new message arrives
  useEffect(() => {
    if (messages.length !== lastCount.current) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
      lastCount.current = messages.length
    }
  }, [messages.length])

  const send = async (e: FormEvent) => {
    e.preventDefault()
    const body = text.trim()
    if (!body || sending) return
    setSending(true)
    setError('')
    try {
      const payload: Record<string, string> = { text: body }
      if (showTarget) payload.to = to
      const r = await fetch(endpoint, { method: 'POST', credentials: 'include', headers: headers(), body: JSON.stringify(payload) })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) { setError(j.error || 'Message not sent'); return }
      setText('')
      await load()
    } catch {
      setError('Message not sent. Check your connection.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <p className="font-semibold text-gray-900 text-sm">{title}</p>
        {showTarget && (
          <select value={to} onChange={e => setTo(e.target.value as 'rider' | 'customer')} className="text-xs border border-gray-200 rounded-lg px-2 py-1">
            <option value="rider">Send to rider</option>
            <option value="customer">Send to customer</option>
          </select>
        )}
      </div>

      <div className="px-4 py-3 space-y-2 overflow-y-auto bg-gray-50" style={{ height: 300 }}>
        {messages.length === 0 && !error && (
          <p className="text-center text-xs text-gray-400 mt-10">No messages yet. Say hello.</p>
        )}
        {messages.map(m => {
          const mine = m.sender_role === myRole
          return (
            <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm ${mine ? 'bg-brand-500 text-white rounded-br-sm' : 'bg-white text-gray-900 border border-gray-100 rounded-bl-sm'}`}>
                {!mine && <p className="text-[10px] font-semibold uppercase tracking-wide opacity-60 mb-0.5">{LABEL[m.sender_role] || m.sender_role}</p>}
                <p className="whitespace-pre-wrap break-words">{m.body}</p>
                <p className={`text-[10px] mt-1 ${mine ? 'text-white/70' : 'text-gray-400'} text-right`}>
                  {new Date(m.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {error && <p className="px-4 py-2 text-xs text-red-600 bg-red-50">{error}</p>}

      <form onSubmit={send} className="flex items-center gap-2 p-3 border-t border-gray-100">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          maxLength={1000}
          placeholder="Type a message"
          className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
        <button type="submit" disabled={sending || !text.trim()} className="bg-brand-500 text-white text-sm font-semibold rounded-full px-4 py-2 disabled:opacity-40">
          {sending ? '…' : 'Send'}
        </button>
      </form>
    </div>
  )
}
