import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Check, Loader2, Phone, RefreshCw, Search, Store, Home as HomeIcon, Bike } from 'lucide-react'
import DeliveryMap, { MapMarker } from '../../components/DeliveryMap'
import {
  TrackData,
  trackOrder,
  distanceM,
  formatDistance,
  etaMinutes,
  timeAgo,
  isPhone10,
} from '../../services/tracking'

// Customer view: /track/:orderNumber?phone=XXXXXXXXXX
// Shows a live status timeline, the rider on a map with the route to the customer's door,
// and the rider's contact. The phone number must match the order before anything is shown.

const POLL_MS = 10000

export default function TrackOrder() {
  const { code = '' } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const phone = params.get('phone') || ''

  const [data, setData] = useState<TrackData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ code, phone: phone.replace(/\D/g, '') })
  const [tick, setTick] = useState(Date.now())
  const [reloadKey, setReloadKey] = useState(0)

  const ready = !!code && isPhone10(phone)
  const finished = data ? data.status === 'delivered' || data.cancelled : false

  // Load + poll until the order is finished
  useEffect(() => {
    if (!ready) return
    let alive = true
    let timer: number | undefined
    const load = async () => {
      setLoading(true)
      try {
        const d = await trackOrder(code, phone)
        if (!alive) return
        setData(d)
        setError('')
        if (d.status !== 'delivered' && !d.cancelled) timer = window.setTimeout(load, POLL_MS)
      } catch (e: any) {
        if (!alive) return
        setError(e.message || 'Could not load this order')
        setData(null)
      } finally {
        if (alive) setLoading(false)
      }
    }
    load()
    return () => {
      alive = false
      window.clearTimeout(timer)
    }
  }, [code, phone, ready, reloadKey])

  // Keep "updated x ago" labels fresh
  useEffect(() => {
    const t = window.setInterval(() => setTick(Date.now()), 5000)
    return () => window.clearInterval(t)
  }, [])

  const riderPos = data?.rider?.lat != null && data?.rider?.lng != null ? { lat: data.rider.lat, lng: data.rider.lng } : null
  const distance = riderPos && data?.dropoff ? distanceM(riderPos, data.dropoff) : null

  const markers: MapMarker[] = useMemo(() => {
    if (!data) return []
    const list: MapMarker[] = [{ id: 'store', lat: data.store.lat, lng: data.store.lng, kind: 'store', title: data.store.name, subtitle: 'Our shop' }]
    if (data.dropoff) list.push({ id: 'drop', lat: data.dropoff.lat, lng: data.dropoff.lng, kind: 'dropoff', title: 'Your location', subtitle: data.address })
    if (riderPos) list.push({ id: 'rider', lat: riderPos.lat, lng: riderPos.lng, kind: 'rider', title: data.rider?.name || 'Your rider', subtitle: 'Live location' })
    return list
    // riderPos is derived from data; depending on data is enough
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const roadRoute =
    data && data.dropoff
      ? riderPos && data.status === 'out_for_delivery'
        ? { from: 'rider', to: 'drop' }
        : { from: 'store', to: 'drop' }
      : null

  // ── Entry form (no order / no phone yet) ──
  if (!ready || (error && !data)) {
    return (
      <div className="min-h-[70vh] bg-[#f4f8ff] px-4 py-10">
        <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-xs font-extrabold uppercase tracking-widest text-sky-600">Track your order</div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Where is my order?</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your order number and the phone number you ordered with.</p>
          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault()
              const digits = form.phone.replace(/\D/g, '')
              if (!form.code.trim()) return setError('Enter your order number')
              if (digits.length < 10) return setError('Enter the 10-digit phone number used for the order')
              setError('')
              navigate(`/track/${encodeURIComponent(form.code.trim())}?phone=${digits}`)
            }}
          >
            <input
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              placeholder="Order number, e.g. CDF-1234"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              inputMode="tel"
              placeholder="Phone number"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            />
            {error && <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{error}</div>}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-extrabold text-white">
              <Search className="h-4 w-4" /> Track order
            </button>
          </form>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center gap-2 font-bold text-sky-900">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading your order…
      </div>
    )
  }

  const heroSub = (() => {
    if (data.cancelled) return 'This order was cancelled. Please contact the shop if this is wrong.'
    if (data.status === 'delivered') return `Delivered${data.delivered_at ? ` at ${new Date(data.delivered_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}. Enjoy!`
    if (data.status === 'out_for_delivery') {
      if (distance != null) return `Your rider is ${formatDistance(distance)} away · about ${etaMinutes(distance)} min`
      return 'Your rider is on the way'
    }
    if (data.status === 'shipped') return 'Packed and waiting for a rider'
    return 'We are preparing your order'
  })()

  return (
    <div className="min-h-screen bg-[#f4f8ff] pb-12">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0369a1] via-[#0284c7] to-[#2563eb] px-5 pb-8 pt-8 text-white">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-sky-200">Order #{data.order_number}</div>
            <button
              onClick={() => {
                setTick(Date.now())
                setReloadKey((k) => k + 1)
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold"
              aria-label="Refresh"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> {timeAgo(data.updated_at, tick)}
            </button>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold">{data.label}</h1>
          <p className="mt-1 text-sm text-sky-100">{heroSub}</p>
        </div>
      </div>

      <div className="mx-auto -mt-4 max-w-2xl space-y-4 px-4">
        {/* Timeline with a progress line */}
        {!data.cancelled && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <ol>
              {data.steps.map((s, i) => {
                const done = data.current_step >= 0 && i <= data.current_step
                const current = i === data.current_step
                const lineDone = data.current_step > i
                return (
                  <li key={s.key} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < data.steps.length - 1 && (
                      <span
                        className={`absolute left-[15px] top-8 h-[calc(100%-1.5rem)] w-[3px] rounded-full ${lineDone ? 'bg-emerald-500' : 'bg-slate-200'}`}
                        aria-hidden
                      />
                    )}
                    <span
                      className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                        done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white text-slate-300'
                      } ${current ? 'ring-4 ring-sky-200' : ''}`}
                    >
                      {done ? <Check className="h-4 w-4" strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-slate-300" />}
                    </span>
                    <div className="min-w-0 pt-1">
                      <div className={`text-sm font-extrabold ${done ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</div>
                      {s.key === 'out_for_delivery' && data.out_for_delivery_at && done && (
                        <div className="text-xs text-slate-500">Left the shop {timeAgo(data.out_for_delivery_at, tick)}</div>
                      )}
                      {s.key === 'delivered' && data.delivered_at && done && (
                        <div className="text-xs text-slate-500">{new Date(data.delivered_at).toLocaleString([], { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })}</div>
                      )}
                    </div>
                    {current && !finished && <span className="ml-auto self-start rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-extrabold uppercase text-sky-700">Now</span>}
                  </li>
                )
              })}
            </ol>
          </section>
        )}

        {/* Rider + map */}
        {data.rider && (
          <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-xl">🛵</div>
              <div>
                <div className="text-sm font-extrabold text-slate-900">{data.rider.name}</div>
                <div className="text-xs text-slate-500">
                  {riderPos ? `Location updated ${timeAgo(data.rider.loc_at, tick)}` : 'Delivery partner'}
                </div>
              </div>
            </div>
            {data.rider.phone && (
              <a href={`tel:${data.rider.phone}`} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white">
                <Phone className="h-3.5 w-3.5" /> Call rider
              </a>
            )}
          </section>
        )}

        {(data.dropoff || riderPos) && (
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                {data.status === 'out_for_delivery' ? 'Live route' : 'Route from our shop'}
              </div>
              <div className="flex gap-3 text-[11px] font-bold text-slate-500">
                <span className="inline-flex items-center gap-1"><Store className="h-3 w-3" /> Shop</span>
                <span className="inline-flex items-center gap-1"><HomeIcon className="h-3 w-3" /> You</span>
                {riderPos && <span className="inline-flex items-center gap-1"><Bike className="h-3 w-3" /> Rider</span>}
              </div>
            </div>
            <DeliveryMap markers={markers} roadRoute={roadRoute} fitKey={`${data.order_number}:${riderPos ? 'r' : 'n'}`} height={300} />
          </section>
        )}

        {/* Order summary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-extrabold uppercase tracking-wide text-slate-500">Delivery details</div>
          <div className="mt-2 text-sm text-slate-800">{data.address || 'Address not recorded'}</div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
            <span className="text-slate-600">Order total</span>
            <span className="font-extrabold text-slate-900">₹{Number(data.total_amount).toFixed(2)}</span>
          </div>
        </section>

        <p className="pb-4 text-center text-xs text-slate-500">
          This page updates automatically. Questions? Please call the shop.
        </p>
      </div>
    </div>
  )
}
