import { usePageMeta } from '../../hooks/usePageMeta'
import { scrollToTop } from '../../utils/scrollToTop'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown, Check, Truck, Clock, Shield, Star, Milk, Pause, Play, X, CalendarDays, Upload, MapPin, ShoppingBag, Sparkles } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

const req = async (m: string, p: string, b?: any) => {
  const r = await fetch('/api' + p, { method: m, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined })
  const data = await r.json()
  if (!r.ok) throw new Error(data.error || r.statusText)
  return data
}

const BADGE_COLORS: Record<string, string> = {
  '#C0C0C0': 'from-gray-300 to-gray-400',
  '#FFD700': 'from-yellow-400 to-amber-500',
  '#E5E4E2': 'from-purple-300 to-purple-500',
}

function PlanCard({ plan, currentPlan, pendingSub, onSubscribe }: { plan: any; currentPlan: any; pendingSub: any; onSubscribe: (id: number) => void }) {
  const isActive = currentPlan?.plan_id === plan.id
  const isPending = pendingSub?.plan_id === plan.id
  const gradient = BADGE_COLORS[plan.badge_color] || 'from-brand-500 to-brand-600'

  return (
    <div className={`relative bg-white rounded-2xl border-2 overflow-hidden shadow-sm transition-all ${isActive ? 'border-brand-500 shadow-rose-100' : isPending ? 'border-amber-400 shadow-amber-50' : 'border-gray-100 hover:border-gray-200'}`}>
      {isActive && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-rose-100 text-brand-600 text-[10px] font-bold rounded-full">ACTIVE</div>
      )}
      {isPending && (
        <div className="absolute top-3 right-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full">PENDING</div>
      )}
      <div className={`h-2 bg-gradient-to-r ${gradient}`} />
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl font-extrabold text-gray-900">₹{plan.price}</span>
          <span className="text-sm text-gray-500">/ {plan.duration_months} {plan.duration_months === 1 ? 'month' : 'months'}</span>
        </div>
        <ul className="mt-4 space-y-2.5">
          {plan.discount_percentage > 0 && (
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <Check className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <span>{plan.discount_percentage}% off all orders</span>
            </li>
          )}
          {plan.free_delivery && (
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <Truck className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <span>Free delivery always</span>
            </li>
          )}
          {plan.priority_support && (
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <Shield className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <span>Priority support</span>
            </li>
          )}
          {plan.early_access && (
            <li className="flex items-center gap-2 text-sm text-gray-700">
              <Star className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <span>Early access to new products</span>
            </li>
          )}
        </ul>
        <button
          onClick={() => onSubscribe(plan.id)}
          disabled={isActive || isPending}
          className={`w-full mt-5 py-3 rounded-xl font-bold text-sm transition-all ${isActive ? 'bg-rose-50 text-brand-600 cursor-default' : isPending ? 'bg-amber-50 text-amber-700 cursor-default' : currentPlan && !isActive ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]' : 'bg-brand-500 text-white hover:bg-brand-600 active:scale-[0.98]'}`}
        >
          {isActive ? '✓ Current Plan' : isPending ? '⏳ Payment Pending' : currentPlan ? '⬆ Upgrade to This Plan' : 'Subscribe Now'}
        </button>
      </div>
    </div>
  )
}

export default function Subscriptions() {
  usePageMeta('Subscription Plans | Chennai Daily Fresh', 'Save every week with our subscription plans, delivered in 15 minutes.', '/subscriptions')
  const { user } = useAuth()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const milkFileRef = useRef<HTMLInputElement>(null)
  const [plans, setPlans] = useState<any[]>([])
  const [currentSub, setCurrentSub] = useState<any>(null)
  const [pendingSub, setPendingSub] = useState<any>(null)
  const [milkSubs, setMilkSubs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'plans' | 'milk'>('plans')
  const [showMilkForm, setShowMilkForm] = useState(false)
  const [milkForm, setMilkForm] = useState({ quantity_ml: 500, frequency: 'daily', delivery_address: '', delivery_time: 'morning', custom_days: [] as string[] })
  const [milkPlans, setMilkPlans] = useState<any[]>([])
  const [selectedMilkPlan, setSelectedMilkPlan] = useState<any>(null)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [paySettings, setPaySettings] = useState<any>({})
  const [uploadingMilkId, setUploadingMilkId] = useState<number | null>(null)
  const [locating, setLocating] = useState(false)
  const [checkoutPlan, setCheckoutPlan] = useState<{ plan: any; upgradePricing?: any } | null>(null)
  const [subscribingPlan, setSubscribingPlan] = useState(false)
  const [cancellingPending, setCancellingPending] = useState(false)

  useEffect(() => { load() }, [])

  const load = async () => {
    setLoading(true)
    try {
      const [plansRes, subRes, pendingRes, milkRes, milkPlansRes, payRes] = await Promise.all([
        req('GET', '/subscriptions/plans'),
        user ? req('GET', '/subscriptions/my-subscription').catch(() => ({ subscription: null })) : Promise.resolve({ subscription: null }),
        user ? req('GET', '/subscriptions/my-pending').catch(() => ({ subscription: null })) : Promise.resolve({ subscription: null }),
        user ? req('GET', '/subscriptions/milk/my').catch(() => ({ results: [] })) : Promise.resolve({ results: [] }),
        req('GET', '/subscriptions/milk/plans').catch(() => ({ results: [] })),
        fetch('/api/settings/payment-public').then(r => r.json()).catch(() => ({})),
      ])
      setPlans(plansRes.results || [])
      setCurrentSub(subRes.subscription)
      setPendingSub(pendingRes.subscription)
      setMilkSubs(milkRes.results || [])
      setMilkPlans(milkPlansRes.results || [])
      setPaySettings(payRes)
    } catch {}
    setLoading(false)
  }

  const handleSubscribe = async (planId: number) => {
    if (!user) { navigate('/login'); return }
    const plan = plans.find((p: any) => p.id === planId)
    if (!plan) return

    let upgradePricing: any = null
    if (currentSub && currentSub.plan_id !== planId) {
      try {
        upgradePricing = await req('GET', `/subscriptions/upgrade-price/${planId}`)
      } catch (e: any) { alert(e.message); return }
    }
    setCheckoutPlan({ plan, upgradePricing })
  }

  const confirmSubscribe = async () => {
    if (!checkoutPlan) return
    setSubscribingPlan(true)
    try {
      const plan = checkoutPlan.plan
      const finalPrice = checkoutPlan.upgradePricing
        ? Number(checkoutPlan.upgradePricing.amount_to_pay)
        : Number(plan.price)
      addItem({
        id: -2000 - Number(plan.id),
        subscription_plan_id: Number(plan.id),
        name: `${plan.name} Membership (${plan.duration_months} month${plan.duration_months > 1 ? 's' : ''})`,
        price: finalPrice,
        base_price_value: Number(plan.price),
        image_url: '/images/chennai-daily-fresh-logo.jpg',
        unit: 'plan',
      }, 1)
      setCheckoutPlan(null)
      navigate('/cart')
    } catch (e: any) { alert(e.message) }
    setSubscribingPlan(false)
  }

  const cancelPendingSub = async () => {
    setCancellingPending(true)
    try {
      await req('DELETE', '/subscriptions/my-pending')
      setPendingSub(null)
      await load()
    } catch (e: any) { alert(e.message) }
    setCancellingPending(false)
  }

  const uploadSubProof = async (file: File | undefined) => {
    if (!file || !pendingSub) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('payment_proof', file)
      const r = await fetch(`/api/subscriptions/upload-proof/${pendingSub.id}`, { method: 'POST', credentials: 'include', body: fd })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error)
      alert('✓ Payment proof uploaded! Admin will verify and activate your subscription.')
      load()
    } catch (e: any) { alert(e.message) }
    setUploading(false)
  }

  const uploadMilkProof = async (file: File | undefined, subId: number) => {
    if (!file) return
    setUploadingMilkId(subId)
    try {
      const fd = new FormData()
      fd.append('payment_proof', file)
      const r = await fetch(`/api/subscriptions/milk/${subId}/upload-proof`, { method: 'POST', credentials: 'include', body: fd })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error)
      alert('✓ Payment proof uploaded! Admin will verify and activate.')
      load()
    } catch (e: any) { alert(e.message) }
    setUploadingMilkId(null)
  }

  const handleMilkAction = async (id: number, action: 'pause' | 'resume' | 'cancel') => {
    try {
      await req('PATCH', `/subscriptions/milk/${id}/${action}`, action === 'pause' ? { pause_from: new Date().toISOString().split('T')[0] } : {})
      load()
    } catch (e: any) { alert(e.message) }
  }

  const getLocation = () => {
    if (!navigator.geolocation) { alert('Geolocation not supported'); return }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords
          const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
          const data = await resp.json()
          const addr = data.display_name || `${latitude}, ${longitude}`
          setMilkForm(f => ({ ...f, delivery_address: addr }))
        } catch {
          setMilkForm(f => ({ ...f, delivery_address: `${pos.coords.latitude}, ${pos.coords.longitude}` }))
        }
        setLocating(false)
      },
      () => { alert('Location access denied'); setLocating(false) }
    )
  }

  const submitMilkSub = async (e: any) => {
    e.preventDefault()
    if (!user) { navigate('/login'); return }
    if (!selectedMilkPlan) { alert('Please select a plan'); return }
    setSubmitting(true)
    try {
      const qtyLabel = milkForm.quantity_ml >= 1000 ? `${milkForm.quantity_ml / 1000}kg` : `${milkForm.quantity_ml}g`
      addItem({
        id: -3000 - Number(selectedMilkPlan.id),
        milk_plan_id: Number(selectedMilkPlan.id),
        milk_config: {
          quantity_ml: milkForm.quantity_ml,
          frequency: milkForm.frequency,
          custom_days: milkForm.custom_days,
          delivery_time: milkForm.delivery_time,
          delivery_address: milkForm.delivery_address,
        },
        name: `${selectedMilkPlan.name} (${qtyLabel} · ${milkForm.frequency} · ${milkForm.delivery_time})`,
        price: Number(selectedMilkPlan.monthly_price),
        base_price_value: Number(selectedMilkPlan.monthly_price),
        image_url: '/images/chennai-daily-fresh-logo.jpg',
        unit: 'mo',
      }, 1)
      setShowMilkForm(false)
      setSelectedMilkPlan(null)
      navigate('/cart')
    } catch (e: any) { alert(e.message) }
    setSubmitting(false)
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-lg lg:max-w-5xl mx-auto bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <Crown className="w-5 h-5 text-yellow-500" />
          <h1 className="text-xl font-bold text-gray-900">Subscriptions</h1>
        </div>
        <p className="text-sm text-gray-500">Premium plans & daily fresh produce box delivery</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-5 gap-4">
        <button onClick={() => { setTab('plans'); scrollToTop() }} className={`pb-3 px-1 text-sm font-semibold border-b-2 transition-all ${tab === 'plans' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-400'}`}>
          <Crown className="w-4 h-4 inline mr-1" />Premium Plans
        </button>
        <button onClick={() => { setTab('milk'); scrollToTop() }} className={`pb-3 px-1 text-sm font-semibold border-b-2 transition-all ${tab === 'milk' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-400'}`}>
          <Milk className="w-4 h-4 inline mr-1" />Fresh Produce Box Delivery</button><button onClick={() => navigate('/packages')} className="pb-3 px-1 text-sm font-semibold border-b-2 border-transparent text-gray-500 hover:text-brand-600 transition-all">📦 Package Deals
        </button>
      </div>

      {/* Best Explanation Box for Premium Plans */}
      {tab === 'plans' && (
        <div className="mx-5 mt-4 p-4 rounded-2xl bg-gradient-to-br from-rose-50 via-amber-50/60 to-white border border-rose-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-bold text-gray-900">Why Join Chennai Daily Fresh Membership?</h2>
              <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                Pick a plan below, review your benefits, and checkout in seconds via <strong>Cash on Delivery or UPI</strong> — no auto-renewal traps.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-[11px]">
                <div className="p-2 rounded-xl bg-white/90 border border-rose-100">
                  <p className="font-bold text-brand-600">💰 Save 5%–15% Always</p>
                  <p className="text-gray-500 mt-0.5">Instant discount applied on every veggies &amp; fruits order.</p>
                </div>
                <div className="p-2 rounded-xl bg-white/90 border border-rose-100">
                  <p className="font-bold text-brand-600">🚚 Free 15-Min Delivery</p>
                  <p className="text-gray-500 mt-0.5">Zero delivery fee on every order with Gold &amp; Platinum.</p>
                </div>
                <div className="p-2 rounded-xl bg-white/90 border border-rose-100">
                  <p className="font-bold text-brand-600">🔄 Upgrade Anytime</p>
                  <p className="text-gray-500 mt-0.5">Unused days are credited automatically when you upgrade.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Current subscription badge */}
      {currentSub && tab === 'plans' && (
        <div className="mx-5 mt-4 p-4 bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-brand-500 font-semibold">Your Active Plan</p>
              <p className="text-lg font-bold text-brand-700">{currentSub.plan_name}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Expires</p>
              <p className="text-sm font-semibold text-gray-700">{new Date(currentSub.end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
            </div>
          </div>
          <div className="flex gap-3 mt-3 text-xs">
            {currentSub.discount_percentage > 0 && <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium">{currentSub.discount_percentage}% off</span>}
            {currentSub.free_delivery && <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium">Free Delivery</span>}
            {currentSub.priority_support && <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium">Priority</span>}
          </div>
        </div>
      )}

      {/* Pending subscription — payment section */}
      {pendingSub && tab === 'plans' && (
        <div className="mx-5 mt-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-amber-600 font-semibold">⏳ Pending Payment</p>
              <p className="text-base font-bold text-amber-800">{pendingSub.plan_name} — ₹{pendingSub.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${pendingSub.payment_status === 'pending_verification' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                {pendingSub.payment_status === 'pending_verification' ? 'UNDER REVIEW' : 'PAY NOW'}
              </span>
              <button onClick={cancelPendingSub} disabled={cancellingPending}
                className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-white border border-amber-300 text-amber-800 hover:bg-amber-100 disabled:opacity-50">
                {cancellingPending ? 'Cancelling...' : 'Cancel / Switch'}
              </button>
            </div>
          </div>

          {pendingSub.payment_status !== 'pending_verification' && (
            <>
              {/* Payment QR / UPI */}
              {(paySettings.upi_id || paySettings.payment_qr_code) && (
                <div className="space-y-3 mb-4">
                  {paySettings.payment_qr_code && (
                    <div className="flex flex-col items-center">
                      <p className="text-xs font-semibold text-gray-700 mb-2">Scan to Pay ₹{pendingSub.price}</p>
                      <img src={paySettings.payment_qr_code} alt="Payment QR"
                        className="w-40 h-40 object-contain border-2 border-brand-400 rounded-2xl p-2 bg-white shadow" />
                    </div>
                  )}
                  {paySettings.upi_id && (
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-3 text-white text-center">
                      <p className="text-[10px] opacity-80 mb-0.5">UPI ID</p>
                      <p className="font-bold text-sm">{paySettings.upi_id}</p>
                      {paySettings.upi_name && <p className="text-xs opacity-80">{paySettings.upi_name}</p>}
                    </div>
                  )}
                </div>
              )}

              {/* Upload proof button */}
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
                onChange={e => uploadSubProof(e.target.files?.[0])} />
              <button onClick={() => fileRef.current?.click()} disabled={uploading}
                className="w-full py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2 text-sm">
                {uploading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Uploading...</> : <><Upload className="w-4 h-4" /> Upload Payment Screenshot</>}
              </button>
              <p className="text-[10px] text-gray-400 text-center mt-1">JPEG / PNG / WebP, max 5MB</p>
            </>
          )}

          {pendingSub.payment_status === 'pending_verification' && (
            <p className="text-xs text-blue-600 font-medium text-center">✓ Payment proof submitted. Admin will verify and activate your plan shortly.</p>
          )}

          {pendingSub.payment_proof && (
            <div className="mt-3">
              <p className="text-xs font-semibold text-gray-600 mb-1">Proof Submitted:</p>
              <img src={pendingSub.payment_proof} alt="Payment proof" className="w-full max-h-32 object-contain rounded-xl border border-gray-100" />
            </div>
          )}
        </div>
      )}

      {/* Premium Plans */}
      {tab === 'plans' && (
        <div className="px-5 py-5 space-y-4 lg:grid lg:grid-cols-2 xl:grid-cols-3 lg:gap-4 lg:space-y-0">
          {plans.map(plan => (
            <PlanCard key={plan.id} plan={plan} currentPlan={currentSub} pendingSub={pendingSub} onSubscribe={handleSubscribe} />
          ))}
          {plans.length === 0 && <p className="text-sm text-gray-400 text-center py-8">No subscription plans available yet</p>}
        </div>
      )}

      {/* Veggie Box Subscriptions */}
      {tab === 'milk' && (
        <div className="px-5 py-5 space-y-4">
          {/* Best Explanation Box for Fresh Produce Box Delivery */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-rose-50/40 to-white border border-emerald-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Milk className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h2 className="text-sm font-bold text-gray-900">How Fresh Produce Box Delivery Works</h2>
                <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                  Choose your box weight, delivery frequency &amp; slot below, then checkout via <strong>Cash on Delivery or UPI</strong> just like our Package Deals.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-[11px]">
                  <div className="p-2 rounded-xl bg-white/90 border border-emerald-100">
                    <p className="font-bold text-brand-600">🥬 Morning Harvest</p>
                    <p className="text-gray-500 mt-0.5">Hand-picked farm veggies &amp; greens packed fresh at dawn.</p>
                  </div>
                  <div className="p-2 rounded-xl bg-white/90 border border-emerald-100">
                    <p className="font-bold text-brand-600">📅 Flexible Schedule</p>
                    <p className="text-gray-500 mt-0.5">Pick 500g / 1kg / 2kg &amp; Morning (6–8 AM) or Evening (5–7 PM).</p>
                  </div>
                  <div className="p-2 rounded-xl bg-white/90 border border-emerald-100">
                    <p className="font-bold text-brand-600">⏸ Pause Anytime</p>
                    <p className="text-gray-500 mt-0.5">Travelling? Pause or resume your box in one tap anytime.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Veggie Box Subscription Banner (matches Your Active Plan) */}
          {(() => {
            const activeMilk = milkSubs.find((s: any) => s.status === 'active')
            if (!activeMilk) return null
            const qtyLabel = activeMilk.quantity_ml >= 1000 ? `${activeMilk.quantity_ml / 1000}kg` : `${activeMilk.quantity_ml}g`
            return (
              <div className="p-4 bg-gradient-to-r from-rose-50 to-amber-50 border border-rose-200 rounded-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-brand-500 font-semibold">Your Active Veggie Box</p>
                    <p className="text-lg font-bold text-brand-700">{activeMilk.plan_name || activeMilk.product_name || 'Fresh Produce Box'}</p>
                  </div>
                  {activeMilk.end_date && (
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Expires</p>
                      <p className="text-sm font-semibold text-gray-700">
                        {new Date(activeMilk.end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-3 text-xs">
                  <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium">{qtyLabel}</span>
                  <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium capitalize">{activeMilk.frequency}</span>
                  <span className="px-2 py-1 bg-white rounded-lg text-brand-600 font-medium capitalize">{activeMilk.delivery_time}</span>
                </div>
              </div>
            )
          })()}

          {/* Available Veggie Box Plans */}
          <div>
            <h2 className="text-sm font-bold text-gray-900 mb-3">Available Veggie Box Plans</h2>
            {milkPlans.length === 0 && (
              <div className="text-center py-8">
                <Milk className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                <p className="text-xs text-gray-400">No veggie box plans available yet</p>
              </div>
            )}
            <div className="space-y-3">
              {milkPlans.map((plan: any) => {
                const activeMatch = milkSubs.find((s: any) => Number(s.plan_id) === Number(plan.id) && s.status === 'active')
                return (
                <div key={plan.id} className={`bg-white rounded-2xl border-2 p-4 transition-all ${activeMatch ? 'border-emerald-400 bg-emerald-50/20' : 'border-gray-100 hover:border-rose-200'}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-gray-900 text-sm">{plan.name}</h3>
                        {activeMatch && (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full">SUBSCRIBED</span>
                        )}
                      </div>
                      {plan.description && <p className="text-xs text-gray-500 mt-0.5">{plan.description}</p>}
                    </div>
                    {plan.discount_percentage > 0 && (
                      <span className="px-2 py-0.5 bg-rose-100 text-brand-600 text-[10px] font-bold rounded-full">{plan.discount_percentage}% OFF</span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-xl font-extrabold text-brand-600">₹{plan.monthly_price}</span>
                    <span className="text-xs text-gray-400">/{plan.duration_months === 1 ? 'month' : plan.duration_months + ' months'}</span>
                    {plan.discount_percentage > 0 && (
                      <span className="text-xs text-gray-400 line-through">₹{(plan.base_price_per_day * 30 * (plan.duration_months || 1)).toFixed(0)}</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 text-[10px] text-gray-500">
                    <span>📦 {(plan.quantity_options || []).map((q: number) => q >= 1000 ? (q / 1000) + 'kg' : q + 'g').join(', ')}</span>
                    <span>🕐 {(plan.delivery_times || []).map((t: string) => t === 'morning' ? '6-8AM' : '5-7PM').join(', ')}</span>
                    <span>📅 {plan.duration_months}mo</span>
                  </div>
                  {activeMatch?.end_date && (
                    <p className="text-[11px] text-emerald-700 font-semibold mt-2">
                      Active until {new Date(activeMatch.end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  )}
                  <button onClick={() => { setSelectedMilkPlan(plan); setMilkForm(f => ({ ...f, quantity_ml: plan.quantity_options?.[0] || 500, frequency: plan.frequency_options?.[0] || 'daily', delivery_time: plan.delivery_times?.[0] || 'morning' })); setShowMilkForm(true) }}
                    className={`w-full mt-3 py-2.5 font-bold text-xs rounded-xl active:scale-[0.98] transition-all ${activeMatch ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-brand-500 text-white hover:bg-brand-600'}`}>
                    {activeMatch ? `Subscribed · Add Another — ₹${plan.monthly_price}/mo` : `Subscribe — ₹${plan.monthly_price}/mo`}
                  </button>
                </div>
                )
              })}
            </div>
          </div>

          {/* My Veggie Box Subscriptions */}
          {milkSubs.length > 0 && (
            <div>
              <h2 className="text-sm font-bold text-gray-900 mb-3 mt-6">My Subscriptions</h2>
              {milkSubs.map(sub => (
                <div key={sub.id} className={`p-4 rounded-2xl border-2 mb-3 ${sub.status === 'active' ? 'border-rose-200 bg-rose-50/30' : sub.status === 'pending' ? 'border-amber-200 bg-amber-50/30' : sub.status === 'paused' ? 'border-yellow-200 bg-yellow-50/30' : 'border-gray-100 bg-gray-50/30'}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{sub.plan_name || sub.product_name || 'Veggie Box'}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{sub.quantity_ml}g · {sub.frequency} · {sub.delivery_time}</p>
                      {sub.monthly_amount > 0 && <p className="text-xs text-brand-500 font-semibold mt-0.5">₹{sub.monthly_amount}/month</p>}
                      {sub.end_date && sub.status === 'active' && (
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          Expires {new Date(sub.end_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      )}
                    </div>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${sub.status === 'active' ? 'bg-rose-100 text-brand-600' : sub.status === 'pending' ? 'bg-amber-100 text-amber-700' : sub.status === 'paused' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-500'}`}>
                      {sub.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Pending payment for milk sub */}
                  {sub.status === 'pending' && sub.payment_status !== 'pending_verification' && (
                    <div className="mt-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                      <p className="text-xs text-amber-700 font-semibold mb-2">Pay & upload screenshot to activate</p>
                      {paySettings.upi_id && (
                        <p className="text-xs text-gray-600 mb-2">UPI: <span className="font-bold">{paySettings.upi_id}</span></p>
                      )}
                      <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" id={`milk-proof-${sub.id}`}
                        onChange={e => uploadMilkProof(e.target.files?.[0], sub.id)} />
                      <button onClick={() => document.getElementById(`milk-proof-${sub.id}`)?.click()}
                        disabled={uploadingMilkId === sub.id}
                        className="w-full py-2 bg-brand-500 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5">
                        {uploadingMilkId === sub.id ? 'Uploading...' : <><Upload className="w-3 h-3" /> Upload Payment Proof</>}
                      </button>
                    </div>
                  )}
                  {sub.status === 'pending' && sub.payment_status === 'pending_verification' && (
                    <p className="mt-2 text-xs text-blue-600 font-medium">✓ Proof submitted — awaiting admin approval</p>
                  )}

                  {sub.pause_from && sub.status === 'paused' && (
                    <p className="text-xs text-yellow-600 mt-2">Paused from {new Date(sub.pause_from).toLocaleDateString('en-IN')}{sub.pause_until ? ` until ${new Date(sub.pause_until).toLocaleDateString('en-IN')}` : ''}</p>
                  )}
                  <div className="flex gap-2 mt-3">
                    {sub.status === 'active' && (
                      <button onClick={() => handleMilkAction(sub.id, 'pause')} className="flex items-center gap-1 px-3 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-lg hover:bg-yellow-200">
                        <Pause className="w-3 h-3" /> Pause
                      </button>
                    )}
                    {sub.status === 'paused' && (
                      <button onClick={() => handleMilkAction(sub.id, 'resume')} className="flex items-center gap-1 px-3 py-1.5 bg-rose-100 text-brand-600 text-xs font-semibold rounded-lg hover:bg-green-200">
                        <Play className="w-3 h-3" /> Resume
                      </button>
                    )}
                    {(sub.status === 'active' || sub.status === 'paused' || sub.status === 'pending') && (
                      <button onClick={() => { if (confirm('Cancel this subscription?')) handleMilkAction(sub.id, 'cancel') }} className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-600 text-xs font-semibold rounded-lg hover:bg-red-100">
                        <X className="w-3 h-3" /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* New Veggie Box Subscription Form (from selected plan) */}
          {showMilkForm && selectedMilkPlan && (
            <div className="bg-white rounded-2xl border-2 border-rose-200 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm text-gray-900">Subscribe: {selectedMilkPlan.name}</h3>
                  <p className="text-xs text-brand-500 font-semibold">₹{selectedMilkPlan.monthly_price}/month{selectedMilkPlan.discount_percentage > 0 ? ` (${selectedMilkPlan.discount_percentage}% off)` : ''}</p>
                </div>
                <button onClick={() => { setShowMilkForm(false); setSelectedMilkPlan(null) }} className="text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
              </div>
              <form onSubmit={submitMilkSub} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Quantity</label>
                    <select value={milkForm.quantity_ml} onChange={e => setMilkForm(f => ({ ...f, quantity_ml: Number(e.target.value) }))}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500">
                      {(selectedMilkPlan.quantity_options || [500]).map((q: number) => (
                        <option key={q} value={q}>{q >= 1000 ? (q / 1000) + ' kg' : q + ' g'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Time</label>
                    <select value={milkForm.delivery_time} onChange={e => setMilkForm(f => ({ ...f, delivery_time: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500">
                      {(selectedMilkPlan.delivery_times || ['morning']).map((t: string) => (
                        <option key={t} value={t}>{t === 'morning' ? 'Morning (6-8 AM)' : 'Evening (5-7 PM)'}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Frequency</label>
                  <select value={milkForm.frequency} onChange={e => setMilkForm(f => ({ ...f, frequency: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500">
                    {(selectedMilkPlan.frequency_options || ['daily']).map((fr: string) => (
                      <option key={fr} value={fr}>{fr === 'daily' ? 'Daily' : fr === 'alternate' ? 'Alternate Days' : fr === 'weekdays' ? 'Weekdays Only' : fr === 'weekly' ? 'Weekly' : fr === 'biweekly' ? 'Bi-Weekly' : fr === 'sunday' ? 'Every Sunday' : 'Custom Days'}</option>
                    ))}
                  </select>
                </div>
                {milkForm.frequency === 'custom' && (
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Select Days</label>
                    <div className="flex flex-wrap gap-2">
                      {['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].map(day => (
                        <button key={day} type="button"
                          onClick={() => setMilkForm(f => ({ ...f, custom_days: f.custom_days.includes(day) ? f.custom_days.filter((d: string) => d !== day) : [...f.custom_days, day] }))}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize ${milkForm.custom_days.includes(day) ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Address (optional — or select saved address at checkout)</label>
                  <div className="relative">
                    <textarea value={milkForm.delivery_address} onChange={e => setMilkForm(f => ({ ...f, delivery_address: e.target.value }))}
                      className="w-full px-3 py-2.5 pr-10 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 resize-none" rows={2} placeholder="Optional: enter address or pick saved address on checkout" />
                    <button type="button" onClick={getLocation} disabled={locating}
                      className="absolute right-2 top-2 p-1.5 bg-rose-50 rounded-lg hover:bg-rose-100 transition-colors" title="Use current location">
                      <MapPin className={`w-4 h-4 text-brand-500 ${locating ? 'animate-pulse' : ''}`} />
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={submitting}
                  className="w-full py-3 bg-brand-500 text-white font-bold text-sm rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  {submitting ? 'Adding...' : `Add & Checkout — ₹${selectedMilkPlan.monthly_price}/month`}
                </button>
              </form>
            </div>
          )}
        </div>
      )}

      {/* Plan Checkout Modal */}
      {checkoutPlan && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={() => setCheckoutPlan(null)}>
          <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div>
                <p className="text-xs font-semibold text-brand-600 uppercase tracking-wider">Membership Checkout</p>
                <h3 className="text-lg font-bold text-navy-900">{checkoutPlan.plan.name} Plan</h3>
              </div>
              <button onClick={() => setCheckoutPlan(null)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Duration: {checkoutPlan.plan.duration_months} month{checkoutPlan.plan.duration_months > 1 ? 's' : ''}</p>
                  <p className="text-2xl font-black text-navy-900">
                    ₹{checkoutPlan.upgradePricing ? checkoutPlan.upgradePricing.amount_to_pay : checkoutPlan.plan.price}
                  </p>
                  {checkoutPlan.upgradePricing && (
                    <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                      Includes ₹{checkoutPlan.upgradePricing.credit} credit from {checkoutPlan.upgradePricing.current_plan}
                    </p>
                  )}
                </div>
                <Crown className="w-9 h-9 text-amber-500" />
              </div>

              <div className="space-y-2 text-sm text-gray-700">
                <p className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500 shrink-0" /> {checkoutPlan.plan.discount_percentage}% off all orders</p>
                {checkoutPlan.plan.free_delivery && <p className="flex items-center gap-2"><Truck className="w-4 h-4 text-emerald-500 shrink-0" /> Free delivery always</p>}
                {checkoutPlan.plan.priority_support && <p className="flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-500 shrink-0" /> Priority support</p>}
                {checkoutPlan.plan.early_access && <p className="flex items-center gap-2"><Star className="w-4 h-4 text-emerald-500 shrink-0" /> Early access to new products</p>}
              </div>

              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs text-blue-900 space-y-1">
                <p className="font-bold">How it works</p>
                <p>• Choose <strong>Cash on Delivery</strong> or <strong>UPI Payment</strong> on the checkout page.</p>
                <p>• Your {checkoutPlan.plan.discount_percentage}% member discount applies automatically once activated.</p>
                <p>• One-time payment for {checkoutPlan.plan.duration_months} month{checkoutPlan.plan.duration_months > 1 ? 's' : ''} — no auto-debit.</p>
              </div>

              <div className="flex gap-2 pt-1">
                <button onClick={() => setCheckoutPlan(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={confirmSubscribe} disabled={subscribingPlan}
                  className="flex-[2] py-3 rounded-xl bg-brand-500 text-white text-sm font-bold hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  {subscribingPlan ? 'Adding...' : 'Add & Checkout'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
