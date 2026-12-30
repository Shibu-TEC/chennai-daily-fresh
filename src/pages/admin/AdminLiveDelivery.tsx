import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { RefreshCw, UserPlus, Bike, MapPin, Phone } from 'lucide-react'
import DeliveryMap, { MapMarker } from '../../components/DeliveryMap'
import OrderChat from '../../components/OrderChat'
import {
  AdminBoard,
  BoardOrder,
  adminBoard,
  assignRider,
  createRider,
  distanceM,
  formatDistance,
  timeAgo,
  mapsDirectionsUrl,
} from '../../services/tracking'

// Admin: live board of riders and active deliveries.
// Assign or reassign riders, see where everyone is, and create rider logins.

const REFRESH_MS = 15000

const STATUS_PILL: Record<string, string> = {
  confirmed: 'bg-blue-100 text-blue-800',
  shipped: 'bg-cyan-100 text-cyan-800',
  out_for_delivery: 'bg-violet-100 text-violet-800',
}
const STATUS_TEXT: Record<string, string> = {
  confirmed: 'Confirmed',
  shipped: 'Packed',
  out_for_delivery: 'On the way',
}

export default function AdminLiveDelivery() {
  const [board, setBoard] = useState<AdminBoard | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tick, setTick] = useState(Date.now())
  const [busyOrder, setBusyOrder] = useState<number | null>(null)
  const [showAddRider, setShowAddRider] = useState(false)
  const [riderForm, setRiderForm] = useState({ username: '', password: '', first_name: '', phone: '' })
  const [riderMsg, setRiderMsg] = useState('')
  const [chatRider, setChatRider] = useState<number | ''>('')
  const [chatOrder, setChatOrder] = useState<number | ''>('')

  const load = async () => {
    setLoading(true)
    try {
      setBoard(await adminBoard())
      setError('')
      setTick(Date.now())
    } catch (e: any) {
      setError(e.message || 'Could not load the live board')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    const t = window.setInterval(load, REFRESH_MS)
    return () => window.clearInterval(t)
  }, [])

  const riderById = useMemo(() => new Map((board?.riders || []).map((r) => [r.id, r])), [board])

  const stats = useMemo(() => {
    const orders = board?.orders || []
    const riders = board?.riders || []
    return {
      active: orders.length,
      onWay: orders.filter((o) => o.status === 'out_for_delivery').length,
      unassigned: orders.filter((o) => !o.rider_id).length,
      ridersOnline: riders.filter((r) => r.online).length,
      riders: riders.length,
    }
  }, [board])

  const markers: MapMarker[] = useMemo(() => {
    if (!board) return []
    const list: MapMarker[] = [
      { id: 'store', lat: board.store.lat, lng: board.store.lng, kind: 'store', title: board.store.name, subtitle: 'Shop' },
    ]
    for (const r of board.riders) {
      if (r.rider_lat == null || r.rider_lng == null) continue
      list.push({
        id: `r-${r.id}`,
        lat: r.rider_lat,
        lng: r.rider_lng,
        kind: r.online ? 'rider' : 'riderOffline',
        title: r.first_name || r.username,
        subtitle: `${r.online ? 'Online' : 'Offline'} · ${timeAgo(r.rider_loc_at, tick)} · ${r.active_count} active`,
      })
    }
    for (const o of board.orders) {
      if (!o.dropoff) continue
      list.push({
        id: `d-${o.id}`,
        lat: o.dropoff.lat,
        lng: o.dropoff.lng,
        kind: 'dropoff',
        title: `#${o.order_number}`,
        subtitle: `${o.customer_name} · ${STATUS_TEXT[o.status] || o.status}`,
      })
    }
    return list
  }, [board, tick])

  // Dashed line from each rider on the way to the customer they are delivering to
  const lines = useMemo(() => {
    if (!board) return []
    return board.orders
      .filter((o) => o.status === 'out_for_delivery' && o.rider_id && o.dropoff && riderById.get(o.rider_id)?.rider_lat != null)
      .map((o) => ({ from: `r-${o.rider_id}`, to: `d-${o.id}` }))
  }, [board, riderById])

  const fitKey = useMemo(
    () => (board ? [...board.orders.map((o) => o.id), ...board.riders.map((r) => r.id)].join(',') : ''),
    [board]
  )

  const assign = async (o: BoardOrder, value: string) => {
    setBusyOrder(o.id)
    try {
      await assignRider(o.id, value ? Number(value) : null)
      await load()
    } catch (e: any) {
      setError(e.message || 'Could not assign the rider')
    } finally {
      setBusyOrder(null)
    }
  }

  const addRider = async (e: FormEvent) => {
    e.preventDefault()
    setRiderMsg('')
    try {
      const r: any = await createRider(riderForm)
      setRiderMsg(`Rider “${r.username}” created. They can sign in at /rider`)
      setRiderForm({ username: '', password: '', first_name: '', phone: '' })
      await load()
    } catch (err: any) {
      setRiderMsg(err.message || 'Could not create the rider')
    }
  }

  const input = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200'

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
            <MapPin className="h-6 w-6 text-sky-600" /> Live deliveries
          </h1>
          <p className="text-sm text-slate-500">Riders update their position every 15 seconds while on a delivery.</p>
        </div>
        <button
          onClick={load}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Updated {new Date(tick).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</div>}

      {/* Summary tiles */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: 'Active orders', value: stats.active, tone: 'text-slate-900' },
          { label: 'On the way', value: stats.onWay, tone: 'text-violet-700' },
          { label: 'Riders online', value: `${stats.ridersOnline} / ${stats.riders}`, tone: 'text-emerald-700' },
          { label: 'Unassigned', value: stats.unassigned, tone: stats.unassigned ? 'text-amber-700' : 'text-slate-900' },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wide text-slate-500">{s.label}</div>
            <div className={`mt-1 text-2xl font-extrabold ${s.tone}`}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Map */}
      {board && (
        <DeliveryMap markers={markers} lines={lines} fitKey={fitKey} height={380} />
      )}

      {/* Messages: admin to a rider (direct), or to the rider / customer about one order */}
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">Message a rider</h2>
            <select
              value={chatRider}
              onChange={(e) => setChatRider(e.target.value ? Number(e.target.value) : '')}
              className="ml-auto rounded-lg border border-slate-300 px-2 py-1 text-xs"
            >
              <option value="">Choose a rider</option>
              {(board?.riders || []).map((r) => (
                <option key={r.id} value={r.id}>{r.first_name || r.username}</option>
              ))}
            </select>
          </div>
          {chatRider !== '' && (
            <OrderChat endpoint={`/api/order-chat/rider/${chatRider}`} myRole="admin" title={`Rider · ${riderById.get(chatRider)?.first_name || riderById.get(chatRider)?.username || ''}`} />
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">Order chat</h2>
            <select
              value={chatOrder}
              onChange={(e) => setChatOrder(e.target.value ? Number(e.target.value) : '')}
              className="ml-auto rounded-lg border border-slate-300 px-2 py-1 text-xs"
            >
              <option value="">Choose an order</option>
              {(board?.orders || []).map((o) => (
                <option key={o.id} value={o.id}>#{o.order_number} · {o.customer_name}</option>
              ))}
            </select>
          </div>
          {chatOrder !== '' && (
            <OrderChat endpoint={`/api/order-chat/order/${chatOrder}`} myRole="admin" title={`Order #${board?.orders.find((o) => o.id === chatOrder)?.order_number || ''}`} showTarget />
          )}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
        {/* Riders */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">Riders</h2>
            <button
              onClick={() => setShowAddRider((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-extrabold text-white"
            >
              <UserPlus className="h-3.5 w-3.5" /> Add rider
            </button>
          </div>

          {showAddRider && (
            <form onSubmit={addRider} className="space-y-2 rounded-2xl border border-sky-200 bg-sky-50 p-4">
              <input className={input} placeholder="Username (letters, numbers)" value={riderForm.username} onChange={(e) => setRiderForm({ ...riderForm, username: e.target.value })} required />
              <input className={input} placeholder="Password (min 8 characters)" type="password" value={riderForm.password} onChange={(e) => setRiderForm({ ...riderForm, password: e.target.value })} required />
              <input className={input} placeholder="Name" value={riderForm.first_name} onChange={(e) => setRiderForm({ ...riderForm, first_name: e.target.value })} />
              <input className={input} placeholder="Phone (shown to customers)" value={riderForm.phone} onChange={(e) => setRiderForm({ ...riderForm, phone: e.target.value })} />
              <button className="w-full rounded-lg bg-slate-900 py-2 text-xs font-extrabold text-white">Create rider login</button>
              {riderMsg && <div className="text-xs font-bold text-slate-700">{riderMsg}</div>}
            </form>
          )}

          {board?.riders.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
              No riders yet. Add one to start assigning deliveries.
            </div>
          )}

          {board?.riders.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex min-w-0 items-center gap-3">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${r.online ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                  <Bike className={`h-5 w-5 ${r.online ? 'text-emerald-700' : 'text-slate-400'}`} />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-extrabold text-slate-900">{r.first_name || r.username}</div>
                  <div className="truncate text-xs text-slate-500">
                    <span className={r.online ? 'font-bold text-emerald-700' : ''}>{r.online ? '● Online' : '○ Offline'}</span>
                    {' · '}
                    {r.rider_loc_at ? timeAgo(r.rider_loc_at, tick) : 'no GPS yet'}
                  </div>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <div className="text-lg font-extrabold text-slate-900">{r.active_count}</div>
                <div className="text-[10px] font-bold uppercase text-slate-500">active</div>
              </div>
            </div>
          ))}
        </section>

        {/* Deliveries */}
        <section className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-slate-600">Active deliveries</h2>
          {board?.orders.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
              No active deliveries. Confirmed and packed orders appear here.
            </div>
          )}
          {board?.orders.map((o) => {
            const rider = o.rider_id ? riderById.get(o.rider_id) : null
            const dist =
              rider && rider.rider_lat != null && rider.rider_lng != null && o.dropoff
                ? distanceM({ lat: rider.rider_lat, lng: rider.rider_lng }, o.dropoff)
                : null
            return (
              <article key={o.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-slate-900">#{o.order_number}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${STATUS_PILL[o.status] || 'bg-slate-100 text-slate-700'}`}>
                        {STATUS_TEXT[o.status] || o.status}
                      </span>
                      {dist != null && o.status === 'out_for_delivery' && (
                        <span className="text-xs font-bold text-violet-700">{formatDistance(dist)} to go</span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-800">
                      {o.customer_name} ·{' '}
                      <a href={`tel:${o.customer_phone}`} className="inline-flex items-center gap-1 text-sky-700 underline">
                        <Phone className="h-3 w-3" /> {o.customer_phone}
                      </a>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">{o.shipping_address || 'No address'}</div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      Placed {timeAgo(o.created_at, tick)} · ₹{Number(o.total_amount).toFixed(0)} · {o.payment_status === 'success' ? 'paid' : 'collect payment'}
                    </div>
                  </div>

                  <div className="w-full shrink-0 space-y-2 sm:w-56">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wide text-slate-500">Rider</label>
                    <select
                      value={o.rider_id ?? ''}
                      disabled={busyOrder === o.id}
                      onChange={(e) => assign(o, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold"
                    >
                      <option value="">Unassigned</option>
                      {board.riders.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.first_name || r.username}{r.online ? ' (online)' : ''}
                        </option>
                      ))}
                    </select>
                    {o.dropoff && (
                      <a
                        href={mapsDirectionsUrl(o.dropoff)}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-center text-xs font-bold text-sky-700 underline"
                      >
                        Open directions
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </section>
      </div>
    </div>
  )
}
