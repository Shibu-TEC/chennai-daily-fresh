import { usePageMeta } from '../../hooks/usePageMeta'
import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Plus, Minus, Zap } from 'lucide-react'
import api from '../../services/api'
import { useCart } from '../../context/CartContext'
import { useLang } from '../../context/LangContext'

function ProductCard({ p }: { p: any }) {
  const { getQty, addItem, updateQty } = useCart()
  const { lang } = useLang()
  const navigate = useNavigate()
  const qty = getQty(p.id)
  const discount =
    p.offer_price_value && p.base_price_value > p.offer_price_value
      ? Math.round(((p.base_price_value - p.offer_price_value) / p.base_price_value) * 100)
      : null
  const price = p.offer_price_value || p.base_price_value
  const rawImg = p.image_url || '/images/chennai-daily-fresh-logo.jpg'
  const imgSrc = rawImg.includes('images.unsplash.com')
    ? rawImg.replace(/w=\d+/, 'w=360').replace(/q=\d+/, 'q=75') + (rawImg.includes('fm=') ? '' : '&fm=webp')
    : rawImg
  const displayName = lang === 'ta' && p.name_tamil ? p.name_tamil : p.name

  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:border-zepto-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      <div
        className="relative aspect-[4/3.5] bg-[#F8F9FB] cursor-pointer overflow-hidden"
        onClick={() => navigate(`/products/${p.id}`)}
      >
        <img
          src={imgSrc}
          alt={p.name}
          width={360}
          height={315}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
          decoding="async"
          onError={(e: any) => {
            e.target.src = '/images/chennai-daily-fresh-logo.jpg'
          }}
        />
        {discount && discount > 0 && (
          <span className="absolute top-0 left-0 px-2 py-0.5 bg-zepto-700 text-white text-[10px] font-extrabold rounded-br-xl">
            {discount}% OFF
          </span>
        )}
        <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/95 text-zepto-800 text-[9.5px] font-bold rounded-md shadow-sm">
          <Zap className="w-2.5 h-2.5 text-forest-700 fill-current" /> 15 mins
        </span>
      </div>

      <div className="p-2.5 sm:p-3 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="inline-block px-1.5 py-0.5 rounded bg-gray-100 text-[10px] font-semibold text-gray-700">
            {p.display_quantity ? parseFloat(String(p.display_quantity)) : 500} {p.display_unit || 'g'}
          </span>
          {p.sourced_from && (
            <span className="text-[10px] font-semibold text-forest-700 truncate">
              {p.sourced_from}
            </span>
          )}
        </div>

        <h3
          onClick={() => navigate(`/products/${p.id}`)}
          className="text-xs sm:text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 min-h-[34px] cursor-pointer hover:text-zepto-700"
        >
          {displayName}
        </h3>

        <div className="mt-auto pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-baseline gap-1.5 leading-none">
            <span className="text-sm font-extrabold text-gray-900">₹{price}</span>
            {p.offer_price_value && p.base_price_value > p.offer_price_value && (
              <span className="text-[11px] text-gray-500 line-through">₹{p.base_price_value}</span>
            )}
          </div>

          {qty === 0 ? (
            <button
              onClick={() => { if (p.stock_kg > 0) addItem(p) }}
              disabled={p.stock_kg <= 0}
              className={
                p.stock_kg <= 0
                  ? 'w-full sm:w-auto px-3 py-1.5 bg-gray-100 text-gray-400 text-xs font-bold rounded-xl cursor-not-allowed'
                  : 'w-full sm:w-auto px-3.5 py-1.5 bg-[#FFF5F8] border border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white text-xs font-extrabold rounded-xl transition-colors'
              }
            >
              {p.stock_kg <= 0 ? 'Sold' : 'ADD'}
            </button>
          ) : (
            <div className="w-full sm:w-auto flex items-center justify-between bg-brand-500 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => updateQty(p.id, qty - 1)}
                className="px-2.5 py-1.5 text-white hover:bg-brand-600"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 text-white text-xs font-extrabold">{qty}</span>
              <button
                onClick={() => updateQty(p.id, qty + 1)}
                className="px-2.5 py-1.5 text-white hover:bg-brand-600"
                aria-label="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function CategoryList() {
  usePageMeta('All Categories | Chennai Daily Fresh', 'Browse all our fresh categories, delivered in 15 minutes.', '/categories')
  const [categories, setCategories] = useState<any[]>([])
  const [activeCat, setActiveCat] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const productsScrollRef = useRef<HTMLElement | null>(null)
  const { lang } = useLang()

  useEffect(() => {
    api.get('/categories').then(r => {
      const cats = r.data.results || r.data || []
      setCategories(cats)
      const catParam = searchParams.get('cat')
      const matched = catParam ? cats.find((c: any) => String(c.id) === catParam) : null
      if (matched) setActiveCat(matched)
      else if (cats.length > 0) setActiveCat(cats[0])
    })
  }, [])

  useEffect(() => {
    if (!activeCat) return
    setLoading(true)
    api.get(`/products?category=${activeCat.id}&page_size=50`)
      .then(r => setProducts(r.data.results || r.data || []))
      .finally(() => {
        setLoading(false)
        if (productsScrollRef.current) {
          productsScrollRef.current.scrollTop = 0
        }
      })
  }, [activeCat])

  const handleSelectCategory = (c: any) => {
    setActiveCat(c)
    setSearchParams({ cat: String(c.id) }, { replace: true })
  }

  return (
    <div className="max-w-7xl mx-auto bg-[#F4F5F7] flex h-[calc(100dvh-132px)] lg:h-[calc(100dvh-74px)] overflow-hidden">
      {/* Left: Independent Scrollable Category Sidebar (stays in position) */}
      <aside
        className="w-[82px] sm:w-56 flex-shrink-0 border-r border-gray-200/80 h-full overflow-y-auto overscroll-contain bg-white"
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
      >
        <div className="p-1.5 sm:p-3 pb-24 lg:pb-6">
          <h2 className="font-extrabold text-sm text-gray-900 mb-2.5 px-1 hidden sm:block">Categories</h2>
          <div className="space-y-1">
            {categories.map(c => {
              const rawImg = c.image_url || c.image || '/images/chennai-daily-fresh-logo.jpg'
              const thumb = rawImg.includes('images.unsplash.com')
                ? rawImg.replace(/w=\d+/, 'w=160').replace(/q=\d+/, 'q=75') + (rawImg.includes('fm=') ? '' : '&fm=webp')
                : rawImg
              const isSelected = activeCat?.id === c.id
              const label = lang === 'ta' && c.name_tamil ? c.name_tamil : c.name

              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectCategory(c)}
                  className={`w-full flex flex-col sm:flex-row items-center gap-1 sm:gap-3 px-1.5 sm:px-3 py-2 sm:py-2.5 rounded-xl text-center sm:text-left transition-all ${
                    isSelected
                      ? 'bg-zepto-50 border border-zepto-200 shadow-sm'
                      : 'hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <img
                    src={thumb}
                    alt=""
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                    onError={(e: any) => {
                      e.target.src = '/images/chennai-daily-fresh-logo.jpg'
                    }}
                  />
                  <span
                    className={`text-[10px] sm:text-xs font-bold leading-tight line-clamp-2 ${
                      isSelected ? 'text-zepto-800' : 'text-gray-700'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </aside>

      {/* Right: Independent Scrollable Products Grid */}
      <main
        ref={productsScrollRef}
        className="flex-1 min-w-0 h-full overflow-y-auto overscroll-contain p-3 sm:p-5 pb-24"
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-y' }}
      >
        {activeCat && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-extrabold text-base sm:text-xl text-gray-900">
              {lang === 'ta' && activeCat.name_tamil ? activeCat.name_tamil : activeCat.name}
            </h2>
            <span className="text-xs font-semibold text-gray-500">{products.length} items</span>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-500 text-sm">Loading...</div>
        ) : products.length === 0 ? (
          <div className="flex items-center justify-center py-20 text-gray-500 text-sm">No products in this category</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {products.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </main>
    </div>
  )
}
