import { useState } from 'react'
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react'

const mockProducts = [
  { id: 1, name: 'Organic Broccoli', name_tamil: 'ப்ரோக்கோலி', category: 'Vegetables', price: 99, mrp: 115, stock: 45, status: 'active' },
  { id: 2, name: 'Fresh Cabbage', name_tamil: 'முட்டைகோஸ்', category: 'Vegetables', price: 33, mrp: 45, stock: 30, status: 'active' },
  { id: 3, name: 'Organic Potato', name_tamil: 'உருளைக்கிழங்கு', category: 'Vegetables', price: 40, mrp: 52, stock: 60, status: 'active' },
  { id: 4, name: 'Fresh Papaya', name_tamil: 'பப்பாளி', category: 'Fruits', price: 60, mrp: 78, stock: 20, status: 'active' },
  { id: 5, name: 'Cold Pressed Groundnut Oil', name_tamil: 'நிலக்கடலை எண்ணெய்', category: 'Oils & Ghee', price: 399, mrp: 458, stock: 15, status: 'active' },
  { id: 6, name: 'Organic Turmeric Powder', name_tamil: 'மஞ்சள் தூள்', category: 'Spices', price: 95, mrp: 120, stock: 50, status: 'active' },
  { id: 7, name: 'Red Lentils (Masoor Dal)', name_tamil: 'மசூர் பருப்பு', category: 'Pulses', price: 140, mrp: 165, stock: 35, status: 'active' },
  { id: 8, name: 'Desi Ghee', name_tamil: 'நெய்', category: 'Oils & Ghee', price: 649, mrp: 720, stock: 12, status: 'low' },
  { id: 9, name: 'Barnyard Millet', name_tamil: 'குதிரைவாலி', category: 'Millets', price: 82, mrp: 98, stock: 40, status: 'active' },
  { id: 10, name: 'Organic Honey', name_tamil: 'தேன்', category: 'Oils & Ghee', price: 299, mrp: 350, stock: 8, status: 'low' },
  { id: 11, name: 'Fresh Banana', name_tamil: 'வாழைப்பழம்', category: 'Fruits', price: 48, mrp: 60, stock: 55, status: 'active' },
  { id: 12, name: 'Jaggery Powder', name_tamil: 'வெல்லம்', category: 'Spices', price: 94, mrp: 118, stock: 25, status: 'active' },
]

export default function Products() {
  const [search, setSearch] = useState('')
  const filtered = mockProducts.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.name_tamil.includes(search))

  return (
    <div>
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
          />
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white text-sm font-semibold rounded-xl hover:bg-green-700 transition-colors">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Product</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Category</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Price</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">MRP</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Stock</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3">
                    <p className="text-sm font-medium text-gray-900">{p.name}</p>
                    <p className="text-[10px] text-gray-400">{p.name_tamil}</p>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600">{p.category}</td>
                  <td className="px-5 py-3 text-sm font-medium text-gray-900">₹{p.price}</td>
                  <td className="px-5 py-3 text-sm text-gray-400">₹{p.mrp}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{p.stock}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      p.status === 'active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                    }`}>{p.status === 'active' ? 'In Stock' : 'Low Stock'}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Edit className="w-3.5 h-3.5" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
