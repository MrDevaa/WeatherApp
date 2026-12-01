import { describe, expect, it } from 'vitest'

import { describeLocation } from '@/domain/location'
import { convertTemperature, detectLocale } from '@/domain/preferences'
import { WeatherCondition } from '@/domain/weather-condition'
import { sceneFor } from '@/domain/weather-scene'

describe('domain helpers', () => {
  it('converts Celsius to Fahrenheit', () => {
    expect(convertTemperature(0, 'fahrenheit')).toBe(32)
    expect(convertTemperature(100, 'fahrenheit')).toBe(212)
    expect(convertTemperature(21, 'celsius')).toBe(21)
  })

  it('describes a location without repeating its name', () => {
    expect(
      describeLocation({
        id: '1',
        name: 'Paris',
        latitude: 0,
        longitude: 0,
        region: 'Paris',
        country: 'France',
      }),
    ).toBe('France')
  })

  it('picks a day or night scene', () => {
    expect(sceneFor(WeatherCondition.Clear, true)).toBe('clear-day')
    expect(sceneFor(WeatherCondition.Clear, false)).toBe('clear-night')
    expect(sceneFor(WeatherCondition.Showers, true)).toBe('rain')
  })
})

describe('detectLocale', () => {
  it('prefers French for any French variant, English otherwise', () => {
    expect(detectLocale(['fr-CA', 'en'])).toBe('fr')
    expect(detectLocale(['de-DE', 'en-US'])).toBe('en')
    expect(detectLocale([])).toBe('en')
  })
})
