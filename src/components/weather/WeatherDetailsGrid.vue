<script setup lang="ts">
import { CloudRain, Droplet, Gauge, Sun, Sunrise, Sunset, Wind } from '@lucide/vue'
import { computed } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useFormatters } from '@/composables/useFormatters'
import type { CurrentWeather, DailyForecast } from '@/domain/forecast'

import WeatherDetailTile from './WeatherDetailTile.vue'

const props = defineProps<{ current: CurrentWeather; today: DailyForecast }>()

const { t } = useAppI18n()
const format = useFormatters()

/** 0° = north, clockwise; the 8 point names come from the locale ("O" for west in French). */
const compass = (degrees: number) =>
  t('details.compass').split(',')[Math.round((((degrees % 360) + 360) % 360) / 45) % 8]

const tiles = computed(() => [
  { icon: Droplet, label: t('details.humidity'), value: `${props.current.humidity}%` },
  {
    icon: Wind,
    label: t('details.wind'),
    value: `${Math.round(props.current.windSpeed)} km/h`,
    hint: compass(props.current.windDirection),
  },
  {
    icon: CloudRain,
    label: t('details.precipitation'),
    value: `${format.number(props.current.precipitation)} mm`,
    hint: `${t('details.rainChance')} ${props.today.precipitationProbability}%`,
  },
  { icon: Sun, label: t('details.uvIndex'), value: format.number(props.today.uvIndexMax) },
  { icon: Sunrise, label: t('details.sunrise'), value: format.time(props.today.sunrise) },
  { icon: Sunset, label: t('details.sunset'), value: format.time(props.today.sunset) },
  {
    icon: Gauge,
    label: t('details.pressure'),
    value: `${Math.round(props.current.pressure)} hPa`,
  },
])
</script>

<template>
  <section aria-labelledby="details-title">
    <SectionTitle id="details-title" class="px-1">{{ t('city.details') }}</SectionTitle>
    <dl class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      <WeatherDetailTile v-for="tile in tiles" :key="tile.label" v-bind="tile" />
    </dl>
  </section>
</template>
