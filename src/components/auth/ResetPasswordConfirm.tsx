'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { OTPInput }         from '@/components/ui/OTPInput'
import { Button }           from '@/components/ui/Button'
import { InlineValidation } from '@/components/ui/InlineValidation'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function ResetPasswordConfirm({ flow }: Props) {
  const { state, handleVerifyResetCode, handleResendCode, goToScreen } = flow
  const [code, setCode] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleVerifyResetCode(code)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Reset your password</h1>
      <p className={styles.screenSubtitle}>
        We&apos;ve sent a 6-digit reset code to <strong>{state.email}</strong>.
        Enter the code below to continue.
      </p>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        {state.validationErrors.code && (
          <InlineValidation variant="error" message={state.validationErrors.code} />
        )}

        <OTPInput
          value={code}
          onChange={setCode}
          onComplete={handleVerifyResetCode}
          error={state.validationErrors.code}
          onResend={handleResendCode}
          isLoading={state.isLoading}
        />

        <Button
          type="submit"
          disabled={state.isLoading || code.length < 6}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Verifying…' : 'Continue'}
        </Button>

        <div className={styles.formFooter}>
          <button type="button" className={styles.formFooterLink} onClick={() => goToScreen('email-login')}>
            Back to Login
          </button>
        </div>
      </form>
    </>
  )
}
