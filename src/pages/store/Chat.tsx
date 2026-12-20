import { usePageMeta } from '../../hooks/usePageMeta'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Send, ArrowLeft, ImageIcon, X, Loader2, Package } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import StoreBottomNav from '../../components/layout/StoreBottomNav'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: b instanceof FormData ? {} : { 'Content-Type': 'application/json' },
  body: b instanceof FormData ? b : b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const SOURCING_STEPS = [
  { key: 'product', question: 'What vegetables, fruits, or bulk order are you looking for?', placeholder: 'e.g. 10kg Country Tomato, 5kg Banganapalli Mango...' },
  { key: 'quantity', question: 'How much do you need (in kg)?', placeholder: 'e.g. 5' },
  { key: 'days', question: 'How soon do you need it? (days)', placeholder: 'e.g. 1' },
]

const DEFAULT_QUICK_REPLIES = [
  'What are your delivery hours?',
  "Today's Fresh Vegetables & Fruits",
  'I need help with my order',
]

export default function Chat() {
  usePageMeta('Chat Support | Chennai Daily Fresh', undefined, '/chat', true)
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<any[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [settings, setSettings] = useState<any>(null)
  const [sourcing, setSourcing] = useState<any>(null) // { step: 0, data: {} }
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileRef = useRef(null)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!loading && !user) { navigate('/login'); return }
    if (!user) return
    loadChat()
  }, [user, loading])

  const loadChat = async () => {
    try {
      const settingsData = await req('GET', '/accounts/support-settings')
      setSettings(settingsData)
      const data = await req('GET', '/accounts/my-support')
      const msgs = data.messages || []
      if (msgs.length === 0) {
        // Show welcome message as first bot message
        setMessages([{ id: 'welcome', role: 'ai', message: settingsData.welcome_message || 'Hi! How can we help?', created_at: new Date().toISOString() }])
      } else {
        setMessages(msgs)
      }
    } catch {
      setMessages([{ id: 'welcome', role: 'ai', message: 'Hey there! How can we help you today?', created_at: new Date().toISOString() }])
    }
  }

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async (text: any) => {
    if (!text?.trim()) return
    const userMsg = { id: Date.now(), role: 'customer', message: text, created_at: new Date().toISOString() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setSending(true)
    try {
      const res = await req('POST', '/accounts/my-support/message', { message: text })
      if (res?.auto_reply) {
        setTimeout(() => {
          setMessages(prev => [...prev, res.auto_reply])
        }, 350)
      }
    } catch {}
    setSending(false)
  }

  const handleSend = () => {
    if (sourcing) {
      handleSourcingStep(input)
    } else {
      sendMessage(input)
    }
  }

  const startSourcing = () => {
    setSourcing({ step: 0, data: {} })
    setMessages(prev => [...prev, { id: Date.now(), role: 'ai', message: SOURCING_STEPS[0].question, created_at: new Date().toISOString() }])
  }

  const handleSourcingStep = async (value: any) => {
    if (!value?.trim()) return
    const step = SOURCING_STEPS[sourcing.step]
    const data = { ...sourcing.data, [step.key]: value.trim() }
    const userMsg = { id: Date.now(), role: 'customer', message: value, created_at: new Date().toISOString() }
    setMessages(prev => [...prev, userMsg])
    setInput('')

    if (sourcing.step < SOURCING_STEPS.length - 1) {
      // Next step
      const nextStep = sourcing.step + 1
      setSourcing({ step: nextStep, data })
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', message: SOURCING_STEPS[nextStep].question, created_at: new Date().toISOString() }])
      }, 500)
    } else {
      // Submit sourcing request
      setSourcing(null)
      setSending(true)
      try {
        await req('POST', '/accounts/sourcing-requests', {
          product_name: data.product,
          quantity_kg: parseFloat(data.quantity) || 1,
          needed_in_days: parseInt(data.days) || 7,
          notes: `Requested via chat: ${data.product}, ${data.quantity}kg, ${data.days} days`
        })
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now() + 2, role: 'ai',
            message: `Perfect! We'll source ${data.product} (${data.quantity}kg) for you within ${data.days} days. You'll get updates in your Profile → Sourcing tab.`,
            created_at: new Date().toISOString()
          }])
        }, 800)
      } catch {
        setMessages(prev => [...prev, { id: Date.now() + 2, role: 'ai', message: 'Something went wrong. Please try again.', created_at: new Date().toISOString() }])
      }
      setSending(false)
    }
  }

  const handleImageUpload = async (file: any) => {
    if (!file) return
    setImagePreview(URL.createObjectURL(file))
    setSending(true)
    const fd = new FormData()
    fd.append('image', file)
    fd.append('caption', 'Image')
    try {
      const result = await req('POST', '/accounts/my-support/upload', fd)
      setMessages(prev => [...prev, { id: Date.now(), role: 'customer', message: 'Sent an image', image_url: result.image_url, created_at: new Date().toISOString() }])
    } catch {
      setMessages(prev => [...prev, { id: Date.now(), role: 'customer', message: 'Image failed to upload', created_at: new Date().toISOString() }])
    }
    setImagePreview(null)
    setSending(false)
  }

  const handleAutoReply = (text: string) => {
    if (text.toLowerCase().includes('bulk') || text.toLowerCase().includes('custom cut') || text.toLowerCase().includes('source')) {
      startSourcing()
    } else {
      sendMessage(text)
    }
  }

  if (loading) return <div className="flex items-center justify-center min-h-screen"><div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  const quickReplies = (() => {
    let list = DEFAULT_QUICK_REPLIES
    if (settings?.auto_replies) {
      if (Array.isArray(settings.auto_replies) && settings.auto_replies.length) {
        list = settings.auto_replies
      } else {
        try {
          const parsed = JSON.parse(settings.auto_replies)
          if (Array.isArray(parsed) && parsed.length) list = parsed
        } catch {}
      }
    }
    // Deduplicate and avoid repeating the dedicated "Request Bulk / Custom Cut" button
    const seen = new Set<string>()
    return list.filter((item: any) => {
      const s = String(item || '').trim()
      const low = s.toLowerCase()
      if (!s || low.includes('request bulk') || low.includes('source a product')) return false
      if (seen.has(low)) return false
      seen.add(low)
      return true
    })
  })()

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-white h-[100dvh] pb-[58px] lg:static lg:inset-auto lg:z-auto lg:bg-gray-100 lg:h-[calc(100dvh-116px)] lg:pb-0">
      {/* Desktop wrapper */}
      <div className="flex-1 flex flex-col min-h-0 lg:max-w-2xl lg:w-full lg:mx-auto lg:my-6 lg:rounded-2xl lg:shadow-xl lg:border lg:border-gray-200 lg:overflow-hidden bg-white">
        {/* Header — Zepto Purple */}
        <div className="flex items-center gap-2.5 px-3 sm:px-4 py-3 bg-gradient-to-r from-[#3B007A] via-[#4A0094] to-[#3B007A] text-white flex-shrink-0 shadow-sm">
          <button onClick={() => navigate(-1)} aria-label="Back" className="p-2 rounded-full hover:bg-white/10 transition-colors"><ArrowLeft className="w-5 h-5" /></button>
          <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center ring-2 ring-emerald-400/90 overflow-hidden flex-shrink-0">
            <img src="/images/chennai-daily-fresh-logo.jpg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-extrabold tracking-tight truncate">Chennai Daily Fresh Support</h2>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <p className="text-[11px] text-emerald-200 font-medium truncate">15-Min Store Assistant + Live Team</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-3 sm:px-4 py-4 space-y-3 bg-[#F4F5F7]">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'customer' ? 'justify-end' : 'justify-start'} animate-in`}>
              {m.role !== 'customer' && (
                <div className="w-7 h-7 rounded-full bg-white ring-1 ring-emerald-400 flex items-center justify-center mr-2 mt-1 flex-shrink-0 overflow-hidden">
                  <img src="/images/chennai-daily-fresh-logo.jpg" alt="" className="w-full h-full object-cover" />
                </div>
              )}
              <div className={`max-w-[82%] sm:max-w-[70%] px-3.5 py-2.5 text-[13px] leading-relaxed ${
                m.role === 'customer'
                  ? 'bg-zepto-700 text-white rounded-2xl rounded-tr-sm shadow-sm shadow-zepto-700/20'
                  : 'bg-white text-gray-800 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100'
              }`}>
                {m.image_url && <img src={m.image_url} alt="" className="rounded-xl max-w-full max-h-44 mb-2 border border-white/20" />}
                <p className="whitespace-pre-wrap break-words">{m.message}</p>
                <p className={`text-[10px] mt-1 ${m.role === 'customer' ? 'text-purple-200' : 'text-gray-500'}`}>
                  {m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </p>
              </div>
            </div>
          ))}
          {sending && (
            <div className="flex justify-start">
              <div className="w-7 h-7 rounded-full bg-white ring-1 ring-emerald-400 flex items-center justify-center mr-2 mt-1 flex-shrink-0 overflow-hidden">
                <img src="/images/chennai-daily-fresh-logo.jpg" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'0ms'}} />
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'150ms'}} />
                  <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'300ms'}} />
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

      {/* Quick actions — horizontal scroll on mobile */}
      <div className="px-3 sm:px-4 py-2 flex sm:flex-wrap gap-2 overflow-x-auto no-scrollbar bg-white border-t border-gray-100 flex-shrink-0">
        {quickReplies.map((reply: any, i: number) => (
          <button key={i} onClick={() => handleAutoReply(reply)}
            className="flex-shrink-0 whitespace-nowrap px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs font-semibold text-gray-700 hover:bg-zepto-50 hover:border-zepto-300 hover:text-zepto-700 transition-all">
            {reply}
          </button>
        ))}
        <button onClick={() => sendMessage('Track my order delivery status')}
          className="flex-shrink-0 whitespace-nowrap px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-xs font-semibold text-gray-700 hover:bg-zepto-50 hover:border-zepto-300 hover:text-zepto-700 transition-all">
          Track Delivery Status
        </button>
        <button onClick={startSourcing}
          className="flex-shrink-0 whitespace-nowrap px-3 py-1.5 bg-zepto-50 border border-zepto-200 rounded-full text-xs font-bold text-zepto-800 hover:bg-zepto-100 transition-all flex items-center gap-1.5">
          <Package className="w-3.5 h-3.5" /> Request Bulk / Custom Order
        </button>
      </div>

      {/* Image Preview */}
      {imagePreview && (
        <div className="px-4 pb-2 bg-white">
          <div className="relative inline-block">
            <img src={imagePreview} alt="" className="w-20 h-20 rounded-xl object-cover border-2 border-gray-200" />
            <button onClick={() => { setImagePreview(null); if (fileRef.current) fileRef.current.value = '' }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="p-3 bg-white border-t border-gray-100">
        <div className="flex items-end gap-2 max-w-full">
          <button onClick={() => fileRef.current?.click()} className="p-2.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
            <ImageIcon className="w-5 h-5" />
          </button>
          <input type="file" ref={fileRef} accept="image/*" className="hidden" onChange={e => handleImageUpload(e.target.files[0])} />
          <div className="flex-1 min-w-0">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder={sourcing ? SOURCING_STEPS[sourcing.step].placeholder : 'Type a message...'}
              className="w-full px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:ring-2 focus:ring-zepto-700/40 focus:bg-white focus:border-zepto-300 border border-transparent outline-none transition-all"
            />
          </div>
          <button onClick={handleSend} disabled={!input.trim() && !imagePreview}
            className="p-2.5 bg-zepto-700 text-white rounded-full hover:bg-zepto-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:shadow-md hover:shadow-zepto-700/20 flex-shrink-0">
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
      </div>
      <StoreBottomNav />
    </div>
  )
}
