import { computed, toValue, watch, type MaybeRefOrGetter } from 'vue'

import { useServices } from '@/app/services'
import type { Location } from '@/domain/location'
import { useFavoritesStore } from '@/stores/favorites'
import { usePreferencesStore } from '@/stores/preferences'

import { useAsyncTask } from './useAsyncTask'

/** Resolves a location id (favorites first, then the API) and loads its forecast. */
export function useLocationForecast(locationId: MaybeRefOrGetter<string>) {
  const { geocoding, weather } = useServices()
  const favorites = useFavoritesStore()
  const preferences = usePreferencesStore()

  const task = useAsyncTask(async (signal, id: string) => {
    const location: Location =
      favorites.find(id) ?? (await geocoding.getById(id, { locale: preferences.locale, signal }))
    const forecast = await weather.getForecast(location, { signal })
    return { location, forecast }
  })

  const reload = () => task.run(toValue(locationId))
  watch(() => toValue(locationId), reload, { immediate: true })

  return {
    location: computed(() => task.data.value?.location),
    forecast: computed(() => task.data.value?.forecast),
    status: task.status,
    error: task.error,
    reload,
  }
}
