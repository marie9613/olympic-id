'use client'

import { useState } from 'react'
import type { useAuthFlow } from '@/hooks/useAuthFlow'
import styles from '@/styles/auth.module.css'
import { Input }    from '@/components/ui/Input'
import { Button }   from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { COUNTRIES } from '@/lib/countries'

interface Props {
  flow: ReturnType<typeof useAuthFlow>
}

export function RegistrationCompletion({ flow }: Props) {
  const { state, handleRegister, setPlaceOfResidence, setConsent, getConsentsForRegion, goToScreen } = flow

  const [email, setEmail]     = useState(state.email)
  const [country, setCountry] = useState(state.placeOfResidence)

  const consents = getConsentsForRegion(state.consentRegion)
  const requiredMet = consents.filter(c => c.required).every(c => state.consents[c.key])
  const canSubmit = email && country && requiredMet

  function handleCountryChange(c: string) {
    setCountry(c)
    setPlaceOfResidence(c)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    await handleRegister({ email, password: '', placeOfResidence: country, consents: state.consents })
  }

  return (
    <>
      <h1 className={styles.screenTitle}>Complete your Registration</h1>

      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <Input
          id="rc-email"
          type="email"
          label="Email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          onClear={() => setEmail('')}
          autoComplete="email"
        />

        <div>
          <label htmlFor="rc-country" style={{ display: 'block', fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 4 }}>
            Country of residence
          </label>
          <select
            id="rc-country"
            value={country}
            onChange={e => handleCountryChange(e.target.value)}
            style={{
              width: '100%', height: 48, border: '1px solid var(--color-input-outline)',
              borderRadius: 'var(--radius-m)', padding: '0 12px', background: 'var(--color-input-default)',
              fontFamily: 'inherit', fontSize: 16, color: 'var(--color-text-primary)', outline: 'none',
            }}
          >
            <option value="">Select your country</option>
            {COUNTRIES.map(c => <option key={c.code} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        {country && (
          <div className={styles.form}>
            {consents.map(consent => (
              <Checkbox
                key={consent.key}
                id={`rc-consent-${consent.key}`}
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
        )}

        <Button type="submit" disabled={state.isLoading || !canSubmit} aria-busy={state.isLoading}>
          {state.isLoading ? 'Completing…' : 'Complete Registration'}
        </Button>

        <div className={styles.formFooter}>
          <span>Not you?</span>
          <button type="button" className={styles.formFooterLink} onClick={() => goToScreen('unified-sign-in')}>
            Create a new account
          </button>
        </div>
      </form>
    </>
  )
}
