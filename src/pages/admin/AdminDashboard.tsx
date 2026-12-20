import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingCart, IndianRupee, Clock, Leaf, Users, AlertTriangle,
  ArrowRight, Mail, Settings, Zap, Plus, Calculator, ExternalLink,
  TrendingUp, PackageCheck
} from 'lucide-react'
import { getDashboardStats, getOrders, getLowStockProducts } from '../../services/api'

const STAT_CARDS = [
  { key: 'total_orders', label: 'Total Orders', icon: ShoppingCart, color: 'bg-zepto-50 text-zepto-700', to: '/admin/orders' },
  { key: 'total_revenue', label: 'Revenue', icon: IndianRupee, color: 'bg-emerald-50 text-forest-700', format: (v: any) => `₹${Number(v || 0).toLocaleString('en-IN')}` },
  { key: 'pending_orders', label: 'Pending', icon: Clock, color: 'bg-amber-50 text-amber-600', to: '/admin/orders' },
  { key: 'total_products', label: 'Produce Items', icon: Leaf, color: 'bg-brand-50 text-brand-500', to: '/admin/products' },
  { key: 'total_customers', label: 'Customers', icon: Users, color: 'bg-blue-50 text-blue-600', to: '/admin/users' },
]

const QUICK_LINKS = [
  {
    section: 'Produce & Catalog',
    icon: Leaf,
    links: [
      { to: '/admin/products', label: 'Vegetables & Fruits' },
      { to: '/admin/categories', label: 'Categories' },
      { to: '/admin/collections', label: 'Collections' },
      { to: '/admin/stock', label: 'Stock Management' },
      { to: '/admin/banners', label: 'Hero Banners' },
      { to: '/admin/package-deals', label: 'Combo Packs' },
    ],
  },
  {
    section: 'Orders & Billing',
    icon: ShoppingCart,
    links: [
      { to: '/admin/orders', label: 'Live Orders' },
      { to: '/admin/pos', label: 'POS Counter Billing' },
      { to: '/admin/analytics', label: 'Sales Analytics' },
      { to: '/admin/reports', label: 'Reports & Exports' },
    ],
  },
  {
    section: 'Customers & Growth',
    icon: Users,
    links: [
      { to: '/admin/users', label: 'All Users' },
      { to: '/admin/send-email', label: 'Send Email' },
      { to: '/admin/whatsapp', label: 'WhatsApp Alerts' },
    ],
  },
  {
    section: 'Store Configuration',
    icon: Settings,
    links: [
      { to: '/admin/site-settings', label: 'Site Settings' },
      { to: '/admin/delivery-settings', label: '15-Min Delivery Zones' },
      { to: '/admin/security', label: 'Security' },
      { to: '/admin/import', label: 'Import Produce CSV' },
    ],
  },
]

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  delivered: 'bg-emerald-100 text-forest-700',
  cancelled: 'bg-red-100 text-red-700',
  paid: 'bg-emerald-100 text-forest-700',
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null)
  const [recentOrders, setRecentOrders] = useState<any[]>([])
  const [lowStock, setLowStock] = useState<any[]>([])
  const [extraStats, setExtraStats] = useState({ reviews: 0, pendingReviews: 0, referrals: 0 })

  useEffect(() => {
    getDashboardStats().then(setStats).catch(() => {})
    getOrders({ page_size: 6 }).then((r: any) => setRecentOrders(r.results || [])).catch(() => {})
    getLowStockProducts().then((r: any) => setLowStock(r.results || [])).catch(() => {})
    fetch('/api/reviews/admin/all', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) =>
        setExtraStats((s) => ({
          ...s,
          reviews: d.results?.length || 0,
          pendingReviews: d.results?.filter((r: any) => !r.is_approved).length || 0,
        }))
      )
      .catch(() => {})
    fetch('/api/referrals/admin/all', { credentials: 'include' })
      .then((r) => r.json())
      .then((d) =>
        setExtraStats((s) => ({
          ...s,
          referrals: d.results?.reduce((a: number, r: any) => a + parseInt(r.uses || 0), 0) || 0,
        }))
      )
      .catch(() => {})
  }, [])

  return (
    <div className="space-y-6">
      {/* Zepto-Style Command Center Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-[#3B007A] via-[#51089E] to-[#6B21A8] text-white p-5 sm:p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src="/images/chennai-daily-fresh-logo.jpg"
            alt="Chennai Daily Fresh"
            className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-300 shadow-lg flex-shrink-0"
          />
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider">
              <Zap className="w-3 h-3 fill-current" /> 15-Min Quick Commerce
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
              Chennai Daily Fresh — Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-purple-100/90 mt-0.5">
              Manage fresh vegetables, fruits, 15-min orders, and POS billing
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/products"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold shadow transition-colors"
          >
            <Plus className="w-4 h-4" /> Manage Produce
          </Link>
          <Link
            to="/admin/pos"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-zepto-800 hover:bg-purple-50 text-xs font-bold shadow transition-colors"
          >
            <Calculator className="w-4 h-4" /> Open POS
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" /> Storefront
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon
          const value = stats ? (card.format ? card.format(stats[card.key]) : stats[card.key]) : '—'
          const inner = (
            <div className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-zepto-200 hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide truncate">{card.label}</p>
                  <p className="text-xl font-extrabold text-gray-900 mt-0.5 truncate">{value}</p>
                </div>
              </div>
            </div>
          )
          return card.to ? (
            <Link key={card.key} to={card.to} className="no-underline">
              {inner}
            </Link>
          ) : (
            <div key={card.key}>{inner}</div>
          )
        })}
      </div>

      {/* Extra Engagement Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <Link to="/admin/reviews" className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-zepto-200 hover:shadow-md transition-all no-underline flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Product Reviews</p>
            <p className="text-xl font-extrabold text-gray-900 mt-0.5">{extraStats.reviews}</p>
            {extraStats.pendingReviews > 0 && (
              <p className="text-xs text-amber-600 font-semibold mt-0.5">{extraStats.pendingReviews} pending approval</p>
            )}
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </Link>

        <Link to="/admin/referrals" className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-zepto-200 hover:shadow-md transition-all no-underline flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Referrals Made</p>
            <p className="text-xl font-extrabold text-gray-900 mt-0.5">{extraStats.referrals}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zepto-50 text-zepto-700 flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
        </Link>

        <Link to="/admin/loyalty" className="bg-white rounded-2xl border border-gray-100 p-4 hover:border-zepto-200 hover:shadow-md transition-all no-underline flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Loyalty Program</p>
            <p className="text-xl font-extrabold text-forest-700 mt-0.5">Active</p>
            <p className="text-xs text-brand-500 font-semibold mt-0.5">1 pt per ₹100 spent</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-forest-700 flex items-center justify-center">
            <PackageCheck className="w-5 h-5" />
          </div>
        </Link>
      </div>

      {/* Quick Management Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_LINKS.map((section) => {
          const Icon = section.icon
          return (
            <div key={section.section} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <div className="flex items-center gap-2.5 px-4 py-3 border-b border-gray-100 bg-zepto-50/50">
                <Icon className="w-4 h-4 text-zepto-700" />
                <span className="font-bold text-sm text-gray-900">{section.section}</span>
              </div>
              <div className="p-2">
                {section.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium text-gray-700 hover:bg-zepto-50 hover:text-zepto-700 transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-300" />
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Orders + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4 text-zepto-700" />
              <span className="font-bold text-sm text-gray-900">Recent Orders</span>
            </div>
            <Link to="/admin/orders" className="text-xs font-bold text-brand-500 hover:text-brand-600">
              View All →
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentOrders.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-gray-400">No orders yet</div>
            )}
            {recentOrders.map((o: any) => (
              <div key={o.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-bold text-zepto-700">{o.order_number}</p>
                  <p className="text-xs text-gray-500">{o.customer_name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">₹{Number(o.total_amount || 0).toLocaleString('en-IN')}</p>
                  <span className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${STATUS_STYLES[o.status] || 'bg-gray-100 text-gray-600'}`}>
                    {(o.status || '').replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Produce */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="font-bold text-sm text-gray-900">Low Stock Produce</span>
            </div>
            <Link to="/admin/stock" className="text-xs font-bold text-brand-500 hover:text-brand-600">
              Manage →
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {lowStock.length === 0 && (
              <div className="px-5 py-8 text-center text-sm text-gray-400">All vegetables &amp; fruits well stocked ✓</div>
            )}
            {lowStock.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50 transition-colors">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                  <p className="text-xs text-gray-400">{p.category_name || '—'}</p>
                </div>
                <span className="px-2.5 py-1 bg-rose-50 text-brand-600 text-xs font-bold rounded-lg">
                  {parseFloat(String(p.stock_kg || 0))} {p.base_price_unit || 'kg'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
