'use client'

import { useEffect, KeyboardEvent } from 'react'
import { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'

import { UnifiedSignIn }          from './UnifiedSignIn'
import { EmailLogin }             from './EmailLogin'
import { Registration }           from './Registration'
import { RegistrationCompletion } from './RegistrationCompletion'
import { AccountLinking }         from './AccountLinking'
import { VerifyEmail }            from './VerifyEmail'
import { ForgotPassword }         from './ForgotPassword'
import { ResetPasswordConfirm }   from './ResetPasswordConfirm'
import { CreateNewPassword }      from './CreateNewPassword'

// ── Olympic rings SVG ─────────────────────────────────────────────────────────

function OlympicRings() {
  return (
    <svg width="104" height="48" viewBox="0 0 104 48" fill="none" aria-label="Olympic rings">
      <circle cx="11"  cy="24" r="9" stroke="#0085C7" strokeWidth="3"/>
      <circle cx="31"  cy="24" r="9" stroke="#F4C300" strokeWidth="3"/>
      <circle cx="51"  cy="24" r="9" stroke="#000000" strokeWidth="3"/>
      <circle cx="71"  cy="24" r="9" stroke="#009F6B" strokeWidth="3"/>
      <circle cx="91"  cy="24" r="9" stroke="#DF0024" strokeWidth="3"/>
    </svg>
  )
}

// ── Back arrow icon ───────────────────────────────────────────────────────────

function BackIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ── Close icon ────────────────────────────────────────────────────────────────

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}

// ── Props ─────────────────────────────────────────────────────────────────────

interface AuthTemplateProps {
  initialTheme?: 'light' | 'dark'
  returnUrl?: string
}

// ── Screens that show a back button ──────────────────────────────────────────

const BACK_DESTINATIONS: Partial<Record<string, string>> = {
  'email-login':                    'unified-sign-in',
  'registration':                   'unified-sign-in',
  'registration-completion':        'unified-sign-in',
  'account-linking-email-to-social': 'unified-sign-in',
  'account-linking-social-to-email': 'unified-sign-in',
  'verify-email':                   'unified-sign-in',
  'forgot-password':                'email-login',
  'reset-password-confirm':         'forgot-password',
  'create-new-password':            'reset-password-confirm',
}

// ── Component ─────────────────────────────────────────────────────────────────

export function AuthTemplate({ initialTheme = 'light', returnUrl }: AuthTemplateProps) {
  const flow = useAuthFlow(initialTheme)
  const { state, goToScreen } = flow
  const { currentScreen, theme } = state

  // Keyboard: Escape → go back
  useEffect(() => {
    function onKeyDown(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') {
        const dest = BACK_DESTINATIONS[currentScreen]
        if (dest) goToScreen(dest as Parameters<typeof goToScreen>[0])
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentScreen, goToScreen])

  // Theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    return () => document.documentElement.removeAttribute('data-theme')
  }, [theme])

  const backDest = BACK_DESTINATIONS[currentScreen]
  const isRegistration = currentScreen === 'registration' || currentScreen === 'registration-completion'

  function handleBack() {
    if (backDest) goToScreen(backDest as Parameters<typeof goToScreen>[0])
  }

  function handleClose() {
    if (returnUrl) window.location.href = returnUrl
    else if (typeof window !== 'undefined') window.history.back()
  }

  // ── Screen content ─────────────────────────────────────────────────────────
  function renderScreen() {
    switch (currentScreen) {
      case 'unified-sign-in':
        return <UnifiedSignIn flow={flow} />
      case 'email-login':
        return <EmailLogin flow={flow} />
      case 'registration':
        return <Registration flow={flow} />
      case 'registration-completion':
        return <RegistrationCompletion flow={flow} />
      case 'account-linking-email-to-social':
      case 'account-linking-social-to-email':
        return <AccountLinking flow={flow} />
      case 'verify-email':
        return <VerifyEmail flow={flow} />
      case 'forgot-password':
        return <ForgotPassword flow={flow} />
      case 'reset-password-confirm':
        return <ResetPasswordConfirm flow={flow} />
      case 'create-new-password':
        return <CreateNewPassword flow={flow} />
      default:
        return null
    }
  }

  return (
    <div className={styles.page}>
      {/* Background */}
      <div className={styles.background} aria-hidden="true" />
      <div className={styles.backgroundOverlay} aria-hidden="true" />

      {/* Desktop close button */}
      <button
        className={styles.closeBtn}
        onClick={handleClose}
        aria-label="Close"
      >
        <CloseIcon />
      </button>

      {/* Mobile nav */}
      <nav className={styles.mobileNav} aria-label="Authentication navigation">
        <button
          className={styles.mobileNavBtn}
          onClick={handleBack}
          aria-label="Go back"
          style={{ visibility: backDest ? 'visible' : 'hidden' }}
        >
          <BackIcon />
        </button>

        <div className={styles.mobileNavLogo}>
          <OlympicRings />
        </div>

        <button
          className={styles.mobileNavBtn}
          onClick={handleClose}
          aria-label="Close"
        >
          <CloseIcon />
        </button>
      </nav>

      {/* Card */}
      <main
        className={`${styles.cardWrapper} ${isRegistration ? styles['cardWrapper--registration'] : ''}`}
        role="main"
      >
        <div className={styles.card}>
          <div className={styles.cardInner}>
            {/* Desktop Olympic rings */}
            <div className={styles.cardLogo} aria-label="Olympic rings">
              <OlympicRings />
            </div>

            {/* Screen content with transition */}
            <div key={currentScreen} className={styles.screenEnter}>
              {renderScreen()}
            </div>
          </div>
        </div>
      </main>

      {/* A11y live region */}
      <div aria-live="polite" aria-atomic="true" className="sr-only" />
    </div>
  )
}
