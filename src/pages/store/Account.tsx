import { usePageMeta } from '../../hooks/usePageMeta'
import { scrollToTop } from '../../utils/scrollToTop'
import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Package, MapPin, LogOut, Phone, Edit2, Plus, Trash2, MessageCircle, Search as SearchIcon, Truck, X, ChevronRight, Bell, Star, Gift, Copy, Check, Locate } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

// €€ Push Notification Toggle €€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€€
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
  for (let i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i)
  return outputArray
}

function PushNotificationToggle() {
  const [status, setStatus] = useState('default')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    if (!('Notification' in window)) return
    setStatus(Notification.permission)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(reg => reg.pushManager.getSubscription()).then(sub => setSubscribed(!!sub)).catch(() => {})
    }
  }, [])

  const enable = async () => {
    try {
      const perm = await Notification.requestPermission()
      setStatus(perm)
      if (perm !== 'granted') return
      const { publicKey } = await fetch('/api/push/vapid-public-key').then(r => r.json())
      if (!publicKey) return
      const reg = await navigator.serviceWorker.ready
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(publicKey) })
      const token = localStorage.getItem('auth_token') || ''
      await fetch('/api/push/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify({ ...sub.toJSON(), app: 'chennaidailyfresh' }) })
      setSubscribed(true)
    } catch {}
  }

  const disable = async () => {
    try {
      const reg = await navigator.serviceWorker.ready
      const sub = await reg.pushManager.getSubscription()
      if (sub) {
        await fetch('/api/push/unsubscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) })
        await sub.unsubscribe()
      }
      setSubscribed(false)
    } catch {}
  }

  if (!('Notification' in window) || status === 'denied') return null

  return (
    <div className="mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 bg-rose-100 rounded-full flex items-center justify-center"><Bell className="w-4 h-4 text-brand-500" /></div>
        <div>
          <p className="text-sm font-semibold text-gray-900">Order Notifications</p>
          <p className="text-xs text-gray-500">Get push alerts for fresh produce orders &amp; delivery</p>
        </div>
      </div>
      {subscribed
        ? <button onClick={disable} className="text-xs px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg font-medium">On </button>
        : <button onClick={enable} className="text-xs px-3 py-1.5 bg-brand-500 text-white rounded-lg font-semibold hover:bg-brand-600">Enable</button>
      }
    </div>
  )
}

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: b instanceof FormData ? {} : { 'Content-Type': 'application/json' },
  body: b instanceof FormData ? b : b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  paid: 'bg-rose-100 text-brand-600',
  packaging: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-rose-100 text-brand-600',
  cancelled: 'bg-red-100 text-red-700',
  reviewing: 'bg-blue-100 text-blue-700',
  sourcing: 'bg-purple-100 text-purple-700',
  available: 'bg-rose-100 text-brand-600',
  unavailable: 'bg-red-100 text-red-700',
}

export default function Account() {
  usePageMeta('My Account | Chennai Daily Fresh', undefined, '/account', true)
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('profile')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<any>({})
  const [addresses, setAddresses] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [sourcing, setSourcing] = useState<any[]>([])
  const [loyalty, setLoyalty] = useState<any>(null); const [loyaltyHistory, setLoyaltyHistory] = useState<any[]>([]); const [refCodeInput, setRefCodeInput] = useState(''); const [refApplying, setRefApplying] = useState(false); const [refMsg, setRefMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [referral, setReferral] = useState<any>(null)
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)
  const [addrModal, setAddrModal] = useState<string | null>(null)
  const [addrForm, setAddrForm] = useState<any>({})
  const [activeSub, setActiveSub] = useState<any>(null)

  useEffect(() => {
    if (!loading && !user) navigate('/login')
  }, [user, loading, navigate])

  useEffect(() => {
    if (user) {
      setForm({ first_name: user.first_name || '', last_name: user.last_name || '', phone: user.phone || '', address: user.address || '' })
      req('GET', '/accounts/addresses').then(r => setAddresses(r.results || []))
      req('GET', '/accounts/my-orders').then(r => setOrders(r.results || []))
      req('GET', '/accounts/my-sourcing-requests').then(r => setSourcing(r.results || []))
      req('GET', '/loyalty/balance').then(r => { setLoyalty(r); if (r?.rewards_enabled === false) setTab(t => t === 'rewards' ? 'profile' : t) }).catch(() => setLoyalty({ balance: 0, value: '0.00' })); req('GET', '/settings/site-public').then(s => { if (s?.rewards_enabled === false) { setLoyalty((p: any) => ({ ...(p || {}), rewards_enabled: false })); setTab(t => t === 'rewards' ? 'profile' : t) } }).catch(() => {}); req('GET', '/loyalty/history').then(r => setLoyaltyHistory(r.results || [])).catch(() => {}); const urlRef = new URLSearchParams(window.location.search).get('ref'); if (urlRef) { setRefCodeInput(urlRef.toUpperCase()); setTab('rewards') }
      req('GET', '/referrals/my-code').then(r => setReferral(r)).catch(() => setReferral({ code: 'ERROR', times_used: 0 }))
      req('GET', '/subscriptions/my-subscription').then(r => setActiveSub(r?.subscription || null)).catch(() => {})
    }
  }, [user])

  const handleLogout = async () => { await logout(); navigate('/') }

  const saveProfile = async () => {
    setSaving(true)
    try {
      await req('PUT', '/accounts/profile', form)
      setEditing(false)
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  const saveAddress = async () => {
    setSaving(true)
    try {
      if (addrForm.id) {
        await req('PUT', `/accounts/addresses/${addrForm.id}`, addrForm)
      } else {
        await req('POST', '/accounts/addresses', addrForm)
      }
      const r = await req('GET', '/accounts/addresses')
      setAddresses(r.results || [])
      setAddrModal(null)
    } catch (e: any) { alert(e.message) }
    setSaving(false)
  }

  const deleteAddress = async (id: any) => {
    if (!confirm('Delete this address?')) return
    await req('DELETE', `/accounts/addresses/${id}`)
    setAddresses(prev => prev.filter(a => a.id !== id))
  }

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!user) return null

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'orders', label: 'Orders', icon: Package },
    ...(loyalty?.rewards_enabled === false ? [] : [{ id: 'rewards', label: 'Rewards', icon: Star }]),
    { id: 'sourcing', label: 'Bulk Orders', icon: SearchIcon },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 pb-24">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5 mb-4">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-50 rounded-full flex items-center justify-center border border-rose-100 flex-shrink-0">
            <User className="w-6 h-6 sm:w-7 sm:h-7 text-brand-500" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-gray-900 truncate">{user.first_name || user.username}</h2>
            <p className="text-xs sm:text-sm text-gray-500 truncate">{user.email}</p>
            {user.phone && <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5 truncate"><Phone className="w-3 h-3 flex-shrink-0" /> {user.phone}</p>}
          </div>
          {user.role === 'admin' && (
            <Link to="/admin" className="px-3 py-1.5 bg-navy-900 text-white text-xs font-semibold rounded-lg hover:bg-navy-800 transition-colors flex-shrink-0 whitespace-nowrap">
              Admin
            </Link>
          )}
        </div>
      </div>

      {/* Subscriptions link */}
      <Link to="/subscriptions" className="block mb-4 bg-gradient-to-r from-[#FFF4F7] to-amber-50/70 rounded-2xl border border-rose-200/80 p-4 hover:shadow-md transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-sm">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-sm font-bold text-navy-900 flex items-center gap-2 flex-wrap">
                VIP Veggie & Fruit Plans &amp; Weekly Fresh Boxes
                {activeSub && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-brand-500 text-white">
                    👑 {activeSub.plan_name} Member ({activeSub.discount_percentage}% OFF{activeSub.free_delivery ? ' + Free Delivery' : ''})
                  </span>
                )}
              </p>
              <p className="text-xs text-brand-600">Save more on weekly &amp; Sunday fresh produce deliveries</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-brand-500" />
        </div>
      </Link>

      {/* Desktop: sidebar + content, Mobile: tabs + content */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Sidebar (desktop: sticky so it doesn't scroll away with main content) / Tabs (mobile) */}
        <div className="md:w-56 flex-shrink-0 md:sticky md:top-24 md:self-start">
          {/* Mobile tabs */}
          <div className="grid grid-cols-5 gap-1 bg-gray-100 rounded-xl p-1 md:hidden">
            {tabs.map(t => (
              <button key={t.id} onClick={() => { setTab(t.id); scrollToTop() }} aria-label={t.label}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-lg text-[10px] font-semibold transition-colors ${tab === t.id ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                <t.icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate max-w-full">{t.id === 'sourcing' ? 'Bulk' : t.label}</span>
              </button>
            ))}
          </div>
          {/* Desktop sidebar */}
          <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-sm p-2">
            {tabs.map(t => (
              <button key={t.id} onClick={() => { setTab(t.id); scrollToTop() }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors mb-1 ${tab === t.id ? 'bg-rose-50 text-brand-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-2">
              <LogOut className="w-4 h-4" />Logout
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">

      {/* Profile Tab */}
      {tab === 'profile' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Personal Info</h3>
            {!editing && <button onClick={() => setEditing(true)} className="flex items-center gap-1 text-xs font-semibold text-brand-500 hover:text-brand-600"><Edit2 className="w-3.5 h-3.5" /> Edit</button>}
          </div>
          {editing ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-medium text-gray-500 mb-1 block">First Name</label>
                  <input value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" /></div>
                <div><label className="text-xs font-medium text-gray-500 mb-1 block">Last Name</label>
                  <input value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" /></div>
              </div>
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">Phone</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" /></div>
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">Address</label>
                <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none resize-none" /></div>
              <div className="flex gap-2 justify-end">
                <button onClick={() => setEditing(false)} className="px-4 py-2 text-sm text-gray-600 bg-gray-100 rounded-xl">Cancel</button>
                <button onClick={saveProfile} disabled={saving} className="px-4 py-2 text-sm text-white bg-brand-500 rounded-xl hover:bg-brand-600 disabled:opacity-50">{saving ? 'Saving...' : 'Save'}</button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {[['Name', `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username], ['Email', user.email], ['Phone', user.phone || '—'], ['Address', user.address || '—']].map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b border-gray-50"><span className="text-sm text-gray-500">{k}</span><span className="text-sm font-medium text-gray-900">{v}</span></div>
              ))}
            </div>
          )}
          <button onClick={handleLogout} className="w-full mt-5 flex items-center justify-center gap-2 py-3 text-red-600 bg-red-50 rounded-xl hover:bg-red-100 text-sm font-semibold md:hidden"><LogOut className="w-4 h-4" /> Logout</button>
        </div>
      )}

      {/* Addresses Tab */}
      {tab === 'addresses' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Saved Addresses</h3>
            <button onClick={() => { setAddrForm({ label: 'Home', recipient_name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.username || '', recipient_phone: user.phone || '', door_no: '', full_address: '', city: '', state: '', pincode: '', is_default: addresses.length === 0 }); setAddrModal('new') }}
              className="flex items-center gap-1 px-3 py-1.5 bg-brand-500 text-white text-xs font-semibold rounded-lg hover:bg-brand-600"><Plus className="w-3.5 h-3.5" /> Add</button>
          </div>
          {addresses.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 text-sm">No saved addresses yet</div>
          ) : addresses.map(a => (
            <div key={a.id} className={`bg-white rounded-2xl border p-4 ${a.is_default ? 'border-rose-300 bg-rose-50/30' : 'border-gray-100'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">{a.label}</span>
                    {a.is_default && <span className="px-2 py-0.5 bg-rose-100 text-brand-600 text-[10px] font-bold rounded-full">DEFAULT</span>}
                  </div>
                  {(a.recipient_name || a.recipient_phone) && (
                    <p className="text-xs font-semibold text-gray-700 mt-1">
                      {[a.recipient_name, a.recipient_phone].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <p className="text-sm text-gray-600 mt-1">{[a.door_no, a.full_address].filter(Boolean).join(', ')}</p>
                  <p className="text-xs text-gray-400">{[a.city, a.state, a.pincode].filter(Boolean).join(', ')}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setAddrForm({ ...a, recipient_name: a.recipient_name || '', recipient_phone: a.recipient_phone || '', door_no: a.door_no || '' }); setAddrModal('edit') }} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-700"><Edit2 className="w-3 h-3" /> Edit</button>
                  <button onClick={() => deleteAddress(a.id)} className="p-1.5 rounded-lg hover:bg-red-50"><Trash2 className="w-3.5 h-3.5 text-red-400" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="space-y-3">
          <h3 className="font-bold text-gray-900">My Orders</h3>
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 text-sm">No orders yet</div>
          ) : orders.map(o => (
            <Link key={o.id} to={`/orders/${o.id}`} className="block bg-white rounded-2xl border border-gray-100 p-4 hover:border-rose-200 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-brand-600">{o.order_number}</span>
                <div className="flex items-center gap-1.5">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_COLORS[o.status] || 'bg-gray-100 text-gray-600'}`}>{(o.status || '').replace(/_/g, ' ')}</span>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{new Date(o.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                <span className="font-bold text-gray-900">₹{Number(o.total_amount).toLocaleString('en-IN')}</span>
              </div>
              {o.payment_method === 'upi' && o.payment_status === 'pending' && o.status !== 'cancelled' && (
                <p className="text-[10px] text-amber-600 font-semibold mt-1.5"> Upload UPI payment proof</p>
              )}
              {o.tracking_link && (
                <span className="mt-1.5 inline-flex items-center gap-1 text-xs text-blue-600 font-semibold">
                  <Truck className="w-3.5 h-3.5" /> Track Delivery
                </span>
              )}
            </Link>
          ))}
        </div>
      )}

      {/* Rewards Tab */}
      {tab === 'rewards' && loyalty?.rewards_enabled !== false && (
        <div className="space-y-4">
          {/* Loyalty Points Card */}
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-2xl border border-yellow-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Loyalty Points</p>
                <p className="text-xs text-gray-500">Earn {loyalty?.points_per_100 ?? 1} point{(loyalty?.points_per_100 ?? 1) === 1 ? '' : 's'} per ₹100 on delivered orders</p>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-yellow-700">{loyalty?.balance || 0}</span>
              <span className="text-sm text-gray-500">points</span>
              <span className="text-xs text-brand-500 font-semibold ml-1">= ₹{loyalty?.value || '0.00'} value</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">Redeem at checkout for discounts</p>
          </div>

          {/* Referral Code Card */}
          <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl border border-rose-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                <Gift className="w-5 h-5 text-brand-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">Refer & Earn</p>
                <p className="text-xs text-gray-500">Share your code — earn {loyalty?.referral_referrer_points ?? 100} points per referral</p>
              </div>
            </div>
            {referral ? (
              <div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 bg-white border-2 border-rose-300 rounded-xl px-4 py-3 text-center">
                    <span className="text-xl font-extrabold text-brand-600 tracking-widest">{referral.code}</span>
                  </div>
                  <button onClick={() => {
                    navigator.clipboard.writeText(referral.code)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                  }} className="p-3 bg-brand-500 text-white rounded-xl hover:bg-brand-600 transition-colors">
                    {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Used {referral.times_used || 0} times · Earned {(referral.times_used || 0) * (loyalty?.referral_referrer_points ?? 100)} points
                </p>
                <button onClick={() => {
                  const shareUrl = `${window.location.origin}/account?ref=${referral.code}`; const shareText = `Use my referral code ${referral.code} on Chennai Daily Fresh and get ${loyalty?.referral_new_user_points ?? 50} bonus loyalty points!`; if (navigator.share) { navigator.share({ title: 'Chennai Daily Fresh', text: shareText, url: shareUrl }) } else { navigator.clipboard.writeText(`${shareText} ${shareUrl}`); alert('Referral link copied!') }





                }} className="w-full mt-3 py-2.5 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600">
                  Share My Code
                </button>
              </div>
            ) : (
              <p className="text-sm text-gray-400">Loading your referral code...</p>
            )}
          </div>

          {/* How it works */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-3">
                <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Have a Referral Code?</p>
                {referral?.referred_by ? (
                  <p className="text-xs text-emerald-700 font-semibold">✅ Referral code <span className="font-mono">{referral.referred_by}</span> applied to your account.</p>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input value={refCodeInput} onChange={e => setRefCodeInput(e.target.value.toUpperCase())} placeholder="Enter friend's referral code" className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm font-mono uppercase outline-none focus:ring-2 focus:ring-brand-500" />
                      <button type="button" disabled={refApplying || !refCodeInput.trim()} onClick={async () => { setRefApplying(true); setRefMsg(null); try { const r = await req('POST', '/referrals/apply', { code: refCodeInput.trim() }); if (r.ok) { setRefMsg({ ok: true, text: r.message }); req('GET', '/loyalty/balance').then(b => setLoyalty(b)); req('GET', '/loyalty/history').then(h => setLoyaltyHistory(h.results || [])); req('GET', '/referrals/my-code').then(rc => setReferral(rc)) } else { setRefMsg({ ok: false, text: r.error || 'Could not apply code' }) } } catch { setRefMsg({ ok: false, text: 'Failed to apply code' }) } finally { setRefApplying(false) } }} className="px-4 py-2 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50">{refApplying ? 'Applying...' : 'Claim Bonus'}</button>
                    </div>
                    {refMsg && <p className={`text-xs font-semibold ${refMsg.ok ? 'text-emerald-600' : 'text-red-500'}`}>{refMsg.text}</p>}
                  </div>
                )}
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-3">
                <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Points History (Earned &amp; Used)</p>
                {loyaltyHistory.length === 0 ? (
                  <p className="text-xs text-gray-400">No points transactions yet.</p>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {loyaltyHistory.map((h: any) => (
                      <div key={h.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                        <div>
                          <p className="font-semibold text-gray-800 capitalize">{String(h.reason || 'points').replace(/_/g, ' ')}{h.reference ? ` · ${h.reference}` : ''}</p>
                          <p className="text-[11px] text-gray-400">{h.created_at ? new Date(h.created_at).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''}</p>
                        </div>
                        <span className={`font-bold text-sm ${Number(h.points) >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{Number(h.points) >= 0 ? `+${h.points}` : h.points} pts</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-4">
            <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">How Rewards Work</p>
            <div className="space-y-2.5">
              {[
                { icon: '', text: `Earn ${loyalty?.points_per_100 ?? 1} point(s) for every ₹100 on delivered orders` },
                { icon: '', text: `Earn ${loyalty?.referral_referrer_points ?? 100} points when a friend uses your referral code` },
                { icon: '', text: `Your friend gets ${loyalty?.referral_new_user_points ?? 50} bonus points too` },
                { icon: '', text: `100 points = ₹${(100 * Number(loyalty?.point_value ?? 0.10)).toFixed(0)} discount at checkout (min ${loyalty?.min_redeem_points ?? 10} pts)` },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-base">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Sourcing Tab */}
      {tab === 'sourcing' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Bulk &amp; Custom Cut Requests</h3>
            <Link to="/chat" className="flex items-center gap-1 px-3 py-1.5 bg-brand-500 text-white text-xs font-semibold rounded-lg hover:bg-brand-600">
              <MessageCircle className="w-3.5 h-3.5" /> New Request
            </Link>
          </div>
          {sourcing.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 text-sm">No bulk or custom cut requests yet</div>
          ) : sourcing.map(s => (
            <div key={s.id} className="bg-white rounded-2xl border border-gray-100 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-900">{s.product_name}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_COLORS[s.status] || 'bg-gray-100 text-gray-600'}`}>{s.status}</span>
              </div>
              <div className="flex gap-4 text-xs text-gray-500">
                {s.quantity_kg && <span>{s.quantity_kg} kg</span>}
                {s.delivery_days && <span>Need in {s.delivery_days} days</span>}
                <span>{new Date(s.created_at).toLocaleDateString('en-IN')}</span>
              </div>
              {s.estimated_price && <p className="text-xs text-brand-500 font-semibold mt-1">Est. price: ₹{s.estimated_price}/kg</p>}
              {s.admin_notes && <p className="text-xs text-gray-500 mt-1 italic">"{s.admin_notes}"</p>}
            </div>
          ))}
        </div>
      )}

      {/* Address Modal */}
      {addrModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setAddrModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-5" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">{addrModal === 'edit' ? 'Edit Address' : 'Add Address'}</h3>
              <button onClick={() => setAddrModal(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="space-y-3">
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">Label</label>
                <div className="grid grid-cols-3 gap-2">{(['Home', 'Work', 'Other'] as const).map(lbl => (<button key={lbl} type="button" onClick={() => setAddrForm({ ...addrForm, label: lbl })} className={`py-2 rounded-xl text-xs font-bold border transition-all ${(addrForm.label || 'Home') === lbl ? 'border-brand-500 bg-rose-50 text-brand-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>{lbl === 'Home' ? '🏠 Home' : lbl === 'Work' ? '💼 Work' : '📍 Other'}</button>))}</div>

                </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-medium text-gray-500 mb-1 block">Recipient Name</label>
                  <input value={addrForm.recipient_name || ''} onChange={e => setAddrForm({ ...addrForm, recipient_name: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" placeholder="Full name" /></div>
                <div><label className="text-xs font-medium text-gray-500 mb-1 block">Phone Number</label>
                  <input value={addrForm.recipient_phone || ''} onChange={e => setAddrForm({ ...addrForm, recipient_phone: e.target.value })} type="tel" className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" placeholder="10-digit mobile" /></div>
              </div>
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">Door / Flat No. &amp; Landmark</label>
                <input value={addrForm.door_no || ''} onChange={e => setAddrForm({ ...addrForm, door_no: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" placeholder="e.g. Flat 2B, Near Temple" /></div>
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">Street / Area Address</label>
                <textarea value={addrForm.full_address} onChange={e => setAddrForm({ ...addrForm, full_address: e.target.value })} rows={2} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm resize-none" placeholder="Door no, street, area..." /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-medium text-gray-500 mb-1 block">City</label>
                  <input value={addrForm.city} onChange={e => setAddrForm({ ...addrForm, city: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" /></div>
                <div><div className="flex items-center justify-between mb-1"><label className="text-xs font-medium text-gray-500">Pincode</label><button type="button" onClick={async () => { const pin = String(addrForm.pincode || '').trim(); if (!/^\d{6}$/.test(pin)) return; const r = await fetch(`/api/delivery/check-pincode?pincode=${encodeURIComponent(pin)}`).then(x => x.json()).catch(() => null); if (r?.area_label) { setAddrForm((f: any) => ({ ...f, full_address: f.full_address || r.area_label, city: r.city || f.city || 'Chennai', state: r.state || f.state || 'Tamil Nadu', lat: r.lat, lng: r.lng })) } }} className="text-[11px] font-bold text-brand-600 hover:underline inline-flex items-center gap-1"><Locate className="w-3 h-3" /> Lookup Area</button></div>
                  <input value={addrForm.pincode} onChange={e => setAddrForm({ ...addrForm, pincode: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" /></div>
              </div>
              <div><label className="text-xs font-medium text-gray-500 mb-1 block">State</label>
                <input value={addrForm.state} onChange={e => setAddrForm({ ...addrForm, state: e.target.value })} className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm" /></div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={addrForm.is_default} onChange={e => setAddrForm({ ...addrForm, is_default: e.target.checked })} className="w-4 h-4 rounded border-gray-300 text-brand-500" />
                <span className="text-sm text-gray-700">Set as default address</span>
              </label>
              <button onClick={saveAddress} disabled={saving || !addrForm.full_address} className="w-full py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-50">{saving ? 'Saving...' : 'Save Address'}</button>
            </div>
          </div>
        </div>
      )}

        </div>{/* end content */}
      </div>{/* end flex row */}

      <div className="mt-4">
        <PushNotificationToggle />
      </div>
    </div>
  )
}
