import { useState } from 'react'
import { FileText, Calendar, Download, Package, Users, Star, IndianRupee, BarChart3, ClipboardList, Truck, Leaf, Info } from 'lucide-react'

const apiFetch = (p: string) => fetch('/api' + p, { credentials: 'include' }).then(r => r.json())

function downloadCSV(rows: any[], filename: string) {
  if (!rows.length) return alert('No data found for the selected range')
  const headers = Object.keys(rows[0])
  const lines = [
    headers.join(','),
    ...rows.map(r => headers.map(h => {
      const v = String(r[h] ?? '')
      return v.includes(',') || v.includes('"') || v.includes('\n') ? `"${v.replace(/"/g, '""')}"` : v
    }).join(','))
  ]
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click()
  URL.revokeObjectURL(url)
}

function formatVertical(orders: any[]) {
  const rows: any[] = []
  orders.forEach(o => {
    rows.push({ 'Order #': o.order_number || o.id, 'Customer': o.customer_name || '', 'Phone': o.customer_phone || '', 'Address': o.shipping_address || '', 'Status': o.status, 'Payment': o.payment_method || '', 'Total (₹)': o.total_amount, 'Date': o.created_at ? new Date(o.created_at).toLocaleDateString('en-IN') : '', 'Products': '', 'Qty': '', 'Amount': '' })
    ;(o.items || []).forEach((item: any) => {
      rows.push({ 'Order #': '', 'Customer': '', 'Phone': '', 'Address': '', 'Status': '', 'Payment': '', 'Total (₹)': '', 'Date': '', 'Products': item.product_name || item.name || '', 'Qty': item.quantity || '', 'Amount': item.total_price || item.price || '' })
    })
    rows.push(Object.fromEntries(Object.keys(rows[0]).map(k => [k, ''])))
  })
  return rows
}

function formatDeliverySheet(orders: any[]) {
  return orders.map(o => ({ 'Order #': o.order_number || o.id, 'Customer': o.customer_name || '', 'Phone': o.customer_phone || '', 'Address': o.shipping_address || '', 'Items': (o.items || []).map((i: any) => `${i.product_name || i.name} x${i.quantity}`).join(' | '), 'Total (₹)': o.total_amount, 'Payment': o.payment_method || '', 'Status': o.status, 'Date': o.created_at ? new Date(o.created_at).toLocaleDateString('en-IN') : '' }))
}

function formatProcurement(orders: any[]) {
  const totals: any = {}
  orders.forEach(o => { (o.items || []).forEach((item: any) => { const name = item.product_name || item.name || 'Unknown'; if (!totals[name]) totals[name] = { product: name, total_qty: 0, unit: item.unit || 'kg', orders: 0 }; totals[name].total_qty += parseFloat(item.quantity || 0); totals[name].orders++ }) })
  return Object.values(totals).sort((a: any, b: any) => b.total_qty - a.total_qty).map((t: any) => ({ 'Product': t.product, 'Total Qty': t.total_qty, 'Unit': t.unit, 'No. of Orders': t.orders }))
}

function formatStandard(orders: any[]) {
  return orders.map(o => ({ 'Order #': o.order_number || o.id, 'Customer': o.customer_name || '', 'Phone': o.customer_phone || '', 'Email': o.customer_email || '', 'Address': o.shipping_address || '', 'Status': o.status, 'Payment Method': o.payment_method || '', 'Subtotal': o.subtotal || o.total_amount, 'Delivery Charge': o.delivery_charge || 0, 'Discount': o.discount || 0, 'Total (₹)': o.total_amount, 'Date': o.created_at ? new Date(o.created_at).toLocaleDateString('en-IN') : '', 'Time': o.created_at ? new Date(o.created_at).toLocaleTimeString('en-IN') : '' }))
}

const OTHER_REPORTS = [
  { key: 'products', icon: Leaf, title: 'Products Report', desc: 'All products with price, stock, category', endpoint: '/products?page_size=10000', filename: 'products_report.csv', color: 'bg-rose-50 text-brand-500',
    fields: (r: any) => ({ 'ID': r.id, 'Name': r.name, 'Tamil Name': r.name_tamil || '', 'Category': r.category_name || '', 'Price': r.price, 'Stock (kg)': r.stock_kg || 0, 'Unit': r.unit || '', 'Active': r.is_active ? 'Yes' : 'No' }) },
  { key: 'stock', icon: Package, title: 'Stock Report', desc: 'Stock levels with value — highlights low/out of stock', endpoint: '/products?page_size=10000', filename: 'stock_report.csv', color: 'bg-blue-50 text-blue-600',
    fields: (r: any) => ({ 'ID': r.id, 'Product': r.name, 'Category': r.category_name || '', 'Stock (kg)': r.stock_kg || 0, 'Price/kg': r.price, 'Stock Value (₹)': ((r.stock_kg || 0) * (r.price || 0)).toFixed(2), 'Status': (r.stock_kg || 0) <= 0 ? 'Out of Stock' : (r.stock_kg || 0) < 10 ? 'Low Stock' : 'In Stock' }) },
  { key: 'customers', icon: Users, title: 'Customers Report', desc: 'All registered customers with contact details', endpoint: '/accounts/customers?page_size=10000', filename: 'customers_report.csv', color: 'bg-purple-50 text-purple-600',
    fields: (r: any) => ({ 'ID': r.id, 'Username': r.username, 'Name': `${r.first_name || ''} ${r.last_name || ''}`.trim(), 'Email': r.email || '', 'Phone': r.phone || '', 'Subscription': r.subscription_plan_name || 'None', 'Joined': r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '' }) },
  { key: 'subscriptions', icon: Star, title: 'Subscriptions Report', desc: 'All customer subscriptions with plan, dates, revenue', endpoint: '/accounts/subscriptions?page_size=10000', filename: 'subscriptions_report.csv', color: 'bg-amber-50 text-amber-600',
    fields: (r: any) => ({ 'ID': r.id, 'Customer': r.customer_name || r.customer_username || '', 'Plan': r.plan_name || '', 'Status': r.status, 'Start': r.start_date ? new Date(r.start_date).toLocaleDateString('en-IN') : '', 'End': r.end_date ? new Date(r.end_date).toLocaleDateString('en-IN') : '', 'Days Left': r.days_remaining ?? '', 'Amount Paid (₹)': r.amount_paid || 0 }) },
  { key: 'revenue', icon: IndianRupee, title: 'Revenue Report', desc: 'Daily revenue and order counts (last 30 days)', endpoint: '/orders/analytics/daily-stats?days=30', filename: 'revenue_report.csv', color: 'bg-rose-50 text-rose-600',
    fields: (r: any) => ({ 'Date': r.date ? new Date(r.date).toLocaleDateString('en-IN') : '', 'Orders': r.orders || 0, 'Revenue (₹)': parseFloat(r.revenue || 0).toFixed(2), 'New Users': r.new_users || 0 }) },
]

export default function AdminReports() {
  const today = new Date().toISOString().split('T')[0]
  const [dateFrom, setDateFrom] = useState(today)
  const [dateTo, setDateTo] = useState(today)
  const [format, setFormat] = useState('vertical')
  const [exporting, setExporting] = useState(false)
  const [loading, setLoading] = useState<any>({})

  const exportOrders = async () => {
    setExporting(true)
    try {
      const data = await apiFetch(`/orders?page_size=10000&date_from=${dateFrom}&date_to=${dateTo}`)
      const orders = data.results || data || []
      if (!orders.length) { alert('No orders found for the selected date range'); return }
      let enriched = orders
      if (format === 'vertical' || format === 'procurement') {
        enriched = await Promise.all(orders.map(async (o: any) => { try { const detail = await apiFetch(`/orders/${o.id}`); return { ...o, items: detail.items || [] } } catch { return { ...o, items: [] } } }))
      }
      let rows: any[], filename: string
      const dateStr = `${dateFrom}_to_${dateTo}`
      if (format === 'vertical') { rows = formatVertical(enriched); filename = `orders_vertical_${dateStr}.csv` }
      else if (format === 'delivery_sheet') { rows = formatDeliverySheet(enriched); filename = `delivery_sheet_${dateStr}.csv` }
      else if (format === 'procurement') { rows = formatProcurement(enriched); filename = `procurement_${dateStr}.csv` }
      else { rows = formatStandard(orders); filename = `orders_${dateStr}.csv` }
      downloadCSV(rows, filename)
    } catch (err: any) { alert('Export failed: ' + err.message) } finally { setExporting(false) }
  }

  const generateReport = async (report: any) => {
    setLoading((p: any) => ({ ...p, [report.key]: true }))
    try {
      const data = await apiFetch(report.endpoint)
      const rows = (data.results || data || []).map(report.fields)
      downloadCSV(rows, report.filename)
    } catch (err: any) { alert('Failed: ' + err.message) } finally { setLoading((p: any) => ({ ...p, [report.key]: false })) }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
          <FileText className="w-5 h-5 text-brand-600" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Reports & Exports</h1>
          <p className="text-xs text-gray-500">Download data as CSV / Excel files</p>
        </div>
      </div>

      {/* Orders Export */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 max-w-xl">
        <div className="flex items-center gap-2 mb-5">
          <Calendar className="w-4 h-4 text-brand-500" />
          <h2 className="font-bold text-gray-900">Export Orders by Date</h2>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">From Date</label>
            <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">To Date</label>
            <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)}
              className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Export Format</label>
          <select value={format} onChange={e => setFormat(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none">
            <option value="vertical">Vertical (each customer stacked with products)</option>
            <option value="delivery_sheet">Delivery Sheet (one row per order)</option>
            <option value="procurement">Procurement Sheet (qty per product for farmers)</option>
            <option value="excel">Standard Excel (flat table)</option>
          </select>
        </div>

        <button onClick={exportOrders} disabled={exporting}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50">
          <Download className="w-4 h-4" /> {exporting ? 'Generating...' : 'Download Export'}
        </button>

        <div className="mt-4 p-3 bg-gray-50 rounded-xl text-xs text-gray-500 space-y-1">
          <p><span className="font-semibold text-gray-700">Vertical</span> — each order with products listed below it</p>
          <p><span className="font-semibold text-gray-700">Delivery Sheet</span> — one row per order, items in one cell</p>
          <p><span className="font-semibold text-gray-700">Procurement</span> — total qty per product (for farmers/suppliers)</p>
          <p><span className="font-semibold text-gray-700">Standard</span> — flat table with all order fields</p>
        </div>
      </div>

      {/* Other Reports */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-4 h-4 text-gray-600" />
          <h2 className="font-bold text-gray-900">Other Reports</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OTHER_REPORTS.map(r => {
            const Icon = r.icon
            return (
              <div key={r.key} className="bg-white rounded-2xl border border-gray-200 p-5 flex flex-col">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${r.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-gray-900">{r.title}</h3>
                <p className="text-xs text-gray-500 mt-1 flex-1">{r.desc}</p>
                <button onClick={() => generateReport(r)} disabled={loading[r.key]}
                  className="mt-4 w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-gray-100 text-gray-700 text-xs font-semibold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50">
                  <Download className="w-3.5 h-3.5" /> {loading[r.key] ? 'Generating...' : 'Download CSV'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Help */}
      <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5 max-w-xl">
        <div className="flex items-center gap-2 mb-2">
          <Info className="w-4 h-4 text-brand-500" />
          <h3 className="text-sm font-bold text-brand-700">Opening CSV in Excel</h3>
        </div>
        <ol className="text-xs text-brand-600 space-y-1 list-decimal list-inside">
          <li>Click Download — file saves automatically</li>
          <li>Open Excel → File → Open → select the .csv file</li>
          <li>In the Text Import Wizard, choose <strong>Comma</strong> as delimiter</li>
          <li>Click Finish</li>
        </ol>
      </div>
    </div>
  )
}
