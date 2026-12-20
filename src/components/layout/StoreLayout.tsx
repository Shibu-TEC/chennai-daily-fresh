import { Outlet, Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import StoreHeader from './StoreHeader'
import StoreBottomNav from './StoreBottomNav'
import StoreFooter from './StoreFooter'
import { useCart } from '../../context/CartContext'

export default function StoreLayout() {
  const { totalItems } = useCart()

  return (
    <div className="min-h-screen bg-white pb-20 lg:pb-0">
      <StoreHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <StoreFooter />
      <StoreBottomNav />
      {/* Floating Chat Button — shifts above the View Cart bar on mobile when cart has items */}
      <Link
        to="/chat"
        aria-label="Chat with us"
        className={`fixed right-4 lg:bottom-6 lg:right-6 z-40 w-12 h-12 bg-brand-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-brand-500/30 hover:bg-brand-600 hover:scale-105 transition-all ${
          totalItems > 0 ? 'bottom-36' : 'bottom-20'
        }`}
      >
        <MessageCircle className="w-5 h-5" />
      </Link>
    </div>
  )
}
