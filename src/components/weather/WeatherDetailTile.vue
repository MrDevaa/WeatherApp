<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ icon: Component; label: string; value: string; hint?: string }>()
</script>

<template>
  <div class="glass flex flex-col gap-2 rounded-3xl p-4">
    <dt class="flex items-center gap-1.5 text-xs font-medium tracking-wide text-white/65 uppercase">
      <component :is="icon" class="size-4" aria-hidden="true" />
      {{ label }}
    </dt>
    <dd class="text-2xl font-semibold">{{ value }}</dd>
    <dd v-if="hint" class="text-xs text-white/60">{{ hint }}</dd>
  </div>
</template>
