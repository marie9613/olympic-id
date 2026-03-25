'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import { isPasswordValid } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }           from '@/components/ui/Input'
import { Button }          from '@/components/ui/Button'
import { Checkbox }        from '@/components/ui/Checkbox'
import { PasswordStrength } from '@/components/ui/PasswordStrength'
import { COUNTRIES }       from '@/lib/countries'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function Registration({ flow }: Props) {
  const { state, handleRegister, setPlaceOfResidence, setConsent, getConsentsForRegion } = flow

  // Step 1 fields
  const [email, setEmail] = useState(state.email)
  const [country, setCountry] = useState(state.placeOfResidence)

  // Step 2 fields
  const [password, setPassword] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showPw, setShowPw] = useState(false)

  // Step progression
  const [step, setStep] = useState<1 | 2>(1)

  const consents = getConsentsForRegion(state.consentRegion)
  const requiredConsents = consents.filter(c => c.required)
  const allRequiredChecked = requiredConsents.every(c => state.consents[c.key])
  const step1Valid = email && country && allRequiredChecked
  const step2Valid = isPasswordValid(password) && password === confirmPw

  function handleCountryChange(c: string) {
    setCountry(c)
    setPlaceOfResidence(c)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (step === 1) { setStep(2); return }
    await handleRegister({ email, password, placeOfResidence: country, consents: state.consents })
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Create your Olympic Membership</h1>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        {/* ── Step 1 ── */}
        <Input
          id="reg-email"
          type="email"
          label="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          warning={state.isEmailRecognised === false ? 'Email address was not recognised — please create a new account.' : undefined}
          autoComplete="email"
        />

        <div>
          <label htmlFor="reg-country" style={{ display: 'block', fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 4 }}>
            Country of residence
          </label>
          <select
            id="reg-country"
            value={country}
            onChange={e => handleCountryChange(e.target.value)}
            style={{
              width: '100%', height: 48, border: '1px solid var(--color-input-outline)',
              borderRadius: 'var(--radius-m)', padding: '0 12px', background: 'var(--color-input-default)',
              fontFamily: 'inherit', fontSize: 16, color: 'var(--color-text-primary)', outline: 'none',
            }}
            aria-required="true"
          >
            <option value="">Select your country</option>
            {COUNTRIES.map(c => <option key={c.code} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        {country && (
          <div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8 }}>
              Privacy &amp; consents
            </div>
            <div className={styles.form}>
              {consents.map(consent => (
                <Checkbox
                  key={consent.key}
                  id={`consent-${consent.key}`}
                  label={consent.label}
                  checked={!!state.consents[consent.key]}
                  onChange={v => setConsent(consent.key, v)}
                  hasLink={consent.hasLink}
                  linkText={consent.linkText}
                  linkHref={consent.linkHref}
                  required={consent.required}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Step 2 — progressive disclosure ── */}
        {step === 2 && (
          <div className={styles.stepReveal}>
            <div className={styles.form}>
              <Input
                id="reg-password"
                type={showPw ? 'text' : 'password'}
                label="Create a password"
                placeholder="Create a password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="new-password"
                autoFocus
              />
              {password && <PasswordStrength password={password} />}
              <Input
                id="reg-confirm"
                type={showPw ? 'text' : 'password'}
                label="Confirm password"
                placeholder="Confirm your password"
                value={confirmPw}
                onChange={e => setConfirmPw(e.target.value)}
                error={confirmPw && password !== confirmPw ? 'Passwords do not match.' : undefined}
                autoComplete="new-password"
              />
            </div>
          </div>
        )}

        <Button
          type="submit"
          disabled={state.isLoading || (step === 1 ? !step1Valid : !step2Valid)}
          aria-busy={state.isLoading}
        >
          {state.isLoading ? 'Creating account…' : 'Create an account'}
        </Button>
      </form>
    </>
  )
}
