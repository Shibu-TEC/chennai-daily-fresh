import { Search, Phone, MapPin } from 'lucide-react'
import { useState } from 'react'

const mockCustomers = [
  { id: 1, name: 'Lakshmi S.', email: 'lakshmi@gmail.com', phone: '+91 98765 43210', location: 'Coimbatore', orders: 12, spent: '₹8,450', joined: 'Jan 2026' },
  { id: 2, name: 'Kumar V.', email: 'kumar@gmail.com', phone: '+91 98765 12345', location: 'Chennai', orders: 8, spent: '₹5,200', joined: 'Feb 2026' },
  { id: 3, name: 'Meena R.', email: 'meena@gmail.com', phone: '+91 87654 32109', location: 'Madurai', orders: 15, spent: '₹12,800', joined: 'Dec 2025' },
  { id: 4, name: 'Vijay P.', email: 'vijay@gmail.com', phone: '+91 76543 21098', location: 'Salem', orders: 5, spent: '₹2,900', joined: 'Mar 2026' },
  { id: 5, name: 'Anita K.', email: 'anita@gmail.com', phone: '+91 65432 10987', location: 'Erode', orders: 22, spent: '₹15,600', joined: 'Nov 2025' },
  { id: 6, name: 'Ramesh T.', email: 'ramesh@gmail.com', phone: '+91 54321 09876', location: 'Trichy', orders: 3, spent: '₹1,800', joined: 'May 2026' },
  { id: 7, name: 'Priya D.', email: 'priya@gmail.com', phone: '+91 43210 98765', location: 'Coimbatore', orders: 18, spent: '₹11,200', joined: 'Jan 2026' },
]

export default function Customers() {
  const [search, setSearch] = useState('')
  const filtered = mockCustomers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search))

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">845</p>
          <p className="text-xs text-gray-500">Total Customers</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-green-600">32</p>
          <p className="text-xs text-gray-500">New This Month</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">₹147/avg</p>
          <p className="text-xs text-gray-500">Avg Order Value</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search customers..."
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
        />
      </div>

      {/* Customer Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map(c => (
          <div key={c.id} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-sm font-bold text-green-700">
                {c.name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                <p className="text-[10px] text-gray-400">{c.email}</p>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-gray-600">
              <p className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-gray-400" />{c.phone}</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-gray-400" />{c.location}</p>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400">Orders</p>
                <p className="text-sm font-bold text-gray-900">{c.orders}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Total Spent</p>
                <p className="text-sm font-bold text-gray-900">{c.spent}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Joined</p>
                <p className="text-sm font-medium text-gray-600">{c.joined}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
