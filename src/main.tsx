
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { LangProvider } from './context/LangContext'
import App from './App'
import './styles/global.css'

// Register service worker for PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).then(reg => {
      // Force update check to replace old SW
      reg.update()
    }).catch(() => {})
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
            try {
              const { publicKey } = await fetch('/api/push/vapid-public-key').then(r => r.json())
              if (!publicKey) return
              const padding = '='.repeat((4 - (publicKey.length % 4)) % 4)
              const base64 = (publicKey + padding).replace(/-/g, '+').replace(/_/g, '/')
              const raw = window.atob(base64)
              const arr = new Uint8Array(raw.length)
              for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i)
              const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: arr })
              await fetch('/api/push/subscribe', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...sub.toJSON(), app: 'chennaidailyfresh' }) })
            } catch {}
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
