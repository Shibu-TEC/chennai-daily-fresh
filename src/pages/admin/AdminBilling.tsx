import { useState, useEffect } from 'react'
import { Search, Eye, X, Download, FileText, RefreshCw, CloudOff } from 'lucide-react'

const LS_OFFLINE_QUEUE = 'vfm_pos_offline_queue'

function readOfflineQueue(): any[] {
  try {
    const raw = localStorage.getItem(LS_OFFLINE_QUEUE)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch { return [] }
}

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

export default function AdminBilling() {
  const [bills, setBills] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<any>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [offlineQueue, setOfflineQueue] = useState<any[]>(readOfflineQueue)
  const [syncing, setSyncing] = useState(false)

  const syncNow = async () => {
    const q = readOfflineQueue()
    if (!q.length) return
    setSyncing(true)
    try {
      const r = await req('POST', '/pos/sync-offline', { bills: q })
      if (r.success && Array.isArray(r.synced)) {
        const rem = q.filter((b: any) => !r.synced.includes(b.bill_number))
        localStorage.setItem(LS_OFFLINE_QUEUE, JSON.stringify(rem))
        setOfflineQueue(rem)
        load(search)
      }
    } catch {}
    setSyncing(false)
  }

  const load = (q = '') => {
    setLoading(true)
    req('GET', `/billing/bills?search=${encodeURIComponent(q)}&page_size=100`)
      .then(r => setBills(r.results || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const viewBill = async (id: any) => {
    setDetailLoading(true)
    const data = await req('GET', `/billing/bills/${id}`)
    setSelected(data)
    setDetailLoading(false)
  }

  const statusColor: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-600',
    completed: 'bg-rose-100 text-brand-600',
    printed: 'bg-blue-100 text-blue-700',
    emailed: 'bg-purple-100 text-purple-700',
    returned: 'bg-red-100 text-red-600',
  }

  const returnBill = async (id: any, billNumber: string) => {
    if (!confirm(`Return bill #${billNumber}? Stock will be restored.`)) return
    const r = await req('POST', `/pos/bills/${id}/return`)
    if (r.ok) { alert('✅ Bill returned. Stock restored.'); load() }
    else alert(r.error || 'Return failed')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Bills & Invoices</h1>
            <p className="text-xs text-gray-500">{bills.length} bills</p>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && load(search)}
          placeholder="Search by bill number, name, or phone..."
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        />
      </div>

      {/* Pending Offline Bills (not yet synced to server) */}
      {offlineQueue.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-amber-900">
              <CloudOff className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-sm font-extrabold">
                {offlineQueue.length} Offline Bill{offlineQueue.length > 1 ? 's' : ''} Pending Sync
              </span>
            </div>
            <button
              type="button"
              onClick={syncNow}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing...' : 'Sync Now'}
            </button>
          </div>
          <div className="divide-y divide-amber-200/60 bg-white rounded-xl border border-amber-200/80 overflow-hidden">
            {offlineQueue.map((ob: any) => (
              <div key={ob.bill_number} className="px-3.5 py-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-amber-800">{ob.bill_number}</span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[9.5px] font-extrabold uppercase">
                    Offline · Pending Sync
                  </span>
                </div>
                <span className="font-bold text-gray-900">
                  ₹{Number(ob.total || ob.subtotal || 0).toLocaleString('en-IN')} · {ob.payment_method || 'cash'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bills Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-gray-400">Loading...</div>
      ) : bills.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FileText className="w-12 h-12 mx-auto mb-3 text-gray-200" />
          <p className="font-medium">No bills yet</p>
          <p className="text-sm mt-1">Bills created from POS will appear here</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Bill #</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Customer</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Total</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Payment</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bills.map((b: any) => {
                  const isOfflineBill = String(b.bill_number || '').includes('OFF-')
                  return (
                  <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-brand-600 text-xs">{b.bill_number}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-extrabold uppercase ${
                          isOfflineBill
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-emerald-50 text-forest-700 border border-emerald-200'
                        }`}>
                          {isOfflineBill ? 'Offline · Synced' : 'Online'}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">{b.customer_name || '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{b.customer_phone || '—'}</td>
                    <td className="px-4 py-3 font-semibold">₹{Number(b.total || 0).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3 text-gray-500 capitalize">{b.payment_method || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${statusColor[b.status] || 'bg-gray-100 text-gray-600'}`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-400">
                      {b.created_at ? new Date(b.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' }) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => viewBill(b.id)} className="flex items-center gap-1 px-2.5 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-200 transition-colors">
                          <Eye className="w-3 h-3" /> View
                        </button>
                        {b.status !== 'returned' && (
                          <button onClick={() => returnBill(b.id, b.bill_number)} className="flex items-center gap-1 px-2.5 py-1.5 bg-red-50 text-red-600 text-xs font-medium rounded-lg hover:bg-red-100 transition-colors">
                            ↩ Return
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )})}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Bill Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto" onClick={(e: any) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white">
              <h2 className="font-bold text-lg text-gray-900">Bill #{selected.bill_number}</h2>
              <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            {detailLoading ? (
              <div className="p-10 text-center text-gray-400">Loading...</div>
            ) : (
              <div className="p-6 space-y-5">
                {/* Customer Info */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Customer</p>
                    <p className="text-sm font-medium mt-0.5">{selected.customer_name || '—'}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Phone</p>
                    <p className="text-sm font-medium mt-0.5">{selected.customer_phone || '—'}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Payment</p>
                    <p className="text-sm font-medium mt-0.5 capitalize">{selected.payment_method || '—'}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold">Date</p>
                    <p className="text-sm font-medium mt-0.5">{selected.created_at ? new Date(selected.created_at).toLocaleString('en-IN') : '—'}</p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h3 className="text-sm font-bold text-gray-900 mb-2">Items</h3>
                  <div className="space-y-2">
                    {(selected.items || []).map((item: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div>
                          <p className="text-sm font-medium">{item.product_name || `Product #${item.product_id}`}</p>
                          <p className="text-[10px] text-gray-400">{item.quantity} {item.unit} × ₹{item.unit_price}</p>
                        </div>
                        <span className="text-sm font-bold">₹{Number(item.total_price || 0).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="bg-rose-50 rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Subtotal</span><span>₹{Number(selected.subtotal || 0).toFixed(2)}</span></div>
                  {Number(selected.discount) > 0 && <div className="flex justify-between text-sm text-red-600"><span>Discount</span><span>-₹{Number(selected.discount).toFixed(2)}</span></div>}
                  <div className="flex justify-between text-base font-bold border-t border-rose-200 pt-2">
                    <span>Total</span><span className="text-brand-600">₹{Number(selected.total || 0).toFixed(2)}</span>
                  </div>
                </div>

                {selected.notes && (
                  <div className="p-3 bg-amber-50 rounded-xl">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold mb-1">Notes</p>
                    <p className="text-sm text-gray-700">{selected.notes}</p>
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
