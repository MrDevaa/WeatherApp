import { AppError } from '@/domain/errors'
import type { Location } from '@/domain/location'
import type { HttpClient } from '@/services/http/http-client'

import type { GeocodingProvider, SearchOptions } from './geocoding-provider'

const BASE_URL = 'https://geocoding-api.open-meteo.com/v1'

/** Raw shape returned by Open-Meteo — never leaves this file. */
interface OpenMeteoPlace {
  id: number
  name: string
  latitude: number
  longitude: number
  country?: string
  country_code?: string
  admin1?: string
  timezone?: string
}

export function mapOpenMeteoPlace(place: OpenMeteoPlace): Location {
  return {
    id: String(place.id),
    name: place.name,
    latitude: place.latitude,
    longitude: place.longitude,
    region: place.admin1,
    country: place.country,
    countryCode: place.country_code,
    timezone: place.timezone,
  }
}

/** Free, keyless geocoding — https://open-meteo.com/en/docs/geocoding-api */
export class OpenMeteoGeocodingProvider implements GeocodingProvider {
  constructor(private readonly http: HttpClient) {}

  async search(query: string, { locale, limit = 8, signal }: SearchOptions): Promise<Location[]> {
    const name = query.trim()
    // The API needs at least 2 characters to return anything.
    if (name.length < 2) return []

    const data = await this.http.getJson<{ results?: OpenMeteoPlace[] }>(`${BASE_URL}/search`, {
      params: { name, count: limit, language: locale, format: 'json' },
      signal,
    })
    return (data.results ?? []).map(mapOpenMeteoPlace)
  }

  async getById(id: string, { locale, signal }: Omit<SearchOptions, 'limit'>): Promise<Location> {
    const data = await this.http.getJson<Partial<OpenMeteoPlace> & { error?: boolean }>(
      `${BASE_URL}/get`,
      { params: { id, language: locale }, signal },
    )
    if (data.error || data.id === undefined) throw new AppError('not-found', `Unknown place ${id}`)
    return mapOpenMeteoPlace(data as OpenMeteoPlace)
  }
}
