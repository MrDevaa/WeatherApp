import { WeatherCondition } from './weather-condition'

export const WEATHER_SCENES = [
  'default',
  'clear-day',
  'clear-night',
  'cloudy-day',
  'cloudy-night',
  'rain',
  'snow',
  'storm',
  'fog',
] as const

export type WeatherScene = (typeof WEATHER_SCENES)[number]

export const DEFAULT_SCENE: WeatherScene = 'default'

/** Chooses the ambient background for a condition at a time of day. */
export function sceneFor(condition: WeatherCondition, isDay: boolean): WeatherScene {
  switch (condition) {
    case WeatherCondition.Clear:
      return isDay ? 'clear-day' : 'clear-night'
    case WeatherCondition.PartlyCloudy:
    case WeatherCondition.Cloudy:
      return isDay ? 'cloudy-day' : 'cloudy-night'
    case WeatherCondition.Fog:
      return 'fog'
    case WeatherCondition.Snow:
      return 'snow'
    case WeatherCondition.Thunderstorm:
      return 'storm'
    case WeatherCondition.Drizzle:
    case WeatherCondition.Rain:
    case WeatherCondition.FreezingRain:
    case WeatherCondition.Showers:
      return 'rain'
  }
}
