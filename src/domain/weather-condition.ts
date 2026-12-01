/**
 * Provider-agnostic weather conditions. Every provider adapter maps
 * its own codes to one of these, and the UI only ever knows these.
 */
export const WeatherCondition = {
  Clear: 'clear',
  PartlyCloudy: 'partly-cloudy',
  Cloudy: 'cloudy',
  Fog: 'fog',
  Drizzle: 'drizzle',
  Rain: 'rain',
  FreezingRain: 'freezing-rain',
  Snow: 'snow',
  Showers: 'showers',
  Thunderstorm: 'thunderstorm',
} as const

export type WeatherCondition = (typeof WeatherCondition)[keyof typeof WeatherCondition]

export const ALL_WEATHER_CONDITIONS: readonly WeatherCondition[] = Object.values(WeatherCondition)
