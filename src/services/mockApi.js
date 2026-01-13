/* ==========================================================================
   Mock API Service
   Simulates backend authentication with configurable scenarios
   ========================================================================== */

// Mock user database
const MOCK_USERS = {
  'user@example.com': { password: 'password123', name: 'John Doe' },
  'admin@example.com': { password: 'admin123', name: 'Admin User' },
  'demo@example.com': { password: 'password123', name: 'Demo User' },
}

// Configuration for testing different scenarios
export const mockConfig = {
  delay: 800, // Simulated network delay in ms
  scenario: 'default', // Current test scenario
}

// Available scenarios for testing
export const SCENARIOS = {
  DEFAULT: 'default',
  SLOW: 'slow',
  ERROR: 'error',
  NETWORK_ERROR: 'network-error',
  INVALID_EMAIL: 'invalid-email',
  INVALID_PASSWORD: 'invalid-password',
  LOCKED_ACCOUNT: 'locked-account',
}

/**
 * Simulate network delay
 */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Get delay based on current scenario
 */
const getDelay = () => {
  if (mockConfig.scenario === SCENARIOS.SLOW) {
    return 3000
  }
  return mockConfig.delay
}

/**
 * Check if email exists in database
 * (Legacy from 2-step flow, kept for potential future use)
 */
export async function checkEmail(email) {
  await delay(getDelay())

  // Handle test scenarios
  if (mockConfig.scenario === SCENARIOS.NETWORK_ERROR) {
    throw new Error('Network error. Please check your connection.')
  }

  if (mockConfig.scenario === SCENARIOS.ERROR) {
    throw new Error('Server error. Please try again later.')
  }

  const normalizedEmail = email.toLowerCase().trim()
  const userExists = normalizedEmail in MOCK_USERS

  return {
    success: true,
    exists: userExists,
    email: normalizedEmail,
  }
}

/**
 * Verify password and authenticate user
 */
export async function verifyPassword(email, password, rememberMe = false) {
  await delay(getDelay())

  // Handle test scenarios
  if (mockConfig.scenario === SCENARIOS.NETWORK_ERROR) {
    throw new Error('Network error. Please check your connection.')
  }

  if (mockConfig.scenario === SCENARIOS.ERROR) {
    throw new Error('Server error. Please try again later.')
  }

  if (mockConfig.scenario === SCENARIOS.LOCKED_ACCOUNT) {
    return {
      success: false,
      error: 'Account locked',
      message: 'Your account has been locked due to too many failed attempts. Please try again in 30 minutes.',
    }
  }

  if (mockConfig.scenario === SCENARIOS.INVALID_EMAIL) {
    return {
      success: false,
      error: 'User not found',
      message: "We couldn't find an account with that email. Check your email or create a new account.",
    }
  }

  if (mockConfig.scenario === SCENARIOS.INVALID_PASSWORD) {
    return {
      success: false,
      error: 'Invalid password',
      message: 'Wrong password. Try again or click "Forgot password?" to reset it.',
    }
  }

  const normalizedEmail = email.toLowerCase().trim()
  const user = MOCK_USERS[normalizedEmail]

  // Check if user exists
  if (!user) {
    return {
      success: false,
      error: 'User not found',
      message: "We couldn't find an account with that email. Check your email or create a new account.",
    }
  }

  // Check password
  if (user.password !== password) {
    return {
      success: false,
      error: 'Invalid password',
      message: 'Wrong password. Try again or click "Forgot password?" to reset it.',
    }
  }

  // Success!
  return {
    success: true,
    user: {
      email: normalizedEmail,
      name: user.name,
    },
    token: 'mock-jwt-token-' + Date.now(),
    rememberMe,
  }
}

/**
 * Request password reset (stub)
 */
export async function requestPasswordReset(email) {
  await delay(getDelay())

  if (mockConfig.scenario === SCENARIOS.NETWORK_ERROR) {
    throw new Error('Network error. Please check your connection.')
  }

  const normalizedEmail = email.toLowerCase().trim()

  // Always return success for security (don't reveal if email exists)
  return {
    success: true,
    message: `If an account exists for ${normalizedEmail}, you will receive a password reset email shortly.`,
  }
}

/**
 * Set mock configuration (for testing)
 */
export function setMockConfig(config) {
  Object.assign(mockConfig, config)
}

/**
 * Reset mock configuration to defaults
 */
export function resetMockConfig() {
  mockConfig.delay = 800
  mockConfig.scenario = SCENARIOS.DEFAULT
}
