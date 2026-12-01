import {
  isAppLocale,
  isTemperatureUnit,
  type AppLocale,
  type TemperatureUnit,
} from '@/domain/preferences'

import { readJson, type KeyValueStorage } from './key-value-storage'

export interface Preferences {
  readonly locale: AppLocale
  readonly temperatureUnit: TemperatureUnit
}

export interface PreferencesRepository {
  load(): Partial<Preferences>
  save(preferences: Preferences): void
}

const STORAGE_KEY = 'weather-app:preferences:v1'

function isPartialPreferences(value: unknown): value is Partial<Preferences> {
  if (typeof value !== 'object' || value === null) return false
  const { locale, temperatureUnit } = value as Record<string, unknown>
  return (
    (locale === undefined || isAppLocale(locale)) &&
    (temperatureUnit === undefined || isTemperatureUnit(temperatureUnit))
  )
}

export class LocalStoragePreferencesRepository implements PreferencesRepository {
  constructor(private readonly storage: KeyValueStorage = window.localStorage) {}

  load(): Partial<Preferences> {
    return readJson(this.storage, STORAGE_KEY, isPartialPreferences, {})
  }

  save(preferences: Preferences): void {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(preferences))
  }
}
