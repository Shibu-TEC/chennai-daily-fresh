import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { lazy, Suspense, useState, useEffect, useLayoutEffect } from 'react'
import { useSEO } from './hooks/useSEO'
import StoreLayout from './components/layout/StoreLayout'
import Layout from './components/layout/Layout'
import Home from './pages/store/Home'
import CategoryList from './pages/store/CategoryList'
import CategoryPage from './pages/store/CategoryPage'
import ProductDetail from './pages/store/ProductDetail'
import Cart from './pages/store/Cart'
import CollectionPage from './pages/store/CollectionPage'
import MyOrders from './pages/store/MyOrders'
import SearchPage from './pages/store/SearchPage'
import Account from './pages/store/Account'
import Chat from './pages/store/Chat'
import Login from './pages/auth/Login'
import OrderDetail from './pages/store/OrderDetail'
import LegalPage from './pages/store/LegalPage'
import Subscriptions from './pages/store/Subscriptions'
import PackagesPage from './pages/store/PackagesPage'
import TrackOrder from './pages/store/TrackOrder'

// Lazy load admin pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'))
const AdminCategories = lazy(() => import('./pages/admin/AdminCategories'))
const AdminSKUs = lazy(() => import('./pages/admin/AdminSKUs'))
const AdminStock = lazy(() => import('./pages/admin/AdminStock'))
const AdminBanners = lazy(() => import('./pages/admin/AdminBanners'))
const AdminOfferStrips = lazy(() => import('./pages/admin/AdminOfferStrips'))
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'))
const AdminOrdersDashboard = lazy(() => import('./pages/admin/AdminOrdersDashboard'))
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'))
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminReports = lazy(() => import('./pages/admin/AdminReports'))
const AdminImport = lazy(() => import('./pages/admin/AdminImport'))
const AdminCommunity = lazy(() => import('./pages/admin/AdminCommunity'))
const AdminSiteSettings = lazy(() => import('./pages/admin/AdminSiteSettings'))
const AdminSecurity = lazy(() => import('./pages/admin/AdminSecurity'))
const AdminSendEmail = lazy(() => import('./pages/admin/AdminSendEmail'))
const AdminWhatsApp = lazy(() => import('./pages/admin/AdminWhatsApp'))
const AdminPackageDeals = lazy(() => import('./pages/admin/AdminPackageDeals'))
const AdminCollections = lazy(() => import('./pages/admin/AdminCollections'))
const AdminPOS = lazy(() => import('./pages/admin/AdminPOS'))
const AdminBilling = lazy(() => import('./pages/admin/AdminBilling'))
const AdminBackup = lazy(() => import('./pages/admin/AdminBackup'))
const AdminDeliverySettings = lazy(() => import('./pages/admin/AdminDeliverySettings'))
const AdminChatSettings = lazy(() => import('./pages/admin/AdminChatSettings'))
const AdminSupportChats = lazy(() => import('./pages/admin/AdminSupportChats'))
const AdminSourcingRequests = lazy(() => import('./pages/admin/AdminSourcingRequests'))
const AdminSubscriptionDashboard = lazy(() => import('./pages/admin/AdminSubscriptionDashboard'))
const AdminSubscriptionPlans = lazy(() => import('./pages/admin/AdminSubscriptionPlans'))
const AdminPromoCodes = lazy(() => import('./pages/admin/AdminPromoCodes'))
const AdminPaymentSettings = lazy(() => import('./pages/admin/AdminPaymentSettings'))
const AdminPackagePurchases = lazy(() => import('./pages/admin/AdminPackagePurchases'))
const AdminEmailConfig = lazy(() => import('./pages/admin/AdminEmailConfig'))
const AdminSEO = lazy(() => import('./pages/admin/AdminSEO'))
const AdminTestimonials = lazy(() => import('./pages/admin/AdminTestimonials'))
const AdminLegal = lazy(() => import('./pages/admin/AdminLegal'))
const AdminDelivery = lazy(() => import('./pages/admin/AdminDelivery'))
const AdminUserAnalytics = lazy(() => import('./pages/admin/AdminUserAnalytics'))
const AdminFeaturedCollection = lazy(() => import('./pages/admin/AdminFeaturedCollection'))
const AdminMilkSubscriptions = lazy(() => import('./pages/admin/AdminMilkSubscriptions'))
const AdminReviews = lazy(() => import('./pages/admin/AdminReviews'))
const AdminLoyalty = lazy(() => import('./pages/admin/AdminLoyalty'))
const AdminReferrals = lazy(() => import('./pages/admin/AdminReferrals'))
const AdminLiveDelivery = lazy(() => import('./pages/admin/AdminLiveDelivery'))
const RiderPage = lazy(() => import('./pages/rider/RiderPage'))


const Loading = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full animate-spin" />
  </div>
)

// Community redirect — generates a signed token and redirects to community
function CommunityRedirect() {
  const [status, setStatus] = useState('Redirecting to Community...')

  useEffect(() => {
    redirectToCommunity()
  }, [])

  async function redirectToCommunity() {
    const COMMUNITY_URL = 'https://buildinblocz.com/communities/chennaidailyfresh'

    try {
      // Try to get a community token (user must be logged in)
      const token = localStorage.getItem('auth_token')
      const res = await fetch('/api/auth/community-token', { 
        credentials: 'include',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      if (res.ok) {
        const data = await res.json()
        if (data.token) {
          window.open(`${COMMUNITY_URL}?token=${data.token}&source=chennaidailyfresh`, '_blank')
          return
        }
      }
    } catch {
      // Not logged in or server error — redirect without token
    }

    // Fallback: redirect without auth (user will need to login on community)
    window.open(COMMUNITY_URL, '_blank')
  }

  return <div className="flex items-center justify-center min-h-screen text-gray-500">{status}</div>
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default function App() {
  useSEO()
  return (
    <>
      <ScrollToTop />
      <Routes>
      {/* Storefront */}
      <Route element={<StoreLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<CategoryList />} />
        <Route path="/products/category/:id" element={<CategoryPage />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/account" element={<Account />} />
        <Route path="/orders/:id" element={<OrderDetail />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/packages" element={<PackagesPage />} />
        <Route path="/legal/:slug" element={<LegalPage />} />
        <Route path="/chat" element={<Chat />} />
      </Route>

      {/* Community */}
      <Route path="/community" element={<CommunityRedirect />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/track" element={<TrackOrder />} />
      <Route path="/track/:code" element={<TrackOrder />} />
      <Route path="/rider" element={<Suspense fallback={<Loading />}><RiderPage /></Suspense>} />

      {/* Standalone POS Terminal */}
      <Route path="/pos" element={<Suspense fallback={<Loading />}><AdminPOS /></Suspense>} />

      {/* Admin */}
      <Route path="/admin" element={<Layout />}>
        <Route index element={<Suspense fallback={<Loading />}><AdminDashboard /></Suspense>} />
        <Route path="products" element={<Suspense fallback={<Loading />}><AdminProducts /></Suspense>} />
        <Route path="categories" element={<Suspense fallback={<Loading />}><AdminCategories /></Suspense>} />
        <Route path="skus" element={<Suspense fallback={<Loading />}><AdminSKUs /></Suspense>} />
        <Route path="stock" element={<Suspense fallback={<Loading />}><AdminStock /></Suspense>} />
        <Route path="banners" element={<Suspense fallback={<Loading />}><AdminBanners /></Suspense>} />
        <Route path="offer-strips" element={<Suspense fallback={<Loading />}><AdminOfferStrips /></Suspense>} />
        <Route path="orders" element={<Suspense fallback={<Loading />}><AdminOrders /></Suspense>} />
        <Route path="orders-dashboard" element={<Suspense fallback={<Loading />}><AdminOrdersDashboard /></Suspense>} />
        <Route path="users" element={<Suspense fallback={<Loading />}><AdminUsers /></Suspense>} />
        <Route path="analytics" element={<Suspense fallback={<Loading />}><AdminAnalytics /></Suspense>} />
        <Route path="reports" element={<Suspense fallback={<Loading />}><AdminReports /></Suspense>} />
        <Route path="import" element={<Suspense fallback={<Loading />}><AdminImport /></Suspense>} />
        <Route path="community" element={<Suspense fallback={<Loading />}><AdminCommunity /></Suspense>} />
        <Route path="settings" element={<Suspense fallback={<Loading />}><AdminSiteSettings /></Suspense>} />
        <Route path="security" element={<Suspense fallback={<Loading />}><AdminSecurity /></Suspense>} />
        <Route path="send-email" element={<Suspense fallback={<Loading />}><AdminSendEmail /></Suspense>} />
        <Route path="whatsapp" element={<Suspense fallback={<Loading />}><AdminWhatsApp /></Suspense>} />
        <Route path="packages" element={<Suspense fallback={<Loading />}><AdminPackageDeals /></Suspense>} />
        <Route path="collections" element={<Suspense fallback={<Loading />}><AdminCollections /></Suspense>} />
        <Route path="pos" element={<Suspense fallback={<Loading />}><AdminPOS /></Suspense>} />
        <Route path="billing" element={<Suspense fallback={<Loading />}><AdminBilling /></Suspense>} />
        <Route path="backup" element={<Suspense fallback={<Loading />}><AdminBackup /></Suspense>} />
        <Route path="delivery" element={<Suspense fallback={<Loading />}><AdminDeliverySettings /></Suspense>} />
        <Route path="live-delivery" element={<Suspense fallback={<Loading />}><AdminLiveDelivery /></Suspense>} />
        <Route path="chat-settings" element={<Suspense fallback={<Loading />}><AdminChatSettings /></Suspense>} />
        <Route path="support-chats" element={<Suspense fallback={<Loading />}><AdminSupportChats /></Suspense>} />
        <Route path="sourcing" element={<Suspense fallback={<Loading />}><AdminSourcingRequests /></Suspense>} />
        <Route path="sourcing-requests" element={<Suspense fallback={<Loading />}><AdminSourcingRequests /></Suspense>} />
        <Route path="subscription-dashboard" element={<Suspense fallback={<Loading />}><AdminSubscriptionDashboard /></Suspense>} />
        <Route path="subscriptions" element={<Suspense fallback={<Loading />}><AdminSubscriptionDashboard /></Suspense>} />
        <Route path="subscription-plans" element={<Suspense fallback={<Loading />}><AdminSubscriptionPlans /></Suspense>} />
        <Route path="promo-codes" element={<Suspense fallback={<Loading />}><AdminPromoCodes /></Suspense>} />
        <Route path="payment-settings" element={<Suspense fallback={<Loading />}><AdminPaymentSettings /></Suspense>} />
        <Route path="featured" element={<Suspense fallback={<Loading />}><AdminFeaturedCollection /></Suspense>} />
        <Route path="package-deals" element={<Suspense fallback={<Loading />}><AdminPackageDeals /></Suspense>} />
        <Route path="package-purchases" element={<Suspense fallback={<Loading />}><AdminPackagePurchases /></Suspense>} />
        <Route path="email-config" element={<Suspense fallback={<Loading />}><AdminEmailConfig /></Suspense>} />
        <Route path="site-settings" element={<Suspense fallback={<Loading />}><AdminSiteSettings /></Suspense>} />
        <Route path="seo" element={<Suspense fallback={<Loading />}><AdminSEO /></Suspense>} />
        <Route path="testimonials" element={<Suspense fallback={<Loading />}><AdminTestimonials /></Suspense>} />
        <Route path="legal" element={<Suspense fallback={<Loading />}><AdminLegal /></Suspense>} />
        <Route path="customers" element={<Suspense fallback={<Loading />}><AdminUsers /></Suspense>} />
        <Route path="user-analytics" element={<Suspense fallback={<Loading />}><AdminUserAnalytics /></Suspense>} />
        <Route path="milk-subscriptions" element={<Suspense fallback={<Loading />}><AdminMilkSubscriptions /></Suspense>} />
        <Route path="reviews" element={<Suspense fallback={<Loading />}><AdminReviews /></Suspense>} />
        <Route path="loyalty" element={<Suspense fallback={<Loading />}><AdminLoyalty /></Suspense>} />
        <Route path="referrals" element={<Suspense fallback={<Loading />}><AdminReferrals /></Suspense>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
