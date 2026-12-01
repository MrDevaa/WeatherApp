<script setup lang="ts">
import { Compass } from '@lucide/vue'
import { useAppI18n } from '@/i18n/useAppI18n'
import { RouterLink } from 'vue-router'

import BaseButton from '@/components/ui/BaseButton.vue'
import StatusMessage from '@/components/ui/StatusMessage.vue'
import { useDocumentTitle } from '@/composables/useDocumentTitle'

const { t } = useAppI18n()
useDocumentTitle(() => t('notFound.title'))
</script>

<template>
  <div class="pt-16">
    <StatusMessage
      :icon="Compass"
      :title="t('notFound.title')"
      :description="t('notFound.description')"
    >
      <BaseButton :as="RouterLink" :to="{ name: 'home' }">{{ t('notFound.cta') }}</BaseButton>
    </StatusMessage>
  </div>
</template>
