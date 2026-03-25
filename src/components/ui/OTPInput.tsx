'use client'

import { useRef, KeyboardEvent, ClipboardEvent, ChangeEvent } from 'react'
import styles from '@/styles/components.module.css'

interface OTPInputProps {
  length?: number
  value: string
  onChange: (value: string) => void
  onComplete?: (value: string) => void
  error?: string
  onResend?: () => void
  isLoading?: boolean
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  onComplete,
  error,
  onResend,
  isLoading,
}: OTPInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const digits = value.split('').slice(0, length)
  while (digits.length < length) digits.push('')

  function focusNext(index: number) {
    inputRefs.current[index + 1]?.focus()
  }

  function focusPrev(index: number) {
    inputRefs.current[index - 1]?.focus()
  }

  function handleChange(index: number, e: ChangeEvent<HTMLInputElement>) {
    const char = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = char
    const joined = next.join('')
    onChange(joined)
    if (char && index < length - 1) focusNext(index)
    if (joined.length === length) onComplete?.(joined)
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      focusPrev(index)
    }
    if (e.key === 'ArrowLeft' && index > 0) focusPrev(index)
    if (e.key === 'ArrowRight' && index < length - 1) focusNext(index)
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length)
    onChange(pasted)
    if (pasted.length === length) onComplete?.(pasted)
    inputRefs.current[Math.min(pasted.length, length - 1)]?.focus()
  }

  return (
    <div className={styles.otpContainer}>
      <div className={styles.otpRow} role="group" aria-label="One-time password input">
        {digits.map((digit, i) => (
          <input
            key={i}
            ref={el => { inputRefs.current[i] = el }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={e => handleChange(i, e)}
            onKeyDown={e => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={`${styles.otpBox} ${error ? styles['otpBox--error'] : ''}`}
            aria-label={`Digit ${i + 1}`}
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
          />
        ))}
      </div>

      {onResend && (
        <p className={styles.otpResend}>
          Didn&apos;t receive the code?{' '}
          <button
            type="button"
            className={styles.otpResendLink}
            onClick={onResend}
            disabled={isLoading}
          >
            Request new code
          </button>
        </p>
      )}
    </div>
  )
}
