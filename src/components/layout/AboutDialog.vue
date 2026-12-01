<script setup lang="ts">
import { useAppI18n } from '@/i18n/useAppI18n'

import BaseDialog from '@/components/ui/BaseDialog.vue'

const open = defineModel<boolean>('open', { default: false })
const { t } = useAppI18n()
</script>

<template>
  <BaseDialog v-model:open="open" :title="t('about.title')" :close-label="t('about.close')">
    <div class="space-y-4 text-sm leading-relaxed text-white/80">
      <p>{{ t('about.intro') }}</p>
      <h3 class="text-base font-semibold text-white">{{ t('about.howTitle') }}</h3>
      <ol class="list-inside list-decimal space-y-1.5">
        <li>{{ t('about.step1') }}</li>
        <li>{{ t('about.step2') }}</li>
        <li>{{ t('about.step3') }}</li>
      </ol>
      <i18n-t keypath="about.dataSource" tag="p" scope="global" class="text-xs text-white/60">
        <template #source>
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="underline underline-offset-2 hover:text-white"
            >Open-Meteo</a
          >
        </template>
      </i18n-t>
    </div>
  </BaseDialog>
</template>
