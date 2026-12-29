import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, TrendingUp, BarChart3, FileSpreadsheet, UserCheck, Leaf, FolderTree, Tag, Boxes, Image, Sparkles, Star, Gift, Coins, Upload, ShoppingCart, Calculator, Ticket, CreditCard, Truck, Users, UserCog, CalendarClock, Repeat, ClipboardList, MessageSquare, Trophy, Share2, Sprout, Headphones, Mail, MessageCircle, Settings, Search, Quote, FileText, Shield, LogOut, ExternalLink, Menu, X, Zap, MapPin } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const NAV = [
  {
    section: 'Overview',
    items: [
      { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/admin/orders-dashboard', icon: TrendingUp, label: 'Orders Dashboard' },
      { to: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
      { to: '/admin/reports', icon: FileSpreadsheet, label: 'Reports & Exports' },
      { to: '/admin/user-analytics', icon: UserCheck, label: 'User Analytics' },
    ],
  },
  {
    section: 'Produce & Catalog',
    items: [
      { to: '/admin/products', icon: Leaf, label: 'Vegetables & Fruits' },
      { to: '/admin/categories', icon: FolderTree, label: 'Categories' },
      { to: '/admin/skus', icon: Tag, label: 'Pack Sizes / SKUs' },
      { to: '/admin/stock', icon: Boxes, label: 'Stock Management' },
      { to: '/admin/banners', icon: Image, label: 'Promotional Banners' },
      { to: '/admin/offer-strips', icon: Sparkles, label: 'Offer Strip Banners' },
      { to: '/admin/featured', icon: Star, label: 'Featured Collection' },
      { to: '/admin/package-deals', icon: Gift, label: 'Combo Packs' },
      { to: '/admin/package-purchases', icon: Coins, label: 'Combo Purchases' },
      { to: '/admin/import', icon: Upload, label: 'Import Produce (CSV)' },
    ],
  },
  {
    section: 'Orders & POS',
    items: [
      { to: '/admin/orders', icon: ShoppingCart, label: 'Orders' },
      { to: '/admin/billing', icon: FileText, label: 'Billing / Bills' },
      { to: '/admin/pos', icon: Calculator, label: 'POS Billing' },
      { to: '/admin/promo-codes', icon: Ticket, label: 'Promo Codes' },
      { to: '/admin/payment-settings', icon: CreditCard, label: 'Payment Settings' },
      { to: '/admin/delivery', icon: Truck, label: 'Delivery Tracking' },
  { to: '/admin/live-delivery', icon: MapPin, label: 'Live Deliveries' },
    ],
  },
  {
    section: 'Customers',
    items: [
      { to: '/admin/users', icon: Users, label: 'Users' },
      { to: '/admin/customers', icon: UserCog, label: 'Customers' },
      { to: '/admin/subscription-dashboard', icon: CalendarClock, label: 'Subscription Dashboard' },
      { to: '/admin/subscriptions', icon: Repeat, label: 'Subscriptions' },
      { to: '/admin/subscription-plans', icon: ClipboardList, label: 'Subscription Plans' },
      { to: '/admin/milk-subscriptions', icon: Sprout, label: 'Daily Veggie Boxes' },
      { to: '/admin/reviews', icon: MessageSquare, label: 'Product Reviews' },
      { to: '/admin/loyalty', icon: Trophy, label: 'Loyalty Points' },
      { to: '/admin/referrals', icon: Share2, label: 'Referral Codes' },
      { to: '/admin/sourcing-requests', icon: Leaf, label: 'Farm Sourcing Requests' },
      { to: '/admin/support-chats', icon: Headphones, label: 'Support Chats' },
    ],
  },
  {
    section: 'Notifications',
    items: [
      { to: '/admin/send-email', icon: Mail, label: 'Send Email' },
      { to: '/admin/whatsapp', icon: MessageCircle, label: 'WhatsApp' },
      { to: '/admin/email-config', icon: Settings, label: 'Email Config' },
    ],
  },
  {
    section: 'Settings',
    items: [
      { to: '/admin/site-settings', icon: Settings, label: 'Site Settings' },
      { to: '/admin/seo', icon: Search, label: 'SEO Settings' },
      { to: '/admin/testimonials', icon: Quote, label: 'Testimonials' },
      { to: '/admin/legal', icon: FileText, label: 'Legal Pages' },
      { to: '/admin/security', icon: Shield, label: 'Security' },
    ],
  },
]

export default function AdminLayout({ children }: { children: any }) {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const breadcrumb = pathname
    .split('/')
    .filter(Boolean)
    .map((s) => s.replace(/-/g, ' '))
    .join(' › ')

  const SidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#3B007A] via-[#34006B] to-[#270052] text-white">
      {/* Brand */}
      <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2.5 min-w-0">
          <img
            src="/images/chennai-daily-fresh-logo.jpg"
            alt="Chennai Daily Fresh"
            className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-400/90 flex-shrink-0 shadow-sm"
            onError={(e: any) => { e.target.style.display = 'none' }}
          />
          <div className="min-w-0">
            <div className="text-white font-extrabold text-sm leading-tight truncate">
              Chennai Daily Fresh
            </div>
            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 uppercase tracking-wider mt-0.5">
              <Zap className="w-2.5 h-2.5 fill-current" /> Admin Console
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-white/70 hover:bg-white/10"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-4">
        {NAV.map((group) => (
          <div key={group.section}>
            <div className="px-3 pb-1.5 text-[10px] font-extrabold text-purple-200/60 uppercase tracking-widest">
              {group.section}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                const active =
                  pathname === item.to ||
                  (item.to !== '/admin' && pathname.startsWith(item.to))
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] transition-all ${
                      active
                        ? 'bg-white text-zepto-800 font-bold shadow-sm'
                        : 'text-purple-100/80 hover:bg-white/10 hover:text-white font-medium'
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-brand-500' : 'text-purple-200/70'}`} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="p-3.5 border-t border-white/10 bg-black/15 space-y-2.5">
        <div className="flex items-center gap-2.5 px-1">
          <div className="w-8 h-8 rounded-full bg-brand-500 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">
            {(user?.first_name || user?.username || 'A')[0].toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-white truncate">
              {user?.first_name || user?.username || 'Admin'}
            </p>
            <p className="text-[10px] text-emerald-300 font-semibold">Store Administrator</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors"
          >
            <ExternalLink className="w-3 h-3" /> Store
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/30 text-[11px] font-semibold text-rose-100 transition-colors"
          >
            <LogOut className="w-3 h-3" /> Log out
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F4F5F7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 fixed inset-y-0 left-0 z-40 shadow-xl">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-64 max-w-[82vw] h-full z-10 shadow-2xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-w-0 min-h-screen">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-200/80 px-4 lg:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-zepto-50 text-zepto-700 hover:bg-zepto-100"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-xs sm:text-sm text-gray-500 truncate capitalize">
              <Link to="/admin" className="text-zepto-700 font-extrabold hover:text-brand-500">
                Chennai Daily Fresh
              </Link>
              <span className="mx-1.5 text-gray-300">/</span>
              <span className="font-medium text-gray-700">{breadcrumb}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-forest-700 text-[11px] font-bold">
              <Zap className="w-3 h-3 fill-current" /> 15-Min Store Live
            </span>
            <Link
              to="/admin/pos"
              className="px-3 py-1.5 rounded-xl bg-zepto-700 hover:bg-zepto-800 text-white text-xs font-bold shadow-sm transition-colors"
            >
              POS Billing
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
