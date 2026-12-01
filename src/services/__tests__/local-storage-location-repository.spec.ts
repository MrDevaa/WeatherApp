import { describe, expect, it } from 'vitest'

import { MemoryStorage, PARIS } from '@/__tests__/test-utils'
import { LocalStorageLocationRepository } from '@/services/storage/local-storage-location-repository'

describe('LocalStorageLocationRepository', () => {
  it('round-trips saved locations', () => {
    const repository = new LocalStorageLocationRepository(new MemoryStorage())
    repository.saveAll([PARIS])
    expect(repository.getAll()).toEqual([PARIS])
  })

  it('returns an empty list when nothing is stored', () => {
    expect(new LocalStorageLocationRepository(new MemoryStorage()).getAll()).toEqual([])
  })

  it.each(['not json', '{"a":1}', '[{"id":1}]'])('ignores corrupted data: %s', (raw) => {
    const storage = new MemoryStorage()
    storage.setItem('weather-app:favorites:v2', raw)
    expect(new LocalStorageLocationRepository(storage).getAll()).toEqual([])
  })
})
