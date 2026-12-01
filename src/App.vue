<script setup lang="ts">
import { useAppI18n } from '@/i18n/useAppI18n'
import { RouterView } from 'vue-router'

import AppHeader from '@/components/layout/AppHeader.vue'
import WeatherBackdrop from '@/components/layout/WeatherBackdrop.vue'
import { useLocaleSync } from '@/composables/useLocaleSync'
import { useSceneStore } from '@/stores/scene'

const { t } = useAppI18n()
const scene = useSceneStore()
useLocaleSync()
</script>

<template>
  <a
    href="#main"
    class="sr-only z-50 rounded-full bg-white px-4 py-2 text-slate-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
  >
    {{ t('app.skipToContent') }}
  </a>

  <WeatherBackdrop :scene="scene.scene" />
  <AppHeader />

  <main id="main" class="mx-auto w-full max-w-5xl px-4 pt-4 pb-16 sm:px-6">
    <RouterView v-slot="{ Component, route }">
      <Transition
        mode="out-in"
        enter-from-class="opacity-0 translate-y-2"
        leave-to-class="opacity-0"
        enter-active-class="transition duration-300 ease-out"
        leave-active-class="transition duration-150"
      >
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
</template>
