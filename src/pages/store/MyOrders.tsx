import { usePageMeta } from '../../hooks/usePageMeta'
import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Package, Upload, FileText, RotateCcw, X, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'

function toWords(num: any): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens10 = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  const n = Math.floor(parseFloat(num))
  if (n === 0) return 'Zero Rupees Only'
  if (n < 10) return ones[n] + ' Rupees Only'
  if (n < 20) return teens[n - 10] + ' Rupees Only'
  if (n < 100) return tens10[Math.floor(n / 10)] + ' ' + ones[n % 10] + ' Rupees Only'
  if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred ' + toWords(n % 100).replace(' Rupees Only', '') + ' Rupees Only'
  if (n < 100000) return toWords(Math.floor(n / 1000)).replace(' Rupees Only', '') + ' Thousand ' + toWords(n % 1000).replace(' Rupees Only', '') + ' Rupees Only'
  return toWords(Math.floor(n / 100000)).replace(' Rupees Only', '') + ' Lakh ' + toWords(n % 100000).replace(' Rupees Only', '') + ' Rupees Only'
}

function printOrderInvoice(order: any) {
  if (!order) return
  const items = order.items || []
  const total = parseFloat(order.total_amount || 0)
  const html = `<!DOCTYPE html><html><head><title>Invoice ${order.order_number}</title>
  <style>
    *{margin:0;padding:0;box-sizing:border-box}
    body{font-family:Arial,sans-serif;font-size:12px;color:#1a1a1a;padding:20px}
    .hdr{text-align:center;border-bottom:2px solid #2c5f2d;padding-bottom:12px;margin-bottom:12px}
    .co{font-size:20px;font-weight:bold;color:#2c5f2d}
    .sub{font-size:11px;color:#555;margin-top:3px}
    .title{font-size:14px;font-weight:bold;margin:10px 0 8px}
    .bill{display:flex;justify-content:space-between;border:1px solid #ccc;padding:8px;margin-bottom:12px}
    .bill div{flex:1}
    table{width:100%;border-collapse:collapse;margin-bottom:8px}
    th{background:#e8f5e9;padding:7px;text-align:left;border:1px solid #ccc;font-size:11px}
    td{padding:6px 7px;border:1px solid #ddd;font-size:11px}
    .tr td{font-weight:bold;background:#f5f5f5}
    .words{border:1px solid #ccc;padding:8px;margin-bottom:8px;font-size:11px}
    .ftr{display:flex;justify-content:space-between;border:1px solid #ccc;padding:10px;margin-top:8px;min-height:80px}
    @media print{body{padding:0}}
  </style></head><body>
  <div class="hdr">
    <div class="co">CHENNAI DAILY FRESH</div>
    <div class="sub">Farm-Fresh Vegetables &amp; Fruits • 15-Min Express Delivery</div>
    <div class="sub">chennaidailyfresh.in | support@chennaidailyfresh.in</div>
  </div>
  <div class="title">BILL OF SUPPLY</div>
  <div class="bill">
    <div><strong>BILL TO</strong><br/>${order.customer_name || '—'}<br/>${order.customer_phone || ''}<br/>${(order.shipping_address || '').replace(/\n/g, '<br/>')}</div>
    <div style="text-align:right"><strong>Invoice No.</strong><br/>${order.order_number}<br/><br/><strong>Date</strong><br/>${new Date(order.created_at).toLocaleDateString('en-IN')}<br/><br/><strong>Payment</strong><br/>${order.payment_method?.toUpperCase() || 'COD'}</div>
  </div>
  <table>
    <thead><tr><th>S.No</th><th>Product</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
    <tbody>
      ${items.map((item, i) => `<tr><td>${i + 1}</td><td>${item.product_name || 'Product'}</td><td>${item.quantity}</td><td>₹${parseFloat(item.unit_price || 0).toFixed(2)}</td><td>₹${parseFloat(item.subtotal || (item.unit_price * item.quantity) || 0).toFixed(2)}</td></tr>`).join('')}
      <tr class="tr"><td colspan="3"></td><td>TOTAL</td><td>₹${total.toFixed(2)}</td></tr>
    </tbody>
  </table>
  <div class="words"><strong>Amount in Words:</strong> ${toWords(total)}</div>
  <div class="ftr">
    <div><strong>Thank you for choosing Chennai Daily Fresh!</strong><br/>Hygienic • Fresh • Premium Quality.<br/><br/>For support: support@chennaidailyfresh.in</div>
    <div style="text-align:right"><br/><br/>____________________<br/>Authorized Signatory<br/>Chennai Daily Fresh</div>
  </div>
  </body></html>`
  const w = window.open('', '_blank')
  w.document.write(html)
  w.document.close()
  w.focus()
  setTimeout(() => { w.print(); w.close() }, 500)
}

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  confirmed: 'bg-blue-100 text-blue-700 border-blue-200',
  packaging: 'bg-purple-100 text-purple-700 border-purple-200',
  shipped: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  out_for_delivery: 'bg-orange-100 text-orange-700 border-orange-200',
  delivered: 'bg-rose-100 text-brand-600 border-rose-200',
  cancelled: 'bg-red-100 text-red-600 border-red-200',
}

const PAYMENT_STATUS_COLOR: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  pending_verification: 'bg-blue-100 text-blue-700',
  success: 'bg-rose-100 text-brand-600',
  failed: 'bg-red-100 text-red-600',
}

export default function MyOrders() {
  usePageMeta('My Orders | Chennai Daily Fresh', undefined, '/orders', true)
  const { user, loading: authLoading } = useAuth()
  const { addItem } = useCart()
  const navigate = useNavigate()
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<number | null>(null)
  const [orderDetail, setOrderDetail] = useState<any>({})
  const [uploading, setUploading] = useState<number | null>(null)
  const fileRefs = useRef<any>({})

  useEffect(() => {
    if (!authLoading && !user) navigate('/login')
  }, [user, authLoading, navigate])

  useEffect(() => {
    if (!user) return
    setLoading(true)
    fetch('/api/orders?page_size=50', { credentials: 'include' })
      .then(r => r.json())
      .then(d => setOrders(d.results || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  const loadDetail = async (orderId: any) => {
    if (orderDetail[orderId]) return
    const data = await fetch(`/api/orders/${orderId}`, { credentials: 'include' }).then(r => r.json())
    setOrderDetail(p => ({ ...p, [orderId]: data }))
  }

  const toggleOrder = (orderId: any) => {
    const next = expanded === orderId ? null : orderId
    setExpanded(next)
    if (next) loadDetail(orderId)
  }

  const uploadPaymentProof = async (orderId: any, file: any) => {
    if (!file) return
    setUploading(orderId)
    try {
      const fd = new FormData()
      fd.append('payment_proof', file)
      const res = await fetch(`/api/orders/${orderId}/upload-proof`, {
        method: 'POST', credentials: 'include', body: fd
      })
      const data = await res.json()
      if (data.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, payment_status: 'pending_verification' } : o))
        setOrderDetail(p => ({ ...p, [orderId]: { ...p[orderId], payment_status: 'pending_verification', payment_proof: data.proof_url } }))
        alert('Payment proof uploaded! We will verify it shortly.')
      } else {
        alert(data.error || 'Upload failed')
      }
    } catch (e) { alert('Upload failed: ' + e.message) }
    setUploading(null)
  }

  const reorder = async (orderId: any) => {
    const detail = orderDetail[orderId] || await fetch(`/api/orders/${orderId}`, { credentials: 'include' }).then(r => r.json())
    if (detail.items?.length) {
      detail.items.forEach((item: any) => {
        addItem({
          id: item.product_id,
          name: item.product_name,
          price: item.unit_price,
          mrp: item.unit_price,
          qty: item.quantity || 1,
          image: '',
          unit: '',
        })
      })
      navigate('/cart')
    }
  }

  // Upload Payment — only show for UPI/online orders that haven't been paid yet
  const needsPaymentProof = (order: any) => {
    return order.payment_method === 'upi' && order.payment_status === 'pending'
  }

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="max-w-lg lg:max-w-5xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-14 flex items-center gap-3">
        <Link to="/" className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </Link>
        <h1 className="font-bold text-sm text-gray-900">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 px-4 text-center">
          <Package className="w-16 h-16 text-gray-200 mb-4" />
          <h2 className="font-bold text-lg text-gray-900">No orders yet</h2>
          <p className="text-sm text-gray-500 mt-1">Your orders will appear here</p>
          <Link to="/" className="mt-5 px-6 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 text-sm">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="p-4 lg:p-6 space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
          {orders.map(order => {
            const detail = orderDetail[order.id]
            const isExpanded = expanded === order.id
            const paymentColor = PAYMENT_STATUS_COLOR[order.payment_status] || 'bg-gray-100 text-gray-600'
            const statusColor = STATUS_COLOR[order.status] || 'bg-gray-100 text-gray-600'

            return (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Order Header */}
                <div className="px-4 py-3.5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-bold text-gray-900">#{order.order_number}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase ${statusColor}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex gap-4 text-xs text-gray-500">
                      <span>Items: <strong className="text-gray-900">{detail?.items?.length || '—'}</strong></span>
                      <span>Total: <strong className="text-brand-600">₹{Number(order.total_amount).toFixed(2)}</strong></span>
                      <span>Payment: <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${paymentColor}`}>{order.payment_status}</span></span>
                    </div>
                  </div>

                  {/* Payment proof warning — only for UPI/online orders pending payment */}
                  {order.payment_method === 'upi' && order.payment_status === 'pending' && order.status !== 'cancelled' && (
                    <div className="mt-2 flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-200 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      <p className="text-[10px] text-amber-800 font-medium">
                        Action Required: Upload UPI payment proof to confirm your order
                      </p>
                    </div>
                  )}
                  {order.payment_method === 'upi' && order.payment_status === 'pending_verification' && (
                    <div className="mt-2 flex items-center gap-2 p-2.5 bg-blue-50 border border-blue-200 rounded-xl">
                      <AlertTriangle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <p className="text-[10px] text-blue-800 font-medium">
                        Payment proof uploaded — pending verification
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {/* Upload Payment — only for UPI/online pending orders */}
                    {order.payment_method === 'upi' && order.payment_status === 'pending' && order.status !== 'cancelled' && (
                      <>
                        <input type="file" accept="image/*" className="hidden"
                          ref={(el: any) => { fileRefs.current[order.id] = el }}
                          onChange={e => uploadPaymentProof(order.id, (e.target as any).files[0])} />
                        <button onClick={() => fileRefs.current[order.id]?.click()} disabled={uploading === order.id}
                          className="flex items-center gap-1.5 px-3 py-2 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50">
                          <Upload className="w-3.5 h-3.5" /> {uploading === order.id ? 'Uploading...' : 'Upload Payment'}
                        </button>
                      </>
                    )}
                    <button onClick={() => reorder(order.id)}
                      className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-200">
                      <RotateCcw className="w-3.5 h-3.5" /> Reorder
                    </button>
                    <button onClick={async () => {
                        let d = orderDetail[order.id]
                        if (!d) {
                          const fetched = await fetch(`/api/orders/${order.id}`, { credentials: 'include' }).then(r => r.json())
                          setOrderDetail(p => ({ ...p, [order.id]: fetched }))
                          d = fetched
                        }
                        printOrderInvoice(d)
                      }}
                      className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-200">
                      <FileText className="w-3.5 h-3.5" /> Invoice
                    </button>
                    <button onClick={() => toggleOrder(order.id)}
                      className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-200">
                      {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      {isExpanded ? 'Hide' : 'Details'}
                    </button>
                  </div>
                </div>

                {/* Expanded Detail */}
                {isExpanded && (
                  <div className="border-t border-gray-100 bg-gray-50">
                    {!detail ? (
                      <div className="flex items-center justify-center py-6 text-gray-400 text-sm">Loading...</div>
                    ) : (
                      <div className="p-4 space-y-4">
                        {/* Items */}
                        <div>
                          <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Order Items</p>
                          <div className="space-y-2">
                            {(detail.items || []).map((item, i) => (
                              <div key={i} className="flex items-center justify-between bg-white px-3 py-2.5 rounded-xl border border-gray-100">
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{item.product_name}</p>
                                  <p className="text-[10px] text-gray-400">Qty: {item.quantity} Ã— ₹{item.unit_price}</p>
                                </div>
                                <span className="text-sm font-bold text-gray-900">₹{Number(item.subtotal || item.unit_price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Totals */}
                        <div className="bg-white rounded-xl border border-gray-100 p-3 space-y-1.5">
                          <div className="flex justify-between text-xs text-gray-600"><span>Subtotal</span><span>₹{Number(detail.subtotal || 0).toFixed(2)}</span></div>
                          {Number(detail.promo_discount) > 0 && <div className="flex justify-between text-xs text-brand-500"><span>Promo ({detail.promo_code})</span><span>-₹{Number(detail.promo_discount).toFixed(2)}</span></div>}
                          <div className="flex justify-between text-sm font-bold border-t border-gray-100 pt-1.5"><span>Total</span><span className="text-brand-600">₹{Number(detail.total_amount).toFixed(2)}</span></div>
                        </div>

                        {/* Payment Info */}
                        <div className="bg-white rounded-xl border border-gray-100 p-3">
                          <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Payment Info</p>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-500">Status</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${PAYMENT_STATUS_COLOR[detail.payment_status] || 'bg-gray-100 text-gray-600'}`}>
                              {detail.payment_status}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-500">Method</span>
                            <span className="font-medium uppercase">{detail.payment_method || 'COD'}</span>
                          </div>
                        </div>

                        {/* Upload Payment Proof — only for UPI pending */}
                        {detail.payment_method === 'upi' && detail.payment_status === 'pending' && detail.status !== 'delivered' && detail.status !== 'cancelled' && (
                          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
                            <p className="text-xs font-bold text-blue-800 mb-1"> Payment Instructions</p>
                            <p className="text-[10px] text-blue-700 mb-3">Please make the payment and upload proof below to confirm your order.</p>
                            <p className="text-[10px] font-bold text-gray-700 mb-1.5">Upload Payment Proof:</p>
                            <div className="flex gap-2">
                              <input type="file" accept="image/*" className="hidden"
                                ref={(el: any) => { fileRefs.current[`detail_${order.id}`] = el }}
                                onChange={e => uploadPaymentProof(order.id, (e.target as any).files[0])} />
                              <button onClick={() => fileRefs.current[`detail_${order.id}`]?.click()} disabled={uploading === order.id}
                                className="flex items-center gap-1.5 w-full justify-center py-2.5 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50">
                                <Upload className="w-3.5 h-3.5" /> {uploading === order.id ? 'Uploading...' : 'Submit Payment Proof'}
                              </button>
                            </div>
                            {detail.payment_proof && (
                              <p className="text-[10px] text-brand-600 mt-2"> Payment proof uploaded — pending verification</p>
                            )}
                          </div>
                        )}

                        {/* Shipping Details */}
                        {detail.shipping_address && (
                          <div className="bg-white rounded-xl border border-gray-100 p-3">
                            <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Shipping Details</p>
                            <p className="text-xs text-gray-600"><strong>Name:</strong> {detail.customer_name}</p>
                            <p className="text-xs text-gray-600"><strong>Phone:</strong> {detail.customer_phone}</p>
                            {detail.customer_email && <p className="text-xs text-gray-600"><strong>Email:</strong> {detail.customer_email}</p>}
                            <p className="text-xs text-gray-600 mt-1"><strong>Address:</strong><br />{detail.shipping_address}</p>
                          </div>
                        )}

                        {detail.notes && (
                          <p className="text-[10px] text-gray-400 italic">{detail.notes}</p>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
