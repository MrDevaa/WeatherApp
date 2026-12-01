import { describe, expect, it } from 'vitest'

import { WeatherCondition } from '@/domain/weather-condition'
import { wmoCodeToCondition } from '@/services/weather/wmo-codes'

describe('wmoCodeToCondition', () => {
  it.each([
    [0, WeatherCondition.Clear],
    [2, WeatherCondition.PartlyCloudy],
    [3, WeatherCondition.Cloudy],
    [45, WeatherCondition.Fog],
    [53, WeatherCondition.Drizzle],
    [63, WeatherCondition.Rain],
    [67, WeatherCondition.FreezingRain],
    [75, WeatherCondition.Snow],
    [81, WeatherCondition.Showers],
    [99, WeatherCondition.Thunderstorm],
  ])('maps WMO code %i to %s', (code, expected) => {
    expect(wmoCodeToCondition(code)).toBe(expected)
  })

  it('falls back to cloudy for unknown codes', () => {
    expect(wmoCodeToCondition(1234)).toBe(WeatherCondition.Cloudy)
  })
})
