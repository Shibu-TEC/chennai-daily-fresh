import { Link } from 'react-router-dom'
import { Phone, Mail, Clock, ShieldCheck, Zap } from 'lucide-react'
import BuildinbloczSignature from '../BuildinbloczSignature'

export default function StoreFooter() {
  return (
    <footer className="bg-white border-t border-gray-200/80 mt-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/images/chennai-daily-fresh-logo.jpg"
                alt="Chennai Daily Fresh"
                width={48}
                height={48}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-forest-600/80 shadow-sm"
              />
              <div>
                <h3 className="font-extrabold text-gray-900 text-base leading-tight">
                  Chennai Daily Fresh
                </h3>
                <p className="text-xs font-semibold text-zepto-700 mt-0.5 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-brand-500 fill-current" />
                  Fresh Vegetables &amp; Fruits • 15-Min Delivery
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Fresh Vegetables · Leafy Greens · Seasonal Fruits · Exotic Salad Cuts · Sambar &amp; Poriyal Ready Packs — hand-picked every morning from Tamil Nadu farms.
            </p>

            <div className="space-y-1.5 pt-1 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-zepto-700 flex-shrink-0" />
                <span>Express Delivery Hours: 6:00 AM – 10:00 PM Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-forest-700 flex-shrink-0" />
                <span>100% Farm-Fresh · Triple-Checked Quality · Zero Carbide Fruits</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="tel:+919000000000" className="inline-flex items-center gap-1.5 font-medium text-gray-800 hover:text-zepto-700 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-zepto-700" /> Call Support
                </a>
                <a href="mailto:support@chennaidailyfresh.in" className="inline-flex items-center gap-1.5 font-medium text-gray-800 hover:text-zepto-700 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-zepto-700" /> support@chennaidailyfresh.in
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-2">Shop Fresh</h4>
              <div className="space-y-0.5">
                <Link to="/categories" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">All Categories</Link>
                <Link to="/search?q=Tomato" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Fresh Vegetables</Link>
                <Link to="/search?q=Mango" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Seasonal Fruits</Link>
                <Link to="/packages" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Combo Packs</Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-2">Policies</h4>
              <div className="space-y-0.5">
                <Link to="/legal/refund-policy" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Refund Policy</Link>
                <Link to="/legal/privacy-policy" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Privacy Policy</Link>
                <Link to="/legal/terms-of-service" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Terms of Service</Link>
                <Link to="/legal/shipping-policy" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Delivery Policy</Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-xs text-gray-900 uppercase tracking-wider mb-2">Customer</h4>
              <div className="space-y-0.5">
                <Link to="/account" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">My Account</Link>
                <Link to="/orders" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Track Orders</Link>
                <Link to="/chat" className="block py-1.5 text-xs text-gray-700 hover:text-zepto-700 transition-colors">Live Support</Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Copyright & BUILDINBLOCZ Signature */}
        <div className="mt-8 pt-5 border-t border-gray-200/80 lg:pr-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-center sm:text-left">
            <img
              src="/images/chennai-daily-fresh-logo.jpg"
              alt=""
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-forest-600/80 flex-shrink-0"
            />
            <div>
              <span className="block text-xs font-medium text-gray-700">
                © 2026 Chennai Daily Fresh. All rights reserved.
              </span>
              <span className="block text-[11px] text-gray-600">
                Fresh Vegetables &amp; Fruits · Delivered in 15 Mins
              </span>
            </div>
          </div>
          <BuildinbloczSignature />
        </div>
      </div>
    </footer>
  )
}
