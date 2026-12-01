import type { Forecast, WeatherSnapshot } from '@/domain/forecast'
import type { Coordinates } from '@/domain/location'

export interface WeatherRequestOptions {
  readonly signal?: AbortSignal
}

/** Full forecast for one place (city page). */
export interface ForecastProvider {
  getForecast(coordinates: Coordinates, options?: WeatherRequestOptions): Promise<Forecast>
}

/** Lightweight current conditions for many places at once (favorites list). */
export interface SnapshotProvider {
  getSnapshots(
    coordinates: readonly Coordinates[],
    options?: WeatherRequestOptions,
  ): Promise<WeatherSnapshot[]>
}

/** A weather API adapter implements both; consumers depend only on what they use (ISP). */
export interface WeatherProvider extends ForecastProvider, SnapshotProvider {}
