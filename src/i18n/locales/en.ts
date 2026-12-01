import type { LocaleMessages } from '../types'

const en: LocaleMessages = {
  app: {
    name: 'Weather.io',
    skipToContent: 'Skip to content',
  },
  nav: {
    home: 'Home',
    about: 'About',
    back: 'Back',
  },
  preferences: {
    language: 'Language',
    unit: 'Temperature unit',
  },
  home: {
    title: 'What’s the weather like?',
    subtitle: 'Search for a city to see its weather, then add it to your favorites.',
    favoritesTitle: 'My cities',
    emptyTitle: 'No cities yet',
    emptyDescription: 'Search for a city above, then tap the star to keep it here.',
  },
  search: {
    label: 'Search for a city',
    placeholder: 'Paris, Tokyo, Montreal…',
    loading: 'Searching…',
    noResults: 'No city matches “{query}”.',
    error: 'Search failed. Check your connection and try again.',
    clear: 'Clear search',
  },
  favorites: {
    add: 'Add to favorites',
    remove: 'Remove from favorites',
    unavailable: 'Weather unavailable',
  },
  city: {
    feelsLike: 'Feels like {temperature}',
    highLow: 'H {max} · L {min}',
    hourly: 'Next 24 hours',
    daily: '7-day forecast',
    details: 'Details',
    now: 'Now',
    today: 'Today',
    preview: 'Preview: add this city to your favorites to find it on the home page.',
  },
  details: {
    humidity: 'Humidity',
    wind: 'Wind',
    precipitation: 'Precipitation',
    pressure: 'Pressure',
    uvIndex: 'UV index',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    rainChance: 'Chance of rain',
    compass: 'N,NE,E,SE,S,SW,W,NW',
  },
  conditions: {
    clear: 'Clear sky',
    'partly-cloudy': 'Partly cloudy',
    cloudy: 'Cloudy',
    fog: 'Fog',
    drizzle: 'Drizzle',
    rain: 'Rain',
    'freezing-rain': 'Freezing rain',
    snow: 'Snow',
    showers: 'Showers',
    thunderstorm: 'Thunderstorm',
  },
  errors: {
    network: 'Can’t reach the weather service. Check your connection.',
    'not-found': 'This city could not be found.',
    unexpected: 'Something unexpected went wrong.',
    retry: 'Try again',
    title: 'Oops…',
  },
  notFound: {
    title: 'Page not found',
    description: 'This page doesn’t exist or has moved.',
    cta: 'Back to home',
  },
  about: {
    title: 'About Weather.io',
    intro: 'Weather.io lets you follow the current weather and forecast for the cities you choose.',
    howTitle: 'How it works',
    step1: 'Type a city name in the search bar.',
    step2: 'Pick a result to see its weather.',
    step3: 'Tap the star to add it to your cities; tap it again to remove it.',
    dataSource: 'Weather and geocoding data provided for free by {source}.',
    close: 'Close',
  },
}

export default en
