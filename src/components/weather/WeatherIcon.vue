<script setup lang="ts">
import { computed, useId } from 'vue'

import { WeatherCondition } from '@/domain/weather-condition'

const props = withDefaults(
  defineProps<{ condition: WeatherCondition; isDay?: boolean; animated?: boolean }>(),
  { isDay: true, animated: true },
)

const uid = useId()
const sunGradient = `${uid}-sun`
const cloudGradient = `${uid}-cloud`

type Layer = 'backCloud' | 'cloud' | 'darkCloud' | 'drops' | 'drizzle' | 'flakes' | 'bolt' | 'fog'
type Celestial = 'none' | 'full' | 'small'

/** Each condition is a sun/moon (full, small or none) plus a stack of simple layers. */
const DRAWINGS: Record<WeatherCondition, { celestial: Celestial; layers: Layer[] }> = {
  [WeatherCondition.Clear]: { celestial: 'full', layers: [] },
  [WeatherCondition.PartlyCloudy]: { celestial: 'small', layers: ['cloud'] },
  [WeatherCondition.Cloudy]: { celestial: 'none', layers: ['backCloud', 'cloud'] },
  [WeatherCondition.Fog]: { celestial: 'none', layers: ['cloud', 'fog'] },
  [WeatherCondition.Drizzle]: { celestial: 'none', layers: ['cloud', 'drizzle'] },
  [WeatherCondition.Rain]: { celestial: 'none', layers: ['backCloud', 'cloud', 'drops'] },
  [WeatherCondition.FreezingRain]: { celestial: 'none', layers: ['cloud', 'drizzle', 'flakes'] },
  [WeatherCondition.Snow]: { celestial: 'none', layers: ['cloud', 'flakes'] },
  [WeatherCondition.Showers]: { celestial: 'small', layers: ['cloud', 'drops'] },
  [WeatherCondition.Thunderstorm]: { celestial: 'none', layers: ['darkCloud', 'bolt', 'drizzle'] },
}

const drawing = computed(() => DRAWINGS[props.condition])
const layers = computed(() => new Set(drawing.value.layers))
/** Shrinks the sun/moon into the top-left corner when a cloud sits in front of it. */
const celestialTransform = computed(() =>
  drawing.value.celestial === 'small' ? 'translate(4 0) scale(0.68)' : undefined,
)

const rays = Array.from({ length: 8 }, (_, i) => {
  const angle = (i * Math.PI) / 4
  return {
    x1: Math.cos(angle) * 16,
    y1: Math.sin(angle) * 16,
    x2: Math.cos(angle) * 21,
    y2: Math.sin(angle) * 21,
  }
})

const CLOUD_PATH = 'M19 47a9 9 0 0 1-.6-18A13.5 13.5 0 0 1 44 26.5 10.3 10.3 0 0 1 46 47Z'
</script>

<template>
  <svg
    viewBox="0 0 64 64"
    class="weather-icon"
    :class="{ 'is-animated': animated }"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="sunGradient" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#f59e0b" />
      </radialGradient>
      <linearGradient :id="cloudGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dbe4f0" />
      </linearGradient>
    </defs>

    <g v-if="drawing.celestial !== 'none'" :transform="celestialTransform">
      <g v-if="isDay" class="sun" transform="translate(32 32)">
        <g class="rays" stroke="#fbbf24" stroke-width="3" stroke-linecap="round">
          <line v-for="(ray, i) in rays" :key="i" v-bind="ray" />
        </g>
        <circle r="12" :fill="`url(#${sunGradient})`" />
      </g>
      <path
        v-else
        class="moon"
        d="M41 44.5A16 16 0 0 1 28.2 15a16 16 0 1 0 20.6 22.7A16 16 0 0 1 41 44.5Z"
        fill="#e2e8f0"
      />
    </g>

    <path
      v-if="layers.has('backCloud')"
      class="cloud-back"
      :d="CLOUD_PATH"
      fill="#cbd5e1"
      opacity="0.75"
      transform="translate(9 -9) scale(0.8)"
    />

    <path
      v-if="layers.has('cloud')"
      class="cloud"
      :d="CLOUD_PATH"
      :fill="`url(#${cloudGradient})`"
    />

    <path v-if="layers.has('darkCloud')" class="cloud" :d="CLOUD_PATH" fill="#94a3b8" />

    <g v-if="layers.has('drops')" stroke="#60a5fa" stroke-width="3" stroke-linecap="round">
      <line class="drop" x1="24" y1="51" x2="22" y2="57" />
      <line class="drop" x1="33" y1="51" x2="31" y2="57" style="animation-delay: 0.3s" />
      <line class="drop" x1="42" y1="51" x2="40" y2="57" style="animation-delay: 0.6s" />
    </g>

    <g v-if="layers.has('drizzle')" stroke="#93c5fd" stroke-width="2.5" stroke-linecap="round">
      <line class="drop" x1="26" y1="52" x2="25" y2="55" />
      <line class="drop" x1="38" y1="52" x2="37" y2="55" style="animation-delay: 0.45s" />
    </g>

    <g v-if="layers.has('flakes')" fill="#f8fafc">
      <circle class="flake" cx="24" cy="54" r="2.2" />
      <circle class="flake" cx="33" cy="57" r="2.2" style="animation-delay: 0.5s" />
      <circle class="flake" cx="42" cy="54" r="2.2" style="animation-delay: 1s" />
    </g>

    <path
      v-if="layers.has('bolt')"
      class="bolt"
      d="M35 42 27 54h6l-3 9 10-13h-6l3-8Z"
      fill="#facc15"
      stroke="#f59e0b"
      stroke-width="1"
      stroke-linejoin="round"
    />

    <g
      v-if="layers.has('fog')"
      stroke="#e2e8f0"
      stroke-width="3"
      stroke-linecap="round"
      class="fog"
    >
      <line x1="14" y1="53" x2="50" y2="53" />
      <line x1="20" y1="59" x2="44" y2="59" />
    </g>
  </svg>
</template>

<style scoped>
.weather-icon {
  overflow: visible;
}

.is-animated .rays {
  animation: spin 18s linear infinite;
}
.is-animated .cloud {
  animation: float 6s ease-in-out infinite;
}
.is-animated .cloud-back {
  animation: float 7s ease-in-out infinite reverse;
}
.is-animated .drop {
  animation: fall 1.1s ease-in infinite;
}
.is-animated .flake {
  animation: drift 2.4s ease-in-out infinite;
}
.is-animated .bolt {
  animation: flash 2.6s ease-in-out infinite;
}
.is-animated .fog {
  animation: sway 5s ease-in-out infinite;
}
.is-animated .moon {
  animation: glow 5s ease-in-out infinite;
}

@keyframes spin {
  to {
    rotate: 360deg;
  }
}
@keyframes float {
  50% {
    translate: 1.5px -1px;
  }
}
@keyframes fall {
  0% {
    opacity: 0;
    translate: 1px -4px;
  }
  30% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    translate: -1px 5px;
  }
}
@keyframes drift {
  0%,
  100% {
    opacity: 0.2;
    translate: 0 -3px;
  }
  50% {
    opacity: 1;
    translate: 1.5px 2px;
  }
}
@keyframes flash {
  0%,
  40%,
  100% {
    opacity: 1;
  }
  45%,
  55% {
    opacity: 0.25;
  }
}
@keyframes sway {
  50% {
    translate: 3px 0;
  }
}
@keyframes glow {
  50% {
    opacity: 0.8;
  }
}
</style>
