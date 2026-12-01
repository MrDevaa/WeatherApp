<script setup lang="ts">
import { useAppI18n } from '@/i18n/useAppI18n'
import { useRouter } from 'vue-router'

import FavoriteCityList from '@/components/favorites/FavoriteCityList.vue'
import CitySearch from '@/components/search/CitySearch.vue'
import { useDocumentTitle } from '@/composables/useDocumentTitle'
import type { Location } from '@/domain/location'

const { t } = useAppI18n()
const router = useRouter()

useDocumentTitle(() => t('nav.home'))

function openCity(location: Location) {
  void router.push({ name: 'city', params: { id: location.id } })
}
</script>

<template>
  <div class="flex flex-col gap-10">
    <section class="flex flex-col gap-6 pt-8 sm:pt-14">
      <div class="text-center">
        <h1 class="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {{ t('home.title') }}
        </h1>
        <p class="mt-3 text-white/75 text-balance">{{ t('home.subtitle') }}</p>
      </div>
      <div class="mx-auto w-full max-w-xl">
        <CitySearch @select="openCity" />
      </div>
    </section>

    <FavoriteCityList />
  </div>
</template>
