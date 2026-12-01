import type { Location } from '@/domain/location'

/** Persists the user's followed places. */
export interface LocationRepository {
  getAll(): Location[]
  saveAll(locations: readonly Location[]): void
}
