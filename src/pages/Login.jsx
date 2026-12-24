import { useState } from 'react'
<<<<<<< HEAD
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import GoogleSignInButton from '../components/GoogleSignInButton'

export default function Login() {
  const { user, signIn, role } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState(location.state?.oauthError || '')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect path: where user wanted to go, or appropriate dashboard based on role
  const from = location.state?.from?.pathname

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')

    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      setErrorMessage('Please enter your college email address.')
      return
    }

    if (!password) {
      setErrorMessage('Please enter your password.')
      return
    }

    setIsSubmitting(true)

    try {
      const { data, error } = await signIn({
        email: trimmedEmail,
        password,
      })

      if (error) {
        const msg = error.message?.toLowerCase() || ''
        if (msg.includes('invalid login credentials') || msg.includes('invalid credentials')) {
          setErrorMessage('Invalid email or password. Please double-check your credentials.')
        } else if (msg.includes('email not confirmed')) {
          setErrorMessage(
            'Your email address has not been confirmed yet. Please check your inbox for the verification email.'
          )
        } else {
          setErrorMessage(error.message || 'Login failed. Please check your credentials and try again.')
        }
        return
      }

      // Successful login: redirect to requested destination or appropriate dashboard
      const userRole = data?.user?.user_metadata?.role || 'student'
      const destination = from || (userRole === 'admin' ? '/admin-dashboard' : '/student-dashboard')

      navigate(destination, { replace: true })
    } catch (err) {
      setErrorMessage(err.message || 'A network error occurred while connecting to authentication servers.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // If already logged in, prompt user
  if (user) {
    const destination = role === 'admin' ? '/admin-dashboard' : '/student-dashboard'
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Already Signed In</h2>
        <p className="text-sm text-slate-600 mb-6">
          You are currently signed in as <span className="font-semibold text-slate-800">{user.email}</span> ({role || 'student'}).
        </p>
        <Link
          to={destination}
          className="inline-block px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition shadow-sm"
        >
          Go to Dashboard
        </Link>
      </div>
    )
  }
=======
import { Link, useNavigate } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!isSupabaseConfigured) {
      setError('Login is not configured yet. Please try again later.')
      return
    }
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setError(error.message)
      return
    }
    navigate('/student/dashboard')
  }


  async function handleGoogle() {
    setError('')
    if (!isSupabaseConfigured) {
      setError('Login is not configured yet. Please try again later.')
      return
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (error) setError(error.message)
  }

  const inputClass =
    'w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:bg-slate-100 disabled:text-slate-500'
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Sign In</h1>
          <p className="text-sm text-slate-500 mt-1">
            Access your sports equipment and ground booking portal
          </p>
        </div>

<<<<<<< HEAD
        {/* Notice if user was redirected from a protected route */}
        {from && (
          <div className="mb-4 p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-800">
            Please log in to access <span className="font-mono font-semibold">{from}</span>.
          </div>
        )}

        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {/* Google OAuth Sign-In Button */}
        <div className="mb-6">
          <GoogleSignInButton
            label="Continue with Google"
            onError={setErrorMessage}
            disabled={isSubmitting}
          />

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-slate-500 font-medium">Or continue with email</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
=======
        {!isSupabaseConfigured && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mb-6">
            Login is not configured yet. Please try again later.
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="login-email">
              College Email
            </label>
            <input
              id="login-email"
              type="email"
<<<<<<< HEAD
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@college.edu"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              disabled={isSubmitting}
              autoComplete="email"
              required
=======
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@college.edu"
              className={inputClass}
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-slate-700" htmlFor="login-password">
                Password
              </label>
            </div>
            <input
              id="login-password"
              type="password"
<<<<<<< HEAD
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
              disabled={isSubmitting}
              autoComplete="current-password"
              required
=======
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
<<<<<<< HEAD
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              'Log In'
            )}
=======
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in…' : 'Log In'}
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
          </button>
        </form>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 border-t border-slate-200" />
            <span className="text-xs text-slate-400">or</span>
            <div className="flex-1 border-t border-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            className="w-full py-2.5 px-4 rounded-lg border border-slate-300 bg-white text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z"/>
              <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5.1L1.3 17.2C3.3 21.2 7.3 24 12 24z"/>
              <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.3 6.8C.5 8.4 0 10.1 0 12s.5 3.6 1.3 5.2l3.9-2.9z"/>
              <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.8 1.3 6.8l3.9 2.9c.9-2.9 3.6-5 6.8-5z"/>
            </svg>
            Continue with Google
          </button>


        <div className="mt-6 text-center text-xs text-slate-500">
          Don&apos;t have an account yet?{' '}
          <Link to="/signup" className="text-emerald-600 font-medium hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  )
}
