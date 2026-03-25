'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }  from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M1 10s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ) : (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 3l14 14M8.5 8.6A2.5 2.5 0 0012.4 12M6 5.3C3.7 6.7 2 9 2 9s3 6 8 6a7.9 7.9 0 003.8-.98M11 4.1C11.3 4 11.6 4 12 4c5 0 8 6 8 6s-.7 1.4-2 2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function EmailLogin({ flow }: Props) {
  const { state, handleEmailLogin, goToScreen } = flow
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [email, setEmail] = useState(state.email)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleEmailLogin(password)
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Log in to your Olympic ID</h1>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input
          id="login-email"
          type="email"
          label="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          success="Email address recognised"
          autoComplete="email"
        />

        <div>
          <Input
            id="login-password"
            type={showPw ? 'text' : 'password'}
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', color: 'inherit' }}
              >
                <EyeIcon open={showPw} />
              </button>
            }
            error={state.validationErrors.password}
            autoComplete="current-password"
            autoFocus
          />
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
            <button
              type="button"
              className={styles.formFooterLink}
              onClick={() => goToScreen('forgot-password')}
            >
              Forgot your password?
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={state.isLoading || !password}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Signing in…' : 'Sign In'}
        </Button>
      </form>
    </>
  )
}
