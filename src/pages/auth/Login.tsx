import { usePageMeta } from '../../hooks/usePageMeta'
import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Eye, EyeOff, User } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import BuildinbloczSignature from '../../components/BuildinbloczSignature'

const GOOGLE_CLIENT_ID = '490095049566-fdtvqhc9di0h7h2qvhlb56u7l2qohgpm.apps.googleusercontent.com'

export default function Login() {
  usePageMeta('Login | Chennai Daily Fresh', undefined, '/login', true)
  const [mode, setMode] = useState('login') // 'login' | 'register' | 'forgot' | 'reset'
  const [showPass, setShowPass] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [referralCode, setReferralCode] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { login, user } = useAuth()
  const googleBtnRef = useRef<HTMLDivElement>(null)

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : user.role === 'rider' ? '/rider' : '/')
    }
  }, [user, navigate])

  // Initialize Google Sign-In
  useEffect(() => {
    const initGoogle = () => {
      if ((window as any).google && googleBtnRef.current) {
        try {
          (window as any).google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleResponse,
          })
          ;(window as any).google.accounts.id.renderButton(googleBtnRef.current, {
            theme: 'outline',
            size: 'large',
            width: 320,
            text: 'continue_with',
            shape: 'pill',
          })
        } catch (e) {
          console.error('Google Sign-In init error:', e)
        }
      }
    }

    // Google script might not be loaded yet
    if ((window as any).google) {
      initGoogle()
    } else {
      const interval = setInterval(() => {
        if ((window as any).google) {
          initGoogle()
          clearInterval(interval)
        }
      }, 100)
      // Stop trying after 5 seconds
      const timeout = setTimeout(() => clearInterval(interval), 5000)
      return () => { clearInterval(interval); clearTimeout(timeout) }
    }
  }, [mode])

  const handleGoogleResponse = async (response: any) => {
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential: response.credential })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Google sign-in failed')
      // Redirect to safe hardcoded paths only
      if (data.role === 'admin') {
        window.location.href = '/admin'
      } else {
        window.location.href = '/'
      }
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'forgot') {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        setSuccess(data.message)
        setMode('reset')
      } else if (mode === 'reset') {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, otp, new_password: newPassword })
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        setSuccess('Password reset! Please login.')
        setMode('login')
        setOtp(''); setNewPassword('')
      } else if (mode === 'register') {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: email.split('@')[0], email, password, first_name: name, phone })
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Registration failed')
        // Apply referral code if provided
        if (referralCode.trim()) {
          await fetch('/api/referrals/apply', {
            method: 'POST', credentials: 'include',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: referralCode.trim().toUpperCase() })
          }).catch(() => {})
        }
        window.location.href = '/'
      } else {
        await login(email, password)
        // login updates user in AuthContext, useEffect will redirect
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Check credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-lime-50 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <img src="/images/chennai-daily-fresh-logo.jpg" alt="Chennai Daily Fresh" className="w-16 h-16 rounded-full mx-auto mb-3 object-contain" />
          <h1 className="font-bold text-xl text-gray-900">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-sm text-gray-500">
            {mode === 'login' ? 'Sign in to your account' : 'Sign up to start ordering'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-sm text-brand-600 font-medium">
              ✓ {success}
            </div>
          )}

          {/* Forgot Password Form */}
          {mode === 'forgot' && (
            <form onSubmit={handleSubmit} className="space-y-3">
              <p className="text-sm text-gray-500 mb-4">Enter your email and we'll send you an OTP to reset your password.</p>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} required className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-50">
                {loading ? 'Sending...' : 'Send OTP'}
              </button>
              <button type="button" onClick={() => { setMode('login'); setError(''); setSuccess('') }} className="w-full py-2 text-sm text-gray-500 hover:text-gray-700">← Back to Login</button>
            </form>
          )}

          {/* Reset Password Form */}
          {mode === 'reset' && (
            <form onSubmit={handleSubmit} className="space-y-3">
              <p className="text-sm text-gray-500 mb-2">Enter the OTP sent to <strong>{email}</strong> and your new password.</p>
              <input type="text" placeholder="6-digit OTP" value={otp} onChange={e => setOtp(e.target.value)} required maxLength={6} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm text-center font-mono text-lg tracking-widest focus:ring-2 focus:ring-brand-500 outline-none" />
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type={showPass ? 'text' : 'password'} placeholder="New Password (min 6 chars)" value={newPassword} onChange={e => setNewPassword(e.target.value)} required minLength={6} className="w-full pl-10 pr-11 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 disabled:opacity-50">
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
              <button type="button" onClick={() => setMode('forgot')} className="w-full py-2 text-sm text-gray-500 hover:text-gray-700">Resend OTP</button>
            </form>
          )}

          {/* Normal Login / Register Forms */}
          {(mode === 'login' || mode === 'register') && (
            <>
          {/* Google Sign-In Button */}
          <div className="mb-4">
            <div ref={googleBtnRef} className="flex justify-center min-h-[44px]"></div>
          </div>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-gray-400">or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></span>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></span>
                  <input
                    type="text"
                    placeholder="Referral Code (optional)"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none font-mono tracking-wider"
                  />
                </div>
              </>
            )}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Email or Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-11 py-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                required
                minLength={mode === 'register' ? 6 : undefined}
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-brand-500 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle login/register */}
          <div className="mt-4 text-center">
            {mode === 'login' ? (
              <p className="text-sm text-gray-500">
                Don't have an account?{' '}
                <button onClick={() => { setMode('register'); setError(''); setSuccess('') }} className="text-brand-500 font-semibold hover:underline">Sign Up</button>
              </p>
            ) : (
              <p className="text-sm text-gray-500">
                Already have an account?{' '}
                <button onClick={() => { setMode('login'); setError(''); setSuccess('') }} className="text-brand-500 font-semibold hover:underline">Sign In</button>
              </p>
            )}
            {mode === 'login' && (
              <button onClick={() => { setMode('forgot'); setError(''); setSuccess('') }} className="mt-2 text-xs text-gray-400 hover:text-brand-500 block mx-auto">
                Forgot your password?
              </button>
            )}
          </div>
          </>
          )}
        </div>

        <div className="text-center mt-4 space-y-4">
          <div>
            <Link to="/" className="text-xs text-gray-500 hover:text-gray-700 font-medium">← Back to Store</Link>
          </div>
          <div className="flex justify-center">
            <BuildinbloczSignature compact />
          </div>
        </div>
      </div>
    </div>
  )
}
