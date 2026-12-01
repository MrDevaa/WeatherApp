<script setup lang="ts">
import { useAppI18n } from '@/i18n/useAppI18n'
import { RouterLink } from 'vue-router'

import SkeletonBlock from '@/components/ui/SkeletonBlock.vue'
import WeatherIcon from '@/components/weather/WeatherIcon.vue'
import { useFormatters } from '@/composables/useFormatters'
import type { WeatherSnapshot } from '@/domain/forecast'
import { describeLocation, type Location } from '@/domain/location'

defineProps<{ location: Location; snapshot?: WeatherSnapshot; loading?: boolean }>()

const { t } = useAppI18n()
const format = useFormatters()
</script>

<template>
  <RouterLink
    :to="{ name: 'city', params: { id: location.id } }"
    class="glass group flex items-center gap-4 rounded-3xl p-5 transition hover:-translate-y-0.5 hover:bg-white/15"
  >
    <div class="min-w-0 flex-1">
      <h3 class="truncate text-xl font-semibold">{{ location.name }}</h3>
      <p class="truncate text-sm text-white/65">{{ describeLocation(location) }}</p>
      <p v-if="snapshot" class="mt-3 text-sm text-white/80">
        {{ t(`conditions.${snapshot.condition}`) }}
      </p>
      <p v-else-if="!loading" class="mt-3 text-sm text-white/60">
        {{ t('favorites.unavailable') }}
      </p>
    </div>

    <template v-if="snapshot">
      <WeatherIcon
        :condition="snapshot.condition"
        :is-day="snapshot.isDay"
        class="size-14 transition group-hover:scale-110"
      />
      <div class="text-right">
        <p class="text-4xl font-light">{{ format.temperature(snapshot.temperature) }}</p>
        <p class="text-xs whitespace-nowrap text-white/70">
          {{ format.highLow(snapshot.temperatureMax, snapshot.temperatureMin) }}
        </p>
      </div>
    </template>
    <div v-else-if="loading" class="flex flex-col items-end gap-2">
      <SkeletonBlock class="h-9 w-16" />
      <SkeletonBlock class="h-3 w-24" />
    </div>
  </RouterLink>
</template>
