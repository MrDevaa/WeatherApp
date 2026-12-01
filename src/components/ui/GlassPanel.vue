<script setup lang="ts">
withDefaults(defineProps<{ as?: string }>(), { as: 'section' })
</script>

<template>
  <component :is="as" class="glass rounded-3xl p-5 sm:p-6">
    <slot />
  </component>
</template>
