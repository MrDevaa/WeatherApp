<script setup lang="ts">
import { RotateCw, Star } from '@lucide/vue'
import { useAppI18n } from '@/i18n/useAppI18n'

import BaseButton from '@/components/ui/BaseButton.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
import StatusMessage from '@/components/ui/StatusMessage.vue'
import { useFavoriteSnapshots } from '@/composables/useFavoriteSnapshots'
import { useFavoritesStore } from '@/stores/favorites'

import FavoriteCityCard from './FavoriteCityCard.vue'

const { t } = useAppI18n()
const favorites = useFavoritesStore()
const { snapshotFor, isLoading, error, reload } = useFavoriteSnapshots()
</script>

<template>
  <section aria-labelledby="favorites-title">
    <SectionTitle id="favorites-title" :icon="Star" class="px-1">
      {{ t('home.favoritesTitle') }}
    </SectionTitle>

    <StatusMessage
      v-if="favorites.locations.length === 0"
      :icon="Star"
      :title="t('home.emptyTitle')"
      :description="t('home.emptyDescription')"
    />

    <template v-else>
      <p
        v-if="error"
        class="mb-3 flex items-center justify-between gap-3 px-1 text-sm text-rose-200"
        role="alert"
      >
        {{ t(`errors.${error.kind}`) }}
        <BaseButton :icon="RotateCw" size="sm" @click="reload">{{ t('errors.retry') }}</BaseButton>
      </p>
      <TransitionGroup
        tag="ul"
        class="grid gap-3 sm:grid-cols-2"
        move-class="transition duration-300"
        enter-from-class="opacity-0 scale-95"
        enter-active-class="transition duration-300"
        leave-to-class="opacity-0 scale-95"
        leave-active-class="transition duration-200 absolute"
      >
        <li v-for="location in favorites.locations" :key="location.id">
          <FavoriteCityCard
            :location="location"
            :snapshot="snapshotFor(location.id)"
            :loading="isLoading"
          />
        </li>
      </TransitionGroup>
    </template>
  </section>
</template>
