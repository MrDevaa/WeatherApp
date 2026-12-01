<script setup lang="ts">
import { X } from '@lucide/vue'
import { onMounted, ref, useId, watch } from 'vue'

defineProps<{ title: string; closeLabel: string }>()
const open = defineModel<boolean>('open', { default: false })

const dialog = ref<HTMLDialogElement>()
const titleId = useId()

// The native <dialog> gives us focus trapping, Esc and a top layer for free.
function sync(isOpen: boolean) {
  if (isOpen && !dialog.value?.open) dialog.value?.showModal()
  else if (!isOpen) dialog.value?.close()
}
watch(open, sync)
onMounted(() => sync(open.value))

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) open.value = false
}
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="titleId"
    class="glass-strong m-auto w-[min(32rem,calc(100%-2rem))] rounded-3xl p-0 text-white backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm"
    @close="open = false"
    @click="onBackdropClick"
  >
    <div class="p-6 sm:p-8">
      <header class="mb-4 flex items-start justify-between gap-4">
        <h2 :id="titleId" class="text-xl font-semibold">{{ title }}</h2>
        <button
          type="button"
          class="-m-2 cursor-pointer rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white"
          :aria-label="closeLabel"
          @click="open = false"
        >
          <X class="size-5" aria-hidden="true" />
        </button>
      </header>
      <slot />
    </div>
  </dialog>
</template>
