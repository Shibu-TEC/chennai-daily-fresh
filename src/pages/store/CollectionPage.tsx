import { usePageMeta, cleanText } from '../../hooks/usePageMeta'
import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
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
  const imgSrc = p.image_url || 'https://via.placeholder.com/300x300/f3f4f6/9ca3af?text=Product'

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

export default function CollectionPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const [collection, setCollection] = useState<any>(null)
  usePageMeta(
    collection ? `${collection.name} | Chennai Daily Fresh` : null,
    collection ? (cleanText(collection.subtitle || '') || `Shop ${collection.name}, delivered in 15 minutes.`) : undefined,
    `/collections/${collection?.slug || ''}`,
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api.get(`/collections/${slug}`)
      .then(r => setCollection(r.data))
      .catch(() => setCollection(null))
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) return <div className="flex items-center justify-center min-h-screen text-gray-400 text-sm">Loading...</div>
  if (!collection) return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <p className="text-gray-500 mb-4">Collection not found</p>
      <Link to="/" className="text-brand-500 font-medium text-sm">← Back to Home</Link>
    </div>
  )

  return (
    <div className="max-w-lg lg:max-w-6xl mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-12 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs text-white bg-gradient-to-br from-brand-500 to-brand-600 mr-1">
          {collection.name.charAt(0)}
        </div>
        <h1 className="font-bold text-sm text-gray-900">{collection.name}</h1>
      </div>

      {/* Collection Hero */}
      <div className={`mx-4 mt-4 rounded-2xl bg-gradient-to-br ${collection.color_from} ${collection.color_to} border ${collection.border_color} p-5`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl text-white bg-gradient-to-br from-brand-500 to-brand-600">
            {collection.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">{collection.name}</h2>
            <p className="text-sm text-gray-600">{collection.subtitle}</p>
          </div>
        </div>
        {collection.description && <p className="text-xs text-gray-500 mt-3">{collection.description}</p>}
      </div>

      {/* Products Grid */}
      <div className="px-4 py-4">
        {collection.products?.length === 0 ? (
          <div className="text-center py-12 text-gray-400 text-sm">No products in this collection yet</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {collection.products?.map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

