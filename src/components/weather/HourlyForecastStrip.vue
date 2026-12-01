<script setup lang="ts">
import { Clock } from '@lucide/vue'
import { useId } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import GlassPanel from '@/components/ui/GlassPanel.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useFormatters } from '@/composables/useFormatters'
import type { HourlyForecast } from '@/domain/forecast'

import PrecipitationChance from './PrecipitationChance.vue'
import WeatherIcon from './WeatherIcon.vue'

defineProps<{ hours: readonly HourlyForecast[] }>()

const { t } = useAppI18n()
const format = useFormatters()
const titleId = useId()
</script>

<template>
  <GlassPanel :aria-labelledby="titleId">
    <SectionTitle :id="titleId" :icon="Clock">{{ t('city.hourly') }}</SectionTitle>
    <ol class="scrollbar-none -mx-2 flex snap-x gap-1 overflow-x-auto px-2 pb-1">
      <li
        v-for="(hour, index) in hours"
        :key="hour.time"
        class="flex min-w-16 snap-start flex-col items-center gap-2 rounded-2xl px-2 py-3"
        :class="{ 'bg-white/10': index === 0 }"
      >
        <time :datetime="hour.time" class="text-xs font-medium text-white/75">
          {{ index === 0 ? t('city.now') : format.hour(hour.time) }}
        </time>
        <WeatherIcon
          :condition="hour.condition"
          :is-day="hour.isDay"
          :animated="false"
          class="size-9"
        />
        <span class="text-base font-semibold">{{ format.temperature(hour.temperature) }}</span>
        <PrecipitationChance :probability="hour.precipitationProbability" class="text-[11px]" />
      </li>
    </ol>
  </GlassPanel>
</template>
