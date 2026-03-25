'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { OTPInput }          from '@/components/ui/OTPInput'
import { Button }            from '@/components/ui/Button'
import { InlineValidation }  from '@/components/ui/InlineValidation'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function VerifyEmail({ flow }: Props) {
  const { state, handleVerifyCode, handleResendCode } = flow
  const [code, setCode] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleVerifyCode(code)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Verify your Email</h1>
      <p className={styles.screenSubtitle}>
        We&apos;ve sent a 6-digit code to <strong>{state.email}</strong>. Please enter it below.
      </p>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        {state.validationErrors.otp && (
          <InlineValidation variant="error" message={state.validationErrors.otp} />
        )}

        <OTPInput
          value={code}
          onChange={setCode}
          onComplete={handleVerifyCode}
          error={state.validationErrors.otp}
          onResend={handleResendCode}
          isLoading={state.isLoading}
        />

        <Button
          type="submit"
          disabled={state.isLoading || code.length < 6}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Verifying…' : 'Verify'}
        </Button>
      </form>
    </>
  )
}
