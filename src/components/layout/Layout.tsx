import { useState, useRef, useLayoutEffect, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Package, ShoppingCart, Users, CreditCard, Settings, LogOut, Menu, X, Store, BarChart3, FileText, Upload, Image, Tag, Mail, MessageSquare, Shield, Gift, Layers, Monitor, HardDrive, Truck, Sparkles, Star, MapPin } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import BuildinbloczSignature from '../BuildinbloczSignature'

const NAV_SCROLL_KEY = 'vfm_admin_sidebar_scroll'

const navSections = [
  { section: 'Overview', items: [
    { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/admin/reports', label: 'Reports', icon: FileText },
  ]},
  { section: 'Products', items: [
    { path: '/admin/products', label: 'Products', icon: Package },
    { path: '/admin/categories', label: 'Categories', icon: Tag },
    { path: '/admin/collections', label: 'Collections', icon: Layers },
    { path: '/admin/featured', label: 'Featured Products', icon: Star },
    { path: '/admin/stock', label: 'Stock', icon: Package },
    { path: '/admin/banners', label: 'Banners', icon: Image },
    { path: '/admin/packages', label: 'Packages', icon: Gift },
    { path: '/admin/import', label: 'Import CSV', icon: Upload },
  ]},
  { section: 'Orders', items: [
    { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { path: '/admin/pos', label: 'POS', icon: Monitor },
    { path: '/admin/billing', label: 'Bills', icon: FileText },
    { path: '/admin/promo-codes', label: 'Promo Codes', icon: Tag },
    { path: '/admin/payment-settings', label: 'Payments', icon: CreditCard },
    { path: '/admin/delivery', label: 'Delivery', icon: Truck },
    { path: '/admin/live-delivery', label: 'Live Deliveries', icon: MapPin },
  ]},
  { section: 'Customers', items: [
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/subscription-dashboard', label: 'Subscriptions', icon: Sparkles },
    { path: '/admin/subscription-plans', label: 'Subscription Plans', icon: CreditCard },
    { path: '/admin/milk-subscriptions', label: 'Daily Veggie Boxes', icon: Truck },
    { path: '/admin/community', label: 'Community', icon: Sparkles },
    { path: '/admin/loyalty', label: 'Loyalty & Rewards', icon: Gift },
    { path: '/admin/referrals', label: 'Referrals', icon: Sparkles },
    { path: '/admin/support-chats', label: 'Support Chats', icon: MessageSquare },
    { path: '/admin/sourcing', label: 'Bulk / Custom Orders', icon: Package },
  ]},
  { section: 'Notifications', items: [
    { path: '/admin/send-email', label: 'Send Email', icon: Mail },
    { path: '/admin/whatsapp', label: 'WhatsApp', icon: MessageSquare },
  ]},
  { section: 'Settings', items: [
    { path: '/admin/site-settings', label: 'Site Settings', icon: Settings },
    { path: '/admin/seo', label: 'SEO', icon: FileText },
    { path: '/admin/testimonials', label: 'Testimonials', icon: MessageSquare },
    { path: '/admin/legal', label: 'Legal Pages', icon: FileText },
    { path: '/admin/email-config', label: 'Email Config', icon: Mail },
    { path: '/admin/chat-settings', label: 'Chat Config', icon: MessageSquare },
    { path: '/admin/security', label: 'Security', icon: Shield },
    { path: '/admin/backup', label: 'Backup & Restore', icon: HardDrive },
  ]},
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()
  const { logout } = useAuth()
  const navigate = useNavigate()

  const navRef = useRef<HTMLElement | null>(null)
  const mainScrollRef = useRef<HTMLDivElement | null>(null)
  const activeItemRef = useRef<HTMLAnchorElement | null>(null)
  const savedNavScrollRef = useRef<number>((() => {
    try { return Number(sessionStorage.getItem(NAV_SCROLL_KEY) || 0) } catch { return 0 }
  })())
  const didInitialEnsureRef = useRef(false)

  const handleNavScroll = () => {
    if (!navRef.current) return
    const top = navRef.current.scrollTop
    savedNavScrollRef.current = top
    try { sessionStorage.setItem(NAV_SCROLL_KEY, String(top)) } catch {}
  }

  // Keep sidebar scroll frozen exactly where user scrolled/clicked; reset only main panel scroll to top
  useLayoutEffect(() => {
    if (navRef.current) {
      navRef.current.scrollTop = savedNavScrollRef.current
    }
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0
    }
  }, [pathname])

  // On initial deep-link load (e.g. refreshing /admin/backup), ensure active item is visible if saved scroll was 0
  useEffect(() => {
    if (didInitialEnsureRef.current) return
    didInitialEnsureRef.current = true
    if (savedNavScrollRef.current === 0 && activeItemRef.current && navRef.current) {
      activeItemRef.current.scrollIntoView({ block: 'nearest' })
      savedNavScrollRef.current = navRef.current.scrollTop
      try { sessionStorage.setItem(NAV_SCROLL_KEY, String(savedNavScrollRef.current)) } catch {}
    }
  }, [])

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const currentLabel = navSections.flatMap(s => s.items).find(n => n.path === pathname)?.label || 'Admin'

  return (
    <div className="h-[100dvh] overflow-hidden bg-[#F4F5F7] flex">
      {/* Independent Fixed-Height Zepto-Purple Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 h-[100dvh] bg-gradient-to-b from-[#3B007A] via-[#34006B] to-[#270052] transform transition-transform duration-200 lg:translate-x-0 lg:static flex-shrink-0 flex flex-col shadow-xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center gap-3 h-16 px-5 border-b border-white/10 flex-shrink-0">
          <img
            src="/images/chennai-daily-fresh-logo.jpg"
            alt="Chennai Daily Fresh"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-400/90 flex-shrink-0"
          />
          <div className="min-w-0">
            <span className="block font-extrabold text-white text-sm leading-tight truncate">Chennai Daily Fresh</span>
            <span className="block text-[10px] font-bold text-emerald-300 uppercase tracking-wider">15-Min Admin</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden ml-auto text-purple-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          ref={navRef}
          onScroll={handleNavScroll}
          className="p-3 space-y-4 flex-1 overflow-y-auto overscroll-contain"
        >
          {navSections.map(section => (
            <div key={section.section}>
              <p className="px-3 text-[10px] font-extrabold text-emerald-300/85 uppercase tracking-wider mb-1">
                {section.section}
              </p>
              <div className="space-y-0.5">
                {section.items.map(item => {
                  const isActive = pathname === item.path
                  return (
                    <Link
                      key={item.path}
                      ref={isActive ? activeItemRef : undefined}
                      to={item.path}
                      onClick={() => {
                        if (navRef.current) {
                          savedNavScrollRef.current = navRef.current.scrollTop
                          try { sessionStorage.setItem(NAV_SCROLL_KEY, String(savedNavScrollRef.current)) } catch {}
                        }
                        setSidebarOpen(false)
                      }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                        isActive
                          ? 'bg-white text-zepto-800 font-bold shadow-sm'
                          : 'text-purple-100/85 hover:bg-white/10 hover:text-white font-medium'
                      }`}
                    >
                      <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-brand-500' : ''}`} />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10 flex-shrink-0 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Store className="w-4 h-4" />
            View Store
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Independent Scrollable Right Main Column */}
      <div className="flex-1 min-w-0 h-[100dvh] flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-4 lg:px-6 flex-shrink-0 z-20">
          <div className="flex items-center">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-zepto-700 hover:bg-zepto-50 mr-3"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-extrabold text-gray-900">{currentLabel}</h1>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-forest-700 text-[11px] font-bold">
              15-Min Store Live
            </span>
            <Link
              to="/admin/pos"
              className="px-3 py-1.5 rounded-xl bg-zepto-700 hover:bg-zepto-800 text-white text-xs font-bold shadow-sm transition-colors"
            >
              POS Billing
            </Link>
          </div>
        </header>

        <div
          ref={mainScrollRef}
          className="flex-1 overflow-y-auto overscroll-contain flex flex-col"
        >
          <main className={`flex-1 ${pathname === '/admin/pos' ? 'p-0' : 'p-4 lg:p-6'}`}>
            <Outlet />
          </main>
          {pathname !== '/admin/pos' && (
            <footer className="px-4 lg:px-6 py-3 border-t border-gray-200/80 bg-white flex flex-col sm:flex-row items-center justify-between gap-2 flex-shrink-0">
              <span className="text-xs text-gray-500">© 2026 Chennai Daily Fresh Admin</span>
              <BuildinbloczSignature compact />
            </footer>
          )}
        </div>
      </div>
    </div>
  )
}
