import { inject, type InjectionKey } from 'vue'

import type { GeocodingProvider } from '@/services/geocoding/geocoding-provider'
import { OpenMeteoGeocodingProvider } from '@/services/geocoding/open-meteo-geocoding-provider'
import { FetchHttpClient } from '@/services/http/http-client'
import { LocalStorageLocationRepository } from '@/services/storage/local-storage-location-repository'
import type { LocationRepository } from '@/services/storage/location-repository'
import {
  LocalStoragePreferencesRepository,
  type PreferencesRepository,
} from '@/services/storage/preferences-repository'
import { OpenMeteoWeatherProvider } from '@/services/weather/open-meteo-weather-provider'
import type { WeatherProvider } from '@/services/weather/weather-provider'

/** Everything the UI may depend on — interfaces only (Dependency Inversion). */
export interface AppServices {
  readonly geocoding: GeocodingProvider
  readonly weather: WeatherProvider
  readonly locations: LocationRepository
  readonly preferences: PreferencesRepository
}

export const SERVICES_KEY: InjectionKey<AppServices> = Symbol('AppServices')

/**
 * Composition root: the only place that knows the concrete implementations.
 * To switch weather API, write a new adapter and change one line here.
 */
export function createServices(): AppServices {
  const http = new FetchHttpClient()
  return {
    geocoding: new OpenMeteoGeocodingProvider(http),
    weather: new OpenMeteoWeatherProvider(http),
    locations: new LocalStorageLocationRepository(),
    preferences: new LocalStoragePreferencesRepository(),
  }
}

export function useServices(): AppServices {
  const services = inject(SERVICES_KEY)
  if (!services)
    throw new Error('AppServices not provided. Did you call app.provide(SERVICES_KEY)?')
  return services
}
