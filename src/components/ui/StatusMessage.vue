<script setup lang="ts">
import type { Component } from 'vue'

import GlassPanel from './GlassPanel.vue'

defineProps<{ icon: Component; title: string; description?: string }>()
</script>

<template>
  <GlassPanel class="flex flex-col items-center gap-3 py-10 text-center">
    <component :is="icon" class="size-10 text-white/70" aria-hidden="true" />
    <h2 class="text-lg font-semibold">{{ title }}</h2>
    <p v-if="description" class="max-w-sm text-sm text-white/70">{{ description }}</p>
    <div v-if="$slots.default" class="mt-2">
      <slot />
    </div>
  </GlassPanel>
</template>
