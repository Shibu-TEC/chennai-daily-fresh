import { useLayoutEffect } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { MessageCircle, ShoppingBag } from 'lucide-react'
import StoreHeader from './StoreHeader'
import StoreBottomNav from './StoreBottomNav'
import StoreFooter from './StoreFooter'
import { useCart } from '../../context/CartContext'

export default function StoreLayout() {
  const { totalItems, subtotal } = useCart()
  const { pathname, search, hash } = useLocation()
  // Mobile checkout bar sits above the bottom nav on every store page except the cart itself (which has its own)
  const barShowing = totalItems > 0 && pathname !== '/cart'

  // Start every page at the top. Also runs when only the query string changes (e.g. /search?q=...),
  // which the route-level reset does not catch.
  useLayoutEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, search, hash])

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <StoreHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <StoreFooter />
      {barShowing && (
        <div className="lg:hidden fixed bottom-16 left-0 right-0 z-40 bg-white border-t border-gray-200 px-4 py-3 shadow-lg">
          <Link
            to="/cart"
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-500 text-white font-bold rounded-2xl hover:bg-brand-600 text-base"
          >
            <ShoppingBag className="w-5 h-5" /> Proceed to Checkout · ₹{subtotal.toFixed(2)}
          </Link>
        </div>
      )}
      <StoreBottomNav />
      {/* Floating Chat Button — shifts above the checkout bar on mobile when it is showing */}
      <Link
        to="/chat"
        aria-label="Chat with us"
        className={`fixed right-4 lg:bottom-6 lg:right-6 z-40 w-12 h-12 bg-brand-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-500/30 hover:bg-brand-600 hover:scale-105 transition-all ${
          barShowing ? 'bottom-36' : 'bottom-20'
        }`}
      >
        <MessageCircle className="w-5 h-5" />
      </Link>
    </div>
  )
}
