import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Search, ShoppingCart, User, MapPin, ChevronDown, X, Zap,
  Locate, CheckCircle2, AlertTriangle, Loader2
} from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useLang } from '../../context/LangContext'

const SEARCH_SUGGESTIONS = [
  'Country Tomato',
  'Sambar Shallots',
  'Yelakki Banana',
  'Fresh Coriander',
  'Ooty Carrot',
  'Banganapalli Mango',
  'Palak Spinach',
]

const LS_LOC_NAME = 'chennai_daily_fresh_location'
const LS_LOC_DATA = 'chennai_daily_fresh_location_data'

interface LocationMeta {
  name: string
  lat?: number
  lng?: number
  in_range?: boolean
  distance_km?: number
  max_km?: number
  nearest_zone?: string
  message?: string
}

function readStoredLocation(): LocationMeta | null {
  try {
    const raw = localStorage.getItem(LS_LOC_DATA)
    if (raw) return JSON.parse(raw)
    const legacy = localStorage.getItem(LS_LOC_NAME)
    if (legacy && legacy !== 'Set delivery location') return { name: legacy, in_range: true }
    return null
  } catch {
    return null
  }
}

export default function StoreHeader() {
  const { totalItems } = useCart()
  const { lang, toggleLang } = useLang()
  const [searchQuery, setSearchQuery] = useState('')
  const [placeholderIdx, setPlaceholderIdx] = useState(0)
  const [locMeta, setLocMeta] = useState<LocationMeta | null>(() => readStoredLocation())
  const [showLocationModal, setShowLocationModal] = useState(false)
  const [promptedOnSearch, setPromptedOnSearch] = useState(false)
  const [areaQuery, setAreaQuery] = useState('')
  const [areaResults, setAreaResults] = useState<any[]>([])
  const [searchingArea, setSearchingArea] = useState(false)
  const [locatingGps, setLocatingGps] = useState(false)
  const [locError, setLocError] = useState('')
  const desktopSearchRef = useRef<HTMLInputElement | null>(null)
  const mobileSearchRef = useRef<HTMLInputElement | null>(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  // Category pages: no shadow under the header, so no grey line across the page
  const onCategoryPage = pathname === '/categories' || pathname.startsWith('/products/category/')

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length)
    }, 2200)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handler = () => setShowLocationModal(true)
    window.addEventListener('vfm:open-location-modal', handler)
    return () => window.removeEventListener('vfm:open-location-modal', handler)
  }, [])

  const verifyAndSaveLocation = async (name: string, lat: number, lng: number) => {
    setLocError('')
    try {
      const r = await fetch(`/api/delivery/check-range?lat=${lat}&lng=${lng}`)
      const range = await r.json()
      const meta: LocationMeta = {
        name,
        lat,
        lng,
        in_range: range.in_range !== false,
        distance_km: range.distance_km,
        max_km: range.max_km,
        nearest_zone: range.nearest_zone,
        message: range.message,
      }
      setLocMeta(meta)
      localStorage.setItem(LS_LOC_NAME, name)
      localStorage.setItem(LS_LOC_DATA, JSON.stringify(meta))
      window.dispatchEvent(new CustomEvent('vfm:location-updated', { detail: meta }))
      if (meta.in_range) {
        setTimeout(() => setShowLocationModal(false), 750)
      }
    } catch {
      const meta: LocationMeta = { name, lat, lng, in_range: true }
      setLocMeta(meta)
      localStorage.setItem(LS_LOC_NAME, name)
      localStorage.setItem(LS_LOC_DATA, JSON.stringify(meta))
      setShowLocationModal(false)
    }
  }

  const detectCurrentLocation = () => {
    setLocError('')
    if (!navigator.geolocation) {
      setLocError('GPS location is not supported by your browser. Please search your area or pincode below.')
      return
    }
    setLocatingGps(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = Number(pos.coords.latitude.toFixed(6))
          const lng = Number(pos.coords.longitude.toFixed(6))
          let areaLabel = `${lat.toFixed(3)}, ${lng.toFixed(3)}`
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&zoom=15`)
            const data = await res.json()
            const parts = [
              data.address?.suburb || data.address?.neighbourhood || data.address?.village,
              data.address?.city || data.address?.town || data.address?.state_district,
            ].filter(Boolean)
            if (parts.length) areaLabel = parts.join(', ')
            else if (data.display_name) areaLabel = data.display_name.split(',').slice(0, 2).join(',').trim()
          } catch {}
          await verifyAndSaveLocation(areaLabel, lat, lng)
        } finally {
          setLocatingGps(false)
        }
      },
      () => {
        setLocatingGps(false)
        setLocError('Location permission denied. Please allow GPS access or search your area/pincode below.')
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const searchAreaByText = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    const q = areaQuery.trim()
    if (!q) return
    setSearchingArea(true)
    setLocError('')
    try {
      if (/^\d{6}$/.test(q)) {
        const res = await fetch(`/api/delivery/check-pincode?pincode=${encodeURIComponent(q)}`)
        const data = await res.json()
        if (res.ok && data.lat && data.lng) {
          const shortLabel = data.city ? `${q}, ${data.city}` : `Pincode ${q}`
          setAreaResults([])
          setAreaQuery('')
          await verifyAndSaveLocation(shortLabel, Number(data.lat), Number(data.lng))
          setSearchingArea(false)
          return
        }
      }
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&countrycodes=in&format=json&addressdetails=1&limit=5`
      )
      const data = await res.json()
      setAreaResults(Array.isArray(data) ? data : [])
      if (!data?.length) {
        setLocError('No matching area found. Try entering your 6-digit pincode or neighborhood + Chennai.')
      }
    } catch {
      setLocError('Could not search location right now.')
    }
    setSearchingArea(false)
  }

  const handleSearchFocus = () => {
    if (!locMeta && !promptedOnSearch) {
      setPromptedOnSearch(true)
      desktopSearchRef.current?.blur()
      mobileSearchRef.current?.blur()
      setShowLocationModal(true)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!locMeta && !promptedOnSearch) {
      setPromptedOnSearch(true)
      setShowLocationModal(true)
      return
    }
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const locationDisplay = locMeta?.name || 'Select Chennai location'
  const isOutOfRange = locMeta && locMeta.in_range === false
  const placeholderText = `Search for "${SEARCH_SUGGESTIONS[placeholderIdx]}"`

  return (
    <>
      <header className={`sticky top-0 z-50 bg-gradient-to-r from-[#3B007A] via-[#4A0094] to-[#3B007A] text-white ${onCategoryPage ? '' : 'shadow-md'}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          {/* Desktop Header — Zepto Quick-Commerce Bar */}
          <div className="hidden lg:flex items-center justify-between gap-5 h-[74px]">
            {/* Brand Logo + Wordmark */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0 group">
              <img
                src="/images/chennai-daily-fresh-logo.jpg"
                alt="Chennai Daily Fresh"
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover ring-2 ring-emerald-400/90 shadow-sm group-hover:scale-105 transition-transform"
              />
              <div className="leading-tight">
                <span className="block font-extrabold text-white text-[17px] tracking-tight">
                  Chennai Daily Fresh
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 tracking-wider uppercase">
                  <Zap className="w-3 h-3 fill-current" /> 15 Mins Delivery
                </span>
              </div>
            </Link>

            {/* Zepto-Style Location + ETA Selector */}
            <button
              type="button"
              onClick={() => setShowLocationModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-left transition-colors flex-shrink-0"
            >
              <MapPin className={`w-4 h-4 flex-shrink-0 ${isOutOfRange ? 'text-amber-300' : 'text-emerald-300'}`} />
              <div className="leading-tight">
                <span className="block text-[10px] font-bold text-emerald-300 uppercase tracking-wide">
                  {locMeta
                    ? isOutOfRange
                      ? `Outside ${locMeta.max_km || 10} km zone`
                      : `Delivery in 15 mins${locMeta.distance_km !== undefined ? ` · ${locMeta.distance_km} km` : ''}`
                    : 'Delivery in 15 mins'}
                </span>
                <span className="flex items-center gap-1 text-xs font-semibold text-white max-w-[165px] truncate">
                  {locationDisplay}
                  <ChevronDown className="w-3.5 h-3.5 flex-shrink-0 text-purple-200" />
                </span>
              </div>
            </button>

            {/* Centered Crisp White Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-zepto-700" />
                <input
                  ref={desktopSearchRef}
                  type="text"
                  value={searchQuery}
                  onFocus={handleSearchFocus}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={placeholderText}
                  className="w-full h-11 pl-10 pr-4 bg-white text-gray-900 placeholder-gray-500 rounded-xl text-sm font-medium focus:ring-2 focus:ring-brand-400 outline-none transition-all shadow-sm"
                />
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white transition-colors border border-white/15"
                title="Switch Language"
              >
                {lang === 'en' ? 'தமிழ்' : 'ENG'}
              </button>

              <Link
                to="/account"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors"
              >
                <User className="w-5 h-5 text-white" />
                <span className="text-sm font-semibold text-white">Profile</span>
              </Link>

              <Link
                to="/cart"
                className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold shadow-sm transition-colors"
              >
                <ShoppingCart className="w-4 h-4 text-white" />
                <span className="text-sm">Cart</span>
                {totalItems > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 bg-white text-brand-600 text-[11px] font-extrabold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Mobile Header — Zepto Compact Layout with Brand Name */}
          <div className="lg:hidden py-2.5 space-y-2">
            {/* Row 1: Logo + Chennai Daily Fresh Name + Actions */}
            <div className="flex items-center justify-between gap-2">
              <Link to="/" className="flex items-center gap-2.5 min-w-0 flex-1">
                <img
                  src="/images/chennai-daily-fresh-logo.jpg"
                  alt="Chennai Daily Fresh"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400/90 shadow-sm flex-shrink-0"
                />
                <div className="min-w-0 leading-tight">
                  <span className="block font-extrabold text-white text-[15px] sm:text-[17px] tracking-tight truncate">
                    Chennai Daily Fresh
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 uppercase tracking-wide">
                    <Zap className="w-3 h-3 fill-current flex-shrink-0" /> 15 Mins Delivery
                  </span>
                </div>
              </Link>

              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="px-2 py-1 rounded-lg bg-white/15 border border-white/15 text-[10.5px] font-bold text-white"
                >
                  {lang === 'en' ? 'தமிழ்' : 'ENG'}
                </button>
                <Link to="/account" aria-label="My Account" className="p-2 rounded-full bg-white/10 border border-white/20">
                  <User className="w-4 h-4 text-white" />
                </Link>
              </div>
            </div>

            {/* Row 2: Location Selector */}
            <button
              type="button"
              onClick={() => setShowLocationModal(true)}
              className="flex items-center gap-1.5 text-xs font-semibold text-purple-100 hover:text-white"
            >
              <MapPin className={`w-3.5 h-3.5 flex-shrink-0 ${isOutOfRange ? 'text-amber-300' : 'text-emerald-300'}`} />
              <span className="truncate max-w-[240px] sm:max-w-[340px]">
                {locationDisplay}
                {locMeta?.distance_km !== undefined ? ` (${locMeta.distance_km} km)` : ''}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-purple-200 flex-shrink-0" />
            </button>

            {/* Row 2: Full-width White Search Input */}
            <form onSubmit={handleSearch}>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zepto-700" />
                <input
                  ref={mobileSearchRef}
                  type="text"
                  value={searchQuery}
                  onFocus={handleSearchFocus}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={placeholderText}
                  className="w-full h-10 pl-9 pr-4 bg-white text-gray-900 placeholder-gray-500 rounded-xl text-[13px] font-medium focus:ring-2 focus:ring-brand-400 outline-none shadow-sm"
                />
              </div>
            </form>
          </div>
        </div>

        {/* Out-of-Range Strip Banner */}
        {isOutOfRange && (
          <div className="bg-amber-400 text-zepto-900 px-4 py-1.5 text-center text-xs font-bold flex items-center justify-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{locMeta?.message || `Outside our ${locMeta?.max_km || 10} km delivery radius`}</span>
            <button
              type="button"
              onClick={() => setShowLocationModal(true)}
              className="underline ml-1 font-extrabold"
            >
              Change
            </button>
          </div>
        )}
      </header>

      {/* Customer GPS & Delivery Radius Check Modal */}
      {showLocationModal && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowLocationModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-5 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-zepto-50 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-zepto-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-base">Select Delivery Location</h3>
                  <p className="text-[11px] text-gray-500">15-min express vegetables &amp; fruits delivery</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowLocationModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <button
              type="button"
              onClick={detectCurrentLocation}
              disabled={locatingGps}
              className="w-full flex items-center justify-center gap-2 py-3 bg-zepto-700 hover:bg-zepto-800 text-white font-bold rounded-xl shadow-sm transition-colors disabled:opacity-60 text-sm"
            >
              {locatingGps ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Detecting your GPS location...
                </>
              ) : (
                <>
                  <Locate className="w-4 h-4" /> Use My Current Location
                </>
              )}
            </button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-[11px] text-gray-400 font-medium">or search your area / pincode</span>
              </div>
            </div>

            <form onSubmit={searchAreaByText} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={areaQuery}
                  onChange={(e) => setAreaQuery(e.target.value)}
                  placeholder="Enter pincode or area (e.g. Anna Nagar / 600040)"
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={searchingArea || !areaQuery.trim()}
                className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl disabled:opacity-50"
              >
                {searchingArea ? '...' : 'Check'}
              </button>
            </form>

            {areaResults.length > 0 && (
              <div className="max-h-44 overflow-y-auto divide-y divide-gray-100 border border-gray-200 rounded-xl">
                {areaResults.map((hit: any, idx: number) => {
                  const shortLabel = hit.display_name.split(',').slice(0, 3).join(',').trim()
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setAreaResults([])
                        setAreaQuery('')
                        verifyAndSaveLocation(shortLabel, Number(hit.lat), Number(hit.lon))
                      }}
                      className="w-full text-left px-3.5 py-2.5 hover:bg-zepto-50 transition-colors flex items-start gap-2"
                    >
                      <MapPin className="w-4 h-4 text-zepto-700 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-800 leading-snug">{hit.display_name}</span>
                    </button>
                  )
                })}
              </div>
            )}

            {locError && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                {locError}
              </p>
            )}

            {locMeta && (
              <div
                className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
                  locMeta.in_range === false
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {locMeta.in_range === false ? (
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="text-xs leading-relaxed">
                  <p className="font-bold">{locMeta.name}</p>
                  <p className="mt-0.5">
                    {locMeta.message ||
                      (locMeta.in_range === false
                        ? `Outside our ${locMeta.max_km || 10} km delivery radius.`
                        : `Great! Fresh 15-min delivery is available at your location.`)}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowLocationModal(false)
                  setTimeout(() => {
                    desktopSearchRef.current?.focus()
                    mobileSearchRef.current?.focus()
                  }, 50)
                }}
                className="text-xs text-gray-500 hover:text-gray-800 font-medium"
              >
                Continue browsing produce →
              </button>
              {locMeta && (
                <button
                  type="button"
                  onClick={() => setShowLocationModal(false)}
                  className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold rounded-lg"
                >
                  Done
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
