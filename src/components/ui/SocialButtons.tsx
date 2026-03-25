import type { ReactElement } from 'react'
import type { AuthProvider } from '@/types/auth'
import styles from '@/styles/components.module.css'

// ── Brand SVG icons ───────────────────────────────────────────────────────────

function GoogleIcon() {
  return (
    <svg className={styles.socialIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M19.6 10.23c0-.68-.06-1.36-.18-2H10v3.79h5.38a4.6 4.6 0 01-2 3.02v2.5h3.24c1.9-1.75 3-4.33 3-7.31z" fill="#4285F4"/>
      <path d="M10 20c2.7 0 4.97-.9 6.62-2.43l-3.24-2.51c-.9.6-2.05.96-3.38.96-2.6 0-4.8-1.75-5.59-4.12H1.06v2.6A10 10 0 0010 20z" fill="#34A853"/>
      <path d="M4.41 11.9A6.06 6.06 0 014.1 10c0-.66.11-1.3.31-1.9V5.5H1.06A10 10 0 000 10c0 1.61.39 3.14 1.06 4.5l3.35-2.6z" fill="#FBBC05"/>
      <path d="M10 3.96c1.47 0 2.79.5 3.83 1.5l2.87-2.87C14.96.99 12.7 0 10 0A10 10 0 001.06 5.5l3.35 2.6C5.2 5.72 7.4 3.96 10 3.96z" fill="#EA4335"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg className={styles.socialIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect width="20" height="20" rx="4" fill="#1877F2"/>
      <path d="M13.5 10h-2.2v7H8.7v-7H7V7.8h1.7V6.5c0-1.4.67-3.5 3.5-3.5H14v2.2h-1.3c-.3 0-.7.15-.7.8v1.8H14L13.5 10z" fill="white"/>
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg className={styles.socialIcon} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M14.1 10.5c0-2.14 1.75-3.17 1.83-3.22-1-1.46-2.56-1.66-3.11-1.68-1.33-.13-2.6.78-3.27.78-.67 0-1.7-.76-2.8-.74C5.2 5.67 3.74 6.6 2.93 8.04c-1.62 2.82-.42 7 1.16 9.3.77 1.12 1.69 2.38 2.9 2.34 1.16-.05 1.6-.75 3-.75 1.4 0 1.8.75 3.02.73 1.26-.02 2.05-1.14 2.82-2.27.9-1.3 1.26-2.57 1.28-2.63-.03-.01-2.45-.94-2.47-3.77zM12 4.76C12.65 3.97 13.1 2.9 12.97 1.82c-.95.04-2.1.63-2.78 1.42-.6.7-1.14 1.8-1 2.86 1.06.08 2.15-.54 2.8-1.34z" fill="#000"/>
    </svg>
  )
}

// ── Component ─────────────────────────────────────────────────────────────────

interface SocialButtonsProps {
  onSocialLogin: (provider: AuthProvider) => void
  isLoading?: boolean
}

const PROVIDERS: { id: AuthProvider; Icon: () => ReactElement; label: string }[] = [
  { id: 'google',   Icon: GoogleIcon,   label: 'Continue with Google'   },
  { id: 'facebook', Icon: FacebookIcon, label: 'Continue with Facebook' },
  { id: 'apple',    Icon: AppleIcon,    label: 'Continue with Apple'    },
]

export function SocialButtons({ onSocialLogin, isLoading }: SocialButtonsProps) {
  return (
    <div className={styles.socialRow}>
      {PROVIDERS.map(({ id, Icon, label }) => (
        <button
          key={id}
          type="button"
          className={styles.socialBtn}
          onClick={() => onSocialLogin(id)}
          disabled={isLoading}
          aria-label={label}
          title={label}
        >
          <Icon />
        </button>
      ))}
    </div>
  )
}
