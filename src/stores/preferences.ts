import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

import { useServices } from '@/app/services'
import { detectLocale, type AppLocale, type TemperatureUnit } from '@/domain/preferences'

export const usePreferencesStore = defineStore('preferences', () => {
  const repository = useServices().preferences
  const saved = repository.load()

  const locale = ref<AppLocale>(saved.locale ?? detectLocale(navigator.languages))
  const temperatureUnit = ref<TemperatureUnit>(saved.temperatureUnit ?? 'celsius')

  watch([locale, temperatureUnit], () => {
    repository.save({ locale: locale.value, temperatureUnit: temperatureUnit.value })
  })

  return { locale, temperatureUnit }
})
