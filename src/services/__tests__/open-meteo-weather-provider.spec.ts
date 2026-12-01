import { describe, expect, it, vi } from 'vitest'

import type { HttpClient } from '@/services/http/http-client'
import {
  mapOpenMeteoForecast,
  OpenMeteoWeatherProvider,
  type OpenMeteoForecastResponse,
} from '@/services/weather/open-meteo-weather-provider'

function hourlyTimes(count: number): string[] {
  return Array.from({ length: count }, (_, h) => {
    const day = 1 + Math.floor(h / 24)
    return `2026-12-0${day}T${String(h % 24).padStart(2, '0')}:00`
  })
}

const times = hourlyTimes(48)
const response: OpenMeteoForecastResponse = {
  timezone: 'Europe/Paris',
  current: {
    time: '2026-12-01T15:45',
    temperature_2m: 6.6,
    apparent_temperature: 4.1,
    weather_code: 3,
    is_day: 1,
    relative_humidity_2m: 80,
    wind_speed_10m: 12.3,
    wind_direction_10m: 225,
    precipitation: 0,
    pressure_msl: 1024,
  },
  hourly: {
    time: times,
    temperature_2m: times.map((_, i) => i),
    weather_code: times.map(() => 61),
    is_day: times.map(() => 0),
    precipitation_probability: times.map(() => 40),
  },
  daily: {
    time: ['2026-12-01', '2026-12-02'],
    weather_code: [3, 0],
    temperature_2m_max: [7, 9],
    temperature_2m_min: [3, 2],
    precipitation_probability_max: [20, 0],
    sunrise: ['2026-12-01T08:24', '2026-12-02T08:25'],
    sunset: ['2026-12-01T16:56', '2026-12-02T16:56'],
    uv_index_max: [1.2, 1.5],
  },
}

describe('mapOpenMeteoForecast', () => {
  const forecast = mapOpenMeteoForecast(response)

  it('maps current conditions to the domain model', () => {
    expect(forecast.current).toMatchObject({
      temperature: 6.6,
      apparentTemperature: 4.1,
      condition: 'cloudy',
      isDay: true,
      humidity: 80,
    })
  })

  it('keeps the next 24 hours starting at the current hour', () => {
    expect(forecast.hourly).toHaveLength(24)
    expect(forecast.hourly[0]).toMatchObject({ time: '2026-12-01T15:00', temperature: 15 })
    expect(forecast.hourly[0]?.condition).toBe('rain')
  })

  it('maps each day', () => {
    expect(forecast.daily).toHaveLength(2)
    expect(forecast.daily[1]).toMatchObject({ condition: 'clear', temperatureMax: 9 })
  })
})

describe('OpenMeteoWeatherProvider.getSnapshots', () => {
  const snapshot = {
    current: { temperature_2m: 10, weather_code: 0, is_day: 1 },
    daily: { temperature_2m_max: [12], temperature_2m_min: [5] },
  }

  it('does not call the API without coordinates', async () => {
    const http: HttpClient = { getJson: vi.fn() }
    await expect(new OpenMeteoWeatherProvider(http).getSnapshots([])).resolves.toEqual([])
    expect(http.getJson).not.toHaveBeenCalled()
  })

  it('handles the single-object response for one location', async () => {
    const http: HttpClient = { getJson: vi.fn().mockResolvedValue(snapshot) }
    const result = await new OpenMeteoWeatherProvider(http).getSnapshots([
      { latitude: 1, longitude: 2 },
    ])
    expect(result).toEqual([
      { temperature: 10, temperatureMax: 12, temperatureMin: 5, condition: 'clear', isDay: true },
    ])
  })

  it('batches several locations in one request', async () => {
    const http: HttpClient = { getJson: vi.fn().mockResolvedValue([snapshot, snapshot]) }
    const result = await new OpenMeteoWeatherProvider(http).getSnapshots([
      { latitude: 1, longitude: 2 },
      { latitude: 3, longitude: 4 },
    ])
    expect(result).toHaveLength(2)
    expect(http.getJson).toHaveBeenCalledOnce()
    expect(vi.mocked(http.getJson).mock.calls[0]?.[1]?.params).toMatchObject({
      latitude: '1,3',
      longitude: '2,4',
    })
  })
})
