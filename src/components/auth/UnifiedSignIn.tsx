'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }         from '@/components/ui/Input'
import { Button }        from '@/components/ui/Button'
import { Divider }       from '@/components/ui/Divider'
import { SocialButtons } from '@/components/ui/SocialButtons'

function MailIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M2 7l8 5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function UnifiedSignIn({ flow }: Props) {
  const { state, handleEmailContinue, handleSocialLogin, goToScreen } = flow
  const [email, setEmail] = useState(state.email)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleEmailContinue(email)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Welcome to the Olympics membership</h1>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input
          id="unified-email"
          type="email"
          label="Email address"
          placeholder="Enter your email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          leftIcon={<MailIcon />}
          error={state.validationErrors.email}
          autoComplete="email"
          autoFocus
          aria-required="true"
        />

        <Button
          type="submit"
          variant="primary"
          disabled={state.isLoading || !email}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Checking…' : 'Continue'}
        </Button>

        <Divider />

        <SocialButtons onSocialLogin={handleSocialLogin} isLoading={state.isLoading} />

        <div className={styles.formFooter}>
          <span>Forgotten password?</span>
          <button
            type="button"
            className={styles.formFooterLink}
            onClick={() => goToScreen('forgot-password')}
          >
            Reset password now
          </button>
        </div>
      </form>
    </>
  )
}
