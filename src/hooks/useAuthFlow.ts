'use client'

import { useState, useCallback } from 'react'
import type { AuthState, AuthScreen, AuthProvider, ConsentRegion, ConsentConfig, RegistrationData } from '@/types/auth'
import { countryToRegion } from '@/lib/countryToRegion'
import { getConsentsForRegion } from '@/lib/consentConfig'
import * as Gigya from '@/lib/mockGigya'

// ── Password validation ───────────────────────────────────────────────────────

export function validatePassword(password: string): Record<string, boolean> {
  return {
    minLength:   password.length >= 8,
    uppercase:   /[A-Z]/.test(password),
    lowercase:   /[a-z]/.test(password),
    number:      /[0-9]/.test(password),
    special:     /[^A-Za-z0-9]/.test(password),
  }
}

export function isPasswordValid(password: string): boolean {
  return Object.values(validatePassword(password)).every(Boolean)
}

// ── Email validation ──────────────────────────────────────────────────────────

export function isEmailValid(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// ── Initial state ─────────────────────────────────────────────────────────────

const INITIAL_STATE: AuthState = {
  currentScreen:         'unified-sign-in',
  email:                 '',
  isEmailRecognised:     null,
  isEmailLinkedToSocial: false,
  socialProvider:        null,
  placeOfResidence:      '',
  consentRegion:         'rest-of-world',
  consents:              {},
  validationErrors:      {},
  isLoading:             false,
  theme:                 'light',
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useAuthFlow(initialTheme: 'light' | 'dark' = 'light') {
  const [state, setState] = useState<AuthState>({ ...INITIAL_STATE, theme: initialTheme })

  const update = useCallback((partial: Partial<AuthState>) => {
    setState(prev => ({ ...prev, ...partial }))
  }, [])

  // ── Navigation ─────────────────────────────────────────────────────────────

  const goToScreen = useCallback((screen: AuthScreen) => {
    update({ currentScreen: screen, validationErrors: {} })
  }, [update])

  // ── Email continue (unified sign-in) ───────────────────────────────────────

  const handleEmailContinue = useCallback(async (email: string) => {
    if (!isEmailValid(email)) {
      update({ validationErrors: { email: 'Please enter a valid email address.' } })
      return
    }
    update({ isLoading: true, email, validationErrors: {} })

    const result = await Gigya.isAvailableLoginID(email)

    if (result.isLinkedToSocial) {
      update({
        isLoading: false,
        isEmailLinkedToSocial: true,
        socialProvider: result.linkedProvider,
        currentScreen: 'account-linking-email-to-social',
      })
    } else if (!result.isAvailable) {
      update({ isLoading: false, isEmailRecognised: true, currentScreen: 'email-login' })
    } else {
      update({ isLoading: false, isEmailRecognised: false, currentScreen: 'registration' })
    }
  }, [update])

  // ── Social login ───────────────────────────────────────────────────────────

  const handleSocialLogin = useCallback(async (provider: AuthProvider) => {
    update({ isLoading: true, socialProvider: provider, validationErrors: {} })

    const result = await Gigya.socialLogin(provider)

    if (result.status === 'recognised') {
      update({ isLoading: false })
      window.location.href = '/my-olympics'
    } else if (result.status === 'linked-to-email') {
      update({
        isLoading: false,
        email: result.email ?? '',
        currentScreen: 'account-linking-social-to-email',
      })
    } else {
      update({
        isLoading: false,
        email: result.email ?? '',
        currentScreen: 'registration-completion',
      })
    }
  }, [update])

  // ── Email login ────────────────────────────────────────────────────────────

  const handleEmailLogin = useCallback(async (password: string) => {
    update({ isLoading: true, validationErrors: {} })

    const result = await Gigya.login(state.email, password)

    if (result.success) {
      update({ isLoading: false })
      window.location.href = '/my-olympics'
    } else {
      update({ isLoading: false, validationErrors: { password: result.error ?? 'Incorrect password.' } })
    }
  }, [update, state.email])

  // ── Register ───────────────────────────────────────────────────────────────

  const handleRegister = useCallback(async (data: RegistrationData) => {
    update({ isLoading: true, validationErrors: {} })

    const result = await Gigya.register(data.email, data.password, { placeOfResidence: data.placeOfResidence }, data.consents)
    const region = countryToRegion(data.placeOfResidence)

    if (result.success) {
      update({ isLoading: false, consentRegion: region, currentScreen: 'verify-email' })
    } else {
      update({ isLoading: false, validationErrors: { form: 'Registration failed. Please try again.' } })
    }
  }, [update])

  // ── Verify email OTP ───────────────────────────────────────────────────────

  const handleVerifyCode = useCallback(async (code: string) => {
    update({ isLoading: true, validationErrors: {} })

    const result = await Gigya.verifyEmail(code)

    if (result.success) {
      update({ isLoading: false })
      window.location.href = '/my-olympics'
    } else {
      update({ isLoading: false, validationErrors: { otp: result.error ?? 'Invalid code.' } })
    }
  }, [update])

  // ── Resend code ────────────────────────────────────────────────────────────

  const handleResendCode = useCallback(async () => {
    update({ isLoading: true })
    await Gigya.resetPassword(state.email)
    update({ isLoading: false })
  }, [update, state.email])

  // ── Forgot password ────────────────────────────────────────────────────────

  const handleForgotPassword = useCallback(async (email: string) => {
    if (!isEmailValid(email)) {
      update({ validationErrors: { email: 'Please enter a valid email address.' } })
      return
    }
    update({ isLoading: true, email, validationErrors: {} })
    await Gigya.resetPassword(email)
    update({ isLoading: false, currentScreen: 'reset-password-confirm' })
  }, [update])

  // ── Verify reset code (→ create-new-password) ─────────────────────────────

  const handleVerifyResetCode = useCallback(async (code: string) => {
    update({ isLoading: true, validationErrors: {} })
    await new Promise(r => setTimeout(r, 700))
    if (code.length === 6) {
      update({ isLoading: false, currentScreen: 'create-new-password' })
    } else {
      update({ isLoading: false, validationErrors: { code: 'Invalid code. Please try again.' } })
    }
  }, [update])

  // ── Create new password ────────────────────────────────────────────────────

  const handleResetPassword = useCallback(async (password: string, confirmPassword: string) => {
    const errors: Record<string, string> = {}
    if (!isPasswordValid(password)) errors.password = 'Password does not meet requirements.'
    if (password !== confirmPassword)  errors.confirmPassword = 'Passwords do not match.'
    if (Object.keys(errors).length > 0) { update({ validationErrors: errors }); return }

    update({ isLoading: true, validationErrors: {} })
    await new Promise(r => setTimeout(r, 800))
    update({ isLoading: false, currentScreen: 'email-login' })
  }, [update])

  // ── Place of residence ─────────────────────────────────────────────────────

  const setPlaceOfResidence = useCallback((country: string) => {
    const region = countryToRegion(country)
    update({ placeOfResidence: country, consentRegion: region })
  }, [update])

  // ── Consents ───────────────────────────────────────────────────────────────

  const setConsent = useCallback((key: string, value: boolean) => {
    setState(prev => ({ ...prev, consents: { ...prev.consents, [key]: value } }))
  }, [])

  const getConsentsForRegionFn = useCallback((region: ConsentRegion): ConsentConfig[] => {
    return getConsentsForRegion(region)
  }, [])

  return {
    state,
    goToScreen,
    handleEmailContinue,
    handleSocialLogin,
    handleEmailLogin,
    handleRegister,
    handleVerifyCode,
    handleResendCode,
    handleForgotPassword,
    handleVerifyResetCode,
    handleResetPassword,
    setPlaceOfResidence,
    setConsent,
    getConsentsForRegion: getConsentsForRegionFn,
  }
}
