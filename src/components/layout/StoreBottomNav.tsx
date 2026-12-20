import { Link, useLocation } from 'react-router-dom'
import { Home, Salad, ShoppingBag, PackageCheck, User } from 'lucide-react'
import { useCart } from '../../context/CartContext'

export default function StoreBottomNav() {
  const { pathname } = useLocation()
  const { totalItems } = useCart()

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(path)

  const navItems = [
    { to: '/', label: 'Home', Icon: Home },
    { to: '/categories', label: 'Categories', Icon: Salad },
    { to: '/cart', label: 'Cart', Icon: ShoppingBag, badge: totalItems },
    { to: '/orders', label: 'Orders', Icon: PackageCheck },
    { to: '/account', label: 'Account', Icon: User },
  ]

  return (
    <nav
      aria-label="Mobile Bottom Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-purple-100/90 px-2 pt-1.5 pb-[max(0.45rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(59,0,122,0.08)]"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map(({ to, label, Icon, badge }) => {
          const active = isActive(to)
          return (
            <Link
              key={to}
              to={to}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[60px] py-1 px-2.5 rounded-2xl transition-all ${
                active
                  ? 'bg-zepto-50 text-zepto-800'
                  : 'text-gray-500 hover:text-zepto-700'
              }`}
            >
              {active && (
                <span className="absolute -top-1.5 w-6 h-1 rounded-full bg-zepto-700" />
              )}
              <div className="relative">
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                {typeof badge === 'number' && badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 bg-brand-500 text-white text-[9.5px] font-extrabold rounded-full flex items-center justify-center ring-2 ring-white shadow-sm">
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] leading-none mt-0.5 ${active ? 'font-extrabold' : 'font-semibold'}`}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
