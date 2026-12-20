import { usePageMeta } from '../../hooks/usePageMeta'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Gift, Truck, Tag, ChevronRight, ShoppingBag, X, Check } from 'lucide-react'; import { useCart } from '../../context/CartContext'
import api from '../../services/api'
import { useAuth } from '../../context/AuthContext'

export default function PackagesPage() {
  usePageMeta('Combo Packs & Deals | Chennai Daily Fresh', 'Value combo packs of fresh products, delivered in 15 minutes.', '/packages')
  const [packages, setPackages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(''); const [selectedPkg, setSelectedPkg] = useState<any>(null); const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]); const [myPackages, setMyPackages] = useState<any[]>([]); const { addItem } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/packages')
      .then(r => setPackages(r.data.results || []))
      .catch(() => setError('Failed to load packages. Please try again.'))
      .finally(() => setLoading(false))
    if (user) {
      api.get('/packages/my').then(r => setMyPackages(r.data.results || [])).catch(() => {})
    }
  }, [user])

  const handleSubscribe = (pkg: any) => {
    setSelectedPkg(pkg)
    setSelectedProductIds((pkg.allowed_products || []).map((p: any) => Number(p.id)))
  }

  const toggleProduct = (id: number) => {
    setSelectedProductIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (error) return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <Gift className="w-12 h-12 text-gray-200 mb-3" />
      <p className="text-gray-500">{error}</p>
      <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-brand-500 text-white rounded-xl text-sm">Retry</button>
    </div>
  )

  return (
    <div className="max-w-lg lg:max-w-5xl mx-auto bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 h-14 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="font-bold text-sm text-gray-900">Package Deals</h1>
      </div>

      {/* Hero */}
      <div className="px-4 pt-5 pb-3">
        <div className="bg-gradient-to-r from-rose-50 to-amber-50 rounded-2xl border border-rose-100 p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
              <Gift className="w-6 h-6 text-brand-500" />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900">Curated Package Deals</h2>
              <p className="text-xs text-gray-500 mt-0.5">Save more with our weekly fresh packs</p>
            </div>
          </div>
          <div className="flex gap-4 mt-4 text-xs text-brand-600">
            <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Free Delivery</span>
            <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Up to 20% Off</span>
          </div>
        </div>
      </div>

      {/* My Purchased Packages */}
      {myPackages.length > 0 && (
        <div className="px-4 pt-2 pb-1">
          <h3 className="text-sm font-bold text-gray-900 mb-2">My Purchased Packs</h3>
          <div className="space-y-2">
            {myPackages.map((mp: any) => (
              <div key={mp.id} className="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-900 truncate">{mp.package_name}</p>
                  <p className="text-[11px] text-gray-500">
                    ₹{Number(mp.amount_paid || 0).toFixed(2)} · {mp.purchase_date ? new Date(mp.purchase_date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
                  </p>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${mp.status === 'active' ? 'bg-emerald-100 text-emerald-700' : mp.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-200 text-gray-600'}`}>
                  {(mp.status || 'pending').toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Packages */}
      <div className="px-4 py-3 space-y-4">
        {packages.length === 0 && (
          <div className="text-center py-16">
            <Gift className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-500 text-sm font-medium">No packages available yet</p>
            <p className="text-xs text-gray-400 mt-1">Check back soon for great deals</p>
          </div>
        )}

        {packages.map((pkg: any) => {
          const finalPrice = pkg.final_price || pkg.base_price
          const saved = pkg.base_price - finalPrice

          return (
            <div key={pkg.id} onClick={() => handleSubscribe(pkg)} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-all cursor-pointer">
              {/* Package Image */}
              {pkg.image && (
                <img src={pkg.image.startsWith('/') ? pkg.image : `/uploads/packages/${pkg.image}`}
                  alt={pkg.name}
                  className="w-full h-40 object-cover"
                  onError={(e: any) => e.target.style.display = 'none'} />
              )}

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-base">{pkg.name}</h3>
                    {pkg.description && (
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: pkg.description.replace(/<[^>]*>/g, '') }} />
                    )}
                  </div>
                  {pkg.discount_percentage > 0 && (
                    <span className="ml-2 flex-shrink-0 px-2 py-1 bg-red-50 text-red-600 text-[10px] font-bold rounded-full">
                      {pkg.discount_percentage}% OFF
                    </span>
                  )}
                </div>

                {/* Weight Range */}
                <div className="flex flex-wrap gap-2 my-3">
                  <span className="px-2.5 py-1 bg-rose-50 border border-rose-100 text-brand-600 text-xs font-medium rounded-full">
                    {pkg.min_weight_kg}–{pkg.max_weight_kg || '?'} kg
                  </span>
                  {pkg.free_delivery && (
                    <span className="px-2.5 py-1 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium rounded-full flex items-center gap-1">
                      <Truck className="w-3 h-3" /> Free Delivery
                    </span>
                  )}
                </div>

                {/* Products included */}
                {pkg.allowed_products?.length > 0 && (
                  <div className="mb-3">
                    <p className="text-[10px] text-gray-400 uppercase font-semibold mb-1.5">Includes products from</p>
                    <div className="flex flex-wrap gap-1.5">
                      {pkg.allowed_products.slice(0, 6).map((p: any) => (
                        <span key={p.id} className="inline-flex items-center gap-1.5 pl-1 pr-2 py-0.5 bg-gray-100 text-gray-700 text-[11px] rounded-full">
                          <img src={p.image_url || '/images/chennai-daily-fresh-logo.jpg'} alt={p.name}
                            className="w-4 h-4 rounded-full object-cover bg-white shrink-0"
                            onError={(e: any) => { e.target.src = '/images/chennai-daily-fresh-logo.jpg' }} />
                          <span className="truncate max-w-[140px]">{p.name}</span>
                        </span>
                      ))}
                      {pkg.allowed_products.length > 6 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[10px] rounded-full">
                          +{pkg.allowed_products.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Pricing */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-xl font-extrabold text-brand-600">₹{Number(finalPrice).toFixed(2)}</span>
                      {saved > 0 && <span className="text-sm text-gray-400 line-through">₹{Number(pkg.base_price).toFixed(2)}</span>}
                    </div>
                    {saved > 0 && (
                      <p className="text-[10px] text-brand-500 font-semibold">You save ₹{Number(saved).toFixed(2)}</p>
                    )}
                  </div>
                  <button onClick={() => handleSubscribe(pkg)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600 active:scale-95 transition-all">
                    <ShoppingBag className="w-4 h-4" /> Get Pack
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {selectedPkg && (<div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-3" onClick={() => setSelectedPkg(null)}><div className="bg-white rounded-2xl w-full max-w-md p-5 max-h-[85vh] overflow-y-auto space-y-3" onClick={e => e.stopPropagation()}><div className="flex items-start justify-between gap-2"><div><h3 className="text-base font-bold text-gray-900">{selectedPkg.name}</h3><div className="flex flex-wrap gap-1.5 mt-1.5"><span className="px-2 py-0.5 bg-rose-50 text-brand-600 text-[11px] font-semibold rounded-full">{selectedPkg.min_weight_kg}–{selectedPkg.max_weight_kg || '?'} kg</span>{selectedPkg.free_delivery && <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[11px] font-semibold rounded-full">Free Delivery</span>}{selectedPkg.discount_percentage > 0 && <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[11px] font-bold rounded-full">{selectedPkg.discount_percentage}% OFF</span>}</div></div><button onClick={() => setSelectedPkg(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5 text-gray-400" /></button></div>{selectedPkg.description && <p className="text-xs text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: selectedPkg.description.replace(/<[^>]*>/g, '') }} />}{selectedPkg.allowed_products?.length > 0 && (<div><div className="flex items-center justify-between mb-2"><p className="text-[11px] font-bold text-gray-500 uppercase">Choose Products ({selectedProductIds.length}/{selectedPkg.allowed_products.length})</p><button type="button" onClick={() => setSelectedProductIds(selectedProductIds.length === selectedPkg.allowed_products.length ? [] : selectedPkg.allowed_products.map((p: any) => Number(p.id)))} className="text-[11px] font-semibold text-brand-600 hover:underline">{selectedProductIds.length === selectedPkg.allowed_products.length ? 'Clear all' : 'Select all'}</button></div><div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{selectedPkg.allowed_products.map((p: any) => { const checked = selectedProductIds.includes(Number(p.id)); return (<button type="button" key={p.id} onClick={() => toggleProduct(Number(p.id))} className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all ${checked ? 'bg-rose-50/60 border-brand-400' : 'bg-gray-50 border-gray-200 opacity-65'}`}><img src={p.image_url || '/images/chennai-daily-fresh-logo.jpg'} alt={p.name} className="w-12 h-12 rounded-lg object-cover bg-white shrink-0 border border-gray-200" onError={(e: any) => { e.target.src = '/images/chennai-daily-fresh-logo.jpg' }} /><div className="min-w-0 flex-1"><p className="text-xs font-bold text-gray-900 leading-tight line-clamp-2">{p.name}</p>{p.name_tamil && <p className="text-[10px] text-gray-500 truncate mt-0.5">{p.name_tamil}</p>}</div><span className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${checked ? 'bg-brand-500 text-white' : 'bg-white border border-gray-300'}`}>{checked && <Check className="w-3.5 h-3.5" />}</span></button>) })}</div></div>)}<div className="pt-2 border-t border-gray-100 flex items-center justify-between"><div><div className="flex items-baseline gap-2"><span className="text-2xl font-extrabold text-brand-600">₹{Number(selectedPkg.final_price || selectedPkg.base_price).toFixed(2)}</span>{Number(selectedPkg.base_price) > Number(selectedPkg.final_price || selectedPkg.base_price) && <span className="text-sm text-gray-400 line-through">₹{Number(selectedPkg.base_price).toFixed(2)}</span>}</div>{Number(selectedPkg.base_price) > Number(selectedPkg.final_price || selectedPkg.base_price) && <p className="text-xs text-emerald-600 font-semibold">You save ₹{(Number(selectedPkg.base_price) - Number(selectedPkg.final_price || selectedPkg.base_price)).toFixed(2)}</p>}</div><button type="button" onClick={() => { if (selectedPkg.allowed_products?.length > 0 && selectedProductIds.length === 0) { alert('Please choose at least 1 product for your pack.'); return } const fp = Number(selectedPkg.final_price || selectedPkg.base_price); const chosenNames = (selectedPkg.allowed_products || []).filter((p: any) => selectedProductIds.includes(Number(p.id))).map((p: any) => p.name); const itemLabel = chosenNames.length > 0 && chosenNames.length < (selectedPkg.allowed_products?.length || 0) ? `${selectedPkg.name} (${chosenNames.join(', ')})` : selectedPkg.name; addItem({ id: -1000 - Number(selectedPkg.id), package_id: Number(selectedPkg.id), selected_product_ids: selectedProductIds, name: itemLabel, price: fp, base_price_value: Number(selectedPkg.base_price), image_url: selectedPkg.image ? (selectedPkg.image.startsWith('/') ? selectedPkg.image : `/uploads/packages/${selectedPkg.image}`) : '/images/chennai-daily-fresh-logo.jpg', unit: 'pack' }, 1); setSelectedPkg(null); navigate('/cart') }} className="flex items-center gap-2 px-5 py-3 bg-brand-500 text-white text-sm font-bold rounded-xl hover:bg-brand-600"><ShoppingBag className="w-4 h-4" /> Add &amp; Checkout</button></div></div></div>)}
      {/* CTA to chat */}
      <div className="px-4 pb-4">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-amber-900">Need a custom pack?</p>
            <p className="text-xs text-amber-700 mt-0.5">Tell us what you need — we'll source it</p>
          </div>
          <Link to="/chat"
            className="flex items-center gap-1 px-3 py-2 bg-amber-600 text-white text-xs font-bold rounded-xl hover:bg-amber-700">
            Chat <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
