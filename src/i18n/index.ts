import { createI18n } from 'vue-i18n'

import type { AppLocale } from '@/domain/preferences'

import en from './locales/en'
import fr from './locales/fr'
import type { LocaleMessages } from './types'

export function createAppI18n(locale: AppLocale) {
  return createI18n<[LocaleMessages], AppLocale>({
    legacy: false,
    locale,
    fallbackLocale: 'fr',
    messages: { fr, en },
  })
}
