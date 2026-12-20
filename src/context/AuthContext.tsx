import { createContext, useContext, useState, useEffect } from 'react'

interface AuthContextType {
  user: any;
  loading: boolean;
  login: (email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null)

const LS_CACHED_USER = 'cdf_cached_auth_user'

function readCachedUser() {
  try {
    const raw = localStorage.getItem(LS_CACHED_USER)
    return raw ? JSON.parse(raw) : null
  } catch { return null }
}

function writeCachedUser(u: any) {
  try {
    if (u) localStorage.setItem(LS_CACHED_USER, JSON.stringify(u))
    else localStorage.removeItem(LS_CACHED_USER)
  } catch {}
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(() => readCachedUser())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in via cookie; keep cached staff/user if server is offline (5xx/1033/network error)
    fetch('/api/auth/me', { credentials: 'include' })
      .then(async (r) => {
        if (r.ok) {
          const data = await r.json()
          if (data && data.id) {
            setUser(data)
            writeCachedUser(data)
          }
        } else if (r.status === 401 || r.status === 403) {
          setUser(null)
          writeCachedUser(null)
        }
      })
      .catch(() => {
        // Offline / server down: keep cached user so offline POS PWA keeps working
      })
      .finally(() => setLoading(false))
  }, [])

  // Auto-refresh token every 6 days (before 7-day expiry)
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' }).catch(() => {})
    }, 6 * 24 * 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const login = async (email: string, password: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: email, password })
    })
    if (!res.ok) {
      const err = await res.json()
      throw new Error(err.error || 'Login failed')
    }
    const data = await res.json()
    setUser(data)
    writeCachedUser(data)
    return data
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' }).catch(() => {})
    setUser(null)
    writeCachedUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
