import { usePageMeta } from '../../hooks/usePageMeta'
import { useEffect, useState, useRef } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Plus, Minus, ArrowLeft } from 'lucide-react'
import api from '../../services/api'
import { useCart } from '../../context/CartContext'

function ProductCard({ p }: { p: any }) {
  const { getQty, addItem, updateQty } = useCart()
  const navigate = useNavigate()
  const qty = getQty(p.id)
  const discount = p.offer_price_value
    ? Math.round(((p.base_price_value - p.offer_price_value) / p.base_price_value) * 100)
    : null
  const price = p.offer_price_value || p.base_price_value
  const imgSrc = p.image_url ? p.image_url : 'https://via.placeholder.com/300x300/f3f4f6/9ca3af?text=Product'

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      <div className="relative aspect-square bg-gray-50 p-2 cursor-pointer" onClick={() => navigate(`/products/${p.id}`)}>
        <img src={imgSrc} alt={p.name} className="w-full h-full object-contain rounded-xl" loading="lazy" />
        {discount && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-brand-600 text-white text-[9px] font-bold rounded">
            {discount}% OFF
          </span>
        )}
        {p.sourced_from && (
          <span className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-white/90 text-gray-600 text-[8px] font-medium rounded backdrop-blur-sm border border-gray-200">
            📍 {p.sourced_from}
          </span>
        )}
        {qty === 0 ? (
          <button
            onClick={(e) => { e.stopPropagation(); if (p.stock_kg > 0) addItem(p) }}
            disabled={p.stock_kg <= 0}
            className={p.stock_kg <= 0
              ? 'absolute bottom-2 right-2 px-3 py-1.5 bg-gray-100 text-gray-400 text-xs font-bold rounded-lg cursor-not-allowed'
              : 'absolute bottom-2 right-2 px-4 py-1.5 bg-white border-2 border-brand-500 text-brand-600 text-xs font-bold rounded-lg shadow-sm'}
          >
            {p.stock_kg <= 0 ? 'Out of Stock' : 'ADD'}
          </button>
        ) : (
          <div className="absolute bottom-2 right-2 flex items-center bg-brand-500 rounded-lg overflow-hidden shadow-md">
            <button onClick={(e) => { e.stopPropagation(); updateQty(p.id, qty - 1) }} className="px-2.5 py-1.5 text-white">
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-2 py-1.5 text-white text-xs font-bold">{qty}</span>
            <button onClick={(e) => { e.stopPropagation(); updateQty(p.id, qty + 1) }} className="px-2.5 py-1.5 text-white">
              <Plus className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
      <div className="p-2.5">
        {p.name_tamil && <p className="text-[10px] text-gray-400">{p.name_tamil}</p>}
        <h3 className="text-xs font-semibold text-gray-900 leading-tight line-clamp-2 min-h-[28px]">{p.name}</h3>
        <p className="text-[10px] text-gray-400 mt-0.5">{p.display_quantity} {p.display_unit}</p>
        <div className="flex items-center gap-1.5 mt-1">
          {p.offer_price_value && <span className="text-[10px] text-gray-400 line-through">₹{p.base_price_value}</span>}
          <span className="text-sm font-bold text-gray-900">₹{price}</span>
        </div>
      </div>
    </div>
  )
}

export default function CategoryPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categories, setCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const activeChipRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data.results || r.data || []))
  }, [])

  useEffect(() => {
    setLoading(true)
    api.get(`/products?category=${id}&page_size=50`)
      .then(r => setProducts(r.data.results || r.data || []))
      .finally(() => setLoading(false))
    if (activeChipRef.current) {
      activeChipRef.current.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' })
    }
  }, [id, categories.length])

  const activeCat = categories.find(c => String(c.id) === String(id))
  usePageMeta(
    activeCat ? `${activeCat.name} | Chennai Daily Fresh` : null,
    activeCat ? `Buy ${activeCat.name} online, delivered in 15 minutes.` : undefined,
    `/products/category/${id}`,
  )

  return (
    <div className="max-w-lg lg:max-w-6xl mx-auto bg-white min-h-screen">
      {/* Sub-header */}
      <div className="bg-white border-b border-gray-100 px-4 h-12 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="font-bold text-sm text-gray-900">{activeCat?.name || 'Products'}</h1>
      </div>

      {/* Category chips */}
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map(c => {
            const isActive = String(c.id) === String(id)
            return (
            <Link
              key={c.id}
              ref={isActive ? activeChipRef : undefined}
              to={`/products/category/${c.id}`}
              className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <img src={c.image ? c.image : ''} alt="" className="w-6 h-6 rounded object-cover" />
              {c.name}
            </Link>
          )})}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-4">
        {loading ? (
          <div className="text-center py-12 text-gray-400 text-sm">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">No products found in this category</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {products.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

