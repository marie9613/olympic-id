import type { ConsentRegion } from '@/types/auth'

const COUNTRY_TO_REGION: Record<string, ConsentRegion> = {
  IT: 'italy',
  ITALY: 'italy',
  KR: 'south-korea',
  'SOUTH KOREA': 'south-korea',
  DE: 'germany',
  GERMANY: 'germany',
}

export function countryToRegion(country: string): ConsentRegion {
  return COUNTRY_TO_REGION[country.toUpperCase()] ?? 'rest-of-world'
}
