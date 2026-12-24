import { usePageMeta } from '../../hooks/usePageMeta'
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft, Truck, Calendar, ChevronRight, X, CheckCircle, Tag, Locate, MapPin, AlertTriangle } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'

// Step indicator
function StepBar({ step }: { step: number }) {
  const steps = ['Cart', 'Checkout', 'Done']
  return (
    <div className="flex items-center justify-center gap-2 py-3 px-4 bg-gray-50 border-b border-gray-100">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={`flex items-center gap-1.5 ${i < step ? 'text-brand-500' : i === step ? 'text-brand-600' : 'text-gray-300'}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 ${i < step ? 'bg-brand-500 border-brand-500 text-white' : i === step ? 'border-brand-500 text-brand-600' : 'border-gray-200 text-gray-300'}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className="text-xs font-medium hidden sm:block">{s}</span>
          </div>
          {i < steps.length - 1 && <div className={`w-8 h-0.5 ${i < step ? 'bg-brand-500' : 'bg-gray-200'}`} />}
        </div>
      ))}
    </div>
  )
}

export default function Cart() {
  usePageMeta('Your Cart | Chennai Daily Fresh', undefined, '/cart', true)
  const { items, updateQty, removeItem, subtotal, mrpTotal, savings, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0) // 0=cart, 1=checkout, 2=success

  // Delivery info
  const [deliveryInfo, setDeliveryInfo] = useState<any>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  // Promo code
  const [promoInput, setPromoInput] = useState('')
  const [promoResult, setPromoResult] = useState<any>(null)
  const [promoLoading, setPromoLoading] = useState(false)

  // Subscription discount
  const [subDiscount, setSubDiscount] = useState<any>(null)
  const [loyaltyInfo, setLoyaltyInfo] = useState<{ balance: number; value: string; rewards_enabled?: boolean; point_value?: number; min_redeem_points?: number } | null>(null)
  const [useRewards, setUseRewards] = useState(false)

  // Checkout form
  const [form, setForm] = useState({ name: '', phone: '', email: '', doorNo: '', address: '', city: '', state: '', notes: '', payment_method: 'cod' })
  const [errors, setErrors] = useState<any>({})
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<any>(null)
  const [razorpayKey, setRazorpayKey] = useState<string | null>(null)
  const [locatingAddr, setLocatingAddr] = useState(false)
  const [savedAddresses, setSavedAddresses] = useState<any[]>([])
  const [selectedAddrId, setSelectedAddrId] = useState<number | 'new'>('new')
  const [editingSavedAddr, setEditingSavedAddr] = useState(false)
  const [saveAddrEnabled, setSaveAddrEnabled] = useState(true)
  const [saveAddrLabel, setSaveAddrLabel] = useState<'Home' | 'Work' | 'Other'>('Home')
  const [deliveryMode, setDeliveryMode] = useState<'gps' | 'pincode'>('gps')
  const [deliveryPincode, setDeliveryPincode] = useState('')
  const [checkingPincode, setCheckingPincode] = useState(false)
  const [pincodeResult, setPincodeResult] = useState<any>(null)
  const [deliveryCoords, setDeliveryCoords] = useState<{ lat: number; lng: number } | null>(() => {
    try {
      const raw = localStorage.getItem('chennai_daily_fresh_location_data')
      const parsed = raw ? JSON.parse(raw) : null
      return parsed?.lat && parsed?.lng ? { lat: parsed.lat, lng: parsed.lng } : null
    } catch { return null }
  })
  const [rangeStatus, setRangeStatus] = useState<any>(() => {
    try {
      const raw = localStorage.getItem('chennai_daily_fresh_location_data')
      return raw ? JSON.parse(raw) : null
    } catch { return null }
  })

  useEffect(() => {
    const onLoc = (ev: any) => {
      setRangeStatus(ev.detail)
      if (ev.detail?.lat && ev.detail?.lng) setDeliveryCoords({ lat: ev.detail.lat, lng: ev.detail.lng })
      if (ev.detail?.in_range === false) setDeliveryMode('pincode')
    }
    window.addEventListener('vfm:location-updated', onLoc)
    return () => window.removeEventListener('vfm:location-updated', onLoc)
  }, [])

  const checkPincodeRange = async (pinRaw?: string, preserveAddress = false) => {
    const pin = (pinRaw ?? deliveryPincode).trim()
    if (!/^\d{6}$/.test(pin)) {
      setPincodeResult({ in_range: false, error: 'Enter a valid 6-digit pincode' })
      return
    }
    setCheckingPincode(true)
    try {
      const res = await fetch(`/api/delivery/check-pincode?pincode=${encodeURIComponent(pin)}`)
      const data = await res.json()
      if (!res.ok) {
        setPincodeResult({ in_range: false, error: data.error || 'Could not verify pincode' })
      } else {
        setPincodeResult(data)
        if (data.lat && data.lng) setDeliveryCoords({ lat: data.lat, lng: data.lng })
        if (!preserveAddress && data.in_range && data.area_label) {
          setForm(prev => ({
            ...prev,
            address: data.area_label,
            city: data.city || prev.city,
            state: data.state || prev.state,
          }))
        }
        setRangeStatus({
          name: `Pincode ${pin}`,
          lat: data.lat,
          lng: data.lng,
          in_range: data.in_range !== false,
          distance_km: data.distance_km,
          max_km: data.max_km,
          nearest_zone: data.nearest_zone,
          message: data.message,
        })
      }
    } catch {
      setPincodeResult({ in_range: false, error: 'Unable to check pincode right now' })
    } finally {
      setCheckingPincode(false)
    }
  }

  const detectAddressGps = () => {
    if (!navigator.geolocation) { alert('GPS location not supported by this browser'); return }
    setLocatingAddr(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6))
        const lng = Number(pos.coords.longitude.toFixed(6))
        try {
          const [nomRes, rangeRes] = await Promise.all([
            fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`).then(r => r.json()).catch(() => null),
            fetch(`/api/delivery/check-range?lat=${lat}&lng=${lng}`).then(r => r.json()).catch(() => ({ in_range: true })),
          ])
          const fullAddr = nomRes?.display_name || `${lat}, ${lng}`
          const detectedPin = nomRes?.address?.postcode ? String(nomRes.address.postcode).replace(/\D/g, '').slice(0, 6) : ''
          const detectedCity = nomRes?.address?.city || nomRes?.address?.town || nomRes?.address?.state_district || ''
          const detectedState = nomRes?.address?.state || ''
          setDeliveryCoords({ lat, lng })
          if (detectedPin) setDeliveryPincode(detectedPin)
          const shortName = nomRes?.address?.suburb || nomRes?.address?.city || nomRes?.address?.town || 'Current Location'
          const meta = {
            name: shortName,
            lat,
            lng,
            in_range: rangeRes.in_range !== false,
            distance_km: rangeRes.distance_km,
            max_km: rangeRes.max_km,
            nearest_zone: rangeRes.nearest_zone,
            message: rangeRes.message,
          }
          setRangeStatus(meta)
          if (meta.in_range) {
            setDeliveryMode('gps')
            setForm(prev => ({
              ...prev,
              address: fullAddr,
              city: detectedCity || prev.city,
              state: detectedState || prev.state,
            }))
          } else {
            setDeliveryMode('pincode')
            setPincodeResult(null)
          }
          localStorage.setItem('chennai_daily_fresh_location', shortName)
          localStorage.setItem('chennai_daily_fresh_location_data', JSON.stringify(meta))
          window.dispatchEvent(new CustomEvent('vfm:location-updated', { detail: meta }))
        } finally {
          setLocatingAddr(false)
        }
      },
      () => { setLocatingAddr(false); alert('Location access denied. Please enter your address manually.') },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  useEffect(() => {
    fetch('/api/payments/razorpay-key').then(r => r.json()).then(d => { if (d.key_id) setRazorpayKey(d.key_id) }).catch(() => {})
  }, [])

  const applySavedAddress = (addr: any) => {
    setSelectedAddrId(addr.id)
    setSaveAddrEnabled(false)
    setDeliveryMode('gps')
    const resolvedPhone = addr.recipient_phone || user?.phone || ''
    const isComplete = Boolean(resolvedPhone && addr.door_no && addr.full_address)
    setEditingSavedAddr(!isComplete)
    setForm(prev => ({
      ...prev,
      name: addr.recipient_name || prev.name || user?.first_name || user?.username || '',
      phone: resolvedPhone || prev.phone || '',
      email: prev.email || user?.email || '',
      doorNo: addr.door_no || '',
      address: addr.full_address || '',
      city: addr.city || '',
      state: addr.state || '',
    }))
    if (addr.pincode) {
      setDeliveryPincode(String(addr.pincode))
      checkPincodeRange(String(addr.pincode), true)
    }
    if (addr.lat && addr.lng) {
      setDeliveryCoords({ lat: Number(addr.lat), lng: Number(addr.lng) })
      fetch(`/api/delivery/check-range?lat=${addr.lat}&lng=${addr.lng}`)
        .then(r => r.json())
        .then(rangeRes => {
          setRangeStatus({
            name: addr.label || 'Saved Address',
            lat: Number(addr.lat),
            lng: Number(addr.lng),
            in_range: rangeRes.in_range !== false,
            distance_km: rangeRes.distance_km,
            max_km: rangeRes.max_km,
            nearest_zone: rangeRes.nearest_zone,
            message: rangeRes.message,
          })
        })
        .catch(() => {})
    }
  }

  useEffect(() => {
    if (!user) return
    fetch('/api/accounts/addresses', { credentials: 'include' })
      .then(r => r.json())
      .then(d => {
        const list = Array.isArray(d.results) ? d.results : []
        setSavedAddresses(list)
        if (list.length > 0) {
          const def = list.find((a: any) => a.is_default) || list[0]
          applySavedAddress(def)
        }
      })
      .catch(() => {})
    fetch('/api/loyalty/balance', { credentials: 'include' })
      .then(r => r.json())
      .then(d => {
        if (d && typeof d.balance === 'number') setLoyaltyInfo(d)
      })
      .catch(() => {})
  }, [user])

  const deliveryFee = (promoResult?.free_delivery || subDiscount?.free_delivery) ? 0 : (subtotal >= 500 ? 0 : 40)
  const promoDiscount = promoResult?.discount || 0
  const subscriptionDiscount = subDiscount?.discount_percentage ? Math.round(subtotal * subDiscount.discount_percentage / 100 * 100) / 100 : 0
  const preLoyaltyTotal = Math.max(subtotal - promoDiscount - subscriptionDiscount + deliveryFee, 0)
  const pointValue = Number(loyaltyInfo?.point_value ?? 0.10)
  const minRedeemPts = Number(loyaltyInfo?.min_redeem_points ?? 10)
  const maxPointsForOrder = Math.floor(preLoyaltyTotal / pointValue)
  const redeemablePoints = loyaltyInfo?.rewards_enabled !== false && (loyaltyInfo?.balance || 0) >= minRedeemPts
    ? Math.min(loyaltyInfo!.balance, maxPointsForOrder)
    : 0
  const pointsToUse = useRewards && redeemablePoints >= minRedeemPts ? redeemablePoints : 0
  const loyaltyDiscount = parseFloat((pointsToUse * pointValue).toFixed(2))
  const total = Math.max(preLoyaltyTotal - loyaltyDiscount, 0)

  useEffect(() => {
    fetch('/api/delivery/next-dates')
      .then(r => r.json())
      .then(data => {
        if (data && data.dates) {
          setDeliveryInfo(data)
          const first = data.dates.find((d: any) => d.available)
          if (first) setSelectedDate(first.date)
        } else {
          // Fallback: build 14 days with Tue+Fri as delivery days
          buildFallbackDates()
        }
      })
      .catch(() => buildFallbackDates())
  }, [])

  function buildFallbackDates() {
    const dates: any[] = []
    for (let i = 0; i < 14; i++) {
      const d = new Date()
      d.setDate(d.getDate() + i)
      const dow = d.getDay()
      const dateStr = d.toISOString().split('T')[0]
      const available = (dow === 2 || dow === 5) // Tue or Fri
      dates.push({
        date: dateStr,
        dayName: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dow],
        dateNum: d.getDate(),
        available,
        isToday: i === 0,
        isTomorrow: i === 1,
        isHoliday: false,
      })
    }
    const fallback = { dates, nextAvailable: dates.find(d => d.available), settings: { delivery_time_start: '06:00', delivery_time_end: '09:00' } }
    setDeliveryInfo(fallback)
    const first = dates.find(d => d.available)
    if (first) setSelectedDate(first.date)
  }

  useEffect(() => {
    if (user) {
      fetch('/api/subscriptions/checkout-discount', { credentials: 'include' })
        .then(r => r.json())
        .then(data => { if (Number(data.discount_percentage) > 0) setSubDiscount({ ...data, discount_percentage: Number(data.discount_percentage) }) })
        .catch(() => {})
    }
  }, [user])

  useEffect(() => {
    if (user) setForm(f => ({
      ...f,
      name: user.first_name || user.username || '',
      phone: user.phone || '',
      email: user.email || ''
    }))
  }, [user])

  const applyPromo = async () => {
    if (!promoInput.trim()) return
    if (!user) {
      setPromoResult({ valid: false, error: 'Please login to apply promo codes' })
      return
    }
    setPromoLoading(true)
    setPromoResult(null)
    try {
      const res = await fetch('/api/orders/validate-promo', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoInput.trim().toUpperCase(), order_total: subtotal })
      })
      const data = await res.json()
      if (!res.ok) setPromoResult({ valid: false, error: data.error || 'Invalid promo code' })
      else setPromoResult(data)
    } catch { setPromoResult({ valid: false, error: 'Failed to validate. Please try again.' }) }
    setPromoLoading(false)
  }

  const removePromo = () => { setPromoResult(null); setPromoInput('') }

  const goCheckout = () => {
    if (!user) { navigate('/login'); return }
    setStep(1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePlaceOrder = () => {
    if (!validate()) return
    placeOrder()
  }

  const validate = () => {
    const e: any = {}
    if (!form.name.trim()) e.name = 'Recipient name is required'
    if (!form.phone.trim()) e.phone = 'Recipient phone is required'
    if (!form.doorNo.trim()) e.doorNo = 'Enter Door / Flat No. & Landmark'
    if (!form.address.trim()) e.address = 'Required'
    if ((selectedAddrId === 'new' || editingSavedAddr) && !form.city.trim()) e.city = 'City is required'
    if ((selectedAddrId === 'new' || editingSavedAddr) && !form.state.trim()) e.state = 'State is required'
    if (deliveryMode === 'pincode' && !/^\d{6}$/.test(deliveryPincode.trim())) {
      e.pincode = 'Enter a valid 6-digit delivery pincode'
    }
    if (!selectedDate) e.date = 'Select a delivery date'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  // Cancels an order whose online payment never happened (restores stock; the cart is kept so the customer can retry)
  const cancelUnpaidOrder = (orderId: any, reason: string) =>
    fetch(`/api/orders//cancel`, { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason }) }).catch(() => {})

  const placeOrder = async () => {
    if (deliveryMode === 'pincode') {
      if (!pincodeResult || pincodeResult.in_range === false) {
        alert(pincodeResult?.message || pincodeResult?.error || 'Please check a 6-digit pincode within our delivery area first.')
        return
      }
    } else if (rangeStatus && rangeStatus.in_range === false) {
      setDeliveryMode('pincode')
      alert(`You are far away (${rangeStatus.distance_km || ''} km). Please enter the delivery area's 6-digit pincode.`)
      return
    }
    const combinedAddress = [
      form.doorNo.trim(),
      form.address.trim(),
      form.city.trim(),
      form.state.trim(),
      deliveryPincode.trim() ? `Pincode: ${deliveryPincode.trim()}` : '',
    ].filter(Boolean).join(', ')
    const mapNote = deliveryCoords ? `Map: https://maps.google.com/?q=${deliveryCoords.lat},${deliveryCoords.lng}` : ''
    setPlacing(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i: any) => ({ product_id: i.id > 0 ? i.id : null, package_id: i.package_id || null, selected_product_ids: i.selected_product_ids || null, subscription_plan_id: i.subscription_plan_id || null, milk_plan_id: i.milk_plan_id || null, milk_config: i.milk_config || null, name: i.name, qty: i.qty, price: i.price, sku_id: null })),
          total_amount: total.toFixed(2),
          subtotal: subtotal.toFixed(2),
          promo_code: promoResult?.valid ? promoInput.toUpperCase() : '',
          promo_discount: promoDiscount.toFixed(2),
          subscription_discount: subscriptionDiscount.toFixed(2),
          loyalty_points_used: pointsToUse,
          payment_method: form.payment_method,
          shipping_address: combinedAddress,
          customer_name: form.name,
          customer_phone: form.phone,
          customer_email: form.email,
          notes: [selectedDate ? `Delivery: ${selectedDate}` : '', mapNote, form.notes].filter(Boolean).join(' | ')
        })
      })
      const data = await res.json()
      if (data.ok || data.order_id) {
        if (saveAddrEnabled && selectedAddrId === 'new') {
          fetch('/api/accounts/addresses', {
            method: 'POST',
            credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              label: saveAddrLabel,
              full_address: form.address.trim(),
              door_no: form.doorNo.trim(),
              city: form.city.trim(),
              state: form.state.trim(),
              pincode: deliveryPincode.trim(),
              lat: deliveryCoords?.lat ?? null,
              lng: deliveryCoords?.lng ?? null,
              recipient_name: form.name.trim(),
              recipient_phone: form.phone.trim(),
              is_default: savedAddresses.length === 0,
            }),
          }).catch(() => {})
        } else if (selectedAddrId !== 'new') {
          const currentAddr = savedAddresses.find((a: any) => a.id === selectedAddrId)
          if (currentAddr) {
            fetch(`/api/accounts/addresses/${selectedAddrId}`, {
              method: 'PUT',
              credentials: 'include',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                label: currentAddr.label || 'Home',
                full_address: form.address.trim(),
                door_no: form.doorNo.trim(),
                city: form.city.trim() || currentAddr.city || '',
                state: form.state.trim() || currentAddr.state || '',
                pincode: deliveryPincode.trim() || currentAddr.pincode || '',
                lat: deliveryCoords?.lat ?? currentAddr.lat ?? null,
                lng: deliveryCoords?.lng ?? currentAddr.lng ?? null,
                recipient_name: form.name.trim(),
                recipient_phone: form.phone.trim(),
                is_default: Boolean(currentAddr.is_default),
              }),
            }).catch(() => {})
          }
        }
        // Razorpay — open payment dialog
        if (form.payment_method === 'razorpay' && razorpayKey && data.order_id) {
          const rzpRes = await fetch('/api/payments/create-razorpay-order', {
            method: 'POST', credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ order_id: data.order_id, amount: total.toFixed(2) })
          }).then(r => r.json())

          if (rzpRes.ok && (window as any).Razorpay) {
            const rzp = new (window as any).Razorpay({
              key: razorpayKey,
              amount: rzpRes.amount,
              currency: 'INR',
              order_id: rzpRes.razorpay_order_id,
              name: 'Chennai Daily Fresh',
              description: `Order #${data.order_number}`,
              prefill: { name: form.name, contact: form.phone, email: form.email },
              theme: { color: '#d41955' },
              handler: async (response: any) => {
                const verify = await fetch('/api/payments/verify-razorpay', {
                  method: 'POST', credentials: 'include',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ ...response, order_id: data.order_id })
                }).then(r => r.json()).catch(() => ({ ok: false }))
                if (verify.ok) {
                  setOrder({ ...data, total: total.toFixed(2) })
                  clearCart(); setStep(2); window.scrollTo(0, 0)
                } else { alert(verify.error || 'Payment verification failed'); setPlacing(false) }
              },
              modal: { ondismiss: () => { cancelUnpaidOrder(data.order_id, 'Payment window closed'); setPlacing(false) } }
            })
            rzp.open()
            return
          } else {
            // Online payment could not start: cancel the unpaid order and keep the cart
            await cancelUnpaidOrder(data.order_id, 'Online payment could not start')
            alert('Online payment is not available right now. Your order was not placed. Please choose another payment method.')
            setPlacing(false)
            return
          }
        }
        setOrder({ ...data, order_number: data.order_number, total: total.toFixed(2) })
        clearCart()
        setStep(2)
        window.scrollTo(0, 0)
      } else {
        alert(data.error || 'Order failed')
      }
    } catch (e: any) { alert('Error: ' + e.message) }
    setPlacing(false)
  }

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }))

  // ─── SUCCESS ─────────────────────────────────────────────────────────────────
  if (step === 2 && order) {
    return (
      <div className="max-w-lg mx-auto bg-white min-h-screen flex flex-col items-center justify-center px-6 py-12 text-center">
        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mb-5">
          <CheckCircle className="w-10 h-10 text-brand-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Order Placed!</h1>
        <p className="text-gray-500 mt-2 text-sm">Your order has been confirmed</p>

        <div className="mt-5 w-full bg-rose-50 border border-rose-200 rounded-2xl p-5 text-left space-y-2.5">
          <div className="flex justify-between text-sm"><span className="text-gray-500">Order Number</span><span className="font-bold text-brand-600">{order.order_number}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Total</span><span className="font-bold">₹{order.total}</span></div>
          <div className="flex justify-between text-sm"><span className="text-gray-500">Payment</span><span className="font-medium capitalize">{form.payment_method === 'cod' ? 'Cash on Delivery' : form.payment_method.toUpperCase()}</span></div>
          {selectedDate && <div className="flex justify-between text-sm"><span className="text-gray-500">Delivery</span><span className="font-medium">{new Date(selectedDate + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span></div>}
        </div>

        {(form.payment_method === 'upi') && (
          <div className="mt-4 w-full p-4 bg-amber-50 border border-amber-200 rounded-2xl text-left text-xs text-amber-800">
            <p className="font-bold mb-1">Payment Required</p>
            <p>Please make the UPI payment and upload proof from My Orders page to confirm your order.</p>
          </div>
        )}

        <div className="mt-5 w-full space-y-2">
          <Link to="/orders" className="block w-full py-3 bg-brand-500 text-white font-bold rounded-xl text-center hover:bg-brand-600">
            View My Orders
          </Link>
          <Link to="/" className="block w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl text-center hover:bg-gray-200">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg lg:max-w-6xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-14 flex items-center gap-3">
        <button onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="font-bold text-sm text-gray-900">
          {step === 0 ? `My Cart (${items.reduce((s: number, i: any) => s + i.qty, 0)} items)` : 'Checkout'}
        </h1>
      </div>

      {items.length > 0 && <StepBar step={step} />}

      {/* ─── Empty ───────────────────────────────────────────────────────────── */}
      {items.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 px-4">
          <ShoppingBag className="w-16 h-16 text-gray-200 mb-4" />
          <h2 className="font-bold text-lg text-gray-900">Your cart is empty</h2>
          <p className="text-sm text-gray-500 mt-1">Add some products to get started</p>
          <Link to="/" className="mt-5 px-6 py-3 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600">
            Browse Products
          </Link>
        </div>
      )}

      {/* ─── STEP 0: CART ────────────────────────────────────────────────────── */}
      {step === 0 && items.length > 0 && (
        <div className="p-4 pb-44 lg:pb-8">
          <div className="lg:flex lg:gap-6">
            {/* Cart Items - Left Column */}
            <div className="flex-1 space-y-4">
              {/* Delivery strip */}
              <div className="flex items-center justify-between p-3 bg-rose-50 rounded-xl border border-rose-100">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-brand-500" />
                  <p className="text-xs text-brand-700 font-medium">
                    {subtotal >= 500 ? 'Free delivery on this order!' : `Add ₹${(500 - subtotal).toFixed(0)} more for free delivery`}
                  </p>
                </div>
                {items.length > 0 && <button onClick={clearCart} className="text-[10px] text-red-500 font-medium">Clear All</button>}
              </div>

              {/* Items */}
              <div className="space-y-3">
                {items.map((item: any) => (
                  <div key={item.id} className="flex gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <img src={item.image || 'https://via.placeholder.com/80x80/f3f4f6/9ca3af?text=🌿'} alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover bg-gray-50 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-brand-600">{item.name}</h3>
                      <p className="text-[10px] text-gray-400">{item.unit} • ₹{item.price} each</p>
                      <p className="text-base font-bold text-gray-900 mt-1">₹{(item.price * item.qty).toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="flex items-center bg-rose-50 border border-rose-200 rounded-xl overflow-hidden">
                        <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-3 py-2 text-brand-600 active:bg-rose-100">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-sm font-bold text-gray-900">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-3 py-2 text-brand-600 active:bg-rose-100">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Sidebar - Right Column (Desktop) */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-20 space-y-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="font-bold text-sm text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal ({items.reduce((s: number, i: any) => s + i.qty, 0)} items)</span>
                      <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                    </div>
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-brand-500">
                        <span>Promo discount</span>
                        <span className="font-semibold">-₹{promoDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    {subscriptionDiscount > 0 && (
                      <div className="flex justify-between text-brand-500">
                        <span>Member discount</span>
                        <span className="font-semibold">-₹{subscriptionDiscount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery</span>
                      <span className={`font-semibold ${deliveryFee === 0 ? 'text-brand-500' : ''}`}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                    </div>
                    {savings > 0 && (
                      <div className="flex justify-between text-brand-500">
                        <span>You save (MRP)</span>
                        <span className="font-semibold">₹{savings.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="text-xl font-bold text-brand-600">₹{total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button onClick={goCheckout}
                    className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 text-sm">
                    <ShoppingBag className="w-4 h-4" /> Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Summary (shown below items) */}
          <div className="lg:hidden mt-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">{items.reduce((s: number, i: any) => s + i.qty, 0)} items</span>
                <span className="text-lg font-bold text-brand-600">₹{subtotal.toFixed(2)}</span>
              </div>
              {savings > 0 && <p className="text-xs text-brand-500">You save ₹{savings.toFixed(2)} on this order</p>}
            </div>
          </div>
        </div>
      )}

      {/* ─── STEP 1: CHECKOUT ────────────────────────────────────────────────── */}
      {step === 1 && items.length > 0 && (
        <div className="p-4 pb-44 lg:pb-8 lg:flex lg:gap-6">
          {/* Left: Delivery Details & Payment */}
          <div className="flex-1 space-y-5">
          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
              <h3 className="font-bold text-sm text-gray-900">Order Summary</h3>
            </div>
            <div className="divide-y divide-gray-50">
              {items.map((item: any) => (
                <div key={item.id} className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-sm text-gray-700">{item.name} ({item.unit}) × {item.qty}</span>
                  <span className="text-sm font-semibold">₹{(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 bg-rose-50 border-t border-rose-100 flex justify-between">
              <span className="text-sm font-bold text-gray-900">Subtotal ({items.reduce((s: number, i: any) => s + i.qty, 0)} items)</span>
              <span className="text-sm font-bold text-brand-600">₹{subtotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Subscription Discount Banner */}
          {subDiscount && (
            <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl border border-rose-200 p-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">👑</span>
                <div>
                  <p className="text-sm font-bold text-brand-700">{subDiscount.plan_name} Member</p>
                  <p className="text-xs text-brand-500">
                    {subDiscount.discount_percentage}% off applied
                    {subDiscount.free_delivery ? ' + Free delivery' : ''}
                    {' '}— saving ₹{subscriptionDiscount.toFixed(0)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Promo Code */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <Tag className="w-4 h-4 text-brand-500" />
              <span className="text-sm font-semibold text-gray-900">Have a promo code?</span>
            </div>
            {promoResult?.valid ? (
              <div className="flex items-center justify-between p-3 bg-rose-50 border border-rose-200 rounded-xl">
                <div>
                  <p className="text-sm font-bold text-brand-600">{promoInput.toUpperCase()} applied!</p>
                  <p className="text-xs text-brand-500">{promoResult.message}</p>
                </div>
                <button onClick={removePromo} className="text-green-400 hover:text-red-500"><X className="w-4 h-4" /></button>
              </div>
            ) : (
              <>
                <div className="flex gap-2">
                  <input value={promoInput} onChange={e => setPromoInput(e.target.value.toUpperCase())}
                    onKeyDown={e => e.key === 'Enter' && applyPromo()}
                    placeholder="ENTER PROMO CODE"
                    className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-mono uppercase focus:ring-2 focus:ring-brand-500 outline-none" />
                  <button onClick={applyPromo} disabled={promoLoading || !promoInput.trim()}
                    className="px-4 py-2.5 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50">
                    {promoLoading ? '...' : 'Apply'}
                  </button>
                </div>
            {promoResult?.error && <p className="text-xs text-red-500 mt-1">{promoResult.error}</p>}
              </>
            )}
          </div>

          {/* Loyalty Rewards */}
          {loyaltyInfo && loyaltyInfo.rewards_enabled !== false && (
            <div className="bg-white rounded-2xl border border-amber-200/80 shadow-sm p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5 flex-wrap">
                    <span>🎁</span>
                    <span>Loyalty Rewards</span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      {loyaltyInfo.balance} pts (₹{loyaltyInfo.value})
                    </span>
                  </p>
                  {redeemablePoints >= minRedeemPts ? (
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {useRewards
                        ? `Using ${pointsToUse} pts for ₹${loyaltyDiscount.toFixed(2)} off this order`
                        : `Redeem ${redeemablePoints} pts to save ₹${(redeemablePoints * pointValue).toFixed(2)}`}
                    </p>
                  ) : (
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {loyaltyInfo.balance === 0
                        ? `Earn 1 pt per ₹100 on delivered orders (min ${minRedeemPts} pts to redeem).`
                        : `Earn ${Math.max(minRedeemPts - loyaltyInfo.balance, 0)} more points (min ${minRedeemPts} pts) to redeem at checkout.`}
                    </p>
                  )}
                </div>
                {redeemablePoints >= minRedeemPts && (
                  <button
                    type="button"
                    onClick={() => setUseRewards(v => !v)}
                    className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      useRewards
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : 'bg-brand-500 text-white hover:bg-brand-600'
                    }`}
                  >
                    {useRewards ? 'Applied ✓' : `Use ₹${(redeemablePoints * pointValue).toFixed(2)}`}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Payment Method</h3>
            <div className="space-y-2">
              {[
                { value: 'cod', label: 'Cash on Delivery', sub: 'Pay when you receive' },
                { value: 'upi', label: 'UPI Payment', sub: 'GPay, PhonePe, Paytm' },
                ...(razorpayKey ? [{ value: 'razorpay', label: 'Card / NetBanking', sub: 'Visa, Mastercard, UPI via Razorpay' }] : []),
              ].map(opt => (
                <label key={opt.value} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${form.payment_method === opt.value ? 'border-brand-500 bg-rose-50' : 'border-gray-100'}`}>
                  <input type="radio" name="payment" value={opt.value} checked={form.payment_method === opt.value} onChange={() => f('payment_method', opt.value)} className="text-brand-500" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{opt.label}</p>
                    <p className="text-[10px] text-gray-500">{opt.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Delivery Details */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
            <h3 className="text-sm font-bold text-gray-900">Delivery Details</h3>

            {/* Saved Addresses Quick Picker */}
            {savedAddresses.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-gray-700">Saved Addresses</label>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAddrId('new')
                      setEditingSavedAddr(true)
                      setSaveAddrEnabled(true)
                      setForm(prev => ({ ...prev, doorNo: '', address: '', city: '', state: '' }))
                    }}
                    className={`text-xs font-bold ${selectedAddrId === 'new' ? 'text-brand-600 underline' : 'text-gray-500 hover:text-brand-600'}`}
                  >
                    + Add New Address
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {savedAddresses.map((addr: any) => {
                    const active = selectedAddrId === addr.id
                    const icon = addr.label === 'Work' ? '💼' : addr.label === 'Other' ? '📍' : '🏠'
                    return (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => applySavedAddress(addr)}
                        className={`text-left p-2.5 rounded-xl border transition-all ${
                          active ? 'border-brand-500 bg-rose-50 ring-1 ring-brand-300' : 'border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-gray-900">{icon} {addr.label || 'Home'}</span>
                            {addr.is_default && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">Default</span>}
                          </div>
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={e => {
                              e.stopPropagation()
                              applySavedAddress(addr)
                              setEditingSavedAddr(true)
                            }}
                            onKeyDown={e => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                e.stopPropagation()
                                applySavedAddress(addr)
                                setEditingSavedAddr(true)
                              }
                            }}
                            className="text-[11px] font-bold text-brand-600 hover:underline px-1.5 py-0.5 rounded bg-white/80"
                          >
                            Edit
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-600 line-clamp-1 mt-0.5">
                          {[addr.door_no, addr.full_address].filter(Boolean).join(', ')}
                        </p>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Delivery Date */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-2">
                Delivery Date {selectedDate && <span className="text-brand-500 font-normal">— {new Date(selectedDate + 'T00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</span>}
              </label>
              {(!deliveryInfo || !deliveryInfo.dates?.length) ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-700">
                  Loading delivery dates...
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  {deliveryInfo.dates.map((d: any, i: number) => (
                    <button key={i} type="button"
                      disabled={!d.available}
                      onClick={() => d.available && setSelectedDate(d.date)}
                      className={`flex-shrink-0 flex flex-col items-center px-3 py-2.5 rounded-xl transition-all min-w-[52px]
                        ${!d.available
                          ? 'bg-gray-50 text-gray-300 cursor-not-allowed opacity-40'
                          : selectedDate === d.date
                            ? 'bg-brand-500 text-white shadow-md ring-2 ring-green-400'
                            : 'bg-gray-50 text-gray-600 hover:bg-rose-50 hover:text-brand-600 border border-gray-200 hover:border-rose-300'
                        }`}>
                      <span className="text-[9px] font-medium">{d.isToday ? 'Today' : d.isTomorrow ? 'Tmrw' : d.dayName}</span>
                      <span className="text-lg font-bold">{d.dateNum}</span>
                      <span className={`text-[8px] font-medium ${d.available ? (selectedDate === d.date ? 'text-rose-200' : 'text-brand-500') : 'text-gray-300'}`}>
                        {d.available ? 'Delivery' : d.isHoliday ? 'Holiday' : 'Closed'}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {errors.date && !selectedDate && <p className="text-xs text-red-500 mt-1">⚠️ {errors.date}</p>}
            </div>

            {selectedAddrId !== 'new' && !editingSavedAddr ? (
              <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs text-gray-800 space-y-0.5">
                    <p className="font-bold text-gray-900">
                      Delivering to {form.name} {form.phone ? `· ${form.phone}` : ''}
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      {[form.doorNo, form.address, form.city, form.state, deliveryPincode].filter(Boolean).join(', ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingSavedAddr(true)}
                    className="text-xs font-bold text-brand-600 hover:text-brand-700 underline flex-shrink-0"
                  >
                    Edit
                  </button>
                </div>
                {rangeStatus && rangeStatus.in_range !== false && (
                  <p className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    {rangeStatus.message || `${rangeStatus.name} — within delivery zone`}
                  </p>
                )}
                {rangeStatus && rangeStatus.in_range === false && (
                  <p className="text-[11px] font-semibold text-amber-800 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                    Outside delivery zone ({rangeStatus.distance_km ?? '—'} km away). Tap Edit to change address or pincode.
                  </p>
                )}
              </div>
            ) : (
            <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {deliveryMode === 'pincode' ? 'Recipient Name*' : 'Customer / Recipient Name*'}
              </label>
              <input value={form.name} onChange={e => f('name', e.target.value)}
                placeholder="Name of person receiving the order"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 ${errors.name ? 'border-red-300' : 'border-gray-200'}`} />
              {errors.name && <p className="text-xs text-red-500 mt-0.5">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                {deliveryMode === 'pincode' ? 'Recipient Phone*' : 'Customer / Recipient Phone*'}
              </label>
              <input value={form.phone} onChange={e => f('phone', e.target.value)} type="tel"
                placeholder="10-digit mobile number for delivery agent"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 ${errors.phone ? 'border-red-300' : 'border-gray-200'}`} />
              {errors.phone && <p className="text-xs text-red-500 mt-0.5">{errors.phone}</p>}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Customer email</label>
              <input value={form.email} onChange={e => f('email', e.target.value)} type="email"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500" />
            </div>

            {/* Delivery Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeliveryMode('gps')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  deliveryMode === 'gps' ? 'border-brand-500 bg-rose-50 text-brand-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Locate className="w-3.5 h-3.5" />
                My Current GPS
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode('pincode')}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                  deliveryMode === 'pincode' ? 'border-brand-500 bg-rose-50 text-brand-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                Someone Else / Pincode
              </button>
            </div>

            {rangeStatus && rangeStatus.in_range !== false && deliveryMode === 'gps' && (
              <div className="px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 bg-emerald-50 border-emerald-200 text-emerald-800">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  {rangeStatus.message || `${rangeStatus.name} — within delivery zone`}
                </span>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setDeliveryMode('pincode')}
                    className="underline font-bold"
                  >
                    Wrong area? Enter Pincode
                  </button>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new Event('vfm:open-location-modal'))}
                    className="underline font-bold"
                  >
                    Change
                  </button>
                </div>
              </div>
            )}

            {rangeStatus && rangeStatus.in_range === false && (
              <div className="px-3 py-2.5 rounded-xl border bg-amber-50 border-amber-200 text-amber-900 text-xs space-y-1">
                <div className="flex items-start gap-2 font-semibold">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>
                    You are far away ({rangeStatus.distance_km ?? '—'} km from {rangeStatus.nearest_zone || 'our shop'}). We deliver surrounding {rangeStatus.nearest_zone || 'our shop'} ({rangeStatus.max_km || 10} km radius) — please enter that area&apos;s pincode below to deliver there.
                  </span>
                </div>
              </div>
            )}

            {deliveryMode === 'pincode' && (
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-2">
                <label className="block text-xs font-semibold text-gray-700">Delivery Area Pincode (6 digits)*</label>
                <div className="flex gap-2">
                  <input
                    value={deliveryPincode}
                    onChange={e => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 6)
                      setDeliveryPincode(val)
                      if (val.length === 6) checkPincodeRange(val)
                      else setPincodeResult(null)
                    }}
                    placeholder="e.g. 600015"
                    maxLength={6}
                    className={`flex-1 px-3 py-2 border rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-brand-500 bg-white ${errors.pincode ? 'border-red-300' : 'border-gray-200'}`}
                  />
                  <button
                    type="button"
                    onClick={() => checkPincodeRange()}
                    disabled={checkingPincode || deliveryPincode.length !== 6}
                    className="px-3.5 py-2 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50"
                  >
                    {checkingPincode ? 'Checking...' : 'Check'}
                  </button>
                </div>
                {errors.pincode && <p className="text-xs text-red-500">{errors.pincode}</p>}
                {pincodeResult && (
                  <p className={`text-xs font-medium flex items-center gap-1.5 ${pincodeResult.in_range ? 'text-emerald-700' : 'text-red-600'}`}>
                    {pincodeResult.in_range ? <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" /> : <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />}
                    {pincodeResult.message || pincodeResult.error}
                  </p>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Door / Flat No. & Landmark*</label>
              <input value={form.doorNo} onChange={e => f('doorNo', e.target.value)}
                placeholder="e.g. Flat 2B, Sri Sai Apartments, Near Temple"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 ${errors.doorNo ? 'border-red-300' : 'border-gray-200'}`} />
              {errors.doorNo && <p className="text-xs text-red-500 mt-0.5">{errors.doorNo}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-700">Street / Area Address*</label>
                <button
                  type="button"
                  onClick={detectAddressGps}
                  disabled={locatingAddr}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 disabled:opacity-50"
                >
                  <Locate className="w-3.5 h-3.5" />
                  {locatingAddr ? 'Detecting GPS...' : 'Use Current GPS Location'}
                </button>
              </div>
              <textarea value={form.address} onChange={e => f('address', e.target.value)} rows={3}
                placeholder="Type your street, colony, area, city — or tap Use Current GPS Location above"
                className={`w-full px-3 py-2.5 border rounded-xl text-sm bg-white outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 resize-none ${errors.address ? 'border-red-400' : 'border-gray-300'}`} />
              {errors.address && <p className="text-xs text-red-500 mt-0.5">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">City*</label>
                <input value={form.city} onChange={e => f('city', e.target.value)}
                  placeholder="e.g. Chennai"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 ${errors.city ? 'border-red-300' : 'border-gray-200'}`} />
                {errors.city && <p className="text-xs text-red-500 mt-0.5">{errors.city}</p>}
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">State*</label>
                <input value={form.state} onChange={e => f('state', e.target.value)}
                  placeholder="e.g. Tamil Nadu"
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500 ${errors.state ? 'border-red-300' : 'border-gray-200'}`} />
                {errors.state && <p className="text-xs text-red-500 mt-0.5">{errors.state}</p>}
              </div>
            </div>

            {/* Save Address As (Home / Work / Other) */}
            {selectedAddrId === 'new' && (
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveAddrEnabled}
                    onChange={e => setSaveAddrEnabled(e.target.checked)}
                    className="rounded text-brand-500"
                  />
                  Save this address for next time
                </label>
                {saveAddrEnabled && (
                  <div className="flex gap-2">
                    {(['Home', 'Work', 'Other'] as const).map(lbl => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setSaveAddrLabel(lbl)}
                        className={`flex-1 py-1.5 px-2.5 rounded-lg text-xs font-bold border transition-all ${
                          saveAddrLabel === lbl
                            ? 'border-brand-500 bg-rose-50 text-brand-700'
                            : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {lbl === 'Home' ? '🏠 Home' : lbl === 'Work' ? '💼 Work' : '📍 Other'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
            {selectedAddrId !== 'new' && editingSavedAddr && (
              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingSavedAddr(false)}
                  className="px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    const currentAddr = savedAddresses.find((a: any) => a.id === selectedAddrId)
                    if (!currentAddr) return
                    const res = await fetch(`/api/accounts/addresses/${selectedAddrId}`, {
                      method: 'PUT',
                      credentials: 'include',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        label: currentAddr.label || 'Home',
                        full_address: form.address.trim(),
                        door_no: form.doorNo.trim(),
                        city: form.city.trim() || currentAddr.city || '',
                        state: form.state.trim() || currentAddr.state || '',
                        pincode: deliveryPincode.trim() || currentAddr.pincode || '',
                        lat: deliveryCoords?.lat ?? currentAddr.lat ?? null,
                        lng: deliveryCoords?.lng ?? currentAddr.lng ?? null,
                        recipient_name: form.name.trim(),
                        recipient_phone: form.phone.trim(),
                        is_default: Boolean(currentAddr.is_default),
                      }),
                    })
                    if (res.ok) {
                      const updated = await res.json()
                      setSavedAddresses(prev => prev.map((a: any) => a.id === selectedAddrId ? updated : a))
                      if (updated.recipient_phone && updated.door_no && updated.full_address) {
                        setEditingSavedAddr(false)
                      }
                    }
                  }}
                  className="px-3.5 py-1.5 bg-brand-500 text-white text-xs font-bold rounded-lg hover:bg-brand-600"
                >
                  Save Address Changes
                </button>
              </div>
            )}
            </>
            )}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Add a note for your order (optional)</label>
              <input value={form.notes} onChange={e => f('notes', e.target.value)} placeholder="Special instructions..."
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-brand-500" />
            </div>
          </div>
          </div>

          {/* Right: Order Total Sidebar (Desktop) */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-20 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <h3 className="font-bold text-sm text-gray-900 mb-4">Price Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-brand-500">
                      <span>Promo discount</span><span>-₹{promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  {subscriptionDiscount > 0 && (
                    <div className="flex justify-between text-brand-500">
                      <span>{subDiscount.plan_name} ({subDiscount.discount_percentage}%)</span><span>-₹{subscriptionDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  {loyaltyDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Rewards ({pointsToUse} pts)</span><span>-₹{loyaltyDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-brand-500 font-medium' : ''}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                  </div>
                  <div className="border-t border-gray-100 pt-3 mt-3 flex justify-between">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-brand-600">₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={handlePlaceOrder} disabled={placing}
                  className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 text-sm disabled:opacity-50">
                  <ShoppingBag className="w-4 h-4" />
                  {placing ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {items.length > 0 && step < 2 && (
        <div className={`fixed bottom-16 lg:bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 py-3 max-w-lg lg:max-w-6xl mx-auto shadow-lg ${step === 0 ? 'lg:hidden' : ''}`}>
          {step === 0 && (
            <button onClick={goCheckout}
              className="w-full flex items-center justify-center gap-2 py-4 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 text-base">
              <ShoppingBag className="w-5 h-5" /> Proceed to Checkout
            </button>
          )}
          {step === 1 && (
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-2 px-1">
                <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-xs text-brand-500 mb-1 px-1">
                  <span>Promo discount</span><span>-₹{promoDiscount.toFixed(2)}</span>
                </div>
              )}
              {subscriptionDiscount > 0 && (
                <div className="flex justify-between text-xs text-brand-500 mb-1 px-1">
                  <span>{subDiscount.plan_name} ({subDiscount.discount_percentage}% off)</span><span>-₹{subscriptionDiscount.toFixed(2)}</span>
                </div>
              )}
              {loyaltyDiscount > 0 && (
                <div className="flex justify-between text-xs text-emerald-600 font-medium mb-1 px-1">
                  <span>Rewards ({pointsToUse} pts)</span><span>-₹{loyaltyDiscount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs text-gray-500 mb-2 px-1">
                <span>Delivery</span><span className={deliveryFee === 0 ? 'text-brand-500' : ''}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              <button onClick={handlePlaceOrder} disabled={placing}
                className="w-full flex items-center justify-center gap-2 py-4 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 text-base disabled:opacity-50">
                <ShoppingBag className="w-5 h-5" />
                {placing ? 'Placing Order...' : `Place Order — ₹${total.toFixed(2)}`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
