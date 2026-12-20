import { Package, ShoppingCart, Users, IndianRupee, TrendingUp, ArrowUpRight } from 'lucide-react'

const stats = [
  { label: 'Total Revenue', value: '₹1,24,500', change: '+12%', icon: IndianRupee, color: 'bg-green-50 text-green-600' },
  { label: 'Orders', value: '1,230', change: '+8%', icon: ShoppingCart, color: 'bg-blue-50 text-blue-600' },
  { label: 'Products', value: '532', change: '+3', icon: Package, color: 'bg-purple-50 text-purple-600' },
  { label: 'Customers', value: '845', change: '+24', icon: Users, color: 'bg-amber-50 text-amber-600' },
]

const recentOrders = [
  { id: '#1234', customer: 'Lakshmi S.', items: 5, total: '₹890', status: 'Delivered', time: '2 hours ago' },
  { id: '#1233', customer: 'Kumar V.', items: 3, total: '₹540', status: 'Shipped', time: '4 hours ago' },
  { id: '#1232', customer: 'Meena R.', items: 8, total: '₹1,250', status: 'Processing', time: '6 hours ago' },
  { id: '#1231', customer: 'Vijay P.', items: 2, total: '₹320', status: 'Delivered', time: '1 day ago' },
  { id: '#1230', customer: 'Anita K.', items: 6, total: '₹780', status: 'Delivered', time: '1 day ago' },
]

export default function Dashboard() {
  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(stat => (
          <div key={stat.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-green-600 flex items-center gap-0.5">
                {stat.change} <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Recent Orders</h2>
          <a href="/admin/orders" className="text-xs font-medium text-green-600 hover:text-green-700">View All →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Order</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Items</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 text-sm font-medium text-gray-900">{order.id}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{order.customer}</td>
                  <td className="px-5 py-3 text-sm text-gray-600">{order.items}</td>
                  <td className="px-5 py-3 text-sm font-medium text-gray-900">{order.total}</td>
                  <td className="px-5 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                      order.status === 'Delivered' ? 'bg-green-50 text-green-700' :
                      order.status === 'Shipped' ? 'bg-blue-50 text-blue-700' :
                      'bg-amber-50 text-amber-700'
                    }`}>{order.status}</span>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-400">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
