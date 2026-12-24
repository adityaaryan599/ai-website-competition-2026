import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
<<<<<<< HEAD
import { useAuth } from '../hooks/useAuth'
import GoogleSignInButton from '../components/GoogleSignInButton'

export default function Signup() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [fieldErrors, setFieldErrors] = useState({})
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [emailConfirmationRequired, setEmailConfirmationRequired] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Client-side validations
  const validate = () => {
    const errors = {}

    if (!fullName.trim()) {
      errors.fullName = 'Full name is required.'
    }

    if (!email.trim()) {
      errors.email = 'College email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please provide a valid college email address.'
    }

    if (!password) {
      errors.password = 'Password is required.'
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.'
    }

    if (!confirmPassword) {
      errors.confirmPassword = 'Confirmation password is required.'
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    return errors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    setEmailConfirmationRequired(false)

    const errors = validate()
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) {
      return
    }

    setIsSubmitting(true)

    try {
      const { data, error } = await signUp({
        fullName,
        email,
        password,
      })

      if (error) {
        // Map common Supabase error strings to user-friendly messages
        const msg = error.message?.toLowerCase() || ''
        if (msg.includes('already registered') || msg.includes('already exists')) {
          setErrorMessage('An account with this email address already exists. Please log in.')
        } else if (msg.includes('weak') || msg.includes('least 6 characters')) {
          setErrorMessage('Password is too weak. Please use at least 6 characters.')
        } else if (msg.includes('valid email')) {
          setErrorMessage('The email format is invalid. Please check and try again.')
        } else {
          setErrorMessage(error.message || 'Registration failed. Please try again.')
        }
        return
      }

      // Check if Supabase requires email verification
      if (data?.user && !data?.session) {
        setEmailConfirmationRequired(true)
        setSuccessMessage(
          `Account registered successfully! A confirmation link has been sent to ${email}. Please verify your email before logging in.`
        )
      } else if (data?.session) {
        // Auto-confirmed / confirmation disabled: user is logged in
        setSuccessMessage('Account created successfully! Redirecting to your dashboard...')
        setTimeout(() => {
          navigate('/student-dashboard', { replace: true })
        }, 1200)
      } else {
        setSuccessMessage('Registration submitted. You can now log in.')
      }
    } catch (err) {
      setErrorMessage(err.message || 'An unexpected network error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // If already logged in, prompt user
  if (user) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl border border-slate-200 shadow-sm text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Already Signed In</h2>
        <p className="text-sm text-slate-600 mb-6">
          You are currently signed in as <span className="font-semibold text-slate-800">{user.email}</span>.
        </p>
        <Link
          to="/student-dashboard"
          className="inline-block px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition"
        >
          Go to Student Dashboard
        </Link>
      </div>
    )
  }

=======
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function Signup() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    if (!isSupabaseConfigured) {
      setError('Sign up is not configured yet. Please try again later.')
      return
    }
    setLoading(true)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    setLoading(false)
    if (error) {
      setError(error.message)
      return
    }
    if (data.session) {
      navigate('/student/dashboard')
    } else {
      setNotice(
        'Account created. Please check your email and confirm your account, then log in.'
      )
    }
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
          <h1 className="text-2xl font-bold text-slate-900">Create Student Account</h1>
          <p className="text-sm text-slate-500 mt-1">
            Register to reserve college sports grounds and equipment
          </p>
        </div>

<<<<<<< HEAD
        {/* Success Banner */}
        {successMessage && (
          <div className="mb-6 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-800">
            <p className="font-semibold mb-1">Registration Complete</p>
            <p>{successMessage}</p>
            {emailConfirmationRequired && (
              <div className="mt-3">
                <Link
                  to="/login"
                  className="inline-block px-4 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                >
                  Go to Login
                </Link>
              </div>
            )}
=======
        {!isSupabaseConfigured && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mb-6">
            Sign up is not configured yet. Please try again later.
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-700 mb-6">
            {error}
          </div>
        )}
        {notice && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-xs text-emerald-800 mb-6">
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="fullname">
              Full Name
            </label>
            <input
              id="fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Alex Johnson"
              className={inputClass}
            />
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
          </div>
        )}

<<<<<<< HEAD
        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {errorMessage}
=======
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="signup-email">
              College Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@college.edu"
              className={inputClass}
            />
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
          </div>
        )}

<<<<<<< HEAD
        {/* Google OAuth Sign-Up Option */}
        {!emailConfirmationRequired && (
          <div className="mb-6">
            <GoogleSignInButton
              label="Continue with Google"
              onError={setErrorMessage}
              disabled={isSubmitting}
=======
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9
            />

<<<<<<< HEAD
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 text-slate-500 font-medium">Or register with email</span>
              </div>
            </div>
          </div>
        )}

        {!emailConfirmationRequired && (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="fullName">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value)
                  if (fieldErrors.fullName) setFieldErrors({ ...fieldErrors, fullName: null })
                }}
                placeholder="e.g. Alex Johnson"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                  fieldErrors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                }`}
                disabled={isSubmitting}
                autoComplete="name"
              />
              {fieldErrors.fullName && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">
                College Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (fieldErrors.email) setFieldErrors({ ...fieldErrors, email: null })
                }}
                placeholder="student@college.edu"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                  fieldErrors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                }`}
                disabled={isSubmitting}
                autoComplete="email"
              />
              {fieldErrors.email && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (fieldErrors.password) setFieldErrors({ ...fieldErrors, password: null })
                }}
                placeholder="Minimum 6 characters"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                  fieldErrors.password ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                }`}
                disabled={isSubmitting}
                autoComplete="new-password"
              />
              {fieldErrors.password && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value)
                  if (fieldErrors.confirmPassword) {
                    setFieldErrors({ ...fieldErrors, confirmPassword: null })
                  }
                }}
                placeholder="Re-enter password"
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${
                  fieldErrors.confirmPassword ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
                }`}
                disabled={isSubmitting}
                autoComplete="new-password"
              />
              {fieldErrors.confirmPassword && (
                <p className="text-xs text-red-600 mt-1">{fieldErrors.confirmPassword}</p>
              )}
            </div>

            {/* Account Role Info Note */}
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-500">
              Account role: <span className="font-semibold text-slate-700">Student</span>. Administrative accounts are provisioned separately by campus sports administrators.
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                'Sign Up'
              )}
            </button>
          </form>
        )}
=======
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>
>>>>>>> aef1fe497a94d39a01666da8e83dd1994f5794b9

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
          Already registered?{' '}
          <Link to="/login" className="text-emerald-600 font-medium hover:underline">
            Log in to your account
          </Link>
        </div>
      </div>
    </div>
  )
}
