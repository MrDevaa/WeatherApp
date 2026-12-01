<script setup lang="ts">
import { Droplets } from '@lucide/vue'
import { useAppI18n } from '@/i18n/useAppI18n'

/** Below this, the chance is noise: keep the space but hide the value. */
const VISIBLE_FROM = 10

defineProps<{ probability: number }>()
const { t } = useAppI18n()
</script>

<template>
  <span
    class="flex items-center gap-0.5 text-sky-200"
    :class="{ invisible: probability < VISIBLE_FROM }"
    :aria-label="`${t('details.rainChance')} ${probability}%`"
  >
    <Droplets class="size-3" aria-hidden="true" />{{ probability }}%
  </span>
</template>
