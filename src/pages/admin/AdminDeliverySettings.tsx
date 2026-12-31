import { useState, useEffect } from 'react'
import { Truck, Save, Calendar, Clock, AlertTriangle, MapPin, Locate, Search, Plus, Trash2, CheckCircle2 } from 'lucide-react'

const req = (m: string, p: string, b?: any) => fetch('/api' + p, {
  method: m, credentials: 'include',
  headers: { 'Content-Type': 'application/json' },
  body: b ? JSON.stringify(b) : undefined
}).then(r => r.json())

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const RADIUS_PRESETS = [5, 10, 15, 20, 25]

export default function AdminDeliverySettings() {
  const [form, setForm] = useState<any>({
    delivery_days: '0,1,2,3,4,5,6',
    delivery_time_start: '07:00',
    delivery_time_end: '20:00',
    cutoff_time: '19:30',
    cutoff_message: 'Order before 7:30 PM for same-day fresh produce delivery',
    holiday_dates: '',
    store_area_name: 'Chennai Main Shop',
    store_lat: '13.0827',
    store_lng: '80.2707',
    max_delivery_km: '10',
    out_of_range_message: 'Sorry, fresh produce delivery is currently available only within 10 km of our shop.',
    service_zones: [],
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newHoliday, setNewHoliday] = useState('')

  // Store geocoding / GPS helpers
  const [storeSearch, setStoreSearch] = useState('')
  const [locatingStore, setLocatingStore] = useState(false)

  // Extra service zone builder
  const [zoneQuery, setZoneQuery] = useState('')
  const [zoneRadius, setZoneRadius] = useState('10')
  const [addingZone, setAddingZone] = useState(false)

  useEffect(() => {
    req('GET', '/delivery/settings').then(r => {
      if (r && (r.delivery_days !== undefined || r.max_delivery_km !== undefined)) {
        setForm((f: any) => ({
          ...f,
          ...r,
          service_zones: Array.isArray(r.service_zones) ? r.service_zones : [],
        }))
      }
    }).finally(() => setLoading(false))
  }, [])

  const rawDays = Array.isArray(form.delivery_days) ? form.delivery_days.join(',') : String(form.delivery_days || '0,1,2,3,4,5,6')
  const selectedDays = rawDays.split(',').filter(Boolean).map(Number).filter((n: number) => !Number.isNaN(n))

  const toggleDay = (dayNum: number) => {
    const current = new Set(selectedDays)
    if (current.has(dayNum)) current.delete(dayNum)
    else current.add(dayNum)
    setForm((f: any) => ({ ...f, delivery_days: [...current].sort().join(',') }))
  }

  const holidays = String(form.holiday_dates || '').split(',').filter(Boolean)

  const addHoliday = () => {
    if (!newHoliday) return
    const updated = [...holidays, newHoliday].join(',')
    setForm((f: any) => ({ ...f, holiday_dates: updated }))
    setNewHoliday('')
  }

  const removeHoliday = (date: string) => {
    const updated = holidays.filter((d: string) => d !== date).join(',')
    setForm((f: any) => ({ ...f, holiday_dates: updated }))
  }

  const detectStoreGps = () => {
    if (!navigator.geolocation) { alert('Geolocation not supported by this browser. Use Find Area / pincode instead.'); return }
    if (!window.isSecureContext) { alert('GPS needs a secure (https) page. Open the admin site over https, or use Find Area / pincode instead.'); return }
    setLocatingStore(true)

    const onSuccess = async (pos: GeolocationPosition) => {
      const lat = pos.coords.latitude.toFixed(6)
      const lng = pos.coords.longitude.toFixed(6)
      let areaName = form.store_area_name
      try {
        const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=14`)
        const data = await resp.json()
        areaName = data.address?.suburb || data.address?.neighbourhood || data.address?.city || data.address?.town || areaName
      } catch {}
      setForm((f: any) => ({ ...f, store_lat: lat, store_lng: lng, store_area_name: areaName }))
      setLocatingStore(false)
    }

    const onError = (err: GeolocationPositionError) => {
      setLocatingStore(false)
      if (err.code === err.PERMISSION_DENIED) {
        alert('Location permission is blocked for this site. On Android: open the browser menu > Site settings (or the lock icon beside the address) > Location > Allow, then reload. Or use Find Area / pincode instead.')
      } else if (err.code === err.POSITION_UNAVAILABLE) {
        alert('Phone could not get a location. Turn on Location (GPS) in Android settings, then try again, or use Find Area / pincode.')
      } else {
        alert('Location request timed out. Move near a window or turn on GPS, then try again, or use Find Area / pincode.')
      }
    }

    // First try high accuracy; on Android this often times out indoors, so fall back to network location.
    navigator.geolocation.getCurrentPosition(onSuccess, (err) => {
      if (err.code === err.PERMISSION_DENIED) { onError(err); return }
      navigator.geolocation.getCurrentPosition(onSuccess, onError, { enableHighAccuracy: false, timeout: 15000, maximumAge: 60000 })
    }, { enableHighAccuracy: true, timeout: 10000 })
  }

  const geocodeStoreArea = async () => {
    if (!storeSearch.trim()) return
    setLocatingStore(true)
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(storeSearch.trim())}&countrycodes=in&format=json&limit=1`)
      const results = await resp.json()
      if (results && results.length > 0) {
        const hit = results[0]
        const shortName = hit.display_name.split(',').slice(0, 2).join(',').trim()
        setForm((f: any) => ({
          ...f,
          store_area_name: shortName,
          store_lat: Number(hit.lat).toFixed(6),
          store_lng: Number(hit.lon).toFixed(6),
        }))
        setStoreSearch('')
      } else {
        alert('Area not found. Try adding city or pincode (e.g. "Anna Nagar, Chennai" or "600040").')
      }
    } catch {
      alert('Failed to look up coordinates.')
    }
    setLocatingStore(false)
  }

  const addServiceZone = async () => {
    if (!zoneQuery.trim()) return
    setAddingZone(true)
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(zoneQuery.trim())}&countrycodes=in&format=json&limit=1`)
      const results = await resp.json()
      if (results && results.length > 0) {
        const hit = results[0]
        const shortName = hit.display_name.split(',').slice(0, 2).join(',').trim()
        const newZone = {
          id: Date.now(),
          name: shortName,
          lat: Number(hit.lat).toFixed(6),
          lng: Number(hit.lon).toFixed(6),
          radius_km: Number(zoneRadius) || 10,
        }
        setForm((f: any) => ({
          ...f,
          service_zones: [...(f.service_zones || []), newZone],
        }))
        setZoneQuery('')
      } else {
        alert('Could not find that area/pincode. Try adding city name (e.g. "Tambaram, Chennai").')
      }
    } catch {
      alert('Failed to search area.')
    }
    setAddingZone(false)
  }

  const removeServiceZone = (id: any) => {
    setForm((f: any) => ({
      ...f,
      service_zones: (f.service_zones || []).filter((z: any) => z.id !== id),
    }))
  }

  const save = async () => {
    setSaving(true)
    const r = await req('POST', '/delivery/settings', form)
    setSaving(false)
    if (r?.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } else {
      alert(r?.error || 'Failed to save delivery settings')
    }
  }

  if (loading) return <div className="loader">Loading delivery settings...</div>

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
            <Truck className="w-5 h-5 text-brand-500" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Delivery Schedule &amp; Radius Zones</h1>
            <p className="text-xs text-gray-500">Configure delivery days, store location, and custom km radius coverage</p>
          </div>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
            <CheckCircle2 className="w-4 h-4" /> Settings Saved!
          </span>
        )}
      </div>

      {/* 1. Primary Delivery Range & Radius (km) */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brand-500" />
            <h2 className="font-bold text-gray-900">Store Location &amp; Delivery Radius (km)</h2>
          </div>
          <button
            type="button"
            onClick={detectStoreGps}
            disabled={locatingStore}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-50 disabled:opacity-50"
          >
            <Locate className="w-3.5 h-3.5" />
            {locatingStore ? 'Locating...' : 'Optional: use phone GPS'}
          </button>
        </div>

        <p className="text-xs text-gray-500">
          Step 1: type your shop <strong>area or pincode</strong> and press <strong>Find Area</strong> to set the store location. Then set your delivery radius (e.g. <strong>10 km</strong>). Customers outside your covered radius will see your custom out-of-range notice.
        </p>

        {/* Quick Area / Pincode Lookup (primary) */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              value={storeSearch}
              onChange={e => setStoreSearch(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), geocodeStoreArea())}
              placeholder="Shop area or pincode (e.g. Royapuram, Chennai / 600013)"
              className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <button
            type="button"
            onClick={geocodeStoreArea}
            disabled={locatingStore || !storeSearch.trim()}
            className="px-5 py-2.5 bg-brand-500 border border-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 whitespace-nowrap"
          >
            {locatingStore ? 'Finding...' : 'Find Area'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-700 mb-1">Shop / Hub Name</label>
            <input
              value={form.store_area_name || ''}
              onChange={e => setForm((f: any) => ({ ...f, store_area_name: e.target.value }))}
              placeholder="Main Shop"
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Store Latitude</label>
            <input
              type="number"
              step="0.000001"
              value={form.store_lat}
              onChange={e => setForm((f: any) => ({ ...f, store_lat: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Store Longitude</label>
            <input
              type="number"
              step="0.000001"
              value={form.store_lng}
              onChange={e => setForm((f: any) => ({ ...f, store_lng: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Max Radius (km)</label>
            <input
              type="number"
              step="0.5"
              min="1"
              value={form.max_delivery_km}
              onChange={e => setForm((f: any) => ({ ...f, max_delivery_km: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-brand-600 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
        </div>

        {/* Quick Radius Presets */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500 font-medium">Quick Radius:</span>
          {RADIUS_PRESETS.map(km => (
            <button
              key={km}
              type="button"
              onClick={() => setForm((f: any) => ({
                ...f,
                max_delivery_km: String(km),
                out_of_range_message: `Sorry, fresh produce delivery is currently available only within ${km} km of our shop.`,
              }))}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors ${
                Number(form.max_delivery_km) === km
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-rose-50 hover:border-rose-200'
              }`}
            >
              {km} km
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Out of Range Message</label>
          <input
            value={form.out_of_range_message || ''}
            onChange={e => setForm((f: any) => ({ ...f, out_of_range_message: e.target.value }))}
            placeholder="Sorry, fresh produce delivery is currently available only within 10 km..."
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
      </div>

      {/* 2. Additional Service Areas / Custom Radius Zones */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-sm">
        <div>
          <h2 className="font-bold text-gray-900 text-sm">Additional Delivery Areas &amp; Radius (Optional)</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Deliver around multiple neighborhoods or branch hubs? Add any area or pincode below with its own km radius (e.g. 10 km).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            value={zoneQuery}
            onChange={e => setZoneQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addServiceZone())}
            placeholder="Area or pincode (e.g. Tambaram, Chennai or 600045)"
            className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
          />
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              step="0.5"
              value={zoneRadius}
              onChange={e => setZoneRadius(e.target.value)}
              className="w-24 px-3 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="km"
            />
            <span className="text-xs text-gray-500 font-semibold">km</span>
            <button
              type="button"
              onClick={addServiceZone}
              disabled={addingZone || !zoneQuery.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 disabled:opacity-50 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> {addingZone ? 'Adding...' : 'Add Area'}
            </button>
          </div>
        </div>

        {(form.service_zones || []).length > 0 ? (
          <div className="space-y-2">
            {(form.service_zones || []).map((z: any) => (
              <div key={z.id || z.name} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900 truncate">{z.name}</p>
                  <p className="text-[11px] text-gray-500">
                    Radius: <strong className="text-brand-600">{z.radius_km} km</strong> · ({z.lat}, {z.lng})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeServiceZone(z.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400 italic">No extra zones added — using primary shop radius ({form.max_delivery_km} km).</p>
        )}
      </div>

      {/* 3. Delivery Days */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-brand-500" />
          <h2 className="font-bold text-gray-900">Delivery Days</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DAYS.map((name, idx) => {
            const active = selectedDays.includes(idx)
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleDay(idx)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                  active
                    ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
                    : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-rose-50'
                }`}
              >
                {name}
              </button>
            )
          })}
        </div>
      </div>

      {/* 4. Delivery Timing & Cutoff */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-brand-500" />
          <h2 className="font-bold text-gray-900">Delivery Hours &amp; Order Cutoff</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Start Time</label>
            <input
              type="time"
              value={form.delivery_time_start || '07:00'}
              onChange={e => setForm((f: any) => ({ ...f, delivery_time_start: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">End Time</label>
            <input
              type="time"
              value={form.delivery_time_end || '20:00'}
              onChange={e => setForm((f: any) => ({ ...f, delivery_time_end: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Same-Day Cutoff</label>
            <input
              type="time"
              value={form.cutoff_time || '19:30'}
              onChange={e => setForm((f: any) => ({ ...f, cutoff_time: e.target.value }))}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Cutoff Notice</label>
          <input
            value={form.cutoff_message || ''}
            onChange={e => setForm((f: any) => ({ ...f, cutoff_message: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
      </div>

      {/* 5. Holidays */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <h2 className="font-bold text-gray-900">Holiday / Off Dates</h2>
        </div>
        <div className="flex gap-2 mb-3">
          <input
            type="date"
            value={newHoliday}
            onChange={e => setNewHoliday(e.target.value)}
            className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
          />
          <button
            type="button"
            onClick={addHoliday}
            className="px-4 py-2.5 bg-amber-100 text-amber-700 text-sm font-semibold rounded-xl hover:bg-amber-200 transition-colors"
          >
            Add
          </button>
        </div>
        {holidays.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {holidays.map((d: string) => (
              <span key={d} className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-lg text-xs font-medium text-amber-800">
                {new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                <button type="button" onClick={() => removeHoliday(d)} className="text-amber-400 hover:text-amber-700 font-bold">×</button>
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400 italic">No holidays set</p>
        )}
      </div>

      {/* Save */}
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="flex items-center justify-center gap-2 w-full py-3.5 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50 shadow-sm"
      >
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Delivery & Radius Settings'}
      </button>
    </div>
  )
}
