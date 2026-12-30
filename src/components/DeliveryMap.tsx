import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Live delivery map on OpenStreetMap tiles (free, no API key), with a muted base colour so the
// route and markers stand out.
// The route follows roads from the public OSRM router; if that is unavailable it falls back to a
// dashed straight line so the map always shows where the rider is.

export type MapMarker = {
  id: string
  lat: number
  lng: number
  kind: 'store' | 'rider' | 'riderOffline' | 'dropoff'
  title: string
  subtitle?: string
}

type Props = {
  markers: MapMarker[]
  // Straight dashed lines between two marker ids (used on the admin board)
  lines?: { from: string; to: string }[]
  // One road-following route between two marker ids (used on the customer page)
  roadRoute?: { from: string; to: string } | null
  // Change this value to re-centre the map on the markers
  fitKey: string
  height?: number
}

// Simple line icons (24x24 grid, stroked) so they stay crisp at any size
const GLYPH: Record<MapMarker['kind'], string> = {
  store:
    '<path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/><path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/>',
  rider:
    '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l3-7h5l3 7"/><path d="M9 10l2-4h2"/>',
  riderOffline:
    '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17l3-7h5l3 7"/><path d="M9 10l2-4h2"/>',
  dropoff: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
}

// Colours per marker kind
const TONE: Record<MapMarker['kind'], { bg: string; ring: string }> = {
  store: { bg: '#0f172a', ring: '#0f172a' },
  rider: { bg: '#2563eb', ring: '#2563eb' },
  riderOffline: { bg: '#94a3b8', ring: '#94a3b8' },
  dropoff: { bg: '#16a34a', ring: '#16a34a' },
}

const CSS = `
.dm-wrap{position:relative;width:64px;height:70px;display:flex;flex-direction:column;align-items:center}
.dm-badge{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;box-shadow:0 6px 16px rgba(15,23,42,.28);border:2.5px solid #fff;box-sizing:border-box}
.dm-badge svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dm-badge.dm-round{border-radius:50%}
.dm-label{margin-top:4px;max-width:92px;padding:2px 8px;border-radius:999px;background:#fff;color:#0f172a;font:700 11px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 2px 8px rgba(15,23,42,.18)}
.dm-rider .dm-badge{position:relative;z-index:1}
.dm-rider::before{content:'';position:absolute;top:-4px;left:50%;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:rgba(37,99,235,.28);animation:dmPulse 2s ease-out infinite;z-index:0}
@keyframes dmPulse{0%{transform:scale(.7);opacity:.9}100%{transform:scale(1.9);opacity:0}}
.dm-offline .dm-badge{opacity:.8}
.dm-offline .dm-label{color:#64748b}
.leaflet-container{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.dm-muted .leaflet-tile-pane{filter:saturate(.45) contrast(.92) brightness(1.06)}
.dm-muted{background:#eef2f6!important}
.leaflet-control-zoom{border:none!important;box-shadow:0 4px 14px rgba(15,23,42,.18)!important;border-radius:12px!important;overflow:hidden}
.leaflet-control-zoom a{width:36px!important;height:36px!important;line-height:36px!important;color:#0f172a!important;border-bottom:1px solid #e2e8f0!important}
.leaflet-control-attribution{font-size:9px!important;background:rgba(255,255,255,.7)!important;border-top-left-radius:6px}
.leaflet-popup-content-wrapper{border-radius:12px;box-shadow:0 8px 24px rgba(15,23,42,.18)}
.leaflet-popup-content{margin:10px 14px;font:500 12px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a}
`

let cssInjected = false
function injectCss() {
  if (cssInjected || typeof document === 'undefined') return
  cssInjected = true
  const s = document.createElement('style')
  s.textContent = CSS
  document.head.appendChild(s)
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

// Route: white casing under a coloured core gives a clear, modern line
const ROUTE_CASING = { color: '#ffffff', weight: 10, opacity: 1, lineCap: 'round' as const, lineJoin: 'round' as const }
const ROUTE_CORE = { color: '#2563eb', weight: 5, opacity: 1, lineCap: 'round' as const, lineJoin: 'round' as const }
const STRAIGHT_STYLE = { color: '#64748b', weight: 3, opacity: 0.8, dashArray: '2 8', lineCap: 'round' as const }

export default function DeliveryMap({ markers, lines = [], roadRoute = null, fitKey, height = 280 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layerRef = useRef<L.LayerGroup | null>(null)
  const fittedKey = useRef<string | null>(null)
  const routeToken = useRef(0)
  const routeCache = useRef<Record<string, [number, number][]>>({})

  // Create the map once
  useEffect(() => {
    injectCss()
    if (!containerRef.current) return
    const map = L.map(containerRef.current, { zoomControl: false, scrollWheelZoom: false, attributionControl: true })
    L.control.zoom({ position: 'bottomright' }).addTo(map)
    map.attributionControl.setPrefix(false)
    map.getContainer().classList.add('dm-muted')
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      referrerPolicy: 'strict-origin-when-cross-origin',
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    map.setView([13.0827, 80.2707], 13)
    mapRef.current = map
    // Re-measure whenever the box changes size (page layout, rotation), so fits stay accurate
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(containerRef.current)
    return () => {
      ro.disconnect()
      map.remove()
      mapRef.current = null
      layerRef.current = null
      fittedKey.current = null
    }
  }, [])

  // Redraw markers and lines whenever the data changes
  useEffect(() => {
    const map = mapRef.current
    const layer = layerRef.current
    if (!map || !layer) return
    layer.clearLayers()
    routeToken.current += 1
    const token = routeToken.current

    const byId = new Map(markers.map((m) => [m.id, m]))

    for (const m of markers) {
      const tone = TONE[m.kind]
      const round = m.kind === 'rider' || m.kind === 'riderOffline'
      const extra = m.kind === 'rider' ? 'dm-rider' : m.kind === 'riderOffline' ? 'dm-offline' : ''
      const icon = L.divIcon({
        className: '',
        html: `<div class="dm-wrap ${extra}"><div class="dm-badge${round ? ' dm-round' : ''}" style="background:${tone.bg}"><svg viewBox="0 0 24 24">${GLYPH[m.kind]}</svg></div><div class="dm-label">${esc(m.title)}</div></div>`,
        iconSize: [64, 70],
        iconAnchor: [32, 19],
        popupAnchor: [0, -22],
      })
      L.marker([m.lat, m.lng], { icon, title: m.title, keyboard: false })
        .bindPopup(`<strong>${esc(m.title)}</strong>${m.subtitle ? `<br/><span style="color:#64748b">${esc(m.subtitle)}</span>` : ''}`)
        .addTo(layer)
    }

    for (const l of lines) {
      const a = byId.get(l.from)
      const b = byId.get(l.to)
      if (a && b) L.polyline([[a.lat, a.lng], [b.lat, b.lng]], STRAIGHT_STYLE).addTo(layer)
    }

    if (roadRoute) {
      const a = byId.get(roadRoute.from)
      const b = byId.get(roadRoute.to)
      if (a && b) {
        const straight = L.polyline([[a.lat, a.lng], [b.lat, b.lng]], STRAIGHT_STYLE).addTo(layer)
        const key = `${a.lat.toFixed(4)},${a.lng.toFixed(4)};${b.lat.toFixed(4)},${b.lng.toFixed(4)}`
        const drawRoad = (coords: [number, number][]) => {
          if (token !== routeToken.current) return // markers changed meanwhile
          straight.remove()
          L.polyline(coords, ROUTE_CASING).addTo(layer)
          L.polyline(coords, ROUTE_CORE).addTo(layer)
        }
        if (routeCache.current[key]) {
          drawRoad(routeCache.current[key])
        } else {
          fetch(
            `https://router.project-osrm.org/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=full&geometries=geojson`
          )
            .then((r) => r.json())
            .then((j) => {
              const coords: [number, number][] | undefined = j?.routes?.[0]?.geometry?.coordinates?.map(
                ([lng, lat]: [number, number]) => [lat, lng] as [number, number]
              )
              if (coords && coords.length > 1) {
                routeCache.current[key] = coords
                drawRoad(coords)
              }
            })
            .catch(() => {}) // keep the straight line
        }
      }
    }

    if (markers.length && fittedKey.current !== fitKey) {
      map.invalidateSize()
      if (markers.length === 1) {
        map.setView([markers[0].lat, markers[0].lng], 15)
      } else {
        map.fitBounds(L.latLngBounds(markers.map((m) => [m.lat, m.lng] as [number, number])), {
          padding: [48, 48],
          maxZoom: 16,
        })
      }
      fittedKey.current = fitKey
    }
  }, [markers, lines, roadRoute, fitKey])

  return (
    <div className="relative z-0 w-full overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200" style={{ height }}>
      <div ref={containerRef} className="h-full w-full" />
    </div>
  )
}
