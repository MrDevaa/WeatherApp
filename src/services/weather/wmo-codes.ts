import { WeatherCondition } from '@/domain/weather-condition'

/**
 * WMO weather interpretation codes (used by Open-Meteo) → domain condition.
 * https://open-meteo.com/en/docs#weather_variable_documentation
 */
const WMO_TO_CONDITION: Readonly<Record<number, WeatherCondition>> = {
  0: WeatherCondition.Clear,
  1: WeatherCondition.PartlyCloudy,
  2: WeatherCondition.PartlyCloudy,
  3: WeatherCondition.Cloudy,
  45: WeatherCondition.Fog,
  48: WeatherCondition.Fog,
  51: WeatherCondition.Drizzle,
  53: WeatherCondition.Drizzle,
  55: WeatherCondition.Drizzle,
  56: WeatherCondition.FreezingRain,
  57: WeatherCondition.FreezingRain,
  61: WeatherCondition.Rain,
  63: WeatherCondition.Rain,
  65: WeatherCondition.Rain,
  66: WeatherCondition.FreezingRain,
  67: WeatherCondition.FreezingRain,
  71: WeatherCondition.Snow,
  73: WeatherCondition.Snow,
  75: WeatherCondition.Snow,
  77: WeatherCondition.Snow,
  80: WeatherCondition.Showers,
  81: WeatherCondition.Showers,
  82: WeatherCondition.Showers,
  85: WeatherCondition.Snow,
  86: WeatherCondition.Snow,
  95: WeatherCondition.Thunderstorm,
  96: WeatherCondition.Thunderstorm,
  99: WeatherCondition.Thunderstorm,
}

export function wmoCodeToCondition(code: number): WeatherCondition {
  return WMO_TO_CONDITION[code] ?? WeatherCondition.Cloudy
}
