import { computed, ref, watch } from 'vue'

import { useServices } from '@/app/services'
import { usePreferencesStore } from '@/stores/preferences'

import { useAsyncTask } from './useAsyncTask'
import { useDebouncedRef } from './useDebouncedRef'

const MIN_QUERY_LENGTH = 2

export function useCitySearch(debounceMs = 300) {
  const { geocoding } = useServices()
  const preferences = usePreferencesStore()

  const query = ref('')
  const debouncedQuery = useDebouncedRef(query, debounceMs)
  const search = useAsyncTask((signal, text: string) =>
    geocoding.search(text, { locale: preferences.locale, signal }),
  )

  const isActive = computed(() => query.value.trim().length >= MIN_QUERY_LENGTH)

  watch([debouncedQuery, () => preferences.locale], ([text]) => {
    if (text.trim().length >= MIN_QUERY_LENGTH) void search.run(text)
    else search.reset()
  })

  function clear() {
    query.value = ''
    search.reset()
  }

  return {
    query,
    isActive,
    results: computed(() => search.data.value ?? []),
    status: search.status,
    error: search.error,
    clear,
  }
}
