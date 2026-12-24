import { createContext, useContext, useState, useEffect } from 'react'

interface CartContextType {
  items: any[];
  addItem: (product: any, qty?: number) => void;
  updateQty: (id: any, qty: number) => void;
  removeItem: (id: any) => void;
  getQty: (id: any) => number;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  mrpTotal: number;
  savings: number;
}

const CartContext = createContext<CartContextType | null>(null)

const STORAGE_KEY = 'chennai_daily_fresh_cart'

function loadCart(): any[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch { return [] }
}

function saveCart(items: any[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<any[]>(loadCart)

  useEffect(() => {
    saveCart(items)
    // Sync cart to backend for abandoned cart tracking (fire-and-forget)
    const hasSession = document.cookie.split(';').some(c => c.trim().startsWith('token='))
    if (hasSession && items.length > 0) {
      const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
      fetch('/api/accounts/cart-sync', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart_data: items, total_value: subtotal })
      }).catch(() => {})
    }
  }, [items])

  const addItem = (product: any, qty: number = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id)
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, {
        id: product.id,
        name: product.name,
        name_tamil: product.name_tamil || '',
        price: product.offer_price_value || product.base_price_value || product.price,
        mrp: product.base_price_value || product.mrp || product.price,
        unit: `${product.display_quantity || ''}${product.display_unit ? ' ' + product.display_unit : product.unit || ''}`.trim(),
        image: product.image_url || product.image || '',
        qty: product.qty || qty
      }]
    })
  }

  const updateQty = (id: any, qty: number) => {
    if (qty <= 0) {
      setItems(prev => prev.filter(i => i.id !== id))
    } else {
      setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
    }
  }

  const removeItem = (id: any) => {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const getQty = (id: any): number => {
    const item = items.find(i => i.id === id)
    return item ? item.qty : 0
  }

  const clearCart = () => setItems([])

  const totalItems = items.reduce((s, i) => s + i.qty, 0)
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const mrpTotal = items.reduce((s, i) => s + i.mrp * i.qty, 0)
  const savings = mrpTotal - subtotal

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, getQty, clearCart, totalItems, subtotal, mrpTotal, savings }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
