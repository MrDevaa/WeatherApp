<script setup lang="ts">
import { useAppI18n } from '@/i18n/useAppI18n'

import { useFormatters } from '@/composables/useFormatters'
import type { CurrentWeather, DailyForecast } from '@/domain/forecast'
import { describeLocation, type Location } from '@/domain/location'

import WeatherIcon from './WeatherIcon.vue'

defineProps<{ location: Location; current: CurrentWeather; today?: DailyForecast }>()

const { t } = useAppI18n()
const format = useFormatters()
</script>

<template>
  <section class="flex flex-col items-center gap-1 py-6 text-center sm:py-10">
    <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">{{ location.name }}</h1>
    <p class="text-sm text-white/70">{{ describeLocation(location) }}</p>
    <p class="mt-1 text-sm text-white/60 first-letter:uppercase">
      <time :datetime="current.time">{{ format.fullDate(current.time) }}</time>
    </p>

    <div class="mt-4 flex items-center gap-2 sm:gap-6">
      <WeatherIcon
        :condition="current.condition"
        :is-day="current.isDay"
        class="size-28 drop-shadow-2xl sm:size-36"
      />
      <p class="text-7xl font-light tracking-tighter sm:text-8xl">
        {{ format.temperature(current.temperature) }}
      </p>
    </div>

    <p class="text-xl font-medium">{{ t(`conditions.${current.condition}`) }}</p>
    <p class="text-sm text-white/75">
      {{ t('city.feelsLike', { temperature: format.temperature(current.apparentTemperature) }) }}
      <template v-if="today">
        ·
        {{ format.highLow(today.temperatureMax, today.temperatureMin) }}
      </template>
    </p>
  </section>
</template>
