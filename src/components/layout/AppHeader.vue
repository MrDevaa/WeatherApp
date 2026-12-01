<script setup lang="ts">
import { CloudSun, Info } from '@lucide/vue'
import { ref } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'
import { RouterLink } from 'vue-router'

import IconButton from '@/components/ui/IconButton.vue'
import SegmentedControl from '@/components/ui/SegmentedControl.vue'
import type { AppLocale, TemperatureUnit } from '@/domain/preferences'
import { usePreferencesStore } from '@/stores/preferences'

import AboutDialog from './AboutDialog.vue'

const { t } = useAppI18n()
const preferences = usePreferencesStore()
const aboutOpen = ref(false)

const localeOptions = [
  { value: 'fr', label: 'FR', title: 'Français' },
  { value: 'en', label: 'EN', title: 'English' },
] as const satisfies readonly { value: AppLocale; label: string; title: string }[]

const unitOptions = [
  { value: 'celsius', label: '°C' },
  { value: 'fahrenheit', label: '°F' },
] as const satisfies readonly { value: TemperatureUnit; label: string }[]
</script>

<template>
  <header class="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 pt-5 sm:px-6">
    <RouterLink
      :to="{ name: 'home' }"
      class="mr-auto flex items-center gap-2 rounded-full text-lg font-bold tracking-tight"
      :aria-label="`${t('app.name')} — ${t('nav.home')}`"
    >
      <span class="glass grid size-10 place-items-center rounded-full">
        <CloudSun class="size-5" aria-hidden="true" />
      </span>
      <span class="hidden xs:inline">{{ t('app.name') }}</span>
    </RouterLink>

    <SegmentedControl
      v-model="preferences.temperatureUnit"
      :options="unitOptions"
      :label="t('preferences.unit')"
    />
    <SegmentedControl
      v-model="preferences.locale"
      :options="localeOptions"
      :label="t('preferences.language')"
    />
    <IconButton :icon="Info" :label="t('nav.about')" @click="aboutOpen = true" />

    <AboutDialog v-model:open="aboutOpen" />
  </header>
</template>
