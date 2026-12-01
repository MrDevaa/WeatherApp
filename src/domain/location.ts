/** Geographic coordinates in decimal degrees. */
export interface Coordinates {
  readonly latitude: number
  readonly longitude: number
}

/** A place the user can look up and follow. Provider-agnostic. */
export interface Location extends Coordinates {
  readonly id: string
  readonly name: string
  /** First-level administrative area (state, region…), when known. */
  readonly region?: string
  readonly country?: string
  /** ISO 3166-1 alpha-2 code, e.g. "FR". */
  readonly countryCode?: string
  /** IANA time zone, e.g. "Europe/Paris". */
  readonly timezone?: string
}

/** "Paris, Île-de-France, France" — skips missing parts and duplicates. */
export function describeLocation(location: Location): string {
  const parts = [location.region, location.country].filter(
    (part): part is string => Boolean(part) && part !== location.name,
  )
  return [...new Set(parts)].join(', ')
}
