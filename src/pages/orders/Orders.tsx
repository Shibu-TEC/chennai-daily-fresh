import { Eye, Truck, CheckCircle, Clock, XCircle } from 'lucide-react'

const mockOrders = [
  { id: '#1234', customer: 'Lakshmi S.', phone: '+91 98765 43210', items: 5, total: '₹890', status: 'delivered', date: '2026-06-21', address: 'Coimbatore' },
  { id: '#1233', customer: 'Kumar V.', phone: '+91 98765 12345', items: 3, total: '₹540', status: 'shipped', date: '2026-06-21', address: 'Chennai' },
  { id: '#1232', customer: 'Meena R.', phone: '+91 87654 32109', items: 8, total: '₹1,250', status: 'processing', date: '2026-06-20', address: 'Madurai' },
  { id: '#1231', customer: 'Vijay P.', phone: '+91 76543 21098', items: 2, total: '₹320', status: 'delivered', date: '2026-06-20', address: 'Salem' },
  { id: '#1230', customer: 'Anita K.', phone: '+91 65432 10987', items: 6, total: '₹780', status: 'delivered', date: '2026-06-19', address: 'Erode' },
  { id: '#1229', customer: 'Ramesh T.', phone: '+91 54321 09876', items: 4, total: '₹620', status: 'cancelled', date: '2026-06-19', address: 'Trichy' },
  { id: '#1228', customer: 'Priya D.', phone: '+91 43210 98765', items: 7, total: '₹1,100', status: 'delivered', date: '2026-06-18', address: 'Coimbatore' },
]

const statusConfig: any = {
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'bg-green-50 text-green-700' },
  shipped: { label: 'Shipped', icon: Truck, color: 'bg-blue-50 text-blue-700' },
  processing: { label: 'Processing', icon: Clock, color: 'bg-amber-50 text-amber-700' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'bg-red-50 text-red-700' },
}

export default function Orders() {
  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-gray-900">156</p>
          <p className="text-xs text-gray-500">Total Orders</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-green-600">142</p>
          <p className="text-xs text-gray-500">Delivered</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-blue-600">8</p>
          <p className="text-xs text-gray-500">In Transit</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-gray-100">
          <p className="text-2xl font-bold text-red-600">6</p>
          <p className="text-xs text-gray-500">Cancelled</p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Order</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Customer</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Items</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Total</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Status</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Date</th>
                <th className="text-left text-xs font-medium text-gray-500 uppercase px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockOrders.map(order => {
                const sc = statusConfig[order.status]
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-5 py-3">
                      <p className="text-sm text-gray-900">{order.customer}</p>
                      <p className="text-[10px] text-gray-400">{order.address}</p>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">{order.items}</td>
                    <td className="px-5 py-3 text-sm font-medium text-gray-900">{order.total}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-medium ${sc.color}`}>
                        <sc.icon className="w-3 h-3" />{sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs text-gray-400">{order.date}</td>
                    <td className="px-5 py-3">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><Eye className="w-4 h-4" /></button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
