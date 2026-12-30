import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, LogOut, MapPin, Navigation, Phone, RefreshCw, Bike, Loader2, MessageCircle } from 'lucide-react'
import { login, logout } from '../../services/api'
import OrderChat from '../../components/OrderChat'
import {
  LatLng,
  RiderDelivery,
  riderDeliveries,
  sendLocation,
  setStage,
  mapsDirectionsUrl,
} from '../../services/tracking'

// Delivery rider workspace: /rider
// Riders see unassigned orders and their own. Starting a delivery shares GPS every 15 seconds
// so the customer and the admin can follow them on the map.

const REFRESH_MS = 15000
const GPS_MS = 15000
const AUTH_ERRORS = ['Not authenticated', 'Invalid or expired token', 'Not allowed']

function getGps(): Promise<LatLng | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null)
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 5000 }
    )
  })
}

export default function RiderPage() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  const [deliveries, setDeliveries] = useState<RiderDelivery[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState<number | null>(null)
  const [toast, setToast] = useState('')
  const [gpsState, setGpsState] = useState<'off' | 'on' | 'denied'>('off')
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [chatOpen, setChatOpen] = useState<Record<number, boolean>>({})
  const [shopOpen, setShopOpen] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const r = await riderDeliveries()
      setDeliveries(r.deliveries)
      setSignedIn(true)
      setError('')
    } catch (e: any) {
      if (AUTH_ERRORS.includes(e.message)) {
        setSignedIn(false)
        setError(e.message === 'Not allowed' ? 'This account is not a delivery rider account.' : '')
      } else {
        setError(e.message || 'Could not load deliveries')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
    const t = window.setInterval(refresh, REFRESH_MS)
    return () => window.clearInterval(t)
  }, [refresh])

  // Share GPS while at least one of my deliveries is on the way
  const onWay = deliveries.some((d) => d.mine && d.status === 'out_for_delivery')
  useEffect(() => {
    if (!onWay) {
      setGpsState('off')
      return
    }
    let alive = true
    const push = async () => {
      const pos = await getGps()
      if (!alive) return
      if (!pos) return setGpsState('denied')
      setGpsState('on')
      sendLocation(pos).catch(() => {})
    }
    push()
    const t = window.setInterval(push, GPS_MS)
    return () => {
      alive = false
      window.clearInterval(t)
    }
  }, [onWay])

  const act = async (d: RiderDelivery, stage: 'out_for_delivery' | 'delivered') => {
    if (stage === 'delivered' && !window.confirm(`Mark order #${d.order_number} as delivered?`)) return
    setBusyId(d.id)
    setError('')
    setToast('')
    try {
      const pos = await getGps()
      await setStage(d.id, stage, pos || undefined)
      setToast(stage === 'delivered' ? `Order #${d.order_number} delivered` : `Started delivery #${d.order_number}`)
      await refresh()
    } catch (e: any) {
      setError(e.message || 'Could not update this delivery')
    } finally {
      setBusyId(null)
    }
  }

  // ── Sign-in gate ──
  if (signedIn === false) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f8ff] px-4">
        <form
          className="w-full max-w-sm space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
          onSubmit={async (e) => {
            e.preventDefault()
            setError('')
            try {
              await login(loginForm.username.trim(), loginForm.password)
              await refresh()
            } catch (err: any) {
              setError(err.message || 'Could not sign in')
            }
          }}
        >
          <div className="text-xs font-extrabold uppercase tracking-widest text-sky-600">Delivery rider</div>
          <h1 className="text-xl font-extrabold text-slate-900">Sign in</h1>
          <input
            value={loginForm.username}
            onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            placeholder="Username"
            autoComplete="username"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
          <input
            type="password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            placeholder="Password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
          {error && <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{error}</div>}
          <button className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-extrabold text-white">Sign in</button>
        </form>
      </div>
    )
  }

  const onWayList = deliveries.filter((d) => d.status === 'out_for_delivery')
  const readyList = deliveries.filter((d) => d.status !== 'out_for_delivery')

  return (
    <div className="min-h-screen bg-[#f4f8ff] pb-12">
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <div className="min-w-0">
          <div className="truncate text-base font-extrabold text-slate-900">My deliveries</div>
          <div className="text-xs text-slate-500">
            {onWayList.length} on the way · {readyList.length} ready
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {gpsState === 'on' && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700">
              ● GPS live
            </span>
          )}
          {gpsState === 'denied' && (
            <span className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[11px] font-extrabold text-red-700">
              Allow location
            </span>
          )}
          <button onClick={refresh} disabled={loading} aria-label="Refresh" className="rounded-xl border border-slate-200 p-2 text-slate-600">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={async () => {
              await logout().catch(() => {})
              setDeliveries([])
              setSignedIn(false)
            }}
            aria-label="Sign out"
            className="rounded-xl border border-slate-200 p-2 text-slate-600"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-2xl space-y-3 p-4">
        {toast && <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">{toast}</div>}

        {signedIn && (
          <div>
            <button
              type="button"
              onClick={() => setShopOpen((v) => !v)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-sky-300 bg-white py-3 text-sm font-extrabold text-sky-700 shadow-sm"
            >
              <MessageCircle className="h-4 w-4" /> {shopOpen ? 'Hide messages from the shop' : 'Messages from the shop'}
            </button>
            {shopOpen && (
              <div className="mt-2">
                <OrderChat endpoint="/api/order-chat/rider/me" myRole="rider" title="Shop" />
              </div>
            )}
          </div>
        )}
        {error && <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">{error}</div>}

        {signedIn && !loading && deliveries.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <div className="text-4xl">🛵</div>
            <div className="mt-2 font-extrabold text-slate-800">No deliveries right now</div>
            <div className="mt-1 text-sm text-slate-500">New orders appear here as soon as the shop packs them.</div>
          </div>
        )}

        {deliveries.map((d, idx) => {
          const way = d.status === 'out_for_delivery'
          const busy = busyId === d.id
          const dropoff = d.dropoff
          const unpaid = d.payment_status !== 'success'
          return (
            <article
              key={d.id}
              className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${way ? 'border-sky-300' : 'border-slate-200'}`}
            >
              <div className={`flex items-center justify-between gap-2 px-4 py-2.5 ${way ? 'bg-sky-600 text-white' : 'bg-slate-50 text-slate-700'}`}>
                <div className="text-sm font-extrabold">
                  #{d.order_number} <span className="opacity-70">· Stop {idx + 1}</span>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${way ? 'bg-white/20' : 'bg-amber-100 text-amber-800'}`}>
                  {way ? (d.mine ? 'On the way' : 'With another rider') : d.rider_id ? 'Assigned to you' : 'Ready to go'}
                </span>
              </div>

              <div className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-extrabold text-slate-900">{d.customer_name || 'Customer'}</div>
                    {d.customer_phone && (
                      <a href={`tel:${d.customer_phone}`} className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-sky-700 underline">
                        <Phone className="h-3.5 w-3.5" /> {d.customer_phone}
                      </a>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-extrabold text-slate-900">₹{Number(d.total_amount).toFixed(0)}</div>
                    <div className={`text-[11px] font-extrabold ${unpaid ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {unpaid ? 'Collect payment' : 'Paid'}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 p-3 text-sm font-semibold text-sky-950">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>{d.shipping_address || 'Address not given'}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={dropoff ? mapsDirectionsUrl(dropoff) : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.shipping_address || '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-300 py-2.5 text-xs font-extrabold text-sky-700"
                  >
                    <Navigation className="h-4 w-4" /> Navigate
                  </a>
                  {d.customer_phone ? (
                    <a href={`tel:${d.customer_phone}`} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 py-2.5 text-xs font-extrabold text-slate-700">
                      <Phone className="h-4 w-4" /> Call customer
                    </a>
                  ) : (
                    <span />
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setChatOpen((s) => ({ ...s, [d.id]: !s[d.id] }))}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-300 py-2.5 text-xs font-extrabold text-sky-700"
                  >
                    <MessageCircle className="h-4 w-4" /> {chatOpen[d.id] ? 'Hide chat' : 'Chat with customer'}
                  </button>
                  {chatOpen[d.id] && (
                    <div className="mt-2">
                      <OrderChat endpoint={`/api/order-chat/order/${d.id}`} myRole="rider" title={`Customer · #${d.order_number}`} />
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-1">
                  {!way && (
                    <button
                      disabled={busy}
                      onClick={() => act(d, 'out_for_delivery')}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sky-600 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
                    >
                      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Bike className="h-4 w-4" />}
                      {d.rider_id ? 'Start delivery' : 'Take & start'}
                    </button>
                  )}
                  {way && d.mine && (
                    <button
                      disabled={busy}
                      onClick={() => act(d, 'delivered')}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white disabled:opacity-50"
                    >
                      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                      Mark delivered
                    </button>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
