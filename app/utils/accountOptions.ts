export const COUNTRY_VALUES = [
  'China',
  'Germany',
  'United States',
  'United Kingdom',
  'Netherlands',
  'Singapore',
  'Australia',
  'France',
  'Italy',
  'Japan',
  'United Arab Emirates',
  'Other',
] as const

const COUNTRY_KEYS: Record<string, string> = {
  China: 'country_China',
  Germany: 'country_Germany',
  'United States': 'country_US',
  'United Kingdom': 'country_UK',
  Netherlands: 'country_Netherlands',
  Singapore: 'country_Singapore',
  Australia: 'country_Australia',
  France: 'country_France',
  Italy: 'country_Italy',
  Japan: 'country_Japan',
  'United Arab Emirates': 'country_UAE',
  Other: 'country_Other',
}

export const BUSINESS_TYPE_VALUES = ['manufacturer', 'trader', 'agent', 'serviceProvider'] as const

export const CERTIFICATION_TYPES = ['CCS', 'ABS', 'DNV'] as const

export function countryKey(value: string) {
  return COUNTRY_KEYS[value] || 'country_' + value
}
