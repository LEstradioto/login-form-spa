import { useId, useRef, useEffect } from 'react'
import { useLogin } from '../../hooks/useLogin'
import styles from './LoginForm.module.css'

/* ==========================================================================
   Sub-components (inline as per PRD)
   ========================================================================== */

/**
 * SVG Icon wrapper
 */
function Icon({ name, size = 20, className = '' }) {
  const icons = {
    email: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    lock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    eye: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    eyeOff: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    alertCircle: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </svg>
    ),
    shield: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    clock: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    checkCircle: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    arrowRight: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    ),
    arrowLeft: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
    ),
  }

  return <span className={`${styles.icon} ${className}`}>{icons[name]}</span>
}

/**
 * Social login icons (branded)
 */
function SocialIcon({ provider }) {
  const icons = {
    google: (
      <svg width="20" height="20" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
    ),
    apple: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    ),
    github: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  }

  return icons[provider]
}

/**
 * Social login buttons group
 */
function SocialLogins() {
  const providers = [
    { id: 'google', label: 'Continue with Google' },
    { id: 'apple', label: 'Continue with Apple' },
    { id: 'github', label: 'Continue with GitHub' },
  ]

  return (
    <div className={styles.socialLogins}>
      {providers.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={styles.socialBtn}
          aria-label={label}
        >
          <SocialIcon provider={id} />
        </button>
      ))}
    </div>
  )
}

/**
 * Divider with text
 */
function Divider({ text }) {
  return (
    <div className={styles.divider}>
      <span className={styles.dividerLine} />
      <span className={styles.dividerText}>{text}</span>
      <span className={styles.dividerLine} />
    </div>
  )
}

/**
 * Trust badge (security indicator)
 */
function TrustBadge() {
  return (
    <div className={styles.trustBadge}>
      <Icon name="shield" size={16} />
      <span>256-bit encryption</span>
    </div>
  )
}

/**
 * Logo component - clickable to go back to sign in
 */
function Logo({ onClick }) {
  return (
    <button type="button" className={styles.logo} onClick={onClick} aria-label="Go to sign in">
      <div className={styles.logoIcon}>
        <Icon name="clock" size={28} />
      </div>
      <span className={styles.logoText}>Acme</span>
    </button>
  )
}

/**
 * Legal links footer
 */
function LegalLinks() {
  return (
    <nav className={styles.legalLinks} aria-label="Legal">
      <a href="#terms">Terms</a>
      <span className={styles.legalDot}>·</span>
      <a href="#privacy">Privacy</a>
      <span className={styles.legalDot}>·</span>
      <a href="#help">Help</a>
    </nav>
  )
}

/**
 * Loading spinner
 */
function Spinner({ size = 20 }) {
  return (
    <svg
      className={styles.spinner}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className={styles.spinnerTrack}
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className={styles.spinnerHead}
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Error message component
 */
function ErrorMessage({ message, id }) {
  if (!message) return null

  return (
    <div
      id={id}
      className={styles.error}
      role="alert"
      aria-live="assertive"
    >
      <Icon name="alertCircle" size={18} />
      <span>{message}</span>
    </div>
  )
}

/**
 * Caps Lock warning
 */
function CapsLockWarning({ show }) {
  if (!show) return null

  return (
    <div className={styles.capsWarning} aria-live="polite">
      Caps Lock is on
    </div>
  )
}

/**
 * Password requirements checklist (always visible for create account)
 */
function PasswordRequirements({ password }) {
  const requirements = [
    { id: 'length', label: 'At least 6 characters', met: password.length >= 6 },
    { id: 'lengthBonus', label: '10+ characters (recommended)', met: password.length >= 10 },
    { id: 'uppercase', label: 'One uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
    { id: 'number', label: 'One number (0-9)', met: /[0-9]/.test(password) },
    { id: 'special', label: 'One special character (!@#$...)', met: /[^A-Za-z0-9]/.test(password) },
  ]

  return (
    <div className={styles.passwordRequirements} role="list" aria-label="Password requirements">
      {requirements.map(({ id, label, met }) => (
        <div
          key={id}
          className={`${styles.requirement} ${met ? styles.requirementMet : ''}`}
          role="listitem"
        >
          <span className={styles.requirementIcon}>
            {met ? <Icon name="check" size={12} /> : <span className={styles.requirementDot} />}
          </span>
          <span className={styles.requirementLabel}>{label}</span>
        </div>
      ))}
    </div>
  )
}

/* ==========================================================================
   Main LoginForm Component
   ========================================================================== */

export function LoginForm() {
  const {
    step,
    email,
    password,
    confirmPassword,
    rememberMe,
    showPassword,
    isLoading,
    error,
    user,
    capsLockOn,
    setEmail,
    setPassword,
    setConfirmPassword,
    setRememberMe,
    setCapsLock,
    goToLogin,
    goToCreateAccount,
    submitLogin,
    submitCreateAccount,
    reset,
    togglePassword,
    STEPS,
  } = useLogin()

  // Generate unique IDs for accessibility
  const emailId = useId()
  const passwordId = useId()
  const confirmPasswordId = useId()
  const errorId = useId()
  const emailInputRef = useRef(null)

  // Focus email input on mount and step change
  useEffect(() => {
    if ((step === STEPS.LOGIN || step === STEPS.CREATE_ACCOUNT) && emailInputRef.current) {
      emailInputRef.current.focus()
    }
  }, [step, STEPS.LOGIN, STEPS.CREATE_ACCOUNT])

  // Handle key press for caps lock detection
  const handleKeyDown = (e) => {
    if (e.getModifierState) {
      setCapsLock(e.getModifierState('CapsLock'))
    }
  }

  // Render success state
  if (step === STEPS.SUCCESS) {
    return (
      <main className={styles.container}>
        <div className={styles.background}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
        </div>

        <div className={styles.card} aria-live="polite">
          <header className={styles.header}>
            <Logo onClick={goToLogin} />
          </header>

          <div className={styles.successContent}>
            <div className={styles.successIcon}>
              <Icon name="checkCircle" size={48} />
            </div>
            <h1 className={styles.successTitle}>Welcome!</h1>
            <p className={styles.successText}>
              Signed in as <strong>{user?.name || 'User'}</strong>
            </p>
            <p className={styles.successEmail}>{user?.email}</p>
          </div>

          <button
            type="button"
            className={styles.btnSecondary}
            onClick={reset}
          >
            Sign out
          </button>

          <footer className={styles.footer}>
            <LegalLinks />
          </footer>
        </div>
      </main>
    )
  }

  // Render create account form
  if (step === STEPS.CREATE_ACCOUNT) {
    return (
      <main className={styles.container}>
        <div className={styles.background}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
        </div>

        <div className={styles.card}>
          <header className={styles.header}>
            <Logo onClick={goToLogin} />
            <h1 className={styles.title}>Create account</h1>
            <p className={styles.subtitle}>Join Acme today</p>
          </header>

          <form className={styles.form} onSubmit={(e) => { e.preventDefault(); submitCreateAccount(); }} noValidate>
            {/* Error message */}
            <ErrorMessage message={error} id={errorId} />

            {/* Email field */}
            <div className={styles.field}>
              <label htmlFor={emailId} className="sr-only">
                Email address
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>
                  <Icon name="email" size={20} />
                </span>
                <input
                  ref={emailInputRef}
                  id={emailId}
                  type="email"
                  className={styles.input}
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? errorId : undefined}
                  autoComplete="email"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck="false"
                />
              </div>
            </div>

            {/* Password field */}
            <div className={styles.field}>
              <label htmlFor={passwordId} className="sr-only">
                Password
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>
                  <Icon name="lock" size={20} />
                </span>
                <input
                  id={passwordId}
                  type={showPassword ? 'text' : 'password'}
                  className={styles.input}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? errorId : undefined}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={togglePassword}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                >
                  <Icon name={showPassword ? 'eyeOff' : 'eye'} size={20} />
                </button>
              </div>
              <CapsLockWarning show={capsLockOn} />
              {/* Password requirements always visible for create account */}
              <PasswordRequirements password={password} />
            </div>

            {/* Confirm Password field */}
            <div className={styles.field}>
              <label htmlFor={confirmPasswordId} className="sr-only">
                Confirm password
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>
                  <Icon name="lock" size={20} />
                </span>
                <input
                  id={confirmPasswordId}
                  type={showPassword ? 'text' : 'password'}
                  className={styles.input}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-invalid={error ? 'true' : 'false'}
                  autoComplete="new-password"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className={styles.actions}>
              <button type="button" className={styles.btnSecondary} onClick={goToLogin}>
                <Icon name="arrowLeft" size={18} />
                Back
              </button>
              <button
                type="submit"
                className={styles.btnPrimary}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Spinner size={20} />
                ) : (
                  <>
                    Create account
                    <Icon name="arrowRight" size={18} />
                  </>
                )}
              </button>
            </div>
          </form>

          <Divider text="or continue with" />

          <SocialLogins />

          <TrustBadge />

          <footer className={styles.footer}>
            <LegalLinks />
          </footer>
        </div>
      </main>
    )
  }

  // Render login form (default)
  return (
    <main className={styles.container}>
      <div className={styles.background}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
      </div>

      <div className={styles.card}>
        <header className={styles.header}>
          <Logo onClick={goToLogin} />
          <h1 className={styles.title}>Sign in</h1>
          <p className={styles.subtitle}>to continue to Acme</p>
        </header>

        <form className={styles.form} onSubmit={(e) => { e.preventDefault(); submitLogin(); }} noValidate>
          {/* Error message */}
          <ErrorMessage message={error} id={errorId} />

          {/* Email field */}
          <div className={styles.field}>
            <label htmlFor={emailId} className="sr-only">
              Email address
            </label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}>
                <Icon name="email" size={20} />
              </span>
              <input
                ref={emailInputRef}
                id={emailId}
                type="email"
                className={styles.input}
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? errorId : undefined}
                autoComplete="email"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck="false"
              />
            </div>
          </div>

          {/* Password field */}
          <div className={styles.field}>
            <label htmlFor={passwordId} className="sr-only">
              Password
            </label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}>
                <Icon name="lock" size={20} />
              </span>
              <input
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                className={styles.input}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-invalid={error ? 'true' : 'false'}
                aria-describedby={error ? errorId : undefined}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={togglePassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                <Icon name={showPassword ? 'eyeOff' : 'eye'} size={20} />
              </button>
            </div>
            <CapsLockWarning show={capsLockOn} />
          </div>

          {/* Remember me & forgot password */}
          <div className={styles.options}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className={styles.checkmark}>
                {rememberMe && <Icon name="check" size={12} />}
              </span>
              <span className={styles.checkboxLabel}>Remember me</span>
            </label>
            <a href="#forgot" className={styles.forgotLink}>
              Forgot password?
            </a>
          </div>

          {/* Action buttons */}
          <div className={styles.actions}>
            <button type="button" className={styles.btnSecondary} onClick={goToCreateAccount}>
              Create account
            </button>
            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={isLoading}
            >
              {isLoading ? (
                <Spinner size={20} />
              ) : (
                <>
                  Sign in
                  <Icon name="arrowRight" size={18} />
                </>
              )}
            </button>
          </div>
        </form>

        <Divider text="or continue with" />

        <SocialLogins />

        <TrustBadge />

        <footer className={styles.footer}>
          <LegalLinks />
        </footer>
      </div>
    </main>
  )
}

export default LoginForm
