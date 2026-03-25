export type AuthScreen =
  | 'unified-sign-in'
  | 'email-login'
  | 'registration'
  | 'registration-completion'
  | 'account-linking-email-to-social'
  | 'account-linking-social-to-email'
  | 'verify-email'
  | 'forgot-password'
  | 'reset-password-confirm'
  | 'create-new-password'

export type AuthProvider = 'google' | 'apple' | 'facebook'

export type ConsentRegion = 'italy' | 'south-korea' | 'germany' | 'rest-of-world'

export interface AuthState {
  currentScreen: AuthScreen
  email: string
  isEmailRecognised: boolean | null
  isEmailLinkedToSocial: boolean
  socialProvider: AuthProvider | null
  placeOfResidence: string
  consentRegion: ConsentRegion
  consents: Record<string, boolean>
  validationErrors: Record<string, string>
  isLoading: boolean
  theme: 'light' | 'dark'
}

export interface ConsentConfig {
  key: string
  label: string
  required: boolean
  hasLink?: boolean
  linkText?: string
  linkHref?: string
}

export interface RegistrationData {
  email: string
  password: string
  placeOfResidence: string
  consents: Record<string, boolean>
  firstName?: string
  lastName?: string
}
