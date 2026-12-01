import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { useServices } from '@/app/services'
import type { Location } from '@/domain/location'

export const useFavoritesStore = defineStore('favorites', () => {
  const repository = useServices().locations
  const locations = ref<Location[]>(repository.getAll())

  const ids = computed(() => new Set(locations.value.map((location) => location.id)))

  function persist() {
    repository.saveAll(locations.value)
  }

  function isFavorite(id: string): boolean {
    return ids.value.has(id)
  }

  function find(id: string): Location | undefined {
    return locations.value.find((location) => location.id === id)
  }

  function add(location: Location) {
    if (isFavorite(location.id)) return
    locations.value = [...locations.value, location]
    persist()
  }

  function remove(id: string) {
    locations.value = locations.value.filter((location) => location.id !== id)
    persist()
  }

  /** @returns true when the location is now a favorite. */
  function toggle(location: Location): boolean {
    if (isFavorite(location.id)) {
      remove(location.id)
      return false
    }
    add(location)
    return true
  }

  return { locations, isFavorite, find, add, remove, toggle }
})
