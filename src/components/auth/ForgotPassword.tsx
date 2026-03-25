'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }  from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function ForgotPassword({ flow }: Props) {
  const { state, handleForgotPassword, goToScreen } = flow
  const [email, setEmail] = useState(state.email)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleForgotPassword(email)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Forgot Password</h1>
      <p className={styles.screenSubtitle}>
        Please enter your email address and we&apos;ll send you a reset code.
      </p>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input
          id="fp-email"
          type="email"
          label="Email address"
          placeholder="Enter your email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          error={state.validationErrors.email}
          autoComplete="email"
          autoFocus
        />

        <Button type="submit" disabled={state.isLoading || !email} aria-busy={state.isLoading}>
          {state.isLoading ? 'Sending code…' : 'Send Code'}
        </Button>

        <div className={styles.formFooter}>
          <span>Remember your password?</span>
          <button type="button" className={styles.formFooterLink} onClick={() => goToScreen('email-login')}>
            Back to Login
          </button>
        </div>
      </form>
    </>
  )
}
