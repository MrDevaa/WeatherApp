import type { Location } from '@/domain/location'

import { readJson, type KeyValueStorage } from './key-value-storage'
import type { LocationRepository } from './location-repository'

const STORAGE_KEY = 'weather-app:favorites:v2'

function isLocation(value: unknown): value is Location {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.latitude === 'number' &&
    typeof candidate.longitude === 'number'
  )
}

function isLocationList(value: unknown): value is Location[] {
  return Array.isArray(value) && value.every(isLocation)
}

export class LocalStorageLocationRepository implements LocationRepository {
  constructor(private readonly storage: KeyValueStorage = window.localStorage) {}

  getAll(): Location[] {
    return readJson(this.storage, STORAGE_KEY, isLocationList, [])
  }

  saveAll(locations: readonly Location[]): void {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(locations))
  }
}
