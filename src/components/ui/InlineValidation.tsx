import type { ReactElement } from 'react'
import styles from '@/styles/components.module.css'

type Variant = 'error' | 'warning' | 'success'

interface InlineValidationProps {
  variant: Variant
  message: string
}

const ICONS: Record<Variant, ReactElement> = {
  error: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M8 5v4M8 11v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  warning: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 2L14.5 13.5H1.5L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8 7v3M8 11.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  success: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
}

export function InlineValidation({ variant, message }: InlineValidationProps) {
  return (
    <div
      className={`${styles.validation} ${styles[`validation--${variant}`]}`}
      role="alert"
      aria-live="polite"
    >
      <span className={styles.validationIcon}>{ICONS[variant]}</span>
      <span>{message}</span>
    </div>
  )
}
