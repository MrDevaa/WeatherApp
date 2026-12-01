import type { WeatherCondition } from './weather-condition'

/** All temperatures are in °C and speeds in km/h; conversion is a display concern. */
export interface CurrentWeather {
  /** ISO local date-time at the location, e.g. "2026-12-01T15:45". */
  readonly time: string
  readonly temperature: number
  readonly apparentTemperature: number
  readonly condition: WeatherCondition
  readonly isDay: boolean
  readonly humidity: number
  readonly windSpeed: number
  readonly windDirection: number
  readonly precipitation: number
  readonly pressure: number
}

export interface HourlyForecast {
  readonly time: string
  readonly temperature: number
  readonly condition: WeatherCondition
  readonly isDay: boolean
  /** Probability of precipitation, 0–100. */
  readonly precipitationProbability: number
}

export interface DailyForecast {
  /** ISO local date, e.g. "2026-12-01". */
  readonly date: string
  readonly condition: WeatherCondition
  readonly temperatureMax: number
  readonly temperatureMin: number
  readonly precipitationProbability: number
  readonly sunrise: string
  readonly sunset: string
  readonly uvIndexMax: number
}

export interface Forecast {
  readonly timezone: string
  readonly current: CurrentWeather
  readonly hourly: readonly HourlyForecast[]
  readonly daily: readonly DailyForecast[]
}

/** Minimal snapshot used for list views (favorites). */
export interface WeatherSnapshot {
  readonly temperature: number
  readonly temperatureMax: number
  readonly temperatureMin: number
  readonly condition: WeatherCondition
  readonly isDay: boolean
}
