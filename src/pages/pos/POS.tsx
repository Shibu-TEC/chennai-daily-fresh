import { useState } from 'react'
import { Plus, Minus, Trash2, Search, CreditCard } from 'lucide-react'

const allProducts = [
  { id: 1, name: 'Organic Broccoli', price: 99, unit: '0.5 kg' },
  { id: 2, name: 'Fresh Cabbage', price: 33, unit: '0.5 kg' },
  { id: 3, name: 'Cold Pressed Groundnut Oil', price: 399, unit: '1 litre' },
  { id: 4, name: 'Organic Turmeric Powder', price: 95, unit: '200 gm' },
  { id: 5, name: 'Desi Ghee', price: 649, unit: '500 ml' },
  { id: 6, name: 'Red Lentils', price: 140, unit: '500 gm' },
  { id: 7, name: 'Organic Honey', price: 299, unit: '500 gm' },
  { id: 8, name: 'Barnyard Millet', price: 82, unit: '500 gm' },
  { id: 9, name: 'Jaggery Powder', price: 94, unit: '450 gm' },
  { id: 10, name: 'Fresh Banana', price: 48, unit: '6 pcs' },
]

export default function POS() {
  const [cart, setCart] = useState<any[]>([])
  const [search, setSearch] = useState('')

  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

  const addToCart = (product: any) => {
    const existing = cart.find(c => c.id === product.id)
    if (existing) {
      setCart(cart.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c))
    } else {
      setCart([...cart, { ...product, qty: 1 }])
    }
  }

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(c => c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c).filter(c => c.qty > 0))
  }

  const removeFromCart = (id: number) => setCart(cart.filter(c => c.id !== id))

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0)

  return (
    <div className="flex flex-col lg:flex-row gap-4 min-h-[calc(100vh-120px)]">
      {/* Product List */}
      <div className="flex-1">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products to add..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {filtered.map(p => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              className="bg-white rounded-xl p-3 border border-gray-100 hover:border-green-300 hover:bg-green-50 transition-colors text-left"
            >
              <p className="text-sm font-medium text-gray-900 line-clamp-1">{p.name}</p>
              <p className="text-[10px] text-gray-400">{p.unit}</p>
              <p className="text-sm font-bold text-green-700 mt-1">₹{p.price}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="w-full lg:w-80 bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-bold text-sm text-gray-900">Current Sale</h3>
          <p className="text-xs text-gray-400">{cart.length} items</p>
        </div>

        <div className="flex-1 p-3 space-y-2 overflow-y-auto max-h-[400px]">
          {cart.length === 0 ? (
            <p className="text-center text-sm text-gray-400 py-8">Add products to start</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">{item.name}</p>
                  <p className="text-[10px] text-gray-400">₹{item.price} × {item.qty}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded bg-green-600 text-white flex items-center justify-center">
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-xs font-bold text-gray-900 w-14 text-right">₹{item.price * item.qty}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">Total</span>
            <span className="text-xl font-bold text-gray-900">₹{total}</span>
          </div>
          <button
            disabled={cart.length === 0}
            className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 disabled:bg-gray-200 disabled:text-gray-400 transition-colors"
          >
            <CreditCard className="w-4 h-4" />
            Complete Sale
          </button>
        </div>
      </div>
    </div>
  )
}
