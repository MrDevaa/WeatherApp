<script setup lang="ts">
import { WEATHER_SCENES, type WeatherScene } from '@/domain/weather-scene'

defineProps<{ scene: WeatherScene }>()
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <!-- Every scene is stacked; only the active one is opaque, so changes crossfade. -->
    <div
      v-for="name in WEATHER_SCENES"
      :key="name"
      class="absolute inset-0 transition-opacity duration-1000 ease-out"
      :class="[`scene-${name}`, name === scene ? 'opacity-100' : 'opacity-0']"
    />
    <div class="orb top-[-10%] left-[-10%] size-[45vmax] bg-white/12" />
    <div class="orb right-[-15%] bottom-[-20%] size-[50vmax] bg-sky-300/12 [animation-delay:-9s]" />
  </div>
</template>

<style scoped>
.orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(80px);
  animation: orbit 24s ease-in-out infinite;
}

@keyframes orbit {
  50% {
    translate: 6vmax 4vmax;
    scale: 1.1;
  }
}
</style>
