import { watch } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import { usePreferencesStore } from '@/stores/preferences'

/** Keeps vue-i18n and <html lang> in step with the user's chosen language. */
export function useLocaleSync() {
  const { locale } = useAppI18n()
  const preferences = usePreferencesStore()

  watch(
    () => preferences.locale,
    (value) => {
      locale.value = value
      document.documentElement.lang = value
    },
    { immediate: true },
  )
}
