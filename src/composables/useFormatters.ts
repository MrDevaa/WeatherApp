import { useAppI18n } from '@/i18n/useAppI18n'

import { convertTemperature } from '@/domain/preferences'
import { usePreferencesStore } from '@/stores/preferences'

/** "2026-12-01" alone would be parsed as UTC midnight — force local time. */
function parseLocal(value: string): Date {
  return new Date(value.length === 10 ? `${value}T00:00` : value)
}

function createFormats(locale: string) {
  return {
    hour: new Intl.DateTimeFormat(locale, { hour: 'numeric' }),
    time: new Intl.DateTimeFormat(locale, { timeStyle: 'short' }),
    weekday: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
    fullDate: new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      hour: 'numeric',
      minute: '2-digit',
    }),
    number: new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }),
  }
}

// Intl formatters are costly to build: share one set per locale across all components.
const formatsByLocale = new Map<string, ReturnType<typeof createFormats>>()

function formatsFor(locale: string) {
  let formats = formatsByLocale.get(locale)
  if (!formats) {
    formats = createFormats(locale)
    formatsByLocale.set(locale, formats)
  }
  return formats
}

/**
 * Locale- and unit-aware display helpers. Times from the API are already
 * local to the place, so they are formatted without any time zone shift.
 */
export function useFormatters() {
  const { t, locale } = useAppI18n()
  const preferences = usePreferencesStore()

  const formats = () => formatsFor(locale.value)
  const temperature = (celsius: number) =>
    `${Math.round(convertTemperature(celsius, preferences.temperatureUnit))}°`

  return {
    temperature,
    highLow: (max: number, min: number) =>
      t('city.highLow', { max: temperature(max), min: temperature(min) }),
    hour: (iso: string) => formats().hour.format(parseLocal(iso)),
    time: (iso: string) => formats().time.format(parseLocal(iso)),
    weekday: (iso: string) => formats().weekday.format(parseLocal(iso)),
    fullDate: (iso: string) => formats().fullDate.format(parseLocal(iso)),
    number: (value: number) => formats().number.format(value),
  }
}
