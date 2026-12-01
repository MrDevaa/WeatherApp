import type { AppLocale } from '@/domain/preferences'
import type { Location } from '@/domain/location'

export interface SearchOptions {
  readonly locale: AppLocale
  readonly limit?: number
  readonly signal?: AbortSignal
}

/** Finds places by name or id. Implemented once per geocoding API. */
export interface GeocodingProvider {
  search(query: string, options: SearchOptions): Promise<Location[]>
  getById(id: string, options: Omit<SearchOptions, 'limit'>): Promise<Location>
}
