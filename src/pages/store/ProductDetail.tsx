import { usePageMeta, cleanText } from '../../hooks/usePageMeta'
import { scrollToTop } from '../../utils/scrollToTop'
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Plus, Minus, Leaf, Truck, Shield, Heart } from 'lucide-react'
import api from '../../services/api'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import ProductReviews from '../../components/ProductReviews'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState<any>(null)
  const [images, setImages] = useState<any[]>([])
  const [currentImg, setCurrentImg] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [tab, setTab] = useState('description')
  const [wished, setWished] = useState(false)
  const [notifyRegistered, setNotifyRegistered] = useState(false)
  const [notifying, setNotifying] = useState(false)
  const [customWeight, setCustomWeight] = useState(1)
  const { getQty, addItem, updateQty } = useCart()
  const { user } = useAuth()
  usePageMeta(
    product ? `Buy ${product.name} Online | Chennai Daily Fresh` : null,
    product ? (cleanText(product.description || '') || `Buy fresh ${product.name} online. Delivered in 15 minutes.`) : undefined,
    `/products/${id}`,
  )

  useEffect(() => {
    api.get(`/products/${id}`).then(r => {
      setProduct(r.data)
      if (r.data.base_price_unit === 'kg' && r.data.display_unit === 'g' && r.data.display_quantity) {
        setCustomWeight(Number(r.data.display_quantity) / 1000)
      } else {
        setCustomWeight(1)
      }
      // Check wishlist
      try {
        const wl: number[] = JSON.parse(localStorage.getItem('chennaidailyfresh_wishlist') || '[]')
        setWished(wl.includes(Number(id)))
      } catch {}
      // Check restock notification
      if (r.data.stock_kg <= 0) {
        fetch(`/api/products/${id}/notify-restock`, { credentials: 'include' })
          .then(res => res.json()).then(d => setNotifyRegistered(d.registered)).catch(() => {})
      }
      // Load gallery images
      fetch(`/api/products/${id}/images`).then(res => res.json()).then(d => {
        if (d.images?.length) {
          setImages(d.images.sort((a: any, b: any) => (b.is_primary ? 1 : 0) - (a.is_primary ? 1 : 0)))
        } else if (r.data.image_url) {
          setImages([{ id: 0, image_url: r.data.image_url, is_primary: true }])
        }
      }).catch(() => {
        if (r.data.image_url) setImages([{ id: 0, image_url: r.data.image_url, is_primary: true }])
      })
    })
  }, [id])

  const toggleWish = () => {
    try {
      const wl: number[] = JSON.parse(localStorage.getItem('chennaidailyfresh_wishlist') || '[]')
      const pid = Number(id)
      const updated = wl.includes(pid) ? wl.filter(x => x !== pid) : [...wl, pid]
      localStorage.setItem('chennaidailyfresh_wishlist', JSON.stringify(updated))
      setWished(updated.includes(pid))
    } catch {}
  }

  if (!product) return <div className="flex items-center justify-center min-h-screen text-gray-400">Loading...</div>

  const qty = getQty(product.id)
  const price = product.offer_price_value || product.base_price_value
  const discount = product.offer_price_value
    ? Math.round(((product.base_price_value - product.offer_price_value) / product.base_price_value) * 100)
    : null
  const imgSrc = product.image_url ? product.image_url : 'https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=Product'

  return (
    <div className="max-w-5xl mx-auto bg-white min-h-screen">
      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-12 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <button onClick={toggleWish} className="p-1.5 rounded-lg hover:bg-gray-100">
          <Heart className={`w-5 h-5 transition-colors ${wished ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} />
        </button>
      </div>

      {/* Desktop: side-by-side, Mobile: stacked */}
      <div className="lg:flex lg:gap-8 lg:p-6">
        {/* Image Carousel */}
        <div className="relative aspect-square bg-gray-50 overflow-hidden lg:w-1/2 lg:rounded-2xl lg:border lg:border-gray-100"
          onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const diff = touchStart - e.changedTouches[0].clientX
            if (diff > 50 && currentImg < images.length - 1) setCurrentImg(currentImg + 1)
            if (diff < -50 && currentImg > 0) setCurrentImg(currentImg - 1)
          }}>
          {images.length > 0 ? (
            <img src={images[currentImg]?.image_url || imgSrc} alt={product.name}
              className="w-full h-full object-contain p-6"
              onError={(e: any) => { e.target.src = 'https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=Product' }} />
          ) : (
            <img src={imgSrc} alt={product.name} className="w-full h-full object-contain p-6"
              onError={(e: any) => { e.target.src = 'https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=Product' }} />
          )}
          {/* Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
              {images.map((_: any, i: number) => (
                <button key={i} onClick={() => setCurrentImg(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === currentImg ? 'bg-brand-500 w-4' : 'bg-gray-300'}`} />
              ))}
            </div>
          )}
          {/* Desktop: thumbnail strip */}
          {images.length > 1 && (
            <div className="hidden lg:flex gap-2 absolute bottom-4 left-4 right-4 justify-center">
              {images.map((img: any, i: number) => (
                <button key={img.id} onClick={() => setCurrentImg(i)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === currentImg ? 'border-brand-500 shadow-md' : 'border-gray-200 opacity-60 hover:opacity-100'}`}>
                  <img src={img.image_url} alt="" className="w-full h-full object-cover"
                    onError={(e: any) => { e.target.style.display = 'none' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="px-4 py-4 lg:flex-1 lg:px-0">
          {product.name_tamil && <p className="text-xs text-gray-400 mb-1">{product.name_tamil}</p>}
          <h1 className="font-bold text-lg lg:text-2xl text-gray-900">{product.name}</h1>
          <p className="text-sm text-gray-500 mt-1">
            {product.base_price_unit === 'kg'
              ? `${customWeight < 1 ? `${Math.round(customWeight * 1000)} g` : `${customWeight} kg`} pack`
              : `${product.display_quantity ? parseFloat(String(product.display_quantity)) : 1} ${product.display_unit || ''}`}
          </p>
          {product.sourced_from && (
            <p className="text-xs text-brand-600 mt-1 flex items-center gap-1">
              <span></span> Sourced from <strong>{product.sourced_from}</strong>
            </p>
          )}

        {/* Price (updates dynamically with selected weight for kg items) */}
        <div className="flex items-center gap-3 mt-3">
          <span className="text-2xl font-extrabold text-gray-900">
            ₹{product.base_price_unit === 'kg' ? (price * customWeight).toFixed(2) : price}
          </span>
          {product.offer_price_value && (
            <>
              <span className="text-sm text-gray-500 line-through">
                ₹{product.base_price_unit === 'kg' ? (Number(product.base_price_value) * customWeight).toFixed(2) : product.base_price_value}
              </span>
              <span className="px-2 py-0.5 bg-rose-100 text-brand-600 text-xs font-bold rounded">{discount}% OFF</span>
            </>
          )}
          {product.base_price_unit === 'kg' && (
            <span className="text-xs text-gray-500 font-medium">(₹{price}/kg)</span>
          )}
        </div>

        {/* Pack Weight Selector (Zepto-style discrete packs + integer qty) */}
        {product.base_price_unit === 'kg' && product.stock_kg > 0 && (
          <div className="mt-4">
            <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Select Pack Size</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: '100 g', kg: 0.1 },
                { label: '250 g', kg: 0.25 },
                { label: '500 g', kg: 0.5 },
                { label: '1 kg', kg: 1 },
                { label: '2 kg', kg: 2 },
              ].map(opt => (
                <button key={opt.label} type="button"
                  onClick={() => setCustomWeight(opt.kg)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border-2 transition-all ${customWeight === opt.kg ? 'border-zepto-700 bg-zepto-50 text-zepto-800 shadow-sm' : 'border-gray-200 text-gray-700 hover:border-zepto-300'}`}>
                  <span>{opt.label}</span>
                  <span className="text-[11px] font-extrabold text-brand-600 block mt-0.5">₹{Math.round(price * opt.kg)}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to cart */}
        <div className="mt-4 flex items-center gap-3">
          {product.stock_kg <= 0 ? (
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center justify-center gap-2 py-3 bg-gray-100 text-gray-400 font-semibold rounded-xl cursor-not-allowed">
                Out of Stock
              </div>
              {user && (
                <button onClick={async () => {
                  setNotifying(true)
                  try {
                    if (notifyRegistered) {
                      await fetch(`/api/products/${id}/notify-restock`, { method: 'DELETE', credentials: 'include' })
                      setNotifyRegistered(false)
                    } else {
                      await fetch(`/api/products/${id}/notify-restock`, { method: 'POST', credentials: 'include' })
                      setNotifyRegistered(true)
                    }
                  } catch {}
                  setNotifying(false)
                }} disabled={notifying}
                  className={`w-full py-2.5 text-sm font-semibold rounded-xl border-2 transition-all ${notifyRegistered ? 'border-brand-500 bg-rose-50 text-brand-600' : 'border-gray-300 text-gray-600 hover:border-brand-400 hover:bg-rose-50'}`}>
                  {notifying ? '...' : notifyRegistered ? 'Notifying You (tap to cancel)' : 'Notify Me When Available'}
                </button>
              )}
            </div>
          ) : qty === 0 ? (
            <button
              onClick={() => addItem({
                ...product,
                qty: 1,
                offer_price_value: product.base_price_unit === 'kg'
                  ? Math.round(price * customWeight)
                  : price,
                base_price_value: product.base_price_unit === 'kg'
                  ? Math.round(Number(product.base_price_value) * customWeight)
                  : Number(product.base_price_value),
                display_quantity: product.base_price_unit === 'kg'
                  ? (customWeight < 1 ? Math.round(customWeight * 1000) : customWeight)
                  : (product.display_quantity ? parseFloat(String(product.display_quantity)) : 1),
                display_unit: product.base_price_unit === 'kg'
                  ? (customWeight < 1 ? 'g' : 'kg')
                  : (product.display_unit || product.base_price_unit),
              })}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 transition-colors shadow-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              {product.base_price_unit === 'kg'
                ? `Add ${customWeight < 1 ? Math.round(customWeight * 1000) + ' g' : customWeight + ' kg'} — ₹${Math.round(price * customWeight)}`
                : 'ADD TO CART'
              }
            </button>
          ) : (
            <div className="flex-1 flex items-center justify-center gap-0 bg-brand-500 rounded-xl overflow-hidden shadow-sm">
              <button onClick={() => updateQty(product.id, qty - 1)} className="px-5 py-3 text-white hover:bg-brand-600">
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-6 py-3 text-white font-extrabold">
                {qty}
              </span>
              <button onClick={() => updateQty(product.id, qty + 1)} className="px-5 py-3 text-white hover:bg-brand-600">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-2">
          <button
            onClick={() => { setTab('description'); scrollToTop() }}
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${tab === 'description' ? 'bg-brand-500 text-white border-brand-500' : 'border-gray-200 text-gray-600 bg-white'}`}
          >
            Description
          </button>
          <button
            onClick={() => { setTab('benefits'); scrollToTop() }}
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${tab === 'benefits' ? 'bg-brand-500 text-white border-brand-500' : 'border-gray-200 text-gray-600 bg-white'}`}
          >
            Health Benefits
          </button>
        </div>

        <div className="mt-3 p-4 bg-gray-50 rounded-xl border border-gray-100 text-sm text-gray-600 leading-relaxed min-h-[100px]">
          {tab === 'description'
            ? (product.description || 'Fresh farm-fresh product sourced directly from farms.')
            : (product.description
                ? (() => {
                    // Extract health benefits section from description if available
                    const desc = product.description
                    const benefitKeywords = ['rich in', 'supports', 'helps', 'contains', 'good for', 'high in', 'source of', 'benefits']
                    const lines = desc.split('\n').filter((l: string) =>
                      benefitKeywords.some(k => l.toLowerCase().includes(k))
                    )
                    return lines.length > 0
                      ? lines.join('\n')
                      : 'Rich in natural nutrients. Chemical-free and naturally grown product from Tamil Nadu farms.'
                  })()
                : 'Rich in natural nutrients. Chemical-free and naturally grown product from Tamil Nadu farms.'
              )
          }
        </div>

        {/* Why Chennai Daily Fresh */}
        <div className="mt-6">
          <h3 className="font-bold text-sm text-gray-900 mb-3">Why Choose Chennai Daily Fresh</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: Leaf, text: '100% Chemical Free' },
              { icon: Truck, text: 'Farm Fresh Delivery' },
              { icon: Shield, text: 'Quality Assured' },
              { icon: Heart, text: 'Naturally Grown' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 p-3 bg-rose-50 rounded-xl">
                <Icon className="w-4 h-4 text-brand-500" />
                <span className="text-[11px] font-medium text-gray-700">{text}</span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="px-4 pb-8 lg:px-6">
        <ProductReviews productId={id!} />
      </div>
    </div>
  )
}
