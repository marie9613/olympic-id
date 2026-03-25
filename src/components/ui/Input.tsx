import { InputHTMLAttributes, ReactNode } from 'react'
import styles from '@/styles/components.module.css'
import { InlineValidation } from './InlineValidation'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  warning?: string
  success?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  onClear?: () => void
}

export function Input({
  label,
  error,
  warning,
  success,
  leftIcon,
  rightIcon,
  onClear,
  id,
  ...props
}: InputProps) {
  const state = error ? 'error' : warning ? 'warning' : 'default'
  const fieldCls = [
    styles.inputField,
    state !== 'default' ? styles[`inputField--${state}`] : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={styles.inputWrapper}>
      {label && (
        <label htmlFor={id} className={styles.inputLabel}>
          {label}
        </label>
      )}
      <div className={fieldCls}>
        {leftIcon && <span className={styles.inputIcon}>{leftIcon}</span>}
        <input id={id} className={styles.inputElement} {...props} />
        {onClear && (
          <button type="button" className={styles.inputClear} onClick={onClear} aria-label="Clear input">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 2L12 12M12 2L2 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </button>
        )}
        {rightIcon && !onClear && <span className={styles.inputIcon}>{rightIcon}</span>}
      </div>
      {success  && <InlineValidation variant="success"  message={success} />}
      {error    && <InlineValidation variant="error"    message={error} />}
      {warning  && <InlineValidation variant="warning"  message={warning} />}
    </div>
  )
}
