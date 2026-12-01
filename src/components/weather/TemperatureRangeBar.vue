<script setup lang="ts">
import { computed } from 'vue'

/** Positions a day's min–max inside the week's overall range. */
const props = defineProps<{ min: number; max: number; rangeMin: number; rangeMax: number }>()

const style = computed(() => {
  const span = Math.max(props.rangeMax - props.rangeMin, 1)
  const left = ((props.min - props.rangeMin) / span) * 100
  const width = ((props.max - props.min) / span) * 100
  return { left: `${left}%`, width: `${Math.max(width, 4)}%` }
})
</script>

<template>
  <div class="relative h-1.5 w-full rounded-full bg-white/15" aria-hidden="true">
    <div
      class="absolute inset-y-0 rounded-full bg-linear-to-r from-sky-300 via-amber-200 to-orange-400"
      :style="style"
    />
  </div>
</template>
