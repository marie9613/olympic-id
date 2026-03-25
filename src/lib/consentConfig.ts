import type { ConsentConfig, ConsentRegion } from '@/types/auth'

const restOfWorld: ConsentConfig[] = [
  {
    key: 'privacy',
    label: 'By signing up you consent to our Privacy Policy and Cookie Policy.',
    required: true,
    hasLink: true,
    linkText: 'Privacy Policy',
    linkHref: '/privacy',
  },
  {
    key: 'profiling',
    label: 'I consent to the IOC using my data for profiling and personalisation purposes.',
    required: false,
  },
]

const italyExtra: ConsentConfig[] = [
  {
    key: 'italy-profiling',
    label: 'Acconsento al trattamento dei miei dati personali per finalità di profilazione.',
    required: true,
  },
  {
    key: 'italy-marketing',
    label: 'Acconsento a ricevere comunicazioni commerciali da parte del CIO.',
    required: false,
  },
]

const southKorea: ConsentConfig[] = [
  {
    key: 'privacy',
    label: 'By signing up you consent to our Privacy Policy and Cookie Policy.',
    required: true,
    hasLink: true,
    linkText: 'Privacy Policy',
    linkHref: '/privacy',
  },
  {
    key: 'kr-collection',
    label: '개인정보 수집 및 이용에 동의합니다. (I agree to the collection and use of personal information.)',
    required: true,
  },
  {
    key: 'kr-thirdparty',
    label: '개인정보 제3자 제공에 동의합니다. (I agree to the provision of personal information to third parties.)',
    required: false,
  },
  {
    key: 'kr-marketing',
    label: '마케팅 정보 수신에 동의합니다. (I agree to receive marketing information.)',
    required: false,
  },
]

const germany: ConsentConfig[] = [
  {
    key: 'privacy',
    label: 'Mit der Anmeldung stimmen Sie unserer Datenschutzrichtlinie und Cookie-Richtlinie zu.',
    required: true,
    hasLink: true,
    linkText: 'Datenschutzrichtlinie',
    linkHref: '/privacy',
  },
  {
    key: 'de-newsletter',
    label: 'Ich möchte den Olympic-Newsletter erhalten. (Double Opt-In — Sie erhalten eine Bestätigungs-E-Mail.)',
    required: false,
  },
]

export const CONSENT_CONFIGS: Record<ConsentRegion, ConsentConfig[]> = {
  'rest-of-world': restOfWorld,
  'italy':         [...restOfWorld, ...italyExtra],
  'south-korea':   southKorea,
  'germany':       germany,
}

export function getConsentsForRegion(region: ConsentRegion): ConsentConfig[] {
  return CONSENT_CONFIGS[region] ?? restOfWorld
}
