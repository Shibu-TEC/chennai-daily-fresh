
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { LangProvider } from './context/LangContext'
import App from './App'
import './styles/global.css'
import { enableFcmPush, startForegroundAlerts } from './lib/fcm'

// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(reg => {
      // Force update check to replace old SW
      reg.update()
    }).catch(() => {})
    navigator.serviceWorker.ready.then(reg => startForegroundAlerts(reg)).catch(() => {})
  })
}

// Ask for push permission only after the first user interaction, never on page load
const askPushOnce = () => {
  if ('Notification' in window && Notification.permission === 'default') {
    const dismissed = localStorage.getItem('chennaidailyfresh_push_dismissed')
    if (!dismissed) {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted' && 'serviceWorker' in navigator) {
          navigator.serviceWorker.ready.then(async (reg: ServiceWorkerRegistration) => {
            try { await enableFcmPush(reg) } catch {}
          })
        }
        localStorage.setItem('chennaidailyfresh_push_dismissed', '1')
      })
    }
  }
}
window.addEventListener('pointerdown', askPushOnce, { once: true, passive: true })
window.addEventListener('keydown', askPushOnce, { once: true })

const rootElement = document.getElementById('root') as HTMLElement

ReactDOM.createRoot(rootElement).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <LangProvider>
          <App />
        </LangProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
)
