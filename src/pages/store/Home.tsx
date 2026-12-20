import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Plus, Minus, ChevronRight, ChevronLeft, Clock, ShieldCheck,
  Sparkles, Truck, CheckCircle2, Star, ArrowRight, Zap, ShoppingBag
} from 'lucide-react'
import api from '../../services/api'
import { useCart } from '../../context/CartContext'
import { useLang } from '../../context/LangContext'

interface ShowcaseCategory {
  id: string | number
  name: string
  name_tamil?: string
  image?: string
  image_url?: string
  query?: string
}

const DEFAULT_VEG_CATEGORIES: ShowcaseCategory[] = [
  { id: 'cat-veg', name: 'Fresh Vegetables', name_tamil: 'காய்கறிகள்', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80', query: 'Fresh Vegetables' },
  { id: 'cat-leafy', name: 'Leafy & Herbs', name_tamil: 'கீரை & மல்லி', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80', query: 'Leafy & Herbs' },
  { id: 'cat-fruits', name: 'Fresh Fruits', name_tamil: 'பழங்கள்', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=400&q=80', query: 'Fresh Fruits' },
  { id: 'cat-exotic', name: 'Exotic & Salad', name_tamil: 'சாலட் வகைகள்', image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=400&q=80', query: 'Exotic & Salad' },
  { id: 'cat-gourds', name: 'Gourds & Roots', name_tamil: 'சுரைக்காய் & கிழங்கு', image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=400&q=80', query: 'Gourds & Roots' },
  { id: 'cat-citrus', name: 'Citrus & Melons', name_tamil: 'தர்பூசணி & எலுமிச்சை', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&q=80', query: 'Citrus & Melons' },
  { id: 'cat-organic', name: 'Organic', name_tamil: 'ஆர்கானிக்', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80', query: 'Organic' },
  { id: 'cat-cut', name: 'Cut & Ready', name_tamil: 'நறுக்கிய காய்கள்', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80', query: 'Cut & Ready' },
]

const CATEGORY_TINTS = [
  'bg-[#F3E8FF] border-[#E9D5FF]',
  'bg-[#ECFDF5] border-[#D1FAE5]',
  'bg-[#FFF7ED] border-[#FFEDD5]',
  'bg-[#FFF0F5] border-[#FFE4EE]',
  'bg-[#F0FDF4] border-[#DCFCE7]',
  'bg-[#FEFCE8] border-[#FEF08A]',
  'bg-[#EFF6FF] border-[#DBEAFE]',
  'bg-[#FDF4FF] border-[#FAE8FF]',
]

const SHOWCASE_PRODUCTS = [
  {
    id: 1001,
    name: 'Nattu Thakkali (Country Tomato)',
    name_tamil: 'நாட்டு தக்காளி',
    category_tag: 'Fresh Vegetables',
    display_quantity: '500',
    display_unit: 'g',
    base_price_value: 48,
    offer_price_value: 34,
    stock_kg: 45,
    image_url: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Hosur Farm',
  },
  {
    id: 1002,
    name: 'Sambar Chinna Vengayam (Shallots)',
    name_tamil: 'சின்ன வெங்காயம்',
    category_tag: 'Fresh Vegetables',
    display_quantity: '500',
    display_unit: 'g',
    base_price_value: 85,
    offer_price_value: 64,
    stock_kg: 38,
    image_url: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Dindigul Farm',
  },
  {
    id: 1003,
    name: 'Yelakki Banana (Small Sweet)',
    name_tamil: 'ஏலக்கி வாழைப்பழம்',
    category_tag: 'Fresh Fruits',
    display_quantity: '500',
    display_unit: 'g',
    base_price_value: 75,
    offer_price_value: 59,
    stock_kg: 36,
    image_url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Carbide Free',
  },
  {
    id: 1004,
    name: 'Fresh Coriander & Curry Leaves',
    name_tamil: 'கொத்தமல்லி & கறிவேப்பிலை',
    category_tag: 'Leafy & Herbs',
    display_quantity: '200',
    display_unit: 'g',
    base_price_value: 28,
    offer_price_value: 19,
    stock_kg: 55,
    image_url: 'https://images.unsplash.com/photo-1588879460618-9249e7d947d1?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Morning Pick',
  },
  {
    id: 1005,
    name: 'Ooty Sweet Carrot',
    name_tamil: 'ஊட்டி கேரட்',
    category_tag: 'Fresh Vegetables',
    display_quantity: '500',
    display_unit: 'g',
    base_price_value: 46,
    offer_price_value: 35,
    stock_kg: 34,
    image_url: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Ooty Hills',
  },
  {
    id: 1006,
    name: 'Ruby Pomegranate (Mathulai)',
    name_tamil: 'மாதுளம்பழம்',
    category_tag: 'Fresh Fruits',
    display_quantity: '500',
    display_unit: 'g',
    base_price_value: 140,
    offer_price_value: 112,
    stock_kg: 20,
    image_url: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Solapur',
  },
  {
    id: 1007,
    name: 'Fresh Green Broccoli',
    name_tamil: 'ப்ரோக்கோலி',
    category_tag: 'Exotic & Salad',
    display_quantity: '300',
    display_unit: 'g',
    base_price_value: 78,
    offer_price_value: 59,
    stock_kg: 16,
    image_url: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Nilgiris',
  },
  {
    id: 1008,
    name: 'Fresh Sambar Vegetable Cut Pack',
    name_tamil: 'சாம்பார் கட் பேக்',
    category_tag: 'Cut & Ready',
    display_quantity: '400',
    display_unit: 'g',
    base_price_value: 75,
    offer_price_value: 59,
    stock_kg: 20,
    image_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80',
    sourced_from: 'Hygienic Prep',
  },
]

const DEFAULT_TESTIMONIALS = [
  {
    name: 'Karthik S.',
    designation: 'Anna Nagar, Chennai',
    rating: 5,
    message: 'Tomatoes and shallots arrived crisp within 15 minutes! Feels just like picking them at Koyambedu morning market.',
  },
  {
    name: 'Divya R.',
    designation: 'Adyar, Chennai',
    rating: 5,
    message: 'Love the sambar cut pack and fresh keerai bunches. Super clean packing and zero bruised fruits.',
  },
  {
    name: 'Muthukumar V.',
    designation: 'Velachery, Chennai',
    rating: 5,
    message: 'Bananas and mangoes were naturally ripened and sweet. Prices are much better than other quick-commerce apps.',
  },
  {
    name: 'Lakshmi N.',
    designation: 'T. Nagar, Chennai',
    rating: 5,
    message: 'My daily morning go-to for coriander, curry leaves, Ooty carrots, and fresh fruits.',
  },
]

const DEFAULT_HERO_SLIDES = [
  {
    id: 'slide-15min',
    type: 'zepto-purple',
    eyebrow: 'CHENNAI DAILY FRESH · EXPRESS',
    titleLine1: 'FRESH PRODUCE IN',
    highlight: '15 mins',
    subtitle: 'Farm-fresh vegetables, crisp keerai, and naturally ripened fruits at your doorstep.',
    cta: 'Shop Fresh Now',
    ctaTo: '/categories',
  },
  {
    id: 'slide-harvest',
    type: 'zepto-green',
    eyebrow: 'KOYAMBEDU & HOSUR MORNING HARVEST',
    titleLine1: 'HARVESTED AT DAWN, DELIVERED FRESH',
    highlight: '6:00 AM – 10:00 PM Daily',
    subtitle: 'Direct from Tamil Nadu farms. Triple-checked for crispness and zero chemicals.',
    cta: 'Browse Vegetables',
    ctaTo: '/search?q=Tomato',
  },
  {
    id: 'slide-fruits',
    type: 'zepto-pink',
    eyebrow: '100% CARBIDE-FREE FRUITS',
    titleLine1: 'Sweet Seasonal Fruits & Exotic Salads',
    highlight: 'Up to 30% OFF Today',
    subtitle: 'Banganapalli mangoes, Yelakki bananas, pomegranates, broccoli & avocados.',
    cta: 'Explore Fruits',
    ctaTo: '/search?q=Banana',
  },
]

function ProductCard({ p, compact = false }: { p: any; compact?: boolean }) {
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
  const isShowcase = p.id >= 1000 && p.id <= 1099

  const handleOpen = () => {
    if (isShowcase) {
      navigate(`/search?q=${encodeURIComponent(p.category_tag || p.name)}`)
    } else {
      navigate(`/products/${p.id}`)
    }
  }

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 hover:border-zepto-200 shadow-[0_1px_4px_rgba(17,24,39,0.05)] hover:shadow-md transition-all flex flex-col overflow-hidden ${
        compact ? 'flex-shrink-0 w-[158px] sm:w-[196px] snap-start' : ''
      }`}
    >
      {/* Zepto-Style Image Frame with Discount Ribbon & 15-Min ETA Pill */}
      <div
        className="relative aspect-[4/3.5] bg-[#F8F9FB] cursor-pointer overflow-hidden"
        onClick={handleOpen}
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
          <span className="absolute top-0 left-0 px-2 py-0.5 bg-zepto-700 text-white text-[10px] font-extrabold rounded-br-xl leading-tight shadow-sm">
            {discount}% OFF
          </span>
        )}
        <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/95 backdrop-blur-sm text-zepto-800 text-[9.5px] font-bold rounded-md shadow-sm">
          <Zap className="w-2.5 h-2.5 text-forest-700 fill-current" /> 15 mins
        </span>
        {p.stock_kg > 0 && p.stock_kg <= 5 && (
          <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-rose-50 text-brand-600 text-[9.5px] font-bold rounded-md">
            {p.stock_kg} left
          </span>
        )}
      </div>

      {/* Product Info + Zepto Add Button */}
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
          onClick={handleOpen}
          className="text-[12.5px] sm:text-[13px] font-semibold text-gray-900 leading-snug line-clamp-2 min-h-[34px] cursor-pointer hover:text-zepto-700 transition-colors"
        >
          {displayName}
        </h3>

        <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
          <div className="leading-none">
            <span className="block text-sm sm:text-[15px] font-extrabold text-gray-900">₹{price}</span>
            {p.offer_price_value && p.base_price_value > p.offer_price_value && (
              <span className="block text-[11px] text-gray-500 line-through mt-0.5">₹{p.base_price_value}</span>
            )}
          </div>

          {qty === 0 ? (
            <button
              onClick={() => addItem(p)}
              disabled={p.stock_kg <= 0}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl border transition-all ${
                p.stock_kg <= 0
                  ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-[#FFF5F8] border-brand-500 text-brand-500 hover:bg-brand-500 hover:text-white shadow-sm'
              }`}
            >
              {p.stock_kg <= 0 ? 'Sold' : 'ADD'}
            </button>
          ) : (
            <div className="flex items-center bg-brand-500 rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={() => updateQty(p.id, qty - 1)}
                className="px-2 py-1.5 text-white hover:bg-brand-600 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-1.5 text-white text-xs font-extrabold">{qty}</span>
              <button
                onClick={() => updateQty(p.id, qty + 1)}
                className="px-2 py-1.5 text-white hover:bg-brand-600 transition-colors"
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

export default function Home() {
  const [categories, setCategories] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [banners, setBanners] = useState<any[]>(() => {
    try {
      const raw = localStorage.getItem('cdf_home_banners_cache')
      return raw ? JSON.parse(raw) : []
    } catch { return [] }
  })
  const [bannersLoaded, setBannersLoaded] = useState(false)
  const [slideIdx, setSlideIdx] = useState(0)
  const [testimonials, setTestimonials] = useState<any[]>([])
  const [activeFilter, setActiveFilter] = useState<string>('All')
  const { lang } = useLang()
  const { totalItems, subtotal } = useCart()

  useEffect(() => {
    api.get('/categories').then(r => {
      const list = r.data.results || r.data || []
      if (Array.isArray(list)) setCategories(list)
    }).catch(() => {})

    api.get('/products?page_size=30').then(r => {
      const list = r.data.results || r.data || []
      if (Array.isArray(list) && list.length > 0) {
        setProducts(list)
      }
    }).catch(() => {})

    api.get('/banners').then(r => {
      const active = (r.data.results || []).filter((b: any) => b.is_active)
      setBanners(active)
      try { localStorage.setItem('cdf_home_banners_cache', JSON.stringify(active)) } catch {}
    }).catch(() => {}).finally(() => setBannersLoaded(true))

    api.get('/settings/testimonials/public').then(r => {
      if (r.data.results?.length) setTestimonials(r.data.results)
    }).catch(() => {})
  }, [])

  const totalSlides = banners.length > 0 ? banners.length : DEFAULT_HERO_SLIDES.length

  useEffect(() => {
    if (totalSlides <= 1) return
    const t = setInterval(() => setSlideIdx(i => (i + 1) % totalSlides), 4800)
    return () => clearInterval(t)
  }, [totalSlides])

  const displayCategories: ShowcaseCategory[] =
    categories.length > 0 ? categories : DEFAULT_VEG_CATEGORIES
  const displayProducts = products.length > 0 ? products : SHOWCASE_PRODUCTS
  const displayTestimonials = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS

  const filteredProducts =
    activeFilter === 'All'
      ? displayProducts
      : displayProducts.filter(
          (p) =>
            (p.category_name || '').toLowerCase() === activeFilter.toLowerCase() ||
            (p.category_tag || '').toLowerCase() === activeFilter.toLowerCase() ||
            (p.name || '').toLowerCase().includes(activeFilter.toLowerCase())
        )

  const prevSlide = () => setSlideIdx((i) => (i - 1 + totalSlides) % totalSlides)
  const nextSlide = () => setSlideIdx((i) => (i + 1) % totalSlides)

  return (
    <div className="min-h-screen bg-[#F4F5F7]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 pt-3.5 lg:pt-6 pb-12 space-y-7 lg:space-y-10">
        {/* 1. Zepto-Style Quick-Commerce Hero Carousel */}
        <section className="relative">
          <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-md">
            {banners.length > 0 ? (
              (() => {
                const b = banners[slideIdx] || banners[0]
                const bg = b?.background_color || '#3B007A'
                const isGreen = bg.toUpperCase() === '#064E3B'
                const isPink = bg.toUpperCase() === '#831843'
                const isPurple = bg.toUpperCase() === '#3B007A' || (!isGreen && !isPink)
                const imgSrc = b?.image
                  ? (b.image.startsWith('/') ? b.image : `/uploads/banners/${b.image}`)
                  : null
                return (
                  <div
                    className="relative p-6 sm:p-10 lg:px-14 lg:py-11 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[210px] sm:min-h-[270px] text-white cursor-pointer"
                    style={{
                      background: isGreen
                        ? 'linear-gradient(135deg, #0B381B 0%, #0C831F 55%, #16A34A 100%)'
                        : isPink
                          ? 'linear-gradient(135deg, #831843 0%, #BE185D 55%, #EC4899 100%)'
                          : isPurple && bg.toUpperCase() === '#3B007A'
                            ? 'linear-gradient(135deg, #3B007A 0%, #51089E 55%, #6B21A8 100%)'
                            : bg
                    }}
                    onClick={() => b?.link_url && (window.location.href = b.link_url)}
                  >
                    {imgSrc && (
                      <>
                        <img
                          src={imgSrc}
                          alt={b.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          onError={(e: any) => { e.target.style.display = 'none' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/15" />
                      </>
                    )}
                    <div className="relative z-10 max-w-xl text-center sm:text-left">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-[11px] font-bold tracking-wider uppercase">
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        {isGreen ? 'KOYAMBEDU & HOSUR MORNING HARVEST' : isPink ? '100% CARBIDE-FREE FRUITS' : 'CHENNAI DAILY FRESH · EXPRESS'}
                      </span>
                      <h1 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                        {b.title}
                      </h1>
                      {isGreen && (
                        <p className="mt-2 inline-block px-3.5 py-1 rounded-xl bg-amber-300 text-gray-900 font-extrabold text-xs sm:text-base">
                          6:00 AM – 10:00 PM Daily
                        </p>
                      )}
                      {isPink && (
                        <p className="mt-2 inline-block px-3.5 py-1 rounded-xl bg-white/20 text-amber-200 font-extrabold text-xs sm:text-base">
                          Up to 30% OFF Today
                        </p>
                      )}
                      {b.subtitle && (
                        <p className="mt-3 text-xs sm:text-sm text-white/90 leading-relaxed max-w-lg">
                          {b.subtitle}
                        </p>
                      )}
                      <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
                        <span className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow">
                          {b.button_text || 'Order Now'} <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                    {!imgSrc && isPurple && bg.toUpperCase() === '#3B007A' && (
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-full p-1.5 bg-gradient-to-br from-emerald-300 via-amber-300 to-emerald-500 shadow-2xl">
                          <img
                            src="/images/chennai-daily-fresh-logo.jpg"
                            alt="Chennai Daily Fresh"
                            width={208}
                            height={208}
                            {...({ fetchpriority: 'high' } as any)}
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )
              })()
            ) : !bannersLoaded ? (
              <div className="min-h-[200px] sm:min-h-[260px] lg:aspect-[2.6/1] bg-gradient-to-r from-[#3B007A] via-[#5B11A8] to-[#7C22CE] animate-pulse" />
            ) : (
              (() => {
                const slide = DEFAULT_HERO_SLIDES[slideIdx % DEFAULT_HERO_SLIDES.length]
                if (slide.type === 'zepto-purple') {
                  return (
                    <div className="relative bg-gradient-to-r from-[#3B007A] via-[#51089E] to-[#6B21A8] text-white p-6 sm:p-10 lg:px-14 lg:py-11 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[210px] sm:min-h-[270px]">
                      <div className="max-w-lg text-center sm:text-left">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-emerald-300 text-[11px] font-bold tracking-wider uppercase">
                          <Zap className="w-3.5 h-3.5 fill-current" /> {slide.eyebrow}
                        </span>
                        <h1 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-none">
                          {slide.titleLine1}
                        </h1>
                        <div className="mt-1.5 text-4xl sm:text-5xl lg:text-6xl font-black text-emerald-300 tracking-tight leading-none">
                          {slide.highlight}
                        </div>
                        <p className="mt-3 text-xs sm:text-sm text-purple-100 leading-relaxed">
                          {slide.subtitle}
                        </p>
                        <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
                          <Link
                            to={slide.ctaTo}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow transition-colors"
                          >
                            {slide.cta} <ArrowRight className="w-4 h-4" />
                          </Link>
                          <Link
                            to="/search?q=Mango"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-zepto-800 hover:bg-purple-50 text-xs sm:text-sm font-bold rounded-xl transition-colors"
                          >
                            Fresh Fruits
                          </Link>
                        </div>
                      </div>
                      <div className="flex-shrink-0 relative">
                        <div className="w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52 rounded-full p-1.5 bg-gradient-to-br from-emerald-300 via-amber-300 to-emerald-500 shadow-2xl">
                          <img
                            src="/images/chennai-daily-fresh-logo.jpg"
                            alt="Chennai Daily Fresh"
                            width={208}
                            height={208}
                            {...({ fetchpriority: 'high' } as any)}
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )
                }

                if (slide.type === 'zepto-green') {
                  return (
                    <div className="relative bg-gradient-to-r from-[#0B381B] via-[#0C831F] to-[#16A34A] text-white p-6 sm:p-10 lg:px-14 lg:py-11 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[210px] sm:min-h-[270px]">
                      <div className="max-w-xl text-center sm:text-left">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-200 text-[11px] font-bold tracking-wider uppercase">
                          <Clock className="w-3.5 h-3.5" /> {slide.eyebrow}
                        </span>
                        <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                          {slide.titleLine1}
                        </h1>
                        <p className="mt-2 inline-block px-3.5 py-1.5 rounded-xl bg-amber-300 text-forest-900 font-extrabold text-sm sm:text-lg">
                          {slide.highlight}
                        </p>
                        <p className="mt-3 text-xs sm:text-sm text-emerald-50 leading-relaxed">
                          {slide.subtitle}
                        </p>
                        <Link
                          to={slide.ctaTo}
                          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-forest-800 hover:bg-emerald-50 text-xs sm:text-sm font-bold rounded-xl shadow transition-colors"
                        >
                          {slide.cta} <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                      <div className="hidden sm:flex items-center justify-center w-44 h-44 rounded-full p-1 bg-amber-300 shadow-xl">
                        <img
                          src="/images/chennai-daily-fresh-logo.jpg"
                          alt="Chennai Daily Fresh"
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                    </div>
                  )
                }

                return (
                  <div className="relative bg-gradient-to-r from-[#FF3269] via-[#E11D53] to-[#9F1239] text-white p-6 sm:p-10 lg:px-14 lg:py-11 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[210px] sm:min-h-[270px]">
                    <div className="max-w-xl text-center sm:text-left">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-200 text-[11px] font-bold tracking-wider uppercase">
                        <Sparkles className="w-3.5 h-3.5" /> {slide.eyebrow}
                      </span>
                      <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                        {slide.titleLine1}
                      </h1>
                      <p className="mt-2 text-sm sm:text-base font-extrabold text-amber-200">
                        {slide.highlight}
                      </p>
                      <p className="mt-2 text-xs sm:text-sm text-rose-100 leading-relaxed">
                        {slide.subtitle}
                      </p>
                      <Link
                        to={slide.ctaTo}
                        className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-white text-brand-600 hover:bg-rose-50 text-xs sm:text-sm font-extrabold rounded-xl shadow transition-colors"
                      >
                        {slide.cta} <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                    <div className="hidden sm:flex items-center justify-center w-44 h-44 rounded-full p-1 bg-white/20 border border-white/30 shadow-xl">
                      <img
                        src="/images/chennai-daily-fresh-logo.jpg"
                        alt="Chennai Daily Fresh"
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                )
              })()
            )}

            {totalSlides > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 text-white items-center justify-center shadow transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 text-white items-center justify-center shadow transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {totalSlides > 1 && (
            <div className="flex items-center justify-center gap-1 mt-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="min-w-[24px] min-h-[24px] flex items-center justify-center"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${
                    i === slideIdx ? 'w-5 bg-zepto-700' : 'w-1.5 bg-purple-300'
                  }`} />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 2. Zepto-Style "Shop by Category" Grid */}
        <section>
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
              Shop by Category
            </h2>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-zepto-700 hover:text-brand-500 transition-colors"
            >
              <span>See All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3.5">
            {displayCategories.map((c, idx) => {
              const isRealCategory = typeof c.id === 'number'
              const linkTo = isRealCategory
                ? `/products/category/${c.id}`
                : `/search?q=${encodeURIComponent(c.query || c.name)}`
              const label = lang === 'ta' && c.name_tamil ? c.name_tamil : c.name
              const fallbackImg =
                DEFAULT_VEG_CATEGORIES.find(
                  (d) => d.name.toLowerCase() === (c.name || '').toLowerCase()
                )?.image || '/images/chennai-daily-fresh-logo.jpg'
              const rawCatImg = c.image_url || c.image || fallbackImg
              const iconImg = rawCatImg.includes('images.unsplash.com')
                ? rawCatImg.replace(/w=\d+/, 'w=200').replace(/q=\d+/, 'q=75') + (rawCatImg.includes('fm=') ? '' : '&fm=webp')
                : rawCatImg
              const tint = CATEGORY_TINTS[idx % CATEGORY_TINTS.length]

              return (
                <Link
                  key={c.id}
                  to={linkTo}
                  className={`group rounded-2xl border ${tint} p-2 sm:p-2.5 flex flex-col items-center text-center hover:shadow-md transition-all`}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white overflow-hidden shadow-sm mb-1.5 group-hover:scale-105 transition-transform">
                    <img
                      src={iconImg}
                      alt={c.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                      onError={(e: any) => {
                        e.target.src = '/images/chennai-daily-fresh-logo.jpg'
                      }}
                    />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-gray-800 group-hover:text-zepto-700 leading-tight line-clamp-2">
                    {label}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>

        {/* 3. Zepto-Style "Super Saver Deals" Horizontal Strip */}
        <section>
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
                Super Saver Deals
              </h2>
              <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 text-[10px] font-extrabold uppercase">
                Fresh Drop
              </span>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-zepto-700 hover:text-brand-500 transition-colors"
            >
              <span>See All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
            {(() => {
              const feat = displayProducts.filter((p) => p.featured ?? p.is_featured)
              return (feat.length > 0 ? feat : displayProducts.slice(0, 10)).map((p) => (
                <ProductCard key={`deals-${p.id}`} p={p} compact />
              ))
            })()}
          </div>
        </section>

        {/* 4. Freshness & Express Promise Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { title: '15-Min Delivery', sub: 'Across Chennai zones', Icon: Zap },
            { title: 'Farm-Fresh Daily', sub: 'Morning harvest stock', Icon: Sparkles },
            { title: 'Carbide-Free Fruits', sub: 'Naturally ripened', Icon: ShieldCheck },
            { title: 'Accurate Weight', sub: 'Sorted & sealed packs', Icon: CheckCircle2 },
          ].map(({ title, sub, Icon }) => (
            <div
              key={title}
              className="rounded-2xl bg-white border border-gray-100 px-3.5 py-3 flex items-center gap-3 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-zepto-50 text-zepto-700 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-gray-900 leading-tight">{title}</p>
                <p className="text-[11px] text-gray-500 mt-0.5 truncate">{sub}</p>
              </div>
            </div>
          ))}
        </section>

        {/* 5. Filterable Full Vegetables & Fruits Grid */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
              Fresh Vegetables &amp; Fruits
            </h2>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['All', 'Fresh Vegetables', 'Leafy & Herbs', 'Fresh Fruits', 'Exotic & Salad', 'Cut & Ready'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                    activeFilter === tab
                      ? 'bg-zepto-700 text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-700 hover:border-zepto-300 hover:text-zepto-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-3.5">
            {filteredProducts.map((p) => (
              <ProductCard key={`grid-${p.id}`} p={p} />
            ))}
          </div>
        </section>

        {/* 6. Customer Testimonials — Modern Zepto-Style Review Cards */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight">
                Loved by Chennai Kitchens
              </h2>
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-forest-700 text-[11px] font-bold">
                <CheckCircle2 className="w-3 h-3" /> 4.9 ★ Rated
              </span>
            </div>
          </div>

          <div className="flex gap-3.5 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory lg:grid lg:grid-cols-4">
            {displayTestimonials.slice(0, 4).map((t: any, i: number) => {
              const avatarColors = [
                'bg-zepto-100 text-zepto-800',
                'bg-emerald-100 text-forest-800',
                'bg-rose-100 text-brand-600',
                'bg-amber-100 text-amber-800',
              ]
              const initial = (t.name || 'C').trim().charAt(0).toUpperCase()
              return (
                <div
                  key={i}
                  className="flex-shrink-0 w-[265px] lg:w-auto snap-start bg-white rounded-2xl border border-gray-100 hover:border-zepto-200 p-4 flex flex-col justify-between shadow-[0_2px_8px_rgba(17,24,39,0.04)] hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {[...Array(t.rating || 5)].map((_, j) => (
                          <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-current" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-forest-700 text-[10px] font-bold">
                        <CheckCircle2 className="w-2.5 h-2.5" /> Verified
                      </span>
                    </div>

                    <p className="text-[13px] text-gray-700 leading-relaxed font-medium">
                      "{t.message || t.text}"
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                      {initial}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{t.name}</p>
                      <p className="text-[11px] text-gray-500 truncate">{t.designation || 'Chennai Customer'}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* Floating Zepto-Style Quick Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-16 lg:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-md">
          <Link
            to="/cart"
            className="flex items-center justify-between bg-forest-700 hover:bg-forest-800 text-white px-4 py-3 rounded-2xl shadow-xl transition-all"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs font-bold">{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
                <span className="block text-sm font-extrabold">₹{subtotal}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold bg-white/15 px-3 py-1.5 rounded-xl">
              View Cart <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      )}
    </div>
  )
}
