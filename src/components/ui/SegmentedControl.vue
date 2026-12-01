<script setup lang="ts" generic="T extends string">
export interface SegmentOption<V> {
  value: V
  label: string
  /** Accessible name when the visible label is an abbreviation. */
  title?: string
}

defineProps<{ options: readonly SegmentOption<T>[]; label: string }>()
const model = defineModel<T>({ required: true })
</script>

<template>
  <div role="radiogroup" :aria-label="label" class="glass inline-flex rounded-full p-1">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      :aria-checked="model === option.value"
      :title="option.title"
      class="min-w-10 cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition"
      :class="
        model === option.value ? 'bg-white text-slate-900 shadow' : 'text-white/75 hover:text-white'
      "
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>
