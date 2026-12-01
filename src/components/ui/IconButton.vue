<script setup lang="ts">
import type { Component } from 'vue'

withDefaults(defineProps<{ icon: Component; label: string; pressed?: boolean }>(), {
  pressed: undefined,
})
</script>

<template>
  <button
    type="button"
    class="glass inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition hover:bg-white/20 active:scale-95"
    :aria-label="label"
    :title="label"
    :aria-pressed="pressed"
  >
    <component :is="icon" class="size-5" aria-hidden="true" />
  </button>
</template>
