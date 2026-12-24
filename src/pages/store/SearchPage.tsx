import { usePageMeta } from '../../hooks/usePageMeta'
import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Search, Plus, Minus, ArrowLeft } from 'lucide-react'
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
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
      <div className="relative aspect-square bg-gray-50 p-3 cursor-pointer" onClick={() => navigate(`/products/${p.id}`)}>
        <img src={imgSrc} alt={p.name} className="w-full h-full object-contain rounded-xl" loading="lazy" />
        {discount && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-brand-600 text-white text-[9px] font-bold rounded">
            {discount}% OFF
          </span>
        )}
        {qty === 0 ? (
          <button
            onClick={(e) => { e.stopPropagation(); if (p.stock_kg > 0) addItem(p) }}
            disabled={p.stock_kg <= 0}
            className={p.stock_kg <= 0
              ? 'absolute bottom-2 right-2 px-3 py-1.5 bg-gray-100 text-gray-400 text-xs font-bold rounded-lg cursor-not-allowed'
              : 'absolute bottom-2 right-2 px-4 py-1.5 bg-white border-2 border-brand-500 text-brand-600 text-xs font-bold rounded-lg shadow-sm hover:bg-rose-50 transition-colors'}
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
      <div className="p-3">
        {p.name_tamil && <p className="text-[10px] text-gray-400 truncate">{p.name_tamil}</p>}
        <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2 min-h-[36px]">{p.name}</h3>
        <p className="text-xs text-gray-400 mt-0.5">{p.display_quantity} {p.display_unit}</p>
        <div className="flex items-center gap-1.5 mt-2">
          {p.offer_price_value && <span className="text-xs text-gray-400 line-through">₹{p.base_price_value}</span>}
          <span className="text-base font-bold text-gray-900">₹{price}</span>
        </div>
      </div>
    </div>
  )
}

export default function SearchPage() {
  usePageMeta('Search | Chennai Daily Fresh', undefined, '/search', true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [fuzzy, setFuzzy] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) {
      setQuery(q)
      doSearch(q)
    }
  }, [searchParams])

  const doSearch = async (q: string) => {
    if (!q.trim()) return
    setLoading(true)
    setSearched(true)
    try {
      const data = await api.get(`/products?search=${encodeURIComponent(q)}&page_size=50`)
      setResults(data.data.results || [])
      setFuzzy(!!data.data.fuzzy)
    } catch {
      setResults([])
      setFuzzy(false)
    }
    setLoading(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      setSearchParams({ q: query.trim() })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="sticky top-14 z-40 bg-white border-b border-gray-100 px-4 py-3">
        <form onSubmit={handleSubmit} className="max-w-6xl mx-auto flex items-center gap-2">
          <button type="button" onClick={() => navigate(-1)} className="p-2 rounded-lg hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              autoFocus
              className="w-full pl-9 pr-4 py-2.5 bg-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:bg-white outline-none"
            />
          </div>
          <button type="submit" className="px-4 py-2.5 bg-brand-500 text-white text-sm font-semibold rounded-xl hover:bg-brand-600">
            Search
          </button>
        </form>
      </div>

      {/* Results */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : !searched ? (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">Search for fresh produce, fruits, spices, oils...</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['Rice', 'Oil', 'Spices', 'Fruits', 'Vegetables', 'Millets', 'Flour', 'Dal'].map(tag => (
                <button
                  key={tag}
                  onClick={() => { setQuery(tag); setSearchParams({ q: tag }) }}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600 hover:bg-rose-50 hover:border-rose-300 hover:text-brand-600 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-sm">No products found for "<strong>{searchParams.get('q')}</strong>"</p>
            <p className="text-xs text-gray-400 mt-1">Try a different search term</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 mb-3">{fuzzy ? `No exact match for "${searchParams.get('q')}". Showing ${results.length} close matches` : `${results.length} products found for "${searchParams.get('q')}"`}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {results.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
