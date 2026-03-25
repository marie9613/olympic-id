'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }         from '@/components/ui/Input'
import { Button }        from '@/components/ui/Button'
import { SocialButtons } from '@/components/ui/SocialButtons'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function AccountLinking({ flow }: Props) {
  const { state, handleEmailLogin, handleSocialLogin, goToScreen } = flow
  const isEmailToSocial = state.currentScreen === 'account-linking-email-to-social'

  const [email, setEmail]       = useState(state.email)
  const [password, setPassword] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleEmailLogin(password)
  }

  // ── EMAIL-TO-SOCIAL variant ───────────────────────────────────────────────
  if (isEmailToSocial) {
    return (
      <>
        <h1 className={styles.screenTitle}>You are already registered</h1>
        <p className={styles.screenSubtitle}>
          You have previously logged in with a different account. To connect with your existing account,
          click below to re-authenticate via {state.socialProvider ?? 'social'}.
        </p>

        <div className={styles.form}>
          {state.socialProvider && (
            <SocialButtons onSocialLogin={handleSocialLogin} isLoading={state.isLoading} />
          )}

          <div className={styles.formFooter}>
            <button type="button" className={styles.formFooterLink} onClick={() => goToScreen('registration')}>
              Create a new account instead
            </button>
          </div>
        </div>
      </>
    )
  }

  // ── SOCIAL-TO-EMAIL variant ───────────────────────────────────────────────
  return (
    <>
      <h1 className={styles.screenTitle}>You are already registered</h1>
      <p className={styles.screenSubtitle}>
        This is the first time you have logged in with a social network.
        To connect with your existing account, please enter your password:
      </p>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input
          id="link-email"
          type="email"
          label="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          autoComplete="email"
        />

        <div>
          <Input
            id="link-password"
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            error={state.validationErrors.password}
            autoComplete="current-password"
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button type="button" className={styles.formFooterLink} onClick={() => goToScreen('forgot-password')}>
              Forgot your password?
            </button>
          </div>
        </div>

        <Button type="submit" disabled={state.isLoading || !password} aria-busy={state.isLoading}>
          {state.isLoading ? 'Linking…' : 'Link Account'}
        </Button>
      </form>
    </>
  )
}
