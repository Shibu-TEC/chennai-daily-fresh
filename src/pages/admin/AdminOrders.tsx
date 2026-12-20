import { useState, useEffect } from 'react'
import { ShoppingCart, Eye, X, Download, Search, ChevronDown, CheckCircle, Truck, Clock, XCircle, RefreshCw } from 'lucide-react'
import { getOrders } from '../../services/api'

const req = (m: any, p: any, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const STATUS_CONFIG: any = {
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
  shipped: { label: 'Shipped', color: 'bg-cyan-100 text-cyan-700', icon: Truck },
  out_for_delivery: { label: 'Out for Delivery', color: 'bg-orange-100 text-orange-700', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-rose-100 text-brand-600', icon: CheckCircle },
  cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-600', icon: XCircle },
}

const STATUS_FLOW = ['pending', 'confirmed', 'shipped', 'out_for_delivery', 'delivered']

function StatusBadge({ status }: { status: any }) {
  const cfg = STATUS_CONFIG[status] || { label: status, color: 'bg-gray-100 text-gray-600', icon: Clock }
  const Icon = cfg.icon
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${cfg.color}`}>
      <Icon className="w-3 h-3" /> {cfg.label}
    </span>
  )
}

// Convert amount to Indian words for invoice
function toWords(num: any): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
  const n = Math.floor(parseFloat(num))
  if (n === 0) return 'Zero Rupees Only'
  if (n < 10) return ones[n] + ' Rupees Only'
  if (n < 20) return teens[n - 10] + ' Rupees Only'
  if (n < 100) return tens[Math.floor(n / 10)] + ' ' + ones[n % 10] + ' Rupees Only'
  if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred ' + toWords(n % 100).replace(' Rupees Only', '') + ' Rupees Only'
  if (n < 100000) return toWords(Math.floor(n / 1000)).replace(' Rupees Only', '') + ' Thousand ' + toWords(n % 1000).replace(' Rupees Only', '') + ' Rupees Only'
  return toWords(Math.floor(n / 100000)).replace(' Rupees Only', '') + ' Lakh ' + toWords(n % 100000).replace(' Rupees Only', '') + ' Rupees Only'
}

function printInvoice(order: any) {
  const items = order.items || []
  const total = parseFloat(order.total_amount || 0)
  const html = `
    <html>
    <head>
      <title>Invoice ${order.order_number}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; font-size: 12px; color: #1a1a1a; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #2c5f2d; padding-bottom: 12px; margin-bottom: 12px; }
        .company-name { font-size: 22px; font-weight: bold; color: #2c5f2d; }
        .company-sub { font-size: 11px; color: #555; margin-top: 4px; }
        .bill-title { font-size: 14px; font-weight: bold; margin: 12px 0 8px; }
        .bill-info { display: flex; justify-content: space-between; border: 1px solid #ccc; padding: 8px; margin-bottom: 12px; }
        .bill-info div { flex: 1; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 8px; }
        th { background: #e8f5e9; padding: 7px; text-align: left; border: 1px solid #ccc; font-size: 11px; }
        td { padding: 6px 7px; border: 1px solid #ddd; }
        .total-row td { font-weight: bold; background: #f5f5f5; }
        .words-row { border: 1px solid #ccc; padding: 8px; margin-bottom: 8px; font-size: 11px; }
        .footer { display: flex; justify-content: space-between; border: 1px solid #ccc; padding: 10px; margin-top: 8px; }
        .footer-left { flex: 1; }
        .footer-right { flex: 1; text-align: right; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="company-name">CHENNAI DAILY FRESH</div>
        <div class="company-sub">Fresh Farm-Fresh Produce from Tamil Nadu Farms</div>
        <div class="company-sub">chennaidailyfresh.in | support@chennaidailyfresh.in</div>
      </div>
      <div class="bill-title">BILL OF SUPPLY</div>
      <div class="bill-info">
        <div>
          <strong>BILL TO</strong><br/>
          ${order.customer_name || '—'}<br/>
          ${order.customer_phone || ''}${order.customer_email ? '<br/>' + order.customer_email : ''}<br/>
          ${(order.shipping_address || '').replace(/\n/g, '<br/>')}
        </div>
        <div style="text-align:right">
          <strong>Invoice No.</strong><br/>${order.order_number}<br/><br/>
          <strong>Date</strong><br/>${new Date(order.created_at).toLocaleDateString('en-IN')}<br/><br/>
          <strong>Payment</strong><br/>${order.payment_method || 'COD'}
        </div>
      </div>
      <table>
        <thead><tr><th>S.No</th><th>Product</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          ${items.map((item: any, i: any) => `
            <tr>
              <td>${i + 1}</td>
              <td>${item.product_name || 'Product'}</td>
              <td>${item.quantity}</td>
              <td>₹${parseFloat(item.unit_price || 0).toFixed(2)}</td>
              <td>₹${parseFloat(item.subtotal || item.unit_price * item.quantity || 0).toFixed(2)}</td>
            </tr>`).join('')}
          <tr class="total-row">
            <td colspan="3"></td>
            <td>TOTAL</td>
            <td>₹${total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <div class="words-row"><strong>Amount in Words:</strong> ${toWords(total)}</div>
      <div class="footer">
        <div class="footer-left">
          <strong>Thank you for choosing Chennai Daily Fresh!</strong><br/>
          Fresh farm-fresh produce delivered to your door.<br/>
          For queries: support@chennaidailyfresh.in
        </div>
        <div class="footer-right">
          <br/><br/>
          ____________________<br/>
          Authorized Signatory<br/>
          Chennai Daily Fresh
        </div>
      </div>
    </body>
    </html>
  `
  const w: any = window.open('', '_blank')
  w.document.write(html)
  w.document.close()
  w.focus()
  setTimeout(() => { w.print(); w.close() }, 400)
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<any>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [updatingStatus, setUpdatingStatus] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(false)
  const PAGE_SIZE = 50

  const load = (p = 1) => {
    setLoading(true)
    const params: any = { page_size: PAGE_SIZE, page: p }
    if (statusFilter) params.status = statusFilter
    if (search) params.search = search
    getOrders(params).then((r: any) => {
      const results = r.results || []
      setOrders(results)
      setHasMore(results.length === PAGE_SIZE)
      setPage(p)
    }).finally(() => setLoading(false))
  }

  useEffect(() => { load(1) }, [statusFilter])

  const viewOrder = async (id: any) => {
    setDetailLoading(true)
    const data = await req('GET', `/orders/${id}`)
    setSelected(data)
    setDetailLoading(false)
  }

  const updateStatus = async (id: any, status: any) => {
    if (status === 'delivered' && selected?.payment_status !== 'success') {
      if (!confirm('Mark this order as Delivered?\n\nPayment status will automatically change to Paid, and any linked subscription or package will be activated.')) return
    }
    setUpdatingStatus(true)
    const updated = await req('PATCH', `/orders/${id}`, { status })
    if (updated.id) {
      setSelected((s: any) => ({ ...s, status: updated.status, payment_status: updated.payment_status || s.payment_status }))
      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: updated.status, payment_status: updated.payment_status || o.payment_status } : o))
    }
    setUpdatingStatus(false)
  }

  const nextStatus = (current: any) => {
    const idx = STATUS_FLOW.indexOf(current)
    return idx >= 0 && idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Orders</h1>
            <p className="text-xs text-gray-500">{orders.length} orders</p>
          </div>
        </div>
        <button onClick={() => load(1)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500">
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={(e: any) => e.key === 'Enter' && load(1)}
            placeholder="Search by order #, customer name or phone..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none">
          <option value="">All Statuses</option>
          {Object.entries(STATUS_CONFIG).map(([v, c]: any) => <option key={v} value={v}>{c.label}</option>)}
        </select>
      </div>

      {/* Status quick filter chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {Object.entries(STATUS_CONFIG).map(([v, c]: any) => {
          const count = orders.filter(o => o.status === v).length
          if (count === 0) return null
          return (
            <button key={v} onClick={() => setStatusFilter(statusFilter === v ? '' : v)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${statusFilter === v ? c.color + ' ring-2 ring-offset-1 ring-green-400' : 'bg-gray-100 text-gray-600'}`}>
              {c.label} ({count})
            </button>
          )
        })}
      </div>

      {/* Orders Table */}
      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-400">Loading...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <ShoppingCart className="w-12 h-12 mx-auto mb-3 text-gray-200" />
          <p>No orders found</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Order #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Delivery</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o: any) => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-brand-600 text-xs">{o.order_number}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{o.customer_name || '—'}</p>
                      <p className="text-[10px] text-gray-400">{o.customer_phone || ''}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold">₹{Number(o.total_amount || 0).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {o.delivery_date ? new Date(o.delivery_date + 'T00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—'}
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {o.created_at ? new Date(o.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => viewOrder(o.id)}
                        className="flex items-center gap-1 px-3 py-1.5 bg-rose-50 text-brand-600 text-xs font-semibold rounded-lg hover:bg-rose-100 transition-colors">
                        <Eye className="w-3 h-3" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {(page > 1 || hasMore) && (
        <div className="flex items-center justify-center gap-3 py-4">
          <button className="btn btn-outline btn-sm" disabled={page === 1} onClick={() => load(page - 1)}>← Prev</button>
          <span className="text-sm text-gray-500">Page {page}</span>
          <button className="btn btn-outline btn-sm" disabled={!hasMore} onClick={() => load(page + 1)}>Next →</button>        </div>
      )}

      {/* Order Detail Modal */}
      {selected && (        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e: any) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="sticky top-0 bg-white flex items-center justify-between px-6 py-4 border-b border-gray-100 z-10">
              <div>
                <h2 className="font-bold text-lg text-gray-900">Order #{selected.order_number}</h2>
                <div className="mt-1"><StatusBadge status={selected.status} /></div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => printInvoice(selected)}
                  className="flex items-center gap-1.5 px-3 py-2 bg-brand-500 text-white text-xs font-semibold rounded-lg hover:bg-brand-600">
                  <Download className="w-3.5 h-3.5" /> Invoice
                </button>
                <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {detailLoading ? (
              <div className="flex items-center justify-center py-16 text-gray-400">Loading...</div>
            ) : (
              <div className="p-6 space-y-5">
                {/* Customer Info */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Customer', value: selected.customer_name },
                    { label: 'Phone', value: selected.customer_phone },
                    { label: 'Payment', value: selected.payment_method || 'COD' },
                    { label: 'Date', value: selected.created_at ? new Date(selected.created_at).toLocaleString('en-IN') : '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-[10px] text-gray-400 uppercase font-semibold">{label}</p>
                      <p className="text-sm font-medium mt-0.5 capitalize">{value || '—'}</p>
                    </div>
                  ))}
                </div>

                {/* Delivery Address */}
                {selected.shipping_address && (
                  <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                    <p className="text-[10px] text-blue-500 uppercase font-semibold mb-1">Delivery Address</p>
                    <p className="text-sm text-blue-900">{selected.shipping_address}</p>
                    {(() => {
                      const m = (selected.notes || '').match(/q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/)
                      return m ? (
                        <a href={`https://maps.google.com/?q=${m[1]},${m[2]}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-blue-700 underline">
                          GPS: {m[1]}, {m[2]} — Open in Google Maps
                        </a>
                      ) : null
                    })()}
                  </div>
                )}

                {/* Items */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Items Ordered</h3>
                  {(!selected.items || selected.items.length === 0) ? (
                    <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-400 text-center">
                      No items data — order may be old
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {selected.items.map((item: any, i: any) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{item.product_name || `Product #${item.product_id}`}</p>
                            <p className="text-[10px] text-gray-400">Qty: {item.quantity} Ã— ₹{item.unit_price}</p>
                          </div>
                          <span className="text-sm font-bold text-gray-900">₹{parseFloat(item.subtotal || item.unit_price * item.quantity || 0).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bill Summary */}
                <div className="bg-rose-50 border border-rose-100 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal</span><span>₹{Number(selected.subtotal || 0).toFixed(2)}</span></div>
                  {Number(selected.promo_discount) > 0 && <div className="flex justify-between text-sm text-brand-500"><span>Promo discount</span><span>-₹{Number(selected.promo_discount).toFixed(2)}</span></div>}
                  <div className="flex justify-between text-base font-bold border-t border-rose-200 pt-2"><span>Total</span><span className="text-brand-600">₹{Number(selected.total_amount || 0).toFixed(2)}</span></div>
                </div>

                {/* Update Status */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Update Status</h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(STATUS_CONFIG).map(([v, c]: any) => (
                      <button key={v} onClick={() => updateStatus(selected.id, v)} disabled={updatingStatus || v === selected.status}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${v === selected.status ? c.color + ' ring-2 ring-green-400 cursor-default' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                        {c.label}
                      </button>
                    ))}
                  </div>

                  {/* Quick advance button */}
                  {nextStatus(selected.status) && (
                    <button onClick={() => updateStatus(selected.id, nextStatus(selected.status))} disabled={updatingStatus}
                      className="mt-3 w-full py-2.5 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2">
                      <Truck className="w-4 h-4" />
                      Advance to: {STATUS_CONFIG[nextStatus(selected.status) as string]?.label}
                    </button>
                  )}
                </div>

                {/* Payment Proof */}
                {selected.payment_proof && (
                  <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-2">
                      Payment Proof
                      {selected.payment_status === 'pending_verification' && (
                        <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full">Needs Verification</span>
                      )}
                      {selected.payment_status === 'success' && (
                        <span className="px-2 py-0.5 bg-rose-100 text-brand-600 text-[10px] font-bold rounded-full">Verified</span>
                      )}
                    </h3>
                    <div className="relative">
                      <img
                        src={selected.payment_proof}
                        alt="Payment proof"
                        className="w-full max-h-64 object-contain rounded-xl border border-gray-200 bg-gray-50 cursor-pointer"
                        onClick={() => window.open(selected.payment_proof, '_blank')}
                      />
                      <p className="text-[10px] text-gray-400 mt-1 text-center">Click to view full size</p>
                    </div>
                    {selected.payment_status === 'pending_verification' && (
                      <button
                        onClick={async () => {
                          const r = await req('POST', `/orders/${selected.id}/verify-payment`)
                          if (r.ok) {
                            setSelected((s: any) => ({ ...s, payment_status: 'success', status: s.status === 'pending' ? 'confirmed' : s.status }))
                            setOrders(prev => prev.map(o => o.id === selected.id ? { ...o, payment_status: 'success', status: o.status === 'pending' ? 'confirmed' : o.status } : o))
                            alert('Payment verified! Order confirmed.')
                          }
                        }}
                        className="mt-3 w-full py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 flex items-center justify-center gap-2">
                        <CheckCircle className="w-4 h-4" /> Verify Payment & Confirm Order
                      </button>
                    )}
                  </div>
                )}

                {/* If no payment proof but payment pending */}
                {!selected.payment_proof && selected.payment_status === 'pending' && selected.payment_method !== 'razorpay' && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl">
                    <p className="text-sm text-amber-800 font-medium">Payment proof not yet uploaded by customer</p>
                  </div>
                )}

                {/* Notes */}
                {selected.notes && (
                  <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                    <p className="text-[10px] text-amber-600 uppercase font-semibold mb-1">Notes</p>
                    <p className="text-sm text-amber-900">{selected.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
