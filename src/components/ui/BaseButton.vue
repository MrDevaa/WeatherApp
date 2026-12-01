<script setup lang="ts">
import type { Component } from 'vue'

/**
 * One button style for the whole app. Render it as anything with `as`
 * (e.g. RouterLink) so links and buttons share the same look.
 */
withDefaults(
  defineProps<{
    as?: string | Component
    icon?: Component
    variant?: 'solid' | 'glass'
    size?: 'sm' | 'md'
  }>(),
  { as: 'button', icon: undefined, variant: 'solid', size: 'md' },
)
</script>

<template>
  <component
    :is="as"
    :type="as === 'button' ? 'button' : undefined"
    class="inline-flex cursor-pointer items-center gap-2 rounded-full font-semibold transition active:scale-[0.98]"
    :class="[
      variant === 'solid'
        ? 'bg-white text-slate-900 shadow-lg hover:bg-white/90'
        : 'glass text-white hover:bg-white/20',
      size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-5 py-2.5 text-sm',
    ]"
  >
    <component :is="icon" v-if="icon" class="size-4" aria-hidden="true" />
    <slot />
  </component>
</template>
