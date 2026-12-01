<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ icon?: Component; id?: string }>()
</script>

<template>
  <h2
    :id="id"
    class="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-white/70 uppercase"
  >
    <component :is="icon" v-if="icon" class="size-4" aria-hidden="true" />
    <slot />
  </h2>
</template>
