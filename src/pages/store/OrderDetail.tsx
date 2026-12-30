import { usePageMeta } from '../../hooks/usePageMeta'
import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Package, MapPin, Calendar, CreditCard, Upload, CheckCircle, Clock, Truck, XCircle, AlertCircle, RotateCcw } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import OrderChat from '../../components/OrderChat'

const STATUS_STEPS = ['pending', 'confirmed', 'shipped', 'out_for_delivery', 'delivered']

const STATUS_CONFIG: Record<string, any> = {
  pending:          { label: 'Pending',           color: 'bg-amber-100 text-amber-700',   icon: Clock },
  confirmed:        { label: 'Confirmed',          color: 'bg-blue-100 text-blue-700',     icon: CheckCircle },
  paid:             { label: 'Paid',               color: 'bg-rose-100 text-brand-600',   icon: CheckCircle },
  packaging:        { label: 'Packaging',          color: 'bg-purple-100 text-purple-700', icon: Package },
  ready_to_ship:    { label: 'Ready to Ship',      color: 'bg-indigo-100 text-indigo-700', icon: Package },
  shipped:          { label: 'Shipped',            color: 'bg-blue-100 text-blue-700',     icon: Truck },
  on_route:         { label: 'On Route',           color: 'bg-blue-100 text-blue-700',     icon: Truck },
  out_for_delivery: { label: 'Out for Delivery',   color: 'bg-teal-100 text-teal-700',     icon: Truck },
  delivered:        { label: 'Delivered',          color: 'bg-rose-100 text-brand-600',   icon: CheckCircle },
  cancelled:        { label: 'Cancelled',          color: 'bg-red-100 text-red-700',       icon: XCircle },
}

export default function OrderDetail() {
  usePageMeta('Order Details | Chennai Daily Fresh', undefined, '/orders', true)
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [order, setOrder] = useState<any>(null)
  const [paySettings, setPaySettings] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [reordering, setReordering] = useState(false)
  const fileRef = useRef<any>(null)

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    Promise.all([
      fetch(`/api/orders/${id}`, { credentials: 'include' }).then(r => r.json()),
      fetch('/api/settings/payment-public').then(r => r.json()),
    ]).then(([o, p]) => {
      setOrder(o)
      setPaySettings(p)
    }).finally(() => setLoading(false))
  }, [id, user, navigate])

  const uploadProof = async (file: any) => {
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('payment_proof', file)
    try {
      const res = await fetch(`/api/orders/${id}/upload-proof`, {
        method: 'POST', credentials: 'include', body: fd
      })
      const data = await res.json()
      if (data.ok) {
        setOrder(o => ({ ...o, payment_proof: data.proof_url, payment_status: 'pending_verification' }))
      } else {
        alert(data.error || 'Upload failed')
      }
    } catch (e) { alert('Upload failed: ' + e.message) }
    setUploading(false)
  }

  const reorder = async () => {
    if (!order?.items?.length) return
    setReordering(true)
    try {
      const { useCart } = await import('../../context/CartContext')
      // fallback: just navigate to cart with a note
    } catch {}
    // Direct approach: add items to cart via CartContext
    // We'll use a simpler approach — navigate to cart after adding
    const cartRaw = localStorage.getItem('chennai_daily_fresh_cart')
    const cart = cartRaw ? JSON.parse(cartRaw) : []
    for (const item of order.items) {
      const existing = cart.find(c => c.id === item.product_id)
      if (existing) existing.qty += item.quantity
      else cart.push({ id: item.product_id, name: item.product_name, price: Number(item.unit_price), qty: item.quantity, image: null, unit: null })
    }
    localStorage.setItem('chennai_daily_fresh_cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('storage'))
    setReordering(false)
    navigate('/cart')
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!order || order.error) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3">
      <AlertCircle className="w-12 h-12 text-gray-300" />
      <p className="text-gray-500">Order not found</p>
      <Link to="/account" className="text-brand-500 text-sm font-semibold">Back to Account</Link>
    </div>
  )

  const sc = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending
  const StatusIcon = sc.icon
  // UPI orders need proof. COD = pay on delivery, no upload needed.
  const needsPayment = order.payment_method === 'upi' && order.payment_status === 'pending' && order.status !== 'cancelled'
  const proofPending = order.payment_status === 'pending_verification'
  const stepIdx = STATUS_STEPS.indexOf(order.status)

  return (
    <div className="max-w-lg lg:max-w-4xl mx-auto bg-white min-h-screen pb-10">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="flex-1">
          <h1 className="font-bold text-sm text-gray-900">{order.order_number}</h1>
          <p className="text-[10px] text-gray-400">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
        </div>
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${sc.color}`}>
          <StatusIcon className="w-3 h-3" />{sc.label}
        </span>
      </div>

      <div className="p-4 lg:p-6 space-y-4 lg:grid lg:grid-cols-2 lg:gap-6 lg:space-y-0">

        {/* Left column */}
        <div className="space-y-4">
        {/* Live tracking link (once the order is confirmed) */}
        {['confirmed', 'shipped', 'out_for_delivery', 'delivered'].includes(order.status) && (
          <Link
            to={`/track/${order.order_number}?phone=${String(order.customer_phone || '').replace(/\D/g, '')}`}
            className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-extrabold text-sky-800"
          >
            <span>{order.status === 'out_for_delivery' ? 'Track your rider live' : 'Track this order'}</span>
            <span aria-hidden>→</span>
          </Link>
        )}

        {/* Chat with the rider once the order is on its way */}
        {['shipped', 'out_for_delivery'].includes(order.status) && order.rider_id && (
          <OrderChat endpoint={`/api/order-chat/order/${order.id}`} myRole="customer" title="Chat with your rider" />
        )}

        {/* Progress tracker (not cancelled) */}
        {order.status !== 'cancelled' && stepIdx >= 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-4 overflow-hidden">
            <div className="relative flex items-start justify-between">
              {/* Connector line (behind circles) */}
              <div className="absolute top-3 left-3 right-3 h-0.5 bg-gray-200" />
              <div className="absolute top-3 left-3 h-0.5 bg-brand-500 transition-all" style={{ width: `${Math.max(0, stepIdx / (STATUS_STEPS.length - 1)) * 100}%` }} />
              
              {STATUS_STEPS.map((s, i) => {
                const done = i <= stepIdx
                const labels = ['Placed', 'Confirmed', 'Shipped', 'On Way', 'Delivered']
                return (
                  <div key={s} className="flex flex-col items-center flex-1 relative z-10">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold border-2 bg-white ${done ? 'bg-brand-500 border-brand-500 text-white' : 'border-gray-200 text-gray-300'}`}>
                      {done ? '✓' : i + 1}
                    </div>
                    <span className={`text-[8px] mt-1 font-medium text-center leading-tight ${done ? 'text-brand-500' : 'text-gray-300'}`}>{labels[i]}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Payment action banner */}
        {needsPayment && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-sm font-bold text-amber-800 mb-1 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Action Required
            </p>
            <p className="text-xs text-amber-700">Please complete your payment and upload proof below to confirm your order.</p>
          </div>
        )}
        {proofPending && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
            <p className="text-sm font-bold text-blue-800 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Payment Under Verification
            </p>
            <p className="text-xs text-blue-700 mt-1">Your payment proof has been submitted. We'll confirm shortly.</p>
          </div>
        )}

        {/* Items */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <h3 className="text-sm font-bold text-gray-900">Order Items</h3>
          </div>
          {(order.items || []).map((item, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-gray-50 last:border-0">
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Package className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{item.product_name || item.name}</p>
                <p className="text-[10px] text-gray-400">Qty: {item.quantity} × ₹{Number(item.unit_price).toFixed(2)}</p>
              </div>
              <span className="text-sm font-bold text-gray-900">₹{Number(item.subtotal || item.unit_price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          {/* Bill */}
          <div className="px-4 py-3 bg-gray-50 space-y-1.5 text-sm">
            <div className="flex justify-between text-gray-500"><span>Subtotal</span><span>₹{Number(order.subtotal || order.total_amount).toFixed(2)}</span></div>
            {Number(order.promo_discount) > 0 && (
              <div className="flex justify-between text-brand-500"><span>Promo ({order.promo_code})</span><span>-₹{Number(order.promo_discount).toFixed(2)}</span></div>
            )}
            <div className="flex justify-between font-bold text-base pt-1.5 border-t border-gray-200">
              <span>Total</span><span className="text-brand-600">₹{Number(order.total_amount).toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Delivery info */}
        </div>

        {/* Right column */}
        <div className="space-y-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2">
          <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-500" /> Delivery Details</h3>
          <p className="text-sm text-gray-700">{order.customer_name}</p>
          <p className="text-xs text-gray-500">{order.customer_phone}</p>
          <p className="text-xs text-gray-500">{order.shipping_address}</p>
          {order.notes && <p className="text-xs text-gray-400 italic">Note: {order.notes}</p>}
          {order.tracking_link && (
            <a href={order.tracking_link} target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs text-blue-600 font-semibold hover:text-blue-700">
              <Truck className="w-3.5 h-3.5" /> Track Delivery
            </a>
          )}
        </div>

        {/* Payment section */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2"><CreditCard className="w-4 h-4 text-brand-500" /> Payment</h3>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-500">Method</span>
            <span className="font-medium capitalize">{order.payment_method === 'cod' ? 'Cash on Delivery' : order.payment_method || '—'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Status</span>
            <span className={`font-semibold ${order.payment_status === 'success' ? 'text-brand-500' : order.payment_status === 'pending_verification' ? 'text-blue-600' : 'text-amber-600'}`}>
              {order.payment_status === 'success' ? '✓ Paid' : order.payment_status === 'pending_verification' ? 'Under Verification' : 'Pending'}
            </span>
          </div>

          {/* UPI / QR for unpaid COD */}
          {needsPayment && (paySettings.upi_id || paySettings.payment_qr_code) && (
            <div className="mt-4 space-y-3">
              {paySettings.payment_qr_code && (
                <div className="flex flex-col items-center">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Scan to Pay</p>
                  <img src={paySettings.payment_qr_code} alt="Payment QR"
                    className="w-44 h-44 object-contain border-2 border-brand-400 rounded-2xl p-2 bg-white shadow" />
                </div>
              )}
              {paySettings.upi_id && (
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-4 text-white">
                  <p className="text-[10px] opacity-80 mb-1">UPI Payment</p>
                  <p className="font-bold text-base">{paySettings.upi_id}</p>
                  {paySettings.upi_name && <p className="text-xs opacity-80 mt-0.5">{paySettings.upi_name}</p>}
                </div>
              )}
            </div>
          )}

          {/* Upload proof */}
          {needsPayment && (
            <div className="mt-4">
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden"
                onChange={e => uploadProof(e.target.files[0])} />
              <button onClick={() => fileRef.current?.click()} disabled={uploading}
                className="w-full py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2 text-sm">
                {uploading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Uploading...</> : <><Upload className="w-4 h-4" /> Upload Payment Screenshot</>}
              </button>
              <p className="text-[10px] text-gray-400 text-center mt-1">JPEG / PNG / WebP, max 5MB</p>
            </div>
          )}

          {/* Show uploaded proof */}
          {order.payment_proof && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-gray-700 mb-2">Payment Proof Submitted</p>
              <a href={order.payment_proof} target="_blank" rel="noopener noreferrer">
                <img src={order.payment_proof} alt="Payment proof" className="w-full max-h-48 object-contain rounded-xl border border-gray-100" />
              </a>
            </div>
          )}
        </div>

        {/* Reorder */}
        {order.status !== 'cancelled' && order.items?.length > 0 && (
          <button onClick={reorder} disabled={reordering}
            className="w-full py-3 border-2 border-brand-500 text-brand-600 font-bold rounded-xl hover:bg-rose-50 flex items-center justify-center gap-2 text-sm disabled:opacity-50">
            <RotateCcw className="w-4 h-4" /> {reordering ? 'Adding to cart...' : 'Reorder'}
          </button>
        )}

        {/* Cancel order — only if not shipped/delivered/cancelled */}
        {!['shipped', 'out_for_delivery', 'delivered', 'cancelled'].includes(order.status) && (
          <button
            onClick={async () => {
              const reason = prompt('Reason for cancellation (optional):') ?? ''
              if (reason === null) return // user hit Cancel on prompt
              if (!confirm('Are you sure you want to cancel this order?')) return
              try {
                const res = await fetch(`/api/orders/${id}/cancel`, {
                  method: 'POST', credentials: 'include',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ reason }),
                })
                const data = await res.json()
                if (data.ok) {
                  alert(data.message)
                  setOrder(o => ({ ...o, status: 'cancelled' }))
                } else {
                  alert(data.error || 'Cancellation failed')
                }
              } catch (e) { alert('Error: ' + e.message) }
            }}
            className="w-full py-3 border-2 border-red-300 text-red-600 font-bold rounded-xl hover:bg-red-50 flex items-center justify-center gap-2 text-sm">
            <XCircle className="w-4 h-4" /> Cancel Order
          </button>
        )}
        </div>
      </div>
    </div>
  )
}
