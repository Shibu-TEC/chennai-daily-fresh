import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Send, MessageSquare } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminSupportChats() {
  const [sessions, setSessions] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [reply, setReply] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const load = () => {
    setLoading(true)
    req('GET', '/accounts/support-sessions')
      .then(r => setSessions(r.results || r || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openSession = async (session: any) => {
    setSelected(session)
    const msgs = await req('GET', `/accounts/support-sessions/${session.id}/messages`).catch(() => [])
    setMessages(msgs.results || msgs || [])
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  const sendReply = async () => {
    if (!reply.trim() || !selected) return
    setSending(true)
    try {
      await req('POST', `/accounts/support-sessions/${selected.id}/reply`, { message: reply })
      setMessages(prev => [...prev, { id: Date.now(), role: 'staff', message: reply, created_at: new Date().toISOString() }])
      setReply('')
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (err: any) { alert(err.message) } finally { setSending(false) }
  }

  return (
    <div className="flex bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-[calc(100dvh-140px)] min-h-[420px]">
      {/* Sessions list — full width on mobile when no chat selected, 280px sidebar on md+ */}
      <div className={`${selected ? 'hidden md:flex' : 'flex'} w-full md:w-72 flex-col border-r border-gray-200 bg-white flex-shrink-0`}>
        <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-500" />
            <span className="font-bold text-sm text-gray-900">Support Chats</span>
          </div>
          <span className="text-[11px] font-semibold text-gray-400">{sessions.length}</span>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {loading ? (
            <div className="p-6 text-center text-xs text-gray-400">Loading chats...</div>
          ) : sessions.length === 0 ? (
            <div className="p-6 text-center text-xs text-gray-400">No support sessions yet</div>
          ) : (
            sessions.map(s => {
              const active = selected?.id === s.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => openSession(s)}
                  className={`w-full text-left px-4 py-3 border-b border-gray-50 transition-colors border-l-[3px] ${
                    active ? 'bg-rose-50/80 border-l-brand-500' : 'border-l-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-gray-900 truncate">
                      {s.customer_name || s.username || 'Customer'}
                    </span>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">
                      {s.created_at ? new Date(s.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : ''}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{s.last_message || 'No messages'}</p>
                </button>
              )
            })
          )}
        </div>
      </div>

      {/* Chat area — full width on mobile when a chat is open */}
      <div className={`${selected ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-slate-50 min-w-0`}>
        {!selected ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 text-sm p-6 text-center">
            <MessageSquare className="w-10 h-10 text-gray-300 mb-2" />
            Select a customer chat to view &amp; reply
          </div>
        ) : (
          <>
            <div className="px-4 py-3 bg-white border-b border-gray-200 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="md:hidden p-1.5 -ml-1 rounded-lg hover:bg-gray-100 text-gray-700"
                aria-label="Back to chats"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <p className="font-bold text-sm text-gray-900 truncate">
                  {selected.customer_name || selected.username || 'Customer'}
                </p>
                <p className="text-[11px] text-gray-500">Support Session #{selected.id}</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3">
              {messages.map(m => (
                <div key={m.id} className={`flex ${m.role === 'customer' ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[82%] sm:max-w-[70%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-sm ${
                      m.role === 'customer'
                        ? 'bg-white text-gray-800 border border-gray-100 rounded-tl-sm'
                        : 'bg-brand-500 text-white rounded-tr-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.message}</p>
                    <p className={`text-[10px] mt-1 text-right ${m.role === 'customer' ? 'text-gray-400' : 'text-rose-100'}`}>
                      {m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="p-3 bg-white border-t border-gray-200 flex items-end gap-2">
              <textarea
                value={reply}
                onChange={e => setReply(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendReply())}
                placeholder="Type a reply…"
                rows={1}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm resize-none focus:ring-2 focus:ring-brand-500 outline-none"
              />
              <button
                type="button"
                onClick={sendReply}
                disabled={sending || !reply.trim()}
                className="px-4 py-2.5 bg-brand-500 text-white rounded-xl hover:bg-brand-600 disabled:opacity-40 flex items-center gap-1.5 text-xs font-bold flex-shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">{sending ? 'Sending...' : 'Send'}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
