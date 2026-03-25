'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import { isPasswordValid } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }           from '@/components/ui/Input'
import { Button }          from '@/components/ui/Button'
import { PasswordStrength } from '@/components/ui/PasswordStrength'
import { InlineValidation } from '@/components/ui/InlineValidation'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function CreateNewPassword({ flow }: Props) {
  const { state, handleResetPassword } = flow
  const [password, setPassword]   = useState('')
  const [confirm, setConfirm]     = useState('')
  const [success, setSuccess]     = useState(false)

  const canSubmit = isPasswordValid(password) && password === confirm

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleResetPassword(password, confirm)
    setSuccess(true)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Create a New Password</h1>
      <p className={styles.screenSubtitle}>
        Enter a new password for your account.
      </p>

      {success && (
        <InlineValidation variant="success" message="Password updated successfully. Redirecting to login…" />
      )}

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div>
          <Input
            id="np-password"
            type="password"
            label="New password"
            placeholder="Create a new password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            error={state.validationErrors.password}
            autoComplete="new-password"
            autoFocus
          />
          {password && <PasswordStrength password={password} />}
        </div>

        <Input
          id="np-confirm"
          type="password"
          label="Confirm password"
          placeholder="Confirm your new password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          error={confirm && password !== confirm ? 'Passwords do not match.' : state.validationErrors.confirmPassword}
          autoComplete="new-password"
        />

        <Button
          type="submit"
          disabled={state.isLoading || !canSubmit}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Updating…' : 'Update Password'}
        </Button>
      </form>
    </>
  )
}
