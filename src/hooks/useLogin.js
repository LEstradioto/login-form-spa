import { useCallback, useState } from 'react'
import confetti from 'canvas-confetti'
import { verifyPassword } from '../services/mockApi'

/* ==========================================================================
   useLogin Hook - State machine for login flow
   ========================================================================== */

const STEPS = {
  LOGIN: 'login',
  CREATE_ACCOUNT: 'create-account',
  SUCCESS: 'success',
}

const initialState = {
  step: STEPS.LOGIN,
  email: 'demo@example.com', // Pre-filled for demo
  password: 'password123', // Pre-filled for demo
  confirmPassword: '',
  rememberMe: false,
  showPassword: false,
  isLoading: false,
  error: null,
  user: null,
  capsLockOn: false,
}

/**
 * Validate email format
 */
function validateEmail(email) {
  if (!email.trim()) {
    return 'Enter an email'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return 'Enter a valid email address'
  }
  return null
}

/**
 * Validate password for login (basic)
 */
function validatePasswordLogin(password) {
  if (!password) {
    return 'Enter a password'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters'
  }
  return null
}

/**
 * Validate password for create account (stricter)
 */
function validatePasswordCreate(password) {
  if (!password) {
    return 'Enter a password'
  }
  if (password.length < 6) {
    return 'Password must be at least 6 characters'
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain an uppercase letter'
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain a number'
  }
  return null
}

/**
 * Fire confetti celebration
 */
function fireConfetti() {
  const count = 200
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999,
  }

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      particleCount: Math.floor(count * particleRatio),
      ...opts,
    })
  }

  fire(0.25, { spread: 26, startVelocity: 55 })
  fire(0.2, { spread: 60 })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 })
  fire(0.1, { spread: 120, startVelocity: 45 })
}

/**
 * Custom hook for login form state management
 */
export function useLogin() {
  const [state, setState] = useState(initialState)

  // Setters
  const setEmail = useCallback((email) => {
    setState((prev) => ({ ...prev, email, error: null }))
  }, [])

  const setPassword = useCallback((password) => {
    setState((prev) => ({ ...prev, password, error: null }))
  }, [])

  const setConfirmPassword = useCallback((confirmPassword) => {
    setState((prev) => ({ ...prev, confirmPassword, error: null }))
  }, [])

  const setRememberMe = useCallback((rememberMe) => {
    setState((prev) => ({ ...prev, rememberMe }))
  }, [])

  const togglePassword = useCallback(() => {
    setState((prev) => ({ ...prev, showPassword: !prev.showPassword }))
  }, [])

  const setCapsLock = useCallback((capsLockOn) => {
    setState((prev) => ({ ...prev, capsLockOn }))
  }, [])

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }))
  }, [])

  // Navigate to create account
  const goToCreateAccount = useCallback(() => {
    setState((prev) => ({
      ...prev,
      step: STEPS.CREATE_ACCOUNT,
      email: '',
      password: '',
      confirmPassword: '',
      error: null,
    }))
  }, [])

  // Navigate to login (also used for logo click)
  const goToLogin = useCallback(() => {
    setState({
      ...initialState,
    })
  }, [])

  // Submit login form
  const submitLogin = useCallback(async () => {
    // Get current state via setState to avoid stale closures
    let currentState
    setState((prev) => {
      currentState = prev
      return prev
    })

    const { email, password, rememberMe } = currentState

    // Validate email
    const emailError = validateEmail(email)
    if (emailError) {
      setState((prev) => ({ ...prev, error: emailError }))
      return
    }

    // Validate password
    const passwordError = validatePasswordLogin(password)
    if (passwordError) {
      setState((prev) => ({ ...prev, error: passwordError }))
      return
    }

    // Start loading
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      const result = await verifyPassword(email, password, rememberMe)

      if (result.success) {
        // Success - show welcome screen and fire confetti
        setState((prev) => ({
          ...prev,
          isLoading: false,
          step: STEPS.SUCCESS,
          user: result.user,
        }))
        fireConfetti()
      } else {
        // Error from API
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: result.message,
        }))
      }
    } catch (error) {
      // Network or server error
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Something went wrong. Please try again.',
      }))
    }
  }, [])

  // Submit create account form
  const submitCreateAccount = useCallback(async () => {
    // Get current state via setState to avoid stale closures
    let currentState
    setState((prev) => {
      currentState = prev
      return prev
    })

    const { email, password, confirmPassword } = currentState

    // Validate email
    const emailError = validateEmail(email)
    if (emailError) {
      setState((prev) => ({ ...prev, error: emailError }))
      return
    }

    // Validate password (stricter for new accounts)
    const passwordError = validatePasswordCreate(password)
    if (passwordError) {
      setState((prev) => ({ ...prev, error: passwordError }))
      return
    }

    // Check password confirmation
    if (password !== confirmPassword) {
      setState((prev) => ({ ...prev, error: 'Passwords do not match' }))
      return
    }

    // Start loading
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    // Simulate account creation (mock)
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Success - show welcome screen
    setState((prev) => ({
      ...prev,
      isLoading: false,
      step: STEPS.SUCCESS,
      user: { email, name: email.split('@')[0] },
    }))
    fireConfetti()
  }, [])

  // Reset to initial state (sign out)
  const reset = useCallback(() => {
    setState({
      ...initialState,
    })
  }, [])

  return {
    // State
    step: state.step,
    email: state.email,
    password: state.password,
    confirmPassword: state.confirmPassword,
    rememberMe: state.rememberMe,
    showPassword: state.showPassword,
    isLoading: state.isLoading,
    error: state.error,
    user: state.user,
    capsLockOn: state.capsLockOn,

    // Setters
    setEmail,
    setPassword,
    setConfirmPassword,
    setRememberMe,
    setCapsLock,

    // Navigation
    goToLogin,
    goToCreateAccount,

    // Actions
    submitLogin,
    submitCreateAccount,
    reset,
    togglePassword,
    clearError,

    // Constants
    STEPS,
  }
}

export default useLogin
