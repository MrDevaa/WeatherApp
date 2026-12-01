<script setup lang="ts">
import { LoaderCircle, MapPin, Search, X } from '@lucide/vue'
import { computed, ref, useId, watch } from 'vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import { useCitySearch } from '@/composables/useCitySearch'
import { describeLocation, type Location } from '@/domain/location'

const emit = defineEmits<{ select: [location: Location] }>()

const { t } = useAppI18n()
const { query, isActive, results, status, clear } = useCitySearch()

const listboxId = useId()
const highlighted = ref(-1)
const isOpen = computed(() => isActive.value && status.value !== 'idle')

watch(results, () => (highlighted.value = results.value.length > 0 ? 0 : -1))

function optionId(index: number) {
  return `${listboxId}-option-${index}`
}

function select(location: Location) {
  emit('select', location)
  clear()
}

function move(step: 1 | -1) {
  const count = results.value.length
  if (count === 0) return
  highlighted.value = (highlighted.value + step + count) % count
}

function confirm() {
  const location = results.value[highlighted.value]
  if (location) select(location)
}
</script>

<template>
  <div class="relative">
    <label :for="`${listboxId}-input`" class="sr-only">{{ t('search.label') }}</label>
    <div
      class="glass flex items-center gap-3 rounded-2xl px-4 transition focus-within:bg-white/15 focus-within:ring-2 focus-within:ring-white/40"
    >
      <LoaderCircle
        v-if="status === 'loading'"
        class="size-5 shrink-0 animate-spin text-white/70"
        aria-hidden="true"
      />
      <Search v-else class="size-5 shrink-0 text-white/70" aria-hidden="true" />
      <input
        :id="`${listboxId}-input`"
        v-model="query"
        type="search"
        role="combobox"
        autocomplete="off"
        spellcheck="false"
        :placeholder="t('search.placeholder')"
        :aria-expanded="isOpen"
        :aria-controls="listboxId"
        :aria-activedescendant="isOpen && highlighted >= 0 ? optionId(highlighted) : undefined"
        aria-autocomplete="list"
        class="w-full appearance-none bg-transparent py-4 text-base placeholder:text-white/50 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        @keydown.down.prevent="move(1)"
        @keydown.up.prevent="move(-1)"
        @keydown.enter.prevent="confirm"
        @keydown.esc="clear"
      />
      <button
        v-if="query"
        type="button"
        class="-mr-1 cursor-pointer rounded-full p-1 text-white/60 transition hover:bg-white/10 hover:text-white"
        :aria-label="t('search.clear')"
        @click="clear"
      >
        <X class="size-4" aria-hidden="true" />
      </button>
    </div>

    <Transition
      enter-from-class="opacity-0 -translate-y-1"
      leave-to-class="opacity-0 -translate-y-1"
      enter-active-class="transition duration-150"
      leave-active-class="transition duration-100"
    >
      <div
        v-if="isOpen"
        class="glass-strong absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl"
      >
        <p v-if="status === 'error'" class="px-4 py-4 text-sm text-rose-200" role="alert">
          {{ t('search.error') }}
        </p>
        <p
          v-else-if="status === 'success' && results.length === 0"
          class="px-4 py-4 text-sm text-white/70"
          role="status"
        >
          {{ t('search.noResults', { query }) }}
        </p>
        <p v-else-if="results.length === 0" class="px-4 py-4 text-sm text-white/70" role="status">
          {{ t('search.loading') }}
        </p>
        <ul
          :id="listboxId"
          role="listbox"
          :aria-label="t('search.label')"
          class="max-h-80 overflow-y-auto py-1"
        >
          <li
            v-for="(location, index) in results"
            :id="optionId(index)"
            :key="location.id"
            role="option"
            :aria-selected="index === highlighted"
            class="flex cursor-pointer items-center gap-3 px-4 py-3 transition"
            :class="index === highlighted ? 'bg-white/15' : 'hover:bg-white/10'"
            @mouseenter="highlighted = index"
            @mousedown.prevent="select(location)"
          >
            <MapPin class="size-4 shrink-0 text-white/60" aria-hidden="true" />
            <span class="min-w-0">
              <span class="block truncate font-medium">{{ location.name }}</span>
              <span class="block truncate text-xs text-white/60">{{
                describeLocation(location)
              }}</span>
            </span>
          </li>
        </ul>
      </div>
    </Transition>
  </div>
</template>
