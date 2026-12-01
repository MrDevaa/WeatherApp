<script setup lang="ts">
import { CalendarDays } from '@lucide/vue'
import { computed, useId } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import GlassPanel from '@/components/ui/GlassPanel.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import { useFormatters } from '@/composables/useFormatters'
import type { DailyForecast } from '@/domain/forecast'

import PrecipitationChance from './PrecipitationChance.vue'
import TemperatureRangeBar from './TemperatureRangeBar.vue'
import WeatherIcon from './WeatherIcon.vue'

const props = defineProps<{ days: readonly DailyForecast[] }>()

const { t } = useAppI18n()
const format = useFormatters()
const titleId = useId()

const range = computed(() => ({
  min: Math.min(...props.days.map((day) => day.temperatureMin)),
  max: Math.max(...props.days.map((day) => day.temperatureMax)),
}))
</script>

<template>
  <GlassPanel :aria-labelledby="titleId">
    <SectionTitle :id="titleId" :icon="CalendarDays">{{ t('city.daily') }}</SectionTitle>
    <ol class="divide-y divide-white/10">
      <li
        v-for="(day, index) in days"
        :key="day.date"
        class="grid grid-cols-[6.5rem_2.25rem_2.75rem_1fr] items-center gap-3 py-3 sm:grid-cols-[8rem_2.5rem_3rem_1fr]"
      >
        <time :datetime="day.date" class="truncate font-medium first-letter:uppercase">
          {{ index === 0 ? t('city.today') : format.weekday(day.date) }}
        </time>
        <WeatherIcon :condition="day.condition" :animated="false" class="size-9" />
        <PrecipitationChance :probability="day.precipitationProbability" class="text-xs" />
        <div class="flex items-center gap-3 text-sm">
          <span class="w-9 text-right text-white/60">{{
            format.temperature(day.temperatureMin)
          }}</span>
          <TemperatureRangeBar
            :min="day.temperatureMin"
            :max="day.temperatureMax"
            :range-min="range.min"
            :range-max="range.max"
          />
          <span class="w-9 font-semibold">{{ format.temperature(day.temperatureMax) }}</span>
        </div>
      </li>
    </ol>
  </GlassPanel>
</template>
