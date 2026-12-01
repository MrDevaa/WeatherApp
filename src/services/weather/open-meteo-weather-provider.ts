import type { Forecast, WeatherSnapshot } from '@/domain/forecast'
import type { Coordinates } from '@/domain/location'
import type { HttpClient } from '@/services/http/http-client'

import type { WeatherProvider, WeatherRequestOptions } from './weather-provider'
import { wmoCodeToCondition } from './wmo-codes'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const HOURS_SHOWN = 24

const CURRENT_FIELDS = [
  'temperature_2m',
  'apparent_temperature',
  'weather_code',
  'is_day',
  'relative_humidity_2m',
  'wind_speed_10m',
  'wind_direction_10m',
  'precipitation',
  'pressure_msl',
] as const
const HOURLY_FIELDS = [
  'temperature_2m',
  'weather_code',
  'is_day',
  'precipitation_probability',
] as const
const DAILY_FIELDS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_probability_max',
  'sunrise',
  'sunset',
  'uv_index_max',
] as const

type Series<K extends string, V = number> = { time: string[] } & Record<K, V[]>

/** Raw Open-Meteo payload — never leaves this file. */
export interface OpenMeteoForecastResponse {
  timezone: string
  current: { time: string } & Record<(typeof CURRENT_FIELDS)[number], number>
  hourly: Series<(typeof HOURLY_FIELDS)[number]>
  daily: Series<Exclude<(typeof DAILY_FIELDS)[number], 'sunrise' | 'sunset'>> & {
    sunrise: string[]
    sunset: string[]
  }
}

interface OpenMeteoSnapshotResponse {
  current: { temperature_2m: number; weather_code: number; is_day: number }
  daily: { temperature_2m_max: number[]; temperature_2m_min: number[] }
}

export function mapOpenMeteoForecast(data: OpenMeteoForecastResponse): Forecast {
  const { current, hourly, daily } = data

  // Hourly data starts at midnight; keep the next 24 hours from "now".
  const currentHour = current.time.slice(0, 13)
  const start = Math.max(
    0,
    hourly.time.findIndex((time) => time.slice(0, 13) === currentHour),
  )

  return {
    timezone: data.timezone,
    current: {
      time: current.time,
      temperature: current.temperature_2m,
      apparentTemperature: current.apparent_temperature,
      condition: wmoCodeToCondition(current.weather_code),
      isDay: current.is_day === 1,
      humidity: current.relative_humidity_2m,
      windSpeed: current.wind_speed_10m,
      windDirection: current.wind_direction_10m,
      precipitation: current.precipitation,
      pressure: current.pressure_msl,
    },
    hourly: hourly.time.slice(start, start + HOURS_SHOWN).map((time, offset) => {
      const i = start + offset
      return {
        time,
        temperature: hourly.temperature_2m[i]!,
        condition: wmoCodeToCondition(hourly.weather_code[i]!),
        isDay: hourly.is_day[i] === 1,
        precipitationProbability: hourly.precipitation_probability[i] ?? 0,
      }
    }),
    daily: daily.time.map((date, i) => ({
      date,
      condition: wmoCodeToCondition(daily.weather_code[i]!),
      temperatureMax: daily.temperature_2m_max[i]!,
      temperatureMin: daily.temperature_2m_min[i]!,
      precipitationProbability: daily.precipitation_probability_max[i] ?? 0,
      sunrise: daily.sunrise[i]!,
      sunset: daily.sunset[i]!,
      uvIndexMax: daily.uv_index_max[i] ?? 0,
    })),
  }
}

function mapSnapshot({ current, daily }: OpenMeteoSnapshotResponse): WeatherSnapshot {
  return {
    temperature: current.temperature_2m,
    temperatureMax: daily.temperature_2m_max[0]!,
    temperatureMin: daily.temperature_2m_min[0]!,
    condition: wmoCodeToCondition(current.weather_code),
    isDay: current.is_day === 1,
  }
}

/** Free, keyless forecast API — https://open-meteo.com/en/docs */
export class OpenMeteoWeatherProvider implements WeatherProvider {
  constructor(private readonly http: HttpClient) {}

  async getForecast(
    { latitude, longitude }: Coordinates,
    { signal }: WeatherRequestOptions = {},
  ): Promise<Forecast> {
    const data = await this.http.getJson<OpenMeteoForecastResponse>(FORECAST_URL, {
      params: {
        latitude,
        longitude,
        current: CURRENT_FIELDS.join(','),
        hourly: HOURLY_FIELDS.join(','),
        daily: DAILY_FIELDS.join(','),
        timezone: 'auto',
        forecast_days: 7,
      },
      signal,
    })
    return mapOpenMeteoForecast(data)
  }

  async getSnapshots(
    coordinates: readonly Coordinates[],
    { signal }: WeatherRequestOptions = {},
  ): Promise<WeatherSnapshot[]> {
    if (coordinates.length === 0) return []

    // One request for every place: Open-Meteo accepts comma-separated coordinates.
    const data = await this.http.getJson<OpenMeteoSnapshotResponse | OpenMeteoSnapshotResponse[]>(
      FORECAST_URL,
      {
        params: {
          latitude: coordinates.map((c) => c.latitude).join(','),
          longitude: coordinates.map((c) => c.longitude).join(','),
          current: 'temperature_2m,weather_code,is_day',
          daily: 'temperature_2m_max,temperature_2m_min',
          timezone: 'auto',
          forecast_days: 1,
        },
        signal,
      },
    )
    // A single location comes back as an object, several as an array.
    return (Array.isArray(data) ? data : [data]).map(mapSnapshot)
  }
}
