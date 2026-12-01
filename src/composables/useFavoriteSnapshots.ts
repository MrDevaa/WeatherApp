import { computed, watch } from 'vue'

import { useServices } from '@/app/services'
import type { WeatherSnapshot } from '@/domain/forecast'
import { useFavoritesStore } from '@/stores/favorites'

import { useAsyncTask } from './useAsyncTask'

/** Current conditions for every favorite, fetched in a single request. */
export function useFavoriteSnapshots() {
  const { weather } = useServices()
  const favorites = useFavoritesStore()

  const task = useAsyncTask(async (signal) => {
    const locations = favorites.locations
    const snapshots = await weather.getSnapshots(locations, { signal })
    return new Map<string, WeatherSnapshot>(
      locations.map((location, i) => [location.id, snapshots[i]!]),
    )
  })

  // Refetch only when the set of places changes, not on every reorder.
  watch(
    () => favorites.locations.map((location) => location.id).join('|'),
    () => void task.run(),
    { immediate: true },
  )

  return {
    snapshotFor: (id: string) => task.data.value?.get(id),
    status: task.status,
    error: task.error,
    isLoading: computed(() => task.status.value === 'loading' && !task.data.value),
    reload: () => task.run(),
  }
}
