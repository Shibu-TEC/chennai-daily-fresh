import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Plus, Minus, Trash2, ShoppingCart, X, ChevronRight, CheckCircle, Printer, PauseCircle, RotateCcw, BarChart2, ArrowLeft, MoreVertical, Wifi, WifiOff, RefreshCw, CloudOff, FileText, Banknote, Users, ExternalLink, LogOut, Lock, Download, History, Edit2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const LS_PRODUCTS = 'cdf_pos_products_cache'
const LS_CATEGORIES = 'cdf_pos_categories_cache'
const LS_CUSTOMERS = 'cdf_pos_customers_cache'
const LS_CART = 'cdf_pos_active_cart'
const LS_PARKED = 'cdf_pos_parked_bills'
const LS_OFFLINE_QUEUE = 'cdf_pos_offline_queue'

function readLS<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}

function writeLS(key: string, val: any) {
  try { localStorage.setItem(key, JSON.stringify(val)) } catch {}
}

function calcCart(items: any[]) {
  const subtotal = items.reduce((s, i) => s + Number(i.unit_price) * Number(i.quantity), 0)
  return { items, subtotal: subtotal.toFixed(2), total: subtotal.toFixed(2) }
}

const req = async (m: any, p: any, b?: any) => {
  const r = await fetch('/api' + p, {
    method: m, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: b ? JSON.stringify(b) : undefined
  })
  if (!r.ok) {
    const err = await r.json().catch(() => ({}))
    throw new Error(err.error || `HTTP ${r.status}`)
  }
  return r.json()
}

function parseQty(raw: string, baseUnit = 'kg'): number {
  const text = raw.trim().toLowerCase()
  const match = text.match(/^(\d+\.?\d*)\s*(g|gm|gram|kg|kilogram|pc|pcs|piece|pack|bunch|l|ml|litre)?$/)
  if (!match) return parseFloat(text) || 1
  const value = parseFloat(match[1])
  const unit = match[2] || baseUnit.toLowerCase()
  if (['kg', 'kilogram'].includes(baseUnit.toLowerCase())) {
    if (['g', 'gm', 'gram'].includes(unit)) return Math.round((value / 1000) * 1000) / 1000
  }
  if (baseUnit.toLowerCase() === 'l') {
    if (unit === 'ml') return Math.round((value / 1000) * 1000) / 1000
  }
  return value
}

function formatQty(qty: number, unit: string): string {
  if (unit === 'kg') return qty < 1 ? `${(qty * 1000).toFixed(0)}g` : `${qty}kg`
  if (unit === 'l') return qty < 1 ? `${(qty * 1000).toFixed(0)}ml` : `${qty}L`
  if (unit === 'g' || unit === 'pack') return `${qty} ${qty === 1 ? 'pack' : 'packs'}`
  if (unit === 'pcs' || unit === 'pc') return `${qty} ${qty === 1 ? 'pc' : 'pcs'}`
  return `${qty} ${unit}`
}

function printBill(bill: any, items: any[], customer: string, phone: string, payMethod: string, discount: number) {
  const total = parseFloat(bill.total || 0)
  const w = window.open('', '_blank', 'width=400,height=600')
  if (!w) return
  w.document.write(`<!DOCTYPE html><html><head><title>Bill #${bill.bill_number}</title>
  <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Courier New',monospace;font-size:12px;width:300px;margin:auto;padding:10px}.center{text-align:center}.bold{font-weight:bold}.line{border-top:1px dashed #000;margin:6px 0}.row{display:flex;justify-content:space-between;margin:2px 0}.total{font-size:16px;font-weight:bold}@media print{body{width:100%;padding:0}}</style>
  </head><body>
  <div class="center bold" style="font-size:16px">CHENNAI DAILY FRESH</div>
  <div class="center" style="font-size:10px">Hygienic • Fresh • Premium Quality</div>
  <div class="center" style="font-size:9px">Mutton · Country Chicken · Broiler · Quail · Rabbit · Duck · Turkey</div>
  ${bill.offline ? `<div class="center" style="font-size:9px;margin-top:2px">[OFFLINE BILL — PENDING SYNC]</div>` : ''}
  <div class="line"></div>
  <div class="row"><span>Bill #</span><span class="bold">${bill.bill_number}</span></div>
  <div class="row"><span>Date</span><span>${new Date().toLocaleDateString('en-IN')} ${new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span></div>
  <div class="row"><span>Customer</span><span>${customer || 'Walk-in'}</span></div>
  ${phone ? `<div class="row"><span>Phone</span><span>${phone}</span></div>` : ''}
  <div class="row"><span>Payment</span><span>${payMethod.toUpperCase()}</span></div>
  <div class="line"></div>
  ${items.map(i => `<div class="row"><span>${i.product_name}<br><small>${formatQty(i.quantity, i.unit)} × ₹${i.unit_price}</small></span><span class="bold">₹${(i.unit_price * i.quantity).toFixed(2)}</span></div>`).join('')}
  <div class="line"></div>
  <div class="row"><span>Subtotal</span><span>₹${bill.subtotal}</span></div>
  ${discount > 0 ? `<div class="row"><span>Discount</span><span>-₹${discount.toFixed(2)}</span></div>` : ''}
  <div class="line"></div>
  <div class="row total"><span>TOTAL</span><span>₹${total.toFixed(2)}</span></div>
  <div class="line"></div>
  <div class="center" style="margin-top:8px;font-size:10px">Thank you! Fresh Cuts, Always!</div>
  </body></html>`)
  w.document.close()
  setTimeout(() => { w.print() }, 300)
}

// ── Weight Quick-Input Modal ──────────────────────────────────────────────────
function WeightModal({ product, onAdd, onClose }: { product: any; onAdd: (qty: number) => void; onClose: () => void }) {
  const [input, setInput] = useState('')
  const [presetIdx, setPresetIdx] = useState(-1)
  const inputRef = useRef<any>(null)
  useEffect(() => { setTimeout(() => inputRef.current?.focus(), 100) }, [])

  const presets = product.unit === 'kg'
    ? ['100g','200g','250g','500g','750g','1kg','1.5kg','2kg']
    : product.unit === 'l'
    ? ['100g','200g','250g','500g','1l']
    : ['1','2','3','4','5','6','10','12']

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (input.trim()) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        setPresetIdx(i => (i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 4 : 1)) % presets.length))
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        setPresetIdx(i => (i < 0 ? presets.length - 1 : (i - (e.key === 'ArrowUp' ? 4 : 1) + presets.length) % presets.length))
      } else if (e.key === 'Enter' && presetIdx >= 0) {
        e.preventDefault()
        onAdd(parseQty(presets[presetIdx], product.unit))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [input, presetIdx, presets, product.unit, onAdd])

  const price = parseFloat(product.unit_price || 0)
  const inputQty = input ? parseQty(input, product.unit) : 0

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden max-h-[85dvh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 bg-navy-900 text-white flex-shrink-0">
          <div>
            <h3 className="font-bold text-base">{product.name}</h3>
            <p className="text-sm text-amber-300 font-semibold">
              ₹{product.unit_price} / {product.unit}
              <span className="ml-2 text-xs text-emerald-300 font-medium">
                · Stock: {Number(product.stock_units ?? product.stock_kg ?? 0)} {product.unit === 'g' ? 'pack' : product.unit === 'pcs' ? 'pc' : product.unit}
              </span>
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="p-2 rounded-xl bg-white/15 hover:bg-white/25"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-5 space-y-4 overflow-y-auto">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Quick Select</p>
            <div className="grid grid-cols-4 gap-2">
              {presets.map((p, idx) => {
                const qty = parseQty(p, product.unit)
                const active = presetIdx === idx
                return (
                  <button key={p} onClick={() => onAdd(qty)}
                    className={`flex flex-col items-center py-3 border-2 rounded-2xl transition-all active:scale-95 ${active ? 'bg-brand-500 border-brand-600 text-white ring-2 ring-brand-300' : 'bg-rose-50 hover:bg-rose-100 active:bg-rose-200 border-rose-200 hover:border-brand-400'}`}>
                    <span className={`text-sm font-extrabold ${active ? 'text-white' : 'text-brand-600'}`}>{p}</span>
                    <span className={`text-[10px] mt-0.5 ${active ? 'text-rose-100' : 'text-gray-500'}`}>₹{(price * qty).toFixed(0)}</span>
                  </button>
                )
              })}
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5">Tip: Use ← ↑ ↓ → + Enter to pick preset, or type weight below</p>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase mb-2">Custom Amount</p>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && input.trim()) { const q = parseQty(input, product.unit); if (q > 0) onAdd(q) }}}
                  placeholder={product.unit === 'kg' ? '250g or 0.25' : product.unit === 'l' ? '500g or 0.5' : 'quantity'}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-base focus:border-brand-500 outline-none" />
                {inputQty > 0 && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-brand-500">₹{(price * inputQty).toFixed(0)}</span>
                )}
              </div>
              <button onClick={() => { const q = parseQty(input, product.unit); if (q > 0) onAdd(q) }}
                disabled={!input.trim()}
                className="px-5 py-3 bg-brand-500 text-white font-bold rounded-xl hover:bg-brand-600 disabled:opacity-40 text-sm active:scale-95">
                Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Main POS Component ────────────────────────────────────────────────────────
export default function AdminPOS() {
  const { user, loading: authLoading, login, logout } = useAuth()
  const location = useLocation()
  const isStandalone = location.pathname === '/pos'
  const [loginId, setLoginId] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginErr, setLoginErr] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<any>(null)

  useEffect(() => {
    const onPrompt = (e: any) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])

  const triggerPwaInstall = async () => {
    if (!installPrompt) return
    installPrompt.prompt()
    await installPrompt.userChoice.catch(() => {})
    setInstallPrompt(null)
  }
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerFound, setCustomerFound] = useState<any>(null)
  const [showCustomerModal, setShowCustomerModal] = useState(false)
  const [showHistoryModal, setShowHistoryModal] = useState(false)
  const [historyBills, setHistoryBills] = useState<any[]>([])
  const [historyLoading, setHistoryLoading] = useState(false)
  const [historySearch, setHistorySearch] = useState('')
  const [editingBill, setEditingBill] = useState<{ id: number; bill_number: string } | null>(null)
  const [posCustomers, setPosCustomers] = useState<any[]>(() => readLS(LS_CUSTOMERS, []))
  const [customerFilter, setCustomerFilter] = useState('')
  const [step, setStep] = useState<'customer' | 'billing'>('customer')
  const [categories, setCategories] = useState<any[]>(() => readLS(LS_CATEGORIES, []))
  const [allProducts, setAllProducts] = useState<any[]>(() => readLS(LS_PRODUCTS, []))
  const [products, setProducts] = useState<any[]>(() => readLS(LS_PRODUCTS, []))
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<any>(() => calcCart(readLS(LS_CART, [])))
  const [loading, setLoading] = useState(false)
  const [isOnline, setIsOnline] = useState<boolean>(typeof navigator !== 'undefined' ? navigator.onLine : true)
  const [offlineQueue, setOfflineQueue] = useState<any[]>(() => readLS(LS_OFFLINE_QUEUE, []))
  const [syncing, setSyncing] = useState(false)
  const [syncNotice, setSyncNotice] = useState('')
  const [mobileView, setMobileView] = useState<'products' | 'cart'>('products')
  const [weightProduct, setWeightProduct] = useState<any>(null)
  const [parkedBills, setParkedBills] = useState<any[]>(() => readLS(LS_PARKED, []))
  const [showParked, setShowParked] = useState(false)
  const [showDaySummary, setShowDaySummary] = useState(false)
  const [daySummary, setDaySummary] = useState<any>(null)
  const [returnBillId, setReturnBillId] = useState('')
  const [showReturnModal, setShowReturnModal] = useState(false)
  const [showActionsMenu, setShowActionsMenu] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [payMethod, setPayMethod] = useState('cash')
  const [discount, setDiscount] = useState('')
  const [cashGiven, setCashGiven] = useState('')
  const [processing, setProcessing] = useState(false)
  const [completedBill, setCompletedBill] = useState<any>(null)
  const [lastDiscount, setLastDiscount] = useState(0)
  const [lastPayMethod, setLastPayMethod] = useState('cash')
  const [showCodesModal, setShowCodesModal] = useState(false)
  const [sugIdx, setSugIdx] = useState(0)
  const [altHeld, setAltHeld] = useState(false)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const discountInputRef = useRef<HTMLInputElement | null>(null)
  const cashInputRef = useRef<HTMLInputElement | null>(null)
  const checkoutModalRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (checkoutOpen) {
      searchInputRef.current?.blur()
      setTimeout(() => checkoutModalRef.current?.focus(), 30)
    } else if (!completedBill && step === 'billing') {
      setTimeout(() => searchInputRef.current?.focus(), 60)
    }
  }, [checkoutOpen, completedBill, step])
  const barcodeRef = useRef<any>(null)
  const barcodeInput = useRef('')
  const barcodeTimer = useRef<any>(null)

  // Persist active cart locally so reload/offline never loses a bill in progress
  useEffect(() => { writeLS(LS_CART, cart.items || []) }, [cart])

  // Sync queued offline bills whenever connection returns
  const syncOfflineBills = useCallback(async () => {
    const queue = readLS<any[]>(LS_OFFLINE_QUEUE, [])
    if (!queue.length || !navigator.onLine) return
    setSyncing(true)
    try {
      const r = await req('POST', '/pos/sync-offline', { bills: queue })
      if (r.success && Array.isArray(r.synced)) {
        const remaining = queue.filter(b => !r.synced.includes(b.bill_number))
        writeLS(LS_OFFLINE_QUEUE, remaining)
        setOfflineQueue(remaining)
        setSyncNotice(`Synced ${r.synced.length} offline bill${r.synced.length === 1 ? '' : 's'} ✓`)
        setTimeout(() => setSyncNotice(''), 4000)
      }
    } catch (e: any) {
      // Server unreachable: the queue stays in localStorage and is retried
      if (/authenticated|token/i.test(e?.message || '')) setSyncNotice('Log in again to sync offline bills')
    } finally {
      setSyncing(false)
    }
  }, [])

  useEffect(() => {
    const onOnline = () => { setIsOnline(true); syncOfflineBills() }
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    const interval = setInterval(() => {
      if (navigator.onLine && readLS<any[]>(LS_OFFLINE_QUEUE, []).length > 0) {
        syncOfflineBills()
      }
    }, 15000)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
      clearInterval(interval)
    }
  }, [syncOfflineBills])

  // Retry queued offline bills every 30s (the online event does not fire when only the server comes back)
  useEffect(() => {
    const t = setInterval(() => { syncOfflineBills() }, 30000)
    return () => clearInterval(t)
  }, [syncOfflineBills])

  // Load categories & full catalog (and cache locally for offline billing)
  useEffect(() => {
    if (step === 'billing') {
      setLoading(true)
      req('GET', '/categories')
        .then((r: any) => {
          const list = r.results || []
          setCategories(list)
          writeLS(LS_CATEGORIES, list)
        })
        .catch(() => setCategories(readLS(LS_CATEGORIES, [])))

      req('GET', '/pos/products?page_size=5000')
        .then((r: any) => {
          const list = r.results || []
          setAllProducts(list)
          setProducts(list)
          writeLS(LS_PRODUCTS, list)
          setIsOnline(true)
        })
        .catch(() => {
          const cached = readLS<any[]>(LS_PRODUCTS, [])
          setAllProducts(cached)
          setProducts(cached)
          setIsOnline(false)
        })
        .finally(() => setLoading(false))

      syncOfflineBills()
      setTimeout(() => barcodeRef.current?.focus(), 300)
    }
  }, [step, syncOfflineBills])

  // Instant local filtering (works 100% offline & online with zero lag)
  useEffect(() => {
    if (step !== 'billing') return
    let filtered = allProducts
    if (activeCat !== 'all') {
      filtered = filtered.filter((p: any) => String(p.category_id) === String(activeCat))
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      filtered = filtered.filter((p: any) =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.name_tamil || '').toLowerCase().includes(q) ||
        (p.pos_number || '').toLowerCase().includes(q) ||
        String(p.id) === q
      )
    }
    setProducts(filtered)
  }, [step, allProducts, activeCat, search])

  const handleBarcodeKey = (e: any) => {
    if (e.key === 'Enter' && barcodeInput.current.trim()) {
      const code = barcodeInput.current.trim().toLowerCase()
      const found = allProducts.find((p: any) => (p.pos_number || '').toLowerCase() === code)
      if (found) addToCart(found.id, 1, found)
      barcodeInput.current = ''
    } else if (e.key.length === 1) {
      barcodeInput.current += e.key
      clearTimeout(barcodeTimer.current)
      barcodeTimer.current = setTimeout(() => { barcodeInput.current = '' }, 100)
    }
  }

  const handleAddProduct = (p: any) => {
    if (['kg', 'l'].includes(p.unit)) setWeightProduct(p)
    else addToCart(p.id, 1, p)
  }

  const addToCart = (productId: number, qty: number, productObj?: any) => {
    const product = productObj || allProducts.find((p: any) => p.id === productId)
    if (!product) return
    setCart((prev: any) => {
      const items = [...(prev.items || [])]
      const idx = items.findIndex((i: any) => i.product_id === productId)
      if (idx >= 0) {
        items[idx] = {
          ...items[idx],
          quantity: weightProduct ? qty : Number(items[idx].quantity) + Number(qty),
        }
      } else {
        items.push({
          product_id: product.id,
          product_name: product.name,
          unit_price: Number(product.unit_price),
          unit: product.unit || 'kg',
          pos_number: product.pos_number,
          quantity: Number(qty),
        })
      }
      return calcCart(items)
    })
    setWeightProduct(null)
    setTimeout(() => searchInputRef.current?.focus(), 60)
  }

  const updateCartQty = (productId: number, qty: number) => {
    setCart((prev: any) => {
      const items = qty <= 0
        ? prev.items.filter((i: any) => i.product_id !== productId)
        : prev.items.map((i: any) => i.product_id === productId ? { ...i, quantity: qty } : i)
      return calcCart(items)
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((prev: any) => calcCart(prev.items.filter((i: any) => i.product_id !== productId)))
  }

  const clearCartItems = () => {
    setCart(calcCart([]))
  }

  const parkBill = () => {
    if (!cart.items.length) return
    const label = customerName || customerPhone || `Bill ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
    const next = [
      { id: Date.now(), label, items: [...cart.items], subtotal: cart.subtotal, parked_at: new Date().toISOString() },
      ...readLS<any[]>(LS_PARKED, []),
    ]
    writeLS(LS_PARKED, next)
    setParkedBills(next)
    setCart(calcCart([]))
    setShowActionsMenu(false)
  }

  const loadParked = () => { setParkedBills(readLS(LS_PARKED, [])) }
  const recallBill = (id: number) => {
    const list = readLS<any[]>(LS_PARKED, [])
    const target = list.find((b: any) => b.id === id)
    if (target) {
      setCart(calcCart(target.items || []))
      const remaining = list.filter((b: any) => b.id !== id)
      writeLS(LS_PARKED, remaining)
      setParkedBills(remaining)
      setShowParked(false)
    }
  }
  const deleteParked = (id: number) => {
    const remaining = readLS<any[]>(LS_PARKED, []).filter((b: any) => b.id !== id)
    writeLS(LS_PARKED, remaining)
    setParkedBills(remaining)
  }

  const loadDaySummary = async () => {
    try {
      const r = await req('GET', '/pos/day-summary')
      setDaySummary(r)
    } catch {
      const queued = readLS<any[]>(LS_OFFLINE_QUEUE, [])
      const total = queued.reduce((s, b) => s + Number(b.total || 0), 0)
      setDaySummary({ total_bills: queued.length, total_revenue: total.toFixed(2), offline_only: true })
    }
    setShowDaySummary(true); setShowActionsMenu(false)
  }

  const returnBill = async () => {
    if (!returnBillId.trim()) return
    try {
      const bills = await req('GET', `/billing/bills?search=${returnBillId.trim()}`)
      const bill = bills.results?.[0]
      if (!bill) { alert('Bill not found'); return }
      const r = await req('POST', `/pos/bills/${bill.id}/return`)
      if (r.ok) { alert('✅ Bill returned. Stock restored.'); setShowReturnModal(false); setReturnBillId('') }
      else alert(r.error || 'Return failed')
    } catch {
      alert('Return requires an online connection to the server.')
    }
  }

  useEffect(() => {
    if (step !== 'billing') return
    const onAltUp = (e: KeyboardEvent) => { if (e.key === 'Alt') setAltHeld(false) }
    const onBlur = () => setAltHeld(false)
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Alt') { setAltHeld(true); return }
      const tag = (e.target as HTMLElement)?.tagName
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'

      // Checkout modal zero-mouse shortcuts
      if (checkoutOpen) {
        const inCheckoutInput = document.activeElement === discountInputRef.current || document.activeElement === cashInputRef.current
        const is1 = e.key === '1' || e.code === 'Digit1' || e.code === 'Numpad1'
        const is2 = e.key === '2' || e.code === 'Digit2' || e.code === 'Numpad2'
        const is3 = e.key === '3' || e.code === 'Digit3' || e.code === 'Numpad3'
        if ((e.altKey && is1) || (!inCheckoutInput && is1)) { e.preventDefault(); setPayMethod('cash'); return }
        if ((e.altKey && is2) || (!inCheckoutInput && is2)) { e.preventDefault(); setPayMethod('upi'); return }
        if ((e.altKey && is3) || (!inCheckoutInput && is3)) { e.preventDefault(); setPayMethod('card'); return }
        if (e.altKey && e.key.toLowerCase() === 'd') { e.preventDefault(); discountInputRef.current?.focus(); discountInputRef.current?.select(); return }
        if (e.altKey && e.key.toLowerCase() === 'g') { e.preventDefault(); setPayMethod('cash'); setTimeout(() => { cashInputRef.current?.focus(); cashInputRef.current?.select() }, 30); return }
        if ((e.key === 'Enter' || (e.ctrlKey && e.key === 'Enter')) && !processing && cart.items.length > 0) {
          e.preventDefault(); doCheckout(); return
        }
        if (e.key === 'Escape') { e.preventDefault(); setCheckoutOpen(false); setTimeout(() => searchInputRef.current?.focus(), 40); return }
        return
      }

      // Receipt modal zero-mouse shortcuts
      if (completedBill && !checkoutOpen) {
        if (e.key === 'Enter' || (!inInput && e.key.toLowerCase() === 'p')) {
          e.preventDefault()
          printBill(completedBill.bill, completedBill.items, completedBill.bill?.customer_name || '', completedBill.bill?.customer_phone || '', lastPayMethod, lastDiscount)
          setCompletedBill(null)
          setTimeout(() => searchInputRef.current?.focus(), 60)
          return
        }
        if (e.key === 'Escape' || (!inInput && e.key.toLowerCase() === 'n')) {
          e.preventDefault()
          setCompletedBill(null)
          setTimeout(() => searchInputRef.current?.focus(), 60)
          return
        }
      }

      // Global function keys & Alt+Letter shortcuts
      if (e.key === 'F1') { e.preventDefault(); setShowCodesModal(v => !v) }
      if (e.key === 'F2' || (e.altKey && e.key.toLowerCase() === 's')) { e.preventDefault(); searchInputRef.current?.focus(); searchInputRef.current?.select() }
      if (e.key === 'F3' || (e.altKey && e.key.toLowerCase() === 'c')) { e.preventDefault(); setShowCustomerModal(v => !v) }
      if (e.key === 'F4' || (e.ctrlKey && e.key === 'Enter') || (e.altKey && e.key.toLowerCase() === 'p')) { e.preventDefault(); if (cart.items.length > 0) setCheckoutOpen(true) }
      if (e.key === 'F6' || (e.altKey && e.key.toLowerCase() === 'h')) { e.preventDefault(); parkBill() }
      if (e.key === 'F7' || (e.altKey && e.key.toLowerCase() === 'r')) { e.preventDefault(); loadParked(); setShowParked(true) }
      if (e.key === 'F8' || (e.altKey && e.key.toLowerCase() === 'm')) { e.preventDefault(); loadDaySummary() }
      if (e.key === 'F9' || (e.altKey && e.key.toLowerCase() === 'b')) { e.preventDefault(); loadHistory() }
      if (e.altKey && e.key.toLowerCase() === 'x') { e.preventDefault(); clearCartItems() }

      // Cart last-item quick qty adjust when not typing in an input or modal
      if (!inInput && !weightProduct && !showCustomerModal && !showHistoryModal && !showParked && !showDaySummary && !showReturnModal && !showCodesModal && cart.items.length > 0) {
        const last = cart.items[cart.items.length - 1]
        const stepQty = last.unit === 'kg' ? 0.25 : 1
        if (e.key === '+' || e.key === '=') { e.preventDefault(); updateCartQty(last.product_id, Number((Number(last.quantity) + stepQty).toFixed(3))) }
        if (e.key === '-') { e.preventDefault(); updateCartQty(last.product_id, Number((Number(last.quantity) - stepQty).toFixed(3))) }
        if (e.key === 'Delete') { e.preventDefault(); removeFromCart(last.product_id) }
      }

      if (e.key === 'Escape') {
        e.preventDefault()
        setCheckoutOpen(false)
        setShowParked(false)
        setShowDaySummary(false)
        setShowReturnModal(false)
        setShowCodesModal(false)
        setShowCustomerModal(false)
        setShowHistoryModal(false)
        setWeightProduct(null)
        setShowActionsMenu(false)
        setCompletedBill(null)
        setSearch('')
        setTimeout(() => searchInputRef.current?.focus(), 40)
      }
    }
    window.addEventListener('keydown', handler, true)
    window.addEventListener('keyup', onAltUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', handler, true)
      window.removeEventListener('keyup', onAltUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [step, cart, checkoutOpen, completedBill, processing, weightProduct, showCustomerModal, showHistoryModal, showParked, showDaySummary, showReturnModal, showCodesModal, lastPayMethod, lastDiscount])

  // Audits category keys and product POS codes on the server and shows the result
  const checkCodes = async () => {
    try {
      const r: any = await req('GET', '/pos/codes/check')
      const lines: string[] = [`Categories: ${r.categories_total}   Products: ${r.products_total}`, '']
      if (r.ok) {
        lines.push('All categories have a key and every product has a valid code.')
      } else {
        lines.push('Problems found:')
        for (const [name, list] of Object.entries(r.problems as Record<string, string[]>)) {
          if (!list.length) continue
          const shown = list.slice(0, 10).join(', ')
          lines.push(`- ${name.replace(/_/g, ' ')} (${list.length}): ${shown}${list.length > 10 ? ' ...' : ''}`)
        }
      }
      alert(lines.join('\n'))
    } catch (e: any) {
      alert('Could not check codes: ' + (e?.message || e))
    }
  }

  const downloadCodesExcel = () => {
    const sorted = [...allProducts].sort((a: any, b: any) =>
      String(a.pos_number || a.id).localeCompare(String(b.pos_number || b.id))
    )
    const esc = (v: any) => `"${String(v ?? '').replace(/"/g, '""')}"`
    const header = ['Category', 'Category Key', 'POS Code', 'Product Name', 'Tamil Name', 'Unit', 'Price (INR)', 'Stock'].map(esc).join(',')
    const rows = sorted.map((p: any) => [
      p.category_name || 'Produce',
      p.category_key || '',
      p.pos_number || p.id,
      p.name,
      p.name_tamil || '',
      p.unit === 'g' ? 'pack' : p.unit === 'pcs' ? 'pc' : p.unit,
      p.unit_price,
      p.stock_units ?? p.stock_kg ?? 0,
    ].map(esc).join(','))
    const csv = '\uFEFF' + [header, ...rows].join('\r\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `village_fresh_meat_pos_codes_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const doCheckout = async () => {
    if (!cart.items.length) return
    setProcessing(true)
    const disc = parseFloat(discount) || 0
    const billNumber = `CDF-POS-${Date.now()}`
    const payload = {
      bill_number: billNumber,
      customer_name: customerName,
      customer_phone: customerPhone,
      customer_email: customerEmail,
      payment_method: payMethod,
      discount: disc,
      items: [...cart.items],
    }

    try {
      if (!navigator.onLine) throw new Error('offline')
      const endpoint = editingBill ? `/pos/bills/${editingBill.id}` : '/pos/checkout'
      const method = editingBill ? 'PUT' : 'POST'
      const r: any = await Promise.race([
        req(method, endpoint, payload),
        new Promise((_, reject) => setTimeout(() => reject(new Error('Server did not respond')), 8000)),
      ])
      if (r.success) {
        setCompletedBill({ bill: { ...r.bill, customer_name: customerName, customer_phone: customerPhone, customer_email: customerEmail }, items: [...cart.items] })
        setLastDiscount(disc); setLastPayMethod(payMethod)
        setCart(calcCart([]))
        setEditingBill(null)
        setCheckoutOpen(false); setDiscount(''); setCashGiven('')
        setCustomerPhone(''); setCustomerName(''); setCustomerEmail(''); setCustomerFound(null)
        setMobileView('products')
        setIsOnline(true)
      } else {
        throw new Error(r.error || 'Checkout failed')
      }
    } catch {
      // Offline-First Fallback: Save bill locally & auto-sync when online
      const sub = cart.items.reduce((s: number, i: any) => s + Number(i.unit_price) * Number(i.quantity), 0)
      const tot = Math.max(sub - disc, 0).toFixed(2)
      const offlineBill = {
        ...payload,
        bill_number: payload.bill_number,
        notes: 'Offline POS',
        subtotal: sub.toFixed(2),
        total: tot,
        offline: true,
        created_at: new Date().toISOString(),
      }
      const nextQueue = [...readLS<any[]>(LS_OFFLINE_QUEUE, []), offlineBill]
      writeLS(LS_OFFLINE_QUEUE, nextQueue)
      setOfflineQueue(nextQueue)
      setCompletedBill({ bill: offlineBill, items: [...cart.items] })
      setLastDiscount(disc); setLastPayMethod(payMethod)
      setCart(calcCart([]))
      setCheckoutOpen(false); setDiscount(''); setCashGiven('')
      setCustomerPhone(''); setCustomerName(''); setCustomerEmail(''); setCustomerFound(null)
      setMobileView('products')
      setIsOnline(false)
      setSyncNotice('Saved offline — will auto-sync when back online')
      setTimeout(() => setSyncNotice(''), 5000)
    }
    setProcessing(false)
  }

  const selectExistingCustomer = (c: any) => {
    setCustomerPhone(c.phone || '')
    setCustomerName(c.name || '')
    setCustomerEmail(c.email || '')
    setCustomerFound(true)
  }

  const searchCustomer = async (phoneOverride?: string) => {
    const q = (phoneOverride ?? customerPhone).trim()
    if (!q) return
    const digits = q.replace(/\D/g, '').slice(-10)
    // Instant local cache check first (works offline too)
    const cached = posCustomers.find((c: any) => digits && String(c.phone || '').replace(/\D/g, '').slice(-10) === digits)
    if (cached) {
      selectExistingCustomer(cached)
      return
    }
    try {
      const r = await req('GET', `/accounts/customers/search?phone=${encodeURIComponent(q)}`)
      if (r.found && r.customer) {
        selectExistingCustomer(r.customer)
      } else {
        setCustomerFound(false)
      }
    } catch {
      setCustomerFound(false)
    }
  }

  const loadHistory = async () => {
    setShowHistoryModal(true)
    setHistoryLoading(true)
    try {
      const r = await req('GET', '/pos/bills?today=1&page_size=100')
      setHistoryBills(Array.isArray(r?.results) ? r.results : [])
    } catch {
      setHistoryBills([])
    } finally {
      setHistoryLoading(false)
    }
  }

  const reprintHistoryBill = async (b: any) => {
    if (b.offline) {
      printBill(b, b.items || [], b.customer_name || '', b.customer_phone || '', b.payment_method || 'cash', parseFloat(b.discount || 0))
      return
    }
    try {
      const full = await req('GET', `/pos/bills/${b.id}`)
      printBill(full, full.items || [], full.customer_name || '', full.customer_phone || '', full.payment_method || 'cash', parseFloat(full.discount || 0))
    } catch {
      alert('Failed to load bill items for printing')
    }
  }

  const startEditBill = async (b: any) => {
    try {
      const full = await req('GET', `/pos/bills/${b.id}`)
      if (!full?.id || !Array.isArray(full.items)) { alert('Unable to load bill'); return }
      setCart(calcCart(full.items.map((it: any) => ({
        product_id: it.product_id,
        product_name: it.product_name || `Product #${it.product_id}`,
        unit_price: Number(it.unit_price),
        unit: it.unit || 'kg',
        quantity: Number(it.quantity),
        total: (Number(it.unit_price) * Number(it.quantity)).toFixed(2),
      }))))
      setCustomerName(full.customer_name || '')
      setCustomerPhone(full.customer_phone || '')
      setCustomerEmail(full.customer_email || '')
      setDiscount(Number(full.discount || 0) > 0 ? String(full.discount) : '')
      setPayMethod(full.payment_method || 'cash')
      setEditingBill({ id: full.id, bill_number: full.bill_number })
      setShowHistoryModal(false)
      setMobileView('cart')
    } catch {
      alert('Failed to load bill for editing')
    }
  }

  const returnHistoryBill = async (b: any) => {
    if (!confirm(`Return bill #${b.bill_number}? Stock will be restored automatically.`)) return
    const r = await req('POST', `/pos/bills/${b.id}/return`)
    if (r.ok) {
      setHistoryBills(prev => prev.map(x => x.id === b.id ? { ...x, status: 'returned' } : x))
    } else {
      alert(r.error || 'Return failed')
    }
  }

  const filteredCustomers = posCustomers.filter((c: any) => {
    const q = customerFilter.trim().toLowerCase()
    if (!q) return true
    const qDigits = q.replace(/\D/g, '')
    return (
      String(c.name || '').toLowerCase().includes(q) ||
      String(c.email || '').toLowerCase().includes(q) ||
      String(c.phone || '').toLowerCase().includes(q) ||
      (qDigits && String(c.phone || '').replace(/\D/g, '').includes(qDigits))
    )
  }).slice(0, 8)

  const subtotal = parseFloat(cart.subtotal || '0')
  const discountAmt = parseFloat(discount) || 0
  const finalTotal = Math.max(subtotal - discountAmt, 0)
  const change = cashGiven ? Math.max(parseFloat(cashGiven) - finalTotal, 0) : 0

  // ── Standalone POS Staff Login Gate ───────────────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const isPosAuthorized = user && (user.role === 'admin' || user.role === 'staff')
  if (!isPosAuthorized) {
    const handlePosLogin = async (e: any) => {
      e.preventDefault()
      setLoginErr('')
      setLoggingIn(true)
      try {
        const loggedUser = await login(loginId.trim(), loginPass)
        if (loggedUser && loggedUser.role !== 'admin' && loggedUser.role !== 'staff') {
          setLoginErr('Access restricted to POS Staff & Admin accounts.')
        }
      } catch (err: any) {
        setLoginErr(err?.message || 'Invalid credentials')
      } finally {
        setLoggingIn(false)
      }
    }

    return (
      <div className="min-h-screen bg-navy-900 flex items-center justify-center p-4">
        <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-6 sm:p-7 space-y-5">
          <div className="text-center">
            <img src="/images/chennai-daily-fresh-logo.jpg" alt="CHENNAI DAILY FRESH" className="w-16 h-16 rounded-2xl object-cover mx-auto mb-3 shadow-sm border border-gray-100" />
            <h1 className="text-xl font-extrabold text-gray-900">POS Billing Terminal</h1>
            <p className="text-xs text-gray-500 mt-1">CHENNAI DAILY FRESH · Staff &amp; Cashier Sign In</p>
          </div>

          {user && user.role !== 'admin' && user.role !== 'staff' ? (
            <div className="space-y-3 text-center">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
                Signed in as <strong>{user.first_name || user.username}</strong> (Customer). POS access requires a <strong>POS Staff</strong> or <strong>Admin</strong> account.
              </div>
              <button
                type="button"
                onClick={() => logout()}
                className="w-full py-3 bg-brand-500 text-white font-bold rounded-xl text-sm hover:bg-brand-600 flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" /> Sign Out &amp; Switch to Staff
              </button>
            </div>
          ) : (
            <form onSubmit={handlePosLogin} className="space-y-3.5">
              {loginErr && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                  {loginErr}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Staff Email or Username</label>
                <input
                  value={loginId}
                  onChange={e => setLoginId(e.target.value)}
                  placeholder="staff@thevillagefreshmeat.in"
                  required
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
                <input
                  type="password"
                  value={loginPass}
                  onChange={e => setLoginPass(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={loggingIn}
                className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" /> {loggingIn ? 'Signing in...' : 'Sign In to POS'}
              </button>
            </form>
          )}
        </div>
      </div>
    )
  }

  // ── Customer Step ─────────────────────────────────────────────────────────
  if (step === 'customer') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-brand-500" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">POS Billing</h1>
                <p className="text-xs text-gray-500">Staff: {user?.first_name || user?.username}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {installPrompt && (
                <button type="button" onClick={triggerPwaInstall} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700">
                  <Download className="w-3.5 h-3.5" /> Install App
                </button>
              )}
              {isStandalone && user?.role === 'admin' && (
                <Link to="/admin" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-semibold text-gray-700 hover:bg-gray-100">
                  <ArrowLeft className="w-3.5 h-3.5" /> Admin
                </Link>
              )}
              {isStandalone ? (
                <button type="button" onClick={() => logout()} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100">
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              ) : (
                <a href="/pos" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800">
                  <ExternalLink className="w-3.5 h-3.5" /> Standalone POS
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: Enter / Edit Customer Details */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Mobile Number</label>
                <div className="flex gap-2">
                  <input
                    value={customerPhone}
                    onChange={e => {
                      const val = e.target.value
                      setCustomerPhone(val)
                      setCustomerFound(null)
                      if (val.replace(/\D/g, '').length === 10) searchCustomer(val)
                    }}
                    onKeyDown={e => e.key === 'Enter' && searchCustomer()}
                    placeholder="9876543210"
                    type="tel"
                    className="flex-1 px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none"
                  />
                  <button onClick={() => searchCustomer()} className="px-3.5 py-2.5 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 text-xs">Find</button>
                </div>
              </div>

              {customerFound === true && (
                <div className="flex items-center gap-2.5 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span className="text-xs font-semibold text-emerald-800">Existing customer loaded</span>
                </div>
              )}
              {customerFound === false && (
                <p className="text-xs text-amber-700">New customer — enter details below to bill &amp; save:</p>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Customer Name</label>
                <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Full name"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">Email ID <span className="text-gray-400 font-normal">(optional)</span></label>
                <input value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} placeholder="customer@email.com" type="email"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
              </div>

              <button onClick={() => setStep('billing')}
                className="w-full py-3.5 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 text-sm flex items-center justify-center gap-2 active:scale-[0.98]">
                <ChevronRight className="w-4 h-4" /> Start Billing
              </button>
              <button onClick={() => { setCustomerPhone(''); setCustomerName(''); setCustomerEmail(''); setCustomerFound(null); setStep('billing') }}
                className="w-full py-1.5 text-xs text-gray-400 hover:text-gray-600 text-center">
                Skip — Walk-in customer
              </button>
            </div>

            {/* Right: Existing Customers Quick Directory */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-brand-500" />
                  <h2 className="text-sm font-bold text-gray-900">Existing Customers</h2>
                </div>
                <span className="text-[11px] text-gray-400">{posCustomers.length} saved</span>
              </div>
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={customerFilter}
                  onChange={e => setCustomerFilter(e.target.value)}
                  placeholder="Search by name, phone, or email..."
                  className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-xs focus:border-brand-500 outline-none"
                />
              </div>
              <div className="flex-1 overflow-y-auto max-h-72 divide-y divide-gray-100">
                {filteredCustomers.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-8">No matching customers</p>
                ) : filteredCustomers.map((c: any, idx: number) => (
                  <button
                    key={c.phone || c.email || idx}
                    type="button"
                    onClick={() => selectExistingCustomer(c)}
                    className="w-full text-left py-2.5 px-2 hover:bg-rose-50/60 rounded-lg transition-colors flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">{c.name || 'Customer'}</p>
                      <p className="text-[11px] text-gray-500 truncate">
                        {c.phone}{c.email ? ` · ${c.email}` : ''}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 flex-shrink-0">
                      {c.source || 'Saved'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Billing Interface ─────────────────────────────────────────────────────
  return (
    <div className="flex flex-col bg-gray-100" style={{ height: isStandalone ? '100vh' : 'calc(100vh - 56px)' }}>

      {/* ── TOP BAR ── */}
      <div className="flex-shrink-0 bg-navy-900 text-white">
        {/* Main top row */}
        <div className="flex flex-wrap items-center gap-2 px-2 md:px-3 py-2">
          {/* Back button + Shop Logo & Brand */}
          <button onClick={() => setStep('customer')} className="p-2 rounded-lg hover:bg-white/10 active:bg-white/20 flex-shrink-0 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0 pr-2 border-r border-white/15">
            <img src="/images/chennai-daily-fresh-logo.jpg" alt="Chennai Daily Fresh" className="w-8 h-8 rounded-lg object-cover border border-white/20" />
            <div className="leading-tight">
              <p className="text-xs font-extrabold text-white">Chennai Daily Fresh</p>
              <p className="text-[10px] text-rose-300 font-semibold">POS Terminal</p>
            </div>
          </div>

          {/* Customer info - clickable + F3 shortcut */}
          <button
            type="button"
            onClick={() => setShowCustomerModal(true)}
            title="Switch or add customer (F3)"
            className="flex-1 min-w-0 text-left px-2 py-1 -mx-1 rounded-lg hover:bg-white/10 active:bg-white/20 transition-colors"
          >
            <p className="text-xs md:text-sm font-bold truncate flex items-center gap-1.5">
              <span>{customerName || customerPhone ? `👤 ${customerName || customerPhone}` : '👤 Walk-in'}</span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/15 text-slate-200 hidden sm:inline">F3 · Switch</span>
            </p>
          </button>

          {/* Live Online / Offline + Sync Queue Pill */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${isOnline ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/25 text-amber-200'}`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span className="hidden sm:inline">{isOnline ? 'Online' : 'Offline Mode'}</span>
            </span>
            {offlineQueue.length > 0 && (
              <button
                onClick={syncOfflineBills}
                disabled={syncing || !isOnline}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white text-[10px] font-bold transition-colors"
                title="Sync offline bills to server"
              >
                {syncing ? <RefreshCw className="w-3 h-3 animate-spin" /> : <CloudOff className="w-3 h-3" />}
                <span>Sync ({offlineQueue.length})</span>
              </button>
            )}
          </div>

          {/* Staff badge + Mobile menu + Print */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {installPrompt && (
              <button
                type="button"
                onClick={triggerPwaInstall}
                title="Install POS App"
                className="flex items-center gap-1 px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold rounded-lg flex-shrink-0 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}
            {isStandalone && (
              <button
                type="button"
                onClick={() => logout()}
                title="Sign Out"
                className="flex items-center gap-1 px-2 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 text-[11px] font-bold rounded-lg flex-shrink-0 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
            <span className="hidden md:inline text-[11px] bg-white/15 px-2.5 py-1 rounded-full flex-shrink-0 font-semibold">{user?.first_name || 'Staff'}</span>
            <button onClick={() => setShowActionsMenu(true)}
              className="md:hidden p-2 rounded-lg hover:bg-brand-500 active:bg-brand-700 flex-shrink-0 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
            {completedBill && (
              <button onClick={() => { printBill(completedBill.bill, completedBill.items, completedBill.bill?.customer_name || '', completedBill.bill?.customer_phone || '', lastPayMethod, lastDiscount); setCompletedBill(null) }}
                className="flex items-center gap-1 px-2.5 md:px-3 py-1.5 bg-yellow-400 text-gray-900 text-[11px] md:text-xs font-bold rounded-lg flex-shrink-0 animate-bounce transition-colors hover:bg-yellow-500">
                <Printer className="w-3.5 h-3.5" /> Print
              </button>
            )}
          </div>
        </div>

        {/* Unified POS Action & Keyboard Shortcut Bar */}
        <div className="hidden md:flex items-center justify-between gap-2 px-3 py-1.5 bg-black/30 border-t border-white/10 text-[11px] overflow-x-auto">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { key: 'F1', label: 'Codes & Keys', onClick: () => setShowCodesModal(true) },
              { key: 'F2', label: 'Search', onClick: () => { searchInputRef.current?.focus(); searchInputRef.current?.select() } },
              { key: 'F3', label: 'Customer', onClick: () => setShowCustomerModal(true) },
              { key: 'F4', label: 'Pay', highlight: true, onClick: () => { if (cart.items.length > 0) setCheckoutOpen(true) } },
              { key: 'F6', label: 'Hold', onClick: parkBill },
              { key: 'F7', label: 'Recall', badge: parkedBills.length, onClick: () => { loadParked(); setShowParked(true) } },
              { key: 'F8', label: 'Summary', onClick: loadDaySummary },
              { key: 'F9', label: 'History', onClick: loadHistory },
              { key: 'Alt+X', label: 'Clear', onClick: clearCartItems },
            ].map((sc) => (
              <button
                key={sc.key}
                type="button"
                onClick={sc.onClick}
                className={`relative inline-flex items-center gap-1 px-2 py-1 rounded-md border transition-colors ${
                  sc.highlight
                    ? 'bg-brand-500 hover:bg-brand-600 border-brand-400 text-white font-bold shadow-sm'
                    : 'bg-white/10 hover:bg-white/20 border-white/15 text-slate-100 font-semibold'
                }`}
              >
                <kbd className="px-1 bg-black/35 rounded text-[10px] font-mono font-bold text-amber-300">{sc.key}</kbd>
                <span>{sc.label}</span>
                {sc.badge ? (
                  <span className="ml-0.5 px-1 bg-yellow-400 text-black text-[9px] font-extrabold rounded-full">{sc.badge}</span>
                ) : null}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowReturnModal(true)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md border bg-red-500/80 hover:bg-red-500 border-red-400 text-white font-semibold transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Return
            </button>
          </div>
          <div className="hidden xl:flex items-center gap-2 text-[10px] text-slate-300 flex-shrink-0">
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded font-mono text-amber-200">+/-/Del</kbd> Qty</span>
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded font-mono text-amber-200">↑↓+↵</kbd> Pick</span>
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded font-mono text-amber-200">1·2·3</kbd> Pay</span>
            <span><kbd className="px-1 py-0.5 bg-white/10 rounded font-mono text-amber-200">Esc</kbd> Reset</span>
            <button type="button" onClick={downloadCodesExcel} className="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-200 font-bold">
              ⬇ Excel
            </button>
          </div>
        </div>
      </div>
      {syncNotice && (
        <div className="bg-amber-50 border-b border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-900 flex items-center justify-between">
          <span>{syncNotice}</span>
          {offlineQueue.length > 0 && isOnline && (
            <button onClick={syncOfflineBills} className="underline text-brand-600 font-bold">Sync Now</button>
          )}
        </div>
      )}

      {/* Hidden barcode input */}
      <input ref={barcodeRef} onKeyDown={handleBarcodeKey} className="opacity-0 absolute w-0 h-0" tabIndex={-1} readOnly />

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex min-h-0 overflow-hidden">

        {/* LEFT: Category sidebar (desktop only) */}
        <div className="hidden lg:flex flex-col w-40 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
          <button onClick={() => setActiveCat('all')}
            className={`px-4 py-3 text-left text-sm font-bold border-b border-gray-100 ${activeCat === 'all' ? 'bg-brand-500 text-white' : 'text-gray-700 hover:bg-rose-50'}`}>
            🛒 All Items
          </button>
          {categories.map((c: any) => {
            const firstProd = allProducts.find((p: any) => String(p.category_id) === String(c.id) && p.pos_number)
            const prefix = firstProd?.pos_number ? `${String(firstProd.pos_number).slice(0, 1)}xxx` : ''
            return (
              <button key={c.id} onClick={() => setActiveCat(String(c.id))}
                className={`px-3 py-2.5 text-left text-xs font-semibold border-b border-gray-100 leading-tight transition-colors flex items-center justify-between gap-1.5 ${activeCat === String(c.id) ? 'bg-brand-500 text-white' : 'text-gray-700 hover:bg-rose-50'}`}>
                <span className="truncate">{c.name}</span>
                {prefix && (
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${activeCat === String(c.id) ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {prefix}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* CENTER: Products panel */}
        <div className={`flex flex-col flex-1 min-w-0 ${mobileView !== 'products' ? 'hidden lg:flex' : 'flex'}`}>
          {/* Search + category chips */}
          <div className="bg-white border-b border-gray-200 px-2 md:px-3 pt-2 md:pt-3 pb-1.5 md:pb-2 flex-shrink-0 space-y-2">
            <div className="relative z-20">
              <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-xl bg-white focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-brand-500 transition-all">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  disabled={checkoutOpen || Boolean(completedBill)}
                  value={search}
                  onChange={e => {
                    const val = e.target.value
                    setSearch(val)
                    setSugIdx(0)
                    const trimmed = val.trim()
                    if (/^\d{4}$/.test(trimmed)) {
                      const exact = allProducts.find((p: any) => (p.pos_number || '').trim() === trimmed)
                      if (exact) {
                        handleAddProduct(exact)
                        setSearch('')
                      }
                    }
                  }}
                  onKeyDown={e => {
                    const visible = products.slice(0, 8)
                    if (e.key === 'ArrowDown' && visible.length > 0) {
                      e.preventDefault()
                      setSugIdx(i => (i + 1) % visible.length)
                      return
                    }
                    if (e.key === 'ArrowUp' && visible.length > 0) {
                      e.preventDefault()
                      setSugIdx(i => (i - 1 + visible.length) % visible.length)
                      return
                    }
                    if (e.key === 'Enter' && search.trim()) {
                      e.preventDefault()
                      const q = search.trim().toLowerCase()
                      const exact =
                        allProducts.find((p: any) => (p.pos_number || '').toLowerCase() === q || String(p.id) === q) ||
                        visible[sugIdx] ||
                        visible[0] ||
                        null
                      if (exact) {
                        handleAddProduct(exact)
                        setSearch('')
                        setSugIdx(0)
                      }
                    }
                  }}
                  placeholder="Search by name or 4-digit POS code (e.g. 1001)…"
                  className="w-full text-sm bg-transparent outline-none text-gray-900 placeholder:text-gray-400"
                />
                {search && (
                  <button type="button" onClick={() => setSearch('')} className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {/* Live Suggestions Dropdown when typing code or name */}
              {search.trim().length > 0 && products.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-white border border-gray-200 rounded-xl shadow-xl max-h-60 overflow-y-auto divide-y divide-gray-100">
                  {products.slice(0, 8).map((p: any, idx: number) => (
                    <button
                      key={`sug-${p.id}`}
                      type="button"
                      onClick={() => {
                        handleAddProduct(p)
                        setSearch('')
                        setTimeout(() => searchInputRef.current?.focus(), 60)
                      }}
                      className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors ${idx === sugIdx ? 'bg-rose-100' : 'hover:bg-rose-50'}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="px-1.5 py-0.5 bg-navy-900 text-white text-[10px] font-mono font-bold rounded flex-shrink-0">
                          {p.pos_number || `#${p.id}`}
                        </span>
                        <span className="text-xs font-bold text-gray-900 truncate">{p.name}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${Number(p.stock_units ?? p.stock_kg ?? 0) <= 0 ? 'bg-red-100 text-red-700' : Number(p.stock_units ?? p.stock_kg ?? 0) <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                          {Number(p.stock_units ?? p.stock_kg ?? 0) <= 0 ? 'Out' : `${Number(p.stock_units ?? p.stock_kg ?? 0)} ${p.unit === 'g' ? 'pk' : p.unit === 'pcs' ? 'pc' : p.unit}`}
                        </span>
                        <span className="text-xs font-extrabold text-brand-600">
                          ₹{p.unit_price}/{p.unit === 'g' ? 'pack' : p.unit === 'pcs' ? 'pc' : p.unit}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            {/* Category chips (mobile + tablet) */}
            <div className="flex gap-1 overflow-x-auto no-scrollbar pb-0.5 lg:hidden">
              {[{ id: 'all', name: 'All' }, ...categories].map((c: any) => (
                <button key={c.id} onClick={() => setActiveCat(String(c.id))}
                  className={`flex-shrink-0 px-2.5 py-1 text-xs font-bold border rounded-full transition-colors ${activeCat === String(c.id) ? 'bg-brand-500 text-white border-brand-500' : 'bg-white text-gray-600 border-gray-200 hover:border-rose-300'}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid - responsive columns */}
          <div className="flex-1 overflow-y-auto p-2 md:p-3 pb-24 md:pb-4 lg:pb-3">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-gray-400 text-sm">Loading…</div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 text-gray-400 text-sm">No products found</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2 md:gap-2.5 xl:gap-3">
                {products.map((p: any) => {
                  const inCart = cart.items.find((i: any) => i.product_id === p.id)
                  const imgSrc = p.image_url || `/uploads/products/${p.name.toLowerCase().replace(/[^a-z0-9\s]/g,'').replace(/\s+/g,'_').trim()}.webp`
                  return (
                    <button key={p.id} onClick={() => handleAddProduct(p)}
                      className={`relative bg-white rounded-xl md:rounded-2xl border-2 overflow-hidden text-left transition-all active:scale-[0.96] hover:shadow-lg ${inCart ? 'border-brand-500 ring-2 ring-green-200' : 'border-gray-200 hover:border-rose-300'} ${p.stock_units <= 0 ? 'opacity-60' : ''}`}>
                      {/* Image */}
                      <div className="w-full aspect-[4/3] bg-gray-50 overflow-hidden">
                        <img src={imgSrc} alt="" className="w-full h-full object-cover"
                          onError={(e: any) => {
                            e.target.style.display = 'none'
                            e.target.parentElement.style.background = 'linear-gradient(135deg,#f0fdf4,#dcfce7)'
                            e.target.parentElement.innerHTML = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem">🥬</div>'
                          }} />
                      </div>
                      {/* Info */}
                      <div className="p-2">
                        <p className="text-[11px] md:text-xs font-bold text-gray-900 leading-tight line-clamp-2 min-h-[28px]">{p.name}</p>
                        <div className="flex items-center justify-between gap-1 mt-1">
                          <p className="text-xs md:text-sm font-extrabold text-brand-600">
                            ₹{p.unit_price}<span className="text-[9px] md:text-[10px] text-gray-500 font-normal ml-0.5">/{p.unit === 'g' ? 'pack' : p.unit === 'pcs' ? 'pc' : p.unit}</span>
                          </p>
                          {(() => {
                            const sv = Number(p.stock_units ?? p.stock_kg ?? 0)
                            const su = p.unit === 'g' ? 'pk' : p.unit === 'pcs' ? 'pc' : (p.unit || 'kg')
                            return (
                              <span className={`text-[9px] md:text-[10px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0 ${sv <= 0 ? 'bg-red-100 text-red-700' : sv <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                                {sv <= 0 ? 'Out' : `${Number.isInteger(sv) ? sv : sv.toFixed(1)} ${su}`}
                              </span>
                            )
                          })()}
                        </div>
                      </div>
                      {/* POS Code Badge */}
                      <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-navy-900/95 text-amber-300 text-[10px] font-mono font-extrabold rounded-md shadow-sm">
                        {p.pos_number || `#${p.id}`}
                      </span>
                      {/* In-cart badge */}
                      {inCart && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-brand-500 rounded-full flex items-center justify-center text-white text-[9px] font-extrabold shadow-lg">
                          {inCart.quantity >= 1 && inCart.unit === 'kg' ? formatQty(inCart.quantity, 'kg').replace('kg','') : inCart.quantity}
                        </div>
                      )}
                      {/* Out of stock overlay */}
                      {p.stock_units <= 0 && (
                        <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                          <span className="text-[9px] font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">Out of Stock</span>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Cart / Bill panel (responsive width for 22-inch+ monitors & mobile full-width) */}
        <div className={`flex flex-col bg-white border-l border-gray-200 flex-shrink-0 min-w-0 overflow-hidden w-full lg:w-96 xl:w-[430px] 2xl:w-[460px] ${mobileView !== 'cart' ? 'hidden lg:flex' : 'flex'}`}>
          {/* Cart header */}
          <div className="flex items-center justify-between gap-2 px-3 md:px-4 py-2 md:py-3 bg-gray-50 border-b border-gray-200 flex-shrink-0">
            {/* Mobile back button */}
            <button onClick={() => setMobileView('products')} className="lg:hidden mr-1 p-1 rounded-lg hover:bg-gray-200 text-gray-500 active:scale-95 transition-colors flex-shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-1.5 md:gap-2 flex-1 min-w-0">
              <ShoppingCart className="w-4 h-4 text-brand-500 flex-shrink-0" />
              <span className="font-bold text-xs md:text-sm text-gray-900 truncate">Current Bill</span>
              {cart.items.length > 0 && (
                <span className="px-1.5 py-0.5 bg-brand-500 text-white text-[9px] font-extrabold rounded-full flex-shrink-0">{cart.items.length}</span>
              )}
            </div>
            {cart.items.length > 0 && (
              <button onClick={clearCartItems} className="text-xs text-red-500 hover:text-red-700 font-semibold flex-shrink-0">Clear</button>
            )}
          </div>
          {editingBill && (
            <div className="px-3 md:px-4 py-1.5 bg-amber-50 border-b border-amber-200 flex items-center justify-between gap-2 flex-shrink-0">
              <span className="text-[11px] font-bold text-amber-900 truncate font-mono">
                Editing #{editingBill.bill_number}
              </span>
              <button
                type="button"
                onClick={() => { setEditingBill(null); setCart(calcCart([])); setDiscount(''); setCustomerName(''); setCustomerPhone(''); setCustomerEmail('') }}
                className="text-[11px] font-bold text-red-600 hover:underline flex-shrink-0"
              >
                Cancel Edit
              </button>
            </div>
          )}

          {/* Cart items */}
          <div className="flex-1 overflow-y-auto">
            {cart.items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-300 py-16">
                <ShoppingCart className="w-12 h-12 md:w-14 md:h-14 mb-3" />
                <p className="text-sm font-semibold text-gray-400">Cart is empty</p>
                <p className="text-xs text-gray-300 mt-1">Tap products to add</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {cart.items.map((item: any) => (
                  <div key={item.product_id} className="flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-2.5 md:py-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs md:text-sm font-semibold text-gray-900 truncate">{item.product_name}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">
                        ₹{item.unit_price} × {formatQty(item.quantity, item.unit)}
                        {' = '}<span className="font-bold text-brand-500">₹{(item.unit_price * item.quantity).toFixed(2)}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button type="button" onClick={() => updateCartQty(item.product_id, Math.max(0, item.quantity - (item.unit === 'kg' ? 0.25 : 1)))}
                        title="Decrease"
                        className="w-7 h-7 md:w-8 md:h-8 rounded-lg border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 active:bg-gray-200 flex items-center justify-center transition-colors">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setWeightProduct({ id: item.product_id, name: item.product_name, unit_price: item.unit_price, unit: item.unit })}
                        title="Tap to change weight / quantity"
                        className="min-w-[44px] px-1.5 h-7 md:h-8 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-center text-[11px] md:text-xs font-extrabold text-brand-700 flex items-center justify-center transition-colors"
                      >
                        {formatQty(item.quantity, item.unit)}
                      </button>
                      <button type="button" onClick={() => updateCartQty(item.product_id, item.quantity + (item.unit === 'kg' ? 0.25 : 1))}
                        title="Increase"
                        className="w-7 h-7 md:w-8 md:h-8 rounded-lg border border-gray-300 bg-white text-gray-800 hover:bg-gray-100 active:bg-gray-200 flex items-center justify-center transition-colors">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button type="button" onClick={() => removeFromCart(item.product_id)}
                        title="Remove item"
                        className="w-7 h-7 md:w-8 md:h-8 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center ml-0.5 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Total + Checkout */}
          <div className="border-t border-gray-200 flex-shrink-0">
            <div className="px-2.5 md:px-4 py-2 md:py-3 bg-gray-50 space-y-0.5 md:space-y-1">
              <div className="flex justify-between text-xs md:text-sm text-gray-500">
                <span>{cart.items.length} item{cart.items.length !== 1 ? 's' : ''}</span>
                <span>₹{cart.subtotal}</span>
              </div>
              <div className="flex justify-between font-extrabold text-lg md:text-xl text-gray-900">
                <span>Total</span>
                <span className="text-brand-600">₹{cart.total}</span>
              </div>
            </div>
            <div className="p-2 md:p-3">
              <button onClick={() => setCheckoutOpen(true)} disabled={!cart.items.length}
                className="w-full py-3 md:py-4 bg-brand-500 text-white font-extrabold text-sm md:text-lg rounded-xl md:rounded-2xl hover:bg-brand-600 disabled:opacity-40 flex items-center justify-center gap-2 active:scale-[0.98] shadow-lg shadow-brand-500/20 transition-all">
                <Banknote className="w-4 h-4 md:w-5 md:h-5" /> Checkout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: floating cart button */}
      {mobileView === 'products' && cart.items.length > 0 && (
        <button onClick={() => setMobileView('cart')}
          className="lg:hidden fixed bottom-4 left-4 right-4 z-40 py-4 bg-brand-500 text-white font-extrabold text-base rounded-2xl shadow-2xl shadow-green-600/40 flex items-center justify-between px-5 active:scale-[0.98] transition-all">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 bg-white text-brand-600 rounded-full flex items-center justify-center text-sm font-extrabold">{cart.items.length}</span>
            <span>{cart.items.length} item{cart.items.length > 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold">₹{cart.total}</span>
            <ShoppingCart className="w-5 h-5" />
          </div>
        </button>
      )}

      {/* Mobile: Actions sheet (3-dot menu) */}
      {showActionsMenu && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/40" onClick={() => setShowActionsMenu(false)}>
          <div className="w-full bg-white rounded-t-3xl p-5 space-y-3" onClick={e => e.stopPropagation()}>
            <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
            <p className="text-xs font-bold text-gray-400 uppercase px-1">Bill Actions</p>
            <button onClick={() => { setShowActionsMenu(false); loadHistory() }}
              className="w-full flex items-center gap-4 px-4 py-4 bg-blue-50 border border-blue-200 rounded-2xl text-left active:scale-[0.98]">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <History className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Today&apos;s History (F9)</p>
                <p className="text-xs text-gray-500">Reprint, edit, or return today&apos;s bills</p>
              </div>
            </button>
            {cart.items.length > 0 && (
              <button onClick={parkBill}
                className="w-full flex items-center gap-4 px-4 py-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-left active:scale-[0.98]">
                <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center flex-shrink-0">
                  <PauseCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Hold Bill</p>
                  <p className="text-xs text-gray-500">Park current bill, start a new one</p>
                </div>
              </button>
            )}
            <button onClick={() => { loadParked(); setShowParked(true); setShowActionsMenu(false) }}
              className="w-full flex items-center gap-4 px-4 py-4 bg-blue-50 border border-blue-200 rounded-2xl text-left active:scale-[0.98] relative">
              <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Recall Bill</p>
                <p className="text-xs text-gray-500">{parkedBills.length > 0 ? `${parkedBills.length} bill(s) on hold` : 'No bills on hold'}</p>
              </div>
              {parkedBills.length > 0 && (
                <span className="ml-auto w-6 h-6 bg-yellow-400 text-black text-xs font-extrabold rounded-full flex items-center justify-center">{parkedBills.length}</span>
              )}
            </button>
            <button onClick={loadDaySummary}
              className="w-full flex items-center gap-4 px-4 py-4 bg-rose-50 border border-rose-200 rounded-2xl text-left active:scale-[0.98]">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <BarChart2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Day Summary</p>
                <p className="text-xs text-gray-500">Today's sales overview</p>
              </div>
            </button>
            <button onClick={() => { setShowReturnModal(true); setShowActionsMenu(false) }}
              className="w-full flex items-center gap-4 px-4 py-4 bg-red-50 border border-red-200 rounded-2xl text-left active:scale-[0.98]">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <RotateCcw className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Return / Refund</p>
                <p className="text-xs text-gray-500">Process a return by bill number</p>
              </div>
            </button>
            <button onClick={() => setShowActionsMenu(false)}
              className="w-full py-3.5 bg-gray-100 text-gray-600 font-semibold rounded-2xl active:scale-[0.98]">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* POS 4-Digit Code Directory Modal */}
      {showCodesModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4"
          onClick={() => { setShowCodesModal(false); setTimeout(() => searchInputRef.current?.focus(), 40) }}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[82vh] flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-navy-900 text-white flex items-center justify-between gap-3">
              <div>
                <h3 className="font-extrabold text-base">POS 4-Digit Code Directory &amp; Shortcuts</h3>
                <p className="text-[11px] text-purple-200 mt-0.5">Type any 4-digit code directly in Search — no mouse needed</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={checkCodes}
                  className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold rounded-lg transition-colors"
                >
                  Check Codes
                </button>
                <button
                  type="button"
                  onClick={downloadCodesExcel}
                  className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-extrabold rounded-lg shadow-sm transition-colors"
                >
                  ⬇ Download Excel
                </button>
                <button
                  type="button"
                  onClick={() => { setShowCodesModal(false); setTimeout(() => searchInputRef.current?.focus(), 40) }}
                  className="p-1.5 rounded-lg hover:bg-white/15"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            {/* Keyboard Shortcuts Cheat-Sheet */}
            <div className="px-4 py-2.5 bg-slate-50 border-b border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              {[
                ['F1 / Alt+?', 'Codes & Keys'],
                ['F2 / Alt+S', 'Search Box'],
                ['F3 / Alt+C', 'Customer'],
                ['F4 / Ctrl+↵', 'Pay / Checkout'],
                ['F6 / Alt+H', 'Hold Bill'],
                ['F7 / Alt+R', 'Recall Bill'],
                ['F8 / Alt+M', 'Day Summary'],
                ['F9 / Alt+B', 'Bill History'],
                ['↑↓ + Enter', 'Pick Item/Weight'],
                ['+ / - / Del', 'Last Item Qty'],
                ['1 / 2 / 3', 'Cash / UPI / Card'],
                ['Enter / Esc', 'Print / Reset'],
              ].map(([k, desc]) => (
                <div key={k} className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-lg border border-gray-200">
                  <kbd className="px-1.5 py-0.5 bg-navy-900 text-amber-300 rounded font-mono font-bold text-[10px] flex-shrink-0">{k}</kbd>
                  <span className="text-gray-700 font-medium truncate">{desc}</span>
                </div>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto">
              {(() => {
                const groups: Record<string, any[]> = {}
                const sorted = [...allProducts].sort((a: any, b: any) =>
                  String(a.pos_number || a.id).localeCompare(String(b.pos_number || b.id))
                )
                for (const p of sorted) {
                  const cat = p.category_name || 'Produce'
                  if (!groups[cat]) groups[cat] = []
                  groups[cat].push(p)
                }
                return Object.entries(groups).map(([catName, items]) => (
                  <div key={catName}>
                    <div className="sticky top-0 bg-rose-50 px-4 py-2 border-y border-rose-100 flex items-center justify-between">
                      <span className="text-xs font-extrabold text-navy-900 uppercase tracking-wide">{catName}</span>
                      <span className="text-[11px] font-mono font-bold text-brand-600">
                        {items[0]?.pos_number || ''} – {items[items.length - 1]?.pos_number || ''} ({items.length})
                      </span>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {items.map((p: any) => (
                        <button
                          key={`code-${p.id}`}
                          type="button"
                          onClick={() => {
                            setShowCodesModal(false)
                            handleAddProduct(p)
                            setTimeout(() => searchInputRef.current?.focus(), 60)
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-rose-50 flex items-center justify-between gap-3 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="px-2 py-1 bg-navy-900 text-white text-xs font-mono font-extrabold rounded-lg flex-shrink-0">
                              {p.pos_number || `#${p.id}`}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-gray-900 truncate">{p.name}</p>
                              {p.name_tamil && <p className="text-[11px] text-gray-500 truncate">{p.name_tamil}</p>}
                            </div>
                          </div>
                          <span className="text-sm font-extrabold text-brand-600 flex-shrink-0">
                            ₹{p.unit_price}/{p.unit === 'g' ? 'pack' : p.unit === 'pcs' ? 'pc' : p.unit}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Weight Modal */}
      {weightProduct && (
        <WeightModal
          product={weightProduct}
          onAdd={(qty) => addToCart(weightProduct.id, qty)}
          onClose={() => {
            setWeightProduct(null)
            setTimeout(() => searchInputRef.current?.focus(), 60)
          }}
        />
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setCheckoutOpen(false)}>
          <div ref={checkoutModalRef} tabIndex={-1} className="bg-white w-full sm:w-96 sm:rounded-2xl rounded-t-3xl shadow-2xl max-h-[90vh] overflow-y-auto outline-none" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white z-10">
              <h2 className="font-bold text-lg">Complete Sale</h2>
              <button onClick={() => setCheckoutOpen(false)} className="p-2 rounded-xl hover:bg-gray-100 text-gray-400"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="bg-gray-50 rounded-2xl p-3 max-h-40 overflow-y-auto space-y-1.5">
                {cart.items.map((i: any) => (
                  <div key={i.product_id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{i.product_name} <span className="text-gray-400">({formatQty(i.quantity, i.unit)})</span></span>
                    <span className="font-bold text-gray-900">₹{(i.unit_price * i.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase mb-2">Payment Method <span className="text-[10px] font-normal text-gray-400">(1 / 2 / 3 or Alt+1/2/3)</span></p>
                <div className="grid grid-cols-3 gap-2">
                  {[{ v: 'cash', label: '💵 Cash', k: '1' }, { v: 'upi', label: '📱 UPI', k: '2' }, { v: 'card', label: '💳 Card', k: '3' }].map(m => (
                    <button key={m.v} onClick={() => setPayMethod(m.v)}
                      className={`py-3 rounded-2xl text-sm font-bold border-2 transition-all active:scale-95 ${payMethod === m.v ? 'border-brand-500 bg-rose-50 text-brand-600' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                      <span className="text-[10px] font-mono opacity-60 mr-1">[{m.k}]</span>{m.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-500 uppercase mb-1">Discount (₹) <span className="text-[10px] font-normal text-gray-400">Alt+D</span></p>
                  <input ref={discountInputRef} type="number" value={discount} onChange={e => setDiscount(e.target.value)} placeholder="0"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
                </div>
                {payMethod === 'cash' && (
                  <div className="flex-1">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-1">Cash Given (₹) <span className="text-[10px] font-normal text-gray-400">Alt+G</span></p>
                    <input ref={cashInputRef} type="number" value={cashGiven} onChange={e => setCashGiven(e.target.value)} placeholder={finalTotal.toFixed(2)}
                      className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
                  </div>
                )}
              </div>
              {payMethod === 'cash' && (
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">Quick Cash Notes</p>
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => setCashGiven(finalTotal.toFixed(2))}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${cashGiven === finalTotal.toFixed(2) ? 'bg-brand-500 text-white border-brand-500' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}>
                      Exact (₹{finalTotal.toFixed(0)})
                    </button>
                    {[100, 200, 500, 1000, 2000].map(note => (
                      <button key={note} type="button" onClick={() => setCashGiven(String(note))}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all ${Number(cashGiven) === note ? 'bg-brand-500 text-white border-brand-500' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}>
                        ₹{note}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                {discountAmt > 0 && <div className="flex justify-between text-sm text-red-600 font-semibold"><span>Discount</span><span>-₹{discountAmt.toFixed(2)}</span></div>}
                <div className="flex justify-between text-2xl font-extrabold pt-2 border-t border-rose-200"><span>Total</span><span className="text-brand-600">₹{finalTotal.toFixed(2)}</span></div>
                {payMethod === 'cash' && cashGiven && parseFloat(cashGiven) >= finalTotal && (
                  <div className="flex justify-between text-base font-bold text-blue-700 bg-blue-50 rounded-xl px-3 py-2 mt-1">
                    <span>Change</span><span>₹{change.toFixed(2)}</span>
                  </div>
                )}
              </div>
              <button onClick={doCheckout} disabled={processing || !cart.items.length}
                className="w-full py-4 bg-brand-500 text-white font-extrabold text-lg rounded-2xl hover:bg-brand-600 disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.98] shadow-lg shadow-brand-500/20">
                <Banknote className="w-5 h-5" />
                {processing ? 'Processing…' : `Collect ₹${finalTotal.toFixed(2)} (Enter ↵)`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sale Complete */}
      {completedBill && !checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setCompletedBill(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 text-center" onClick={e => e.stopPropagation()}>
            <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-brand-500" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900">Sale Complete!</h2>
            <p className="text-3xl font-extrabold text-brand-600 mt-2">₹{completedBill.bill.total}</p>
            <p className="text-sm text-gray-400 mt-1">Bill #{completedBill.bill.bill_number}</p>
            {change > 0 && <p className="mt-3 text-lg font-bold text-blue-600 bg-blue-50 rounded-2xl py-3">Return ₹{change.toFixed(2)} change</p>}
            <div className="flex gap-3 mt-5">
              <button onClick={() => { printBill(completedBill.bill, completedBill.items, completedBill.bill?.customer_name || '', completedBill.bill?.customer_phone || '', lastPayMethod, lastDiscount); setCompletedBill(null); setTimeout(() => searchInputRef.current?.focus(), 60) }}
                className="flex-1 py-3.5 border-2 border-brand-500 text-brand-600 font-bold rounded-2xl hover:bg-rose-50 flex items-center justify-center gap-2 active:scale-95">
                <Printer className="w-4 h-4" /> Print (Enter)
              </button>
              <button onClick={() => { setCompletedBill(null); setTimeout(() => searchInputRef.current?.focus(), 60) }}
                className="flex-1 py-3.5 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 active:scale-95">
                New Sale (Esc)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Parked Bills Modal */}
      {showParked && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setShowParked(false)}>
          <div className="bg-white w-full sm:w-[480px] rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0">
              <h2 className="font-bold text-lg">Parked Bills ({parkedBills.length})</h2>
              <button onClick={() => setShowParked(false)} className="p-2 rounded-xl hover:bg-gray-100"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-4 space-y-2 overflow-y-auto">
              {parkedBills.length === 0 && <p className="text-center text-gray-400 py-10 text-sm">No parked bills</p>}
              {parkedBills.map((b: any) => (
                <div key={b.id} className="flex items-center gap-3 p-3.5 bg-yellow-50 border border-yellow-200 rounded-2xl">
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-gray-900">{b.label}</p>
                    <p className="text-xs text-gray-500">{b.items.length} items · ₹{b.subtotal}</p>
                  </div>
                  <button onClick={() => recallBill(b.id)} className="px-4 py-2 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 active:scale-95">Recall</button>
                  <button onClick={() => deleteParked(b.id)} className="p-2 bg-red-50 text-red-400 rounded-xl hover:bg-red-100 active:scale-95"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Day Summary Modal */}
      {showDaySummary && daySummary && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setShowDaySummary(false)}>
          <div className="bg-white w-full sm:w-96 rounded-t-3xl sm:rounded-2xl shadow-2xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b sticky top-0 bg-white z-10">
              <h2 className="font-bold text-lg">Day Summary — {daySummary.date}</h2>
              <button onClick={() => setShowDaySummary(false)} className="p-2 rounded-xl hover:bg-gray-100"><X className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Total Bills', val: daySummary.total_bills, color: 'bg-blue-50 text-blue-700 border-blue-100' },
                  { label: 'Revenue', val: `₹${parseFloat(daySummary.total_revenue || 0).toLocaleString()}`, color: 'bg-rose-50 text-brand-600 border-rose-100' },
                  { label: 'Cash', val: `₹${parseFloat(daySummary.cash || 0).toFixed(0)}`, color: 'bg-yellow-50 text-yellow-700 border-yellow-100' },
                  { label: 'UPI', val: `₹${parseFloat(daySummary.upi || 0).toFixed(0)}`, color: 'bg-purple-50 text-purple-700 border-purple-100' },
                  { label: 'Card', val: `₹${parseFloat(daySummary.card || 0).toFixed(0)}`, color: 'bg-indigo-50 text-indigo-700 border-indigo-100' },
                  { label: 'Discounts', val: `₹${parseFloat(daySummary.total_discount || 0).toFixed(0)}`, color: 'bg-red-50 text-red-700 border-red-100' },
                ].map(c => (
                  <div key={c.label} className={`p-4 rounded-2xl border ${c.color}`}>
                    <p className="text-[10px] font-bold uppercase opacity-60 mb-1">{c.label}</p>
                    <p className="text-xl font-extrabold">{c.val}</p>
                  </div>
                ))}
              </div>
              {daySummary.top_products?.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-3">Top Sold Today</p>
                  <div className="space-y-2">
                    {daySummary.top_products.slice(0, 5).map((p: any, i: number) => (
                      <div key={i} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700 font-medium">{p.name}</span>
                        <span className="font-bold text-brand-600 text-xs">{parseFloat(p.total_qty).toFixed(2)}{p.unit} · ₹{parseFloat(p.revenue).toFixed(0)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <button onClick={() => setShowDaySummary(false)} className="w-full py-3.5 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 active:scale-95">Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Return Modal */}
      {showReturnModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setShowReturnModal(false)}>
          <div className="bg-white w-full sm:w-96 rounded-t-3xl sm:rounded-2xl shadow-2xl p-6" onClick={e => e.stopPropagation()}>
            <h2 className="font-bold text-lg mb-1">Return / Refund</h2>
            <p className="text-sm text-gray-500 mb-4">Enter the bill number. Stock will be restored automatically.</p>
            <input value={returnBillId} onChange={e => setReturnBillId(e.target.value.toUpperCase())}
              placeholder="e.g. CDF-POS-1234567890"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm font-mono focus:border-red-500 outline-none mb-4" />
            <div className="flex gap-3">
              <button onClick={() => setShowReturnModal(false)} className="flex-1 py-3.5 bg-gray-100 text-gray-700 font-semibold rounded-2xl active:scale-95">Cancel</button>
              <button onClick={returnBill} disabled={!returnBillId.trim()}
                className="flex-1 py-3.5 bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 disabled:opacity-40 active:scale-95">
                Return Bill
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Customer Switch / New Customer Modal (F3) */}
      {showCustomerModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setShowCustomerModal(false)}>
          <div className="bg-white w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-bold text-lg text-gray-900">Select or Add Customer</h2>
                <p className="text-xs text-gray-500">Your current cart stays untouched</p>
              </div>
              <button onClick={() => setShowCustomerModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile Number</label>
                  <div className="flex gap-2">
                    <input
                      value={customerPhone}
                      onChange={e => {
                        const val = e.target.value
                        setCustomerPhone(val)
                        setCustomerFound(null)
                        if (val.replace(/\D/g, '').length === 10) searchCustomer(val)
                      }}
                      onKeyDown={e => e.key === 'Enter' && searchCustomer()}
                      placeholder="9876543210"
                      type="tel"
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none"
                    />
                    <button type="button" onClick={() => searchCustomer()} className="px-3 py-2 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 text-xs">Find</button>
                  </div>
                </div>
                {customerFound === true && (
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Existing customer loaded
                  </p>
                )}
                {customerFound === false && (
                  <p className="text-xs text-amber-700">New customer — enter name below</p>
                )}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Customer Name</label>
                  <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Full name"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Email ID (optional)</label>
                  <input value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} placeholder="customer@email.com" type="email"
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none" />
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowCustomerModal(false)}
                    className="flex-1 py-2.5 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600"
                  >
                    Apply Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => { setCustomerPhone(''); setCustomerName(''); setCustomerEmail(''); setCustomerFound(null); setShowCustomerModal(false) }}
                    className="px-3 py-2.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-xl hover:bg-gray-200"
                  >
                    Walk-in
                  </button>
                </div>
              </div>

              <div className="border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0 md:pl-4 flex flex-col">
                <p className="text-xs font-bold text-gray-700 mb-2">Existing Customers ({posCustomers.length})</p>
                <div className="relative mb-2">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    value={customerFilter}
                    onChange={e => setCustomerFilter(e.target.value)}
                    placeholder="Filter name, phone, email..."
                    className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded-xl text-xs focus:border-brand-500 outline-none"
                  />
                </div>
                <div className="overflow-y-auto max-h-56 divide-y divide-gray-100">
                  {filteredCustomers.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-6">No matching customers</p>
                  ) : filteredCustomers.map((c: any, idx: number) => (
                    <button
                      key={c.phone || c.email || idx}
                      type="button"
                      onClick={() => { selectExistingCustomer(c); setShowCustomerModal(false) }}
                      className="w-full text-left py-2 px-2 hover:bg-rose-50/70 rounded-lg transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">{c.name || 'Customer'}</p>
                        <p className="text-[11px] text-gray-500 truncate">{c.phone}{c.email ? ` · ${c.email}` : ''}</p>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 flex-shrink-0">
                        {c.source || 'Saved'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Today's Billed History Modal (F9) */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4" onClick={() => setShowHistoryModal(false)}>
          <div className="bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-2xl shadow-2xl p-5 max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-lg text-gray-900">Today&apos;s Billed History</h2>
                <p className="text-xs text-gray-500">Reprint, edit items/discount, or return a bill</p>
              </div>
              <button onClick={() => setShowHistoryModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={historySearch}
                onChange={e => setHistorySearch(e.target.value)}
                placeholder="Search by Bill #, customer name, or phone..."
                className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm focus:border-brand-500 outline-none"
              />
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {historyLoading ? (
                <p className="text-center text-sm text-gray-400 py-10">Loading today&apos;s bills...</p>
              ) : (() => {
                const combined = [
                  ...offlineQueue.map((ob: any) => ({ ...ob, offline: true, status: 'offline' })),
                  ...historyBills,
                ].filter((b: any) => {
                  const q = historySearch.trim().toLowerCase()
                  if (!q) return true
                  return (
                    String(b.bill_number || '').toLowerCase().includes(q) ||
                    String(b.customer_name || '').toLowerCase().includes(q) ||
                    String(b.customer_phone || '').toLowerCase().includes(q)
                  )
                })
                if (!combined.length) return <p className="text-center text-sm text-gray-400 py-10">No bills today</p>
                return combined.map((b: any, idx: number) => (
                  <div key={b.id || b.bill_number || idx} className="py-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold font-mono text-brand-600">{b.bill_number}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          b.status === 'returned' ? 'bg-red-100 text-red-700' :
                          b.offline ? 'bg-amber-100 text-amber-800' :
                          'bg-emerald-50 text-emerald-700'
                        }`}>
                          {b.offline ? 'Offline · Pending' : b.status}
                        </span>
                        <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">{b.payment_method || 'cash'}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {b.customer_name || 'Walk-in'}{b.customer_phone ? ` · ${b.customer_phone}` : ''} · <strong>₹{Number(b.total || 0).toFixed(2)}</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => reprintHistoryBill(b)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-700">
                        <Printer className="w-3.5 h-3.5" /> Print
                      </button>
                      {!b.offline && b.status !== 'returned' && (
                        <>
                          <button type="button" onClick={() => startEditBill(b)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-xs font-semibold text-blue-700">
                            <Edit2 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button type="button" onClick={() => returnHistoryBill(b)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700">
                            ↩ Return
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Alt-key live shortcut overlay (LS Central style) */}
      {altHeld && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] bg-navy-900/95 text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/15 flex flex-wrap items-center gap-3 text-xs font-semibold pointer-events-none">
          {[
            ['Alt+S', 'Search'],
            ['Alt+C', 'Customer'],
            ['Alt+P', 'Pay'],
            ['Alt+H', 'Hold'],
            ['Alt+R', 'Recall'],
            ['Alt+M', 'Summary'],
            ['Alt+B', 'History'],
            ['Alt+X', 'Clear Cart'],
          ].map(([k, lbl]) => (
            <span key={k} className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 bg-white/20 rounded text-[10px] font-mono font-bold text-amber-300">{k}</kbd>
              <span>{lbl}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
