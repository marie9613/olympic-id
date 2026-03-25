// Mock Gigya service — simulates the Gigya CDK API surface
// Replace each method with the real Gigya SDK call in production.

import type { AuthProvider } from '@/types/auth'

const KNOWN_EMAILS     = ['test@olympics.com', 'athlete@olympics.com']
const SOCIAL_LINKED    = new Map([['social@olympics.com', 'google' as AuthProvider]])
const VALID_OTP        = '123456'
const MOCK_SCENARIO    = process.env.NEXT_PUBLIC_MOCK_SCENARIO ?? 'email-not-recognised'

function delay(ms: number) {
  return new Promise<void>(resolve => setTimeout(resolve, ms))
}

// ── accounts.isAvailableLoginID ───────────────────────────────────────────────
export async function isAvailableLoginID(email: string): Promise<{
  isAvailable: boolean
  isLinkedToSocial: boolean
  linkedProvider: AuthProvider | null
}> {
  await delay(800)

  if (MOCK_SCENARIO === 'email-linked-to-social' || SOCIAL_LINKED.has(email)) {
    return { isAvailable: false, isLinkedToSocial: true, linkedProvider: SOCIAL_LINKED.get(email) ?? 'google' }
  }
  if (MOCK_SCENARIO === 'email-recognised' || KNOWN_EMAILS.includes(email)) {
    return { isAvailable: false, isLinkedToSocial: false, linkedProvider: null }
  }
  return { isAvailable: true, isLinkedToSocial: false, linkedProvider: null }
}

// ── accounts.login ────────────────────────────────────────────────────────────
export async function login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  await delay(900)
  // Accept any password ≥ 8 chars with at least one digit and one uppercase letter
  const valid = /[A-Z]/.test(password) && /[0-9]/.test(password) && password.length >= 8
  if (!valid) return { success: false, error: 'Incorrect email or password.' }
  return { success: true }
}

// ── accounts.register ─────────────────────────────────────────────────────────
export async function register(
  email: string,
  password: string,
  profile: { placeOfResidence: string },
  consents: Record<string, boolean>,
): Promise<{ success: boolean; requiresEmailVerification: boolean }> {
  await delay(1000)
  void profile; void consents
  return { success: true, requiresEmailVerification: true }
}

// ── accounts.socialLogin ──────────────────────────────────────────────────────
export async function socialLogin(provider: AuthProvider): Promise<{
  status: 'recognised' | 'linked-to-email' | 'new'
  email?: string
}> {
  await delay(1200)
  void provider
  if (MOCK_SCENARIO === 'social-recognised') return { status: 'recognised' }
  if (MOCK_SCENARIO === 'social-linked')     return { status: 'linked-to-email', email: 'existing@olympics.com' }
  return { status: 'new', email: `user+${provider}@example.com` }
}

// ── accounts.resetPassword ────────────────────────────────────────────────────
export async function resetPassword(email: string): Promise<{ success: boolean }> {
  await delay(700)
  void email
  return { success: true }
}

// ── accounts.verifyEmail ──────────────────────────────────────────────────────
export async function verifyEmail(code: string): Promise<{ success: boolean; error?: string }> {
  await delay(700)
  if (code === VALID_OTP) return { success: true }
  return { success: false, error: 'Invalid or expired code. Please try again.' }
}

// ── accounts.finalizePasswordReset ───────────────────────────────────────────
export async function finalizePasswordReset(
  code: string,
  newPassword: string,
): Promise<{ success: boolean; error?: string }> {
  await delay(800)
  void newPassword
  if (code.length === 6) return { success: true }
  return { success: false, error: 'Invalid reset code.' }
}
