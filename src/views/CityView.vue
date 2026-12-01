<script setup lang="ts">
import { ArrowLeft, CloudOff, RotateCw, Star } from '@lucide/vue'
import { computed, onBeforeUnmount, watch } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'
import { RouterLink } from 'vue-router'

import BaseButton from '@/components/ui/BaseButton.vue'
import IconButton from '@/components/ui/IconButton.vue'
import StatusMessage from '@/components/ui/StatusMessage.vue'
import CurrentWeatherHero from '@/components/weather/CurrentWeatherHero.vue'
import DailyForecastList from '@/components/weather/DailyForecastList.vue'
import ForecastSkeleton from '@/components/weather/ForecastSkeleton.vue'
import HourlyForecastStrip from '@/components/weather/HourlyForecastStrip.vue'
import WeatherDetailsGrid from '@/components/weather/WeatherDetailsGrid.vue'
import { useDocumentTitle } from '@/composables/useDocumentTitle'
import { useLocationForecast } from '@/composables/useLocationForecast'
import { sceneFor } from '@/domain/weather-scene'
import { useFavoritesStore } from '@/stores/favorites'
import { useSceneStore } from '@/stores/scene'

const props = defineProps<{ id: string }>()

const { t } = useAppI18n()
const favorites = useFavoritesStore()
const scene = useSceneStore()
const { location, forecast, status, error, reload } = useLocationForecast(() => props.id)

const isFavorite = computed(() => favorites.isFavorite(props.id))
const today = computed(() => forecast.value?.daily[0])

useDocumentTitle(() => location.value?.name)

watch(forecast, (value) => {
  if (value) scene.set(sceneFor(value.current.condition, value.current.isDay))
})
onBeforeUnmount(scene.reset)

function toggleFavorite() {
  if (location.value) favorites.toggle(location.value)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <nav class="flex items-center justify-between">
      <BaseButton :as="RouterLink" :to="{ name: 'home' }" :icon="ArrowLeft" variant="glass">
        {{ t('nav.back') }}
      </BaseButton>
      <IconButton
        v-if="location"
        :icon="Star"
        :label="isFavorite ? t('favorites.remove') : t('favorites.add')"
        :pressed="isFavorite"
        :class="{ '[&_svg]:fill-amber-300 [&_svg]:text-amber-300': isFavorite }"
        @click="toggleFavorite"
      />
    </nav>

    <StatusMessage
      v-if="status === 'error'"
      :icon="CloudOff"
      :title="t('errors.title')"
      :description="error ? t(`errors.${error.kind}`) : undefined"
    >
      <BaseButton :icon="RotateCw" @click="reload">{{ t('errors.retry') }}</BaseButton>
    </StatusMessage>

    <ForecastSkeleton v-else-if="!forecast || !location" />

    <template v-else>
      <p
        v-if="!isFavorite"
        class="glass rounded-2xl px-4 py-3 text-center text-sm text-white/85"
        role="note"
      >
        {{ t('city.preview') }}
      </p>
      <CurrentWeatherHero :location="location" :current="forecast.current" :today="today" />
      <HourlyForecastStrip :hours="forecast.hourly" />
      <WeatherDetailsGrid v-if="today" :current="forecast.current" :today="today" />
      <DailyForecastList :days="forecast.daily" />
    </template>
  </div>
</template>
