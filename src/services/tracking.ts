// Delivery tracking API (customer tracking, rider workspace, admin live board).
const BASE = '/api/tracking'

async function call<T = any>(method: string, path: string, body?: any): Promise<T> {
  const res = await fetch(BASE + path, {
    method,
    credentials: 'include',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || res.statusText)
  return data as T
}

export type LatLng = { lat: number; lng: number }

export type TrackData = {
  order_number: string
  status: string
  label: string
  cancelled: boolean
  steps: { key: string; label: string }[]
  current_step: number
  customer_first_name: string
  address: string
  total_amount: number
  updated_at: string
  out_for_delivery_at: string | null
  delivered_at: string | null
  store: { name: string; lat: number; lng: number }
  dropoff: LatLng | null
  rider: {
    name: string
    phone: string | null
    lat: number | null
    lng: number | null
    loc_at: string | null
  } | null
}

export type RiderDelivery = {
  id: number
  order_number: string
  status: string
  customer_name: string
  customer_phone: string
  shipping_address: string
  total_amount: number
  payment_status: string
  payment_method: string | null
  rider_id: number | null
  mine: boolean
  item_count: number
  created_at: string
  out_for_delivery_at: string | null
  dropoff: LatLng | null
}

export type Rider = {
  id: number
  username: string
  first_name: string | null
  phone: string | null
  is_active: boolean
  rider_lat: number | null
  rider_lng: number | null
  rider_loc_at: string | null
  active_count: number
  online: boolean
}

export type BoardOrder = RiderDelivery & {
  customer_phone: string
  rider_first: string | null
  rider_username: string | null
  rider_phone: string | null
  rider_lat: number | null
  rider_lng: number | null
  rider_loc_at: string | null
}

export type AdminBoard = {
  store: { name: string; lat: number; lng: number }
  riders: Rider[]
  orders: BoardOrder[]
}

export const trackOrder = (code: string, phone: string) =>
  call<TrackData>('GET', `/track/${encodeURIComponent(code)}?phone=${encodeURIComponent(phone)}`)

export const riderDeliveries = () => call<{ deliveries: RiderDelivery[] }>('GET', '/rider/deliveries')
export const setStage = (orderId: number, stage: 'out_for_delivery' | 'delivered', gps?: LatLng) =>
  call('POST', `/rider/orders/${orderId}/stage`, { stage, ...(gps || {}) })
export const sendLocation = (p: LatLng) => call('POST', '/rider/location', p)

export const adminBoard = () => call<AdminBoard>('GET', '/admin/board')
export const assignRider = (orderId: number, riderId: number | null) =>
  call('POST', `/admin/orders/${orderId}/assign`, { rider_id: riderId })
export const createRider = (d: { username: string; password: string; first_name: string; phone: string }) =>
  call('POST', '/admin/riders', d)

// Straight-line distance in metres
export function distanceM(a: LatLng, b: LatLng): number {
  const R = 6371000
  const toRad = (x: number) => (x * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)))
}

export function formatDistance(m: number): string {
  return m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`
}

// Rough city ETA: about 20 km/h average, never under 3 minutes
export function etaMinutes(m: number): number {
  return Math.max(3, Math.round(m / 333))
}

export function timeAgo(iso: string | null | undefined, nowMs = Date.now()): string {
  if (!iso) return 'never'
  const s = Math.max(0, Math.round((nowMs - new Date(iso).getTime()) / 1000))
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.round(s / 60)} min ago`
  if (s < 86400) return `${Math.round(s / 3600)} h ago`
  return new Date(iso).toLocaleDateString()
}

export const mapsDirectionsUrl = (p: LatLng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`

export const isPhone10 = (s: string) => s.replace(/\D/g, '').length >= 10
