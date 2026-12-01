export const SUPPORTED_LOCALES = ['fr', 'en'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]

export const TEMPERATURE_UNITS = ['celsius', 'fahrenheit'] as const
export type TemperatureUnit = (typeof TEMPERATURE_UNITS)[number]

export function isAppLocale(value: unknown): value is AppLocale {
  return SUPPORTED_LOCALES.includes(value as AppLocale)
}

export function isTemperatureUnit(value: unknown): value is TemperatureUnit {
  return TEMPERATURE_UNITS.includes(value as TemperatureUnit)
}

/** Picks French for any French browser language, English otherwise. */
export function detectLocale(languages: readonly string[]): AppLocale {
  return languages.some((language) => language.toLowerCase().startsWith('fr')) ? 'fr' : 'en'
}

export function convertTemperature(celsius: number, unit: TemperatureUnit): number {
  return unit === 'fahrenheit' ? (celsius * 9) / 5 + 32 : celsius
}
