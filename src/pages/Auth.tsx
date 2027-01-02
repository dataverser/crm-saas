import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import { supabase } from '../lib/supabase'

type Mode = 'signin' | 'signup'

type RedirectLocationState = {
  from?: {
    pathname?: unknown
    search?: unknown
    hash?: unknown
  }
} | null

/**
 * Resolve the safe in-app destination after a successful login.
 *
 * RequireAuth stores the location the user originally requested in router
 * history state. That state is treated as untrusted: only same-origin
 * relative paths that begin with a single "/" are accepted. This blocks
 * open-redirect tricks such as "//evil.com" and "/\evil.com"; anything
 * invalid falls back to the dashboard.
 */
function getReturnTo(state: unknown): string {
  const from = (state as RedirectLocationState | null | undefined)?.from
  const pathname = from?.pathname

  if (
    typeof pathname === 'string' &&
    pathname.startsWith('/') &&
    !pathname.startsWith('//') &&
    !pathname.startsWith('/\\')
  ) {
    const search = typeof from?.search === 'string' ? from.search : ''
    const hash = typeof from?.hash === 'string' ? from.hash : ''
    return `${pathname}${search}${hash}`
  }

  return '/'
}

function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const returnTo = getReturnTo(location.state)
  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        navigate(returnTo, { replace: true })
      }
    })
  }, [navigate, returnTo])

  function switchMode(next: Mode) {
    setMode(next)
    setError(null)
    setNotice(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setNotice(null)
    setLoading(true)

    try {
      if (mode === 'signin') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (signInError) {
          setError(signInError.message)
          return
        }

        navigate(returnTo, { replace: true })
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        })

        if (signUpError) {
          setError(signUpError.message)
          return
        }

        if (data.session) {
          navigate(returnTo, { replace: true })
        } else {
          setPassword('')
          setMode('signin')
          setNotice('Account created. Check your email to confirm it, then sign in.')
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  const isSignIn = mode === 'signin'

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Nexora<span className="auth-dot">.</span></h1>
        <p className="auth-subtitle">
          {isSignIn ? 'Sign in to your workspace.' : 'Create your workspace account.'}
        </p>

        {error && (
          <p className="auth-message error" role="alert">{error}</p>
        )}
        {notice && (
          <p className="auth-message success" role="status">{notice}</p>
        )}

        <form onSubmit={handleSubmit}>
          <label className="auth-field">
            Email
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={loading}
            />
          </label>

          <label className="auth-field">
            Password
            <input
              type="password"
              name="password"
              autoComplete={isSignIn ? 'current-password' : 'new-password'}
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={loading}
            />
          </label>

          <button className="primary-button auth-submit" type="submit" disabled={loading}>
            {loading
              ? (isSignIn ? 'Signing in...' : 'Creating account...')
              : (isSignIn ? 'Sign in' : 'Create account')}
          </button>
        </form>

        <p className="auth-switch">
          {isSignIn ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            type="button"
            onClick={() => switchMode(isSignIn ? 'signup' : 'signin')}
            disabled={loading}
          >
            {isSignIn ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Auth
