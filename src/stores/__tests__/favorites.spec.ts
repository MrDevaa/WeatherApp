import { describe, expect, it } from 'vitest'

import { fakeServices, PARIS, setupStores } from '@/__tests__/test-utils'
import { useFavoritesStore } from '@/stores/favorites'

describe('favorites store', () => {
  it('loads saved favorites from the repository', () => {
    const services = fakeServices()
    services.locations.saveAll([PARIS])
    const { app } = setupStores(services)
    const store = app.runWithContext(() => useFavoritesStore())
    expect(store.isFavorite(PARIS.id)).toBe(true)
  })

  it('toggles and persists favorites without duplicates', () => {
    const { app, services } = setupStores()
    const store = app.runWithContext(() => useFavoritesStore())

    expect(store.toggle(PARIS)).toBe(true)
    store.add(PARIS)
    expect(services.locations.getAll()).toEqual([PARIS])

    expect(store.toggle(PARIS)).toBe(false)
    expect(services.locations.getAll()).toEqual([])
  })
})
