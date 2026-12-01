import { describe, expect, it } from 'vitest'

import { ALL_WEATHER_CONDITIONS } from '@/domain/weather-condition'
import { createAppI18n } from '@/i18n'

describe('locales', () => {
  it.each(['fr', 'en'] as const)('%s translates every weather condition', (locale) => {
    const { t, te } = createAppI18n(locale).global
    for (const condition of ALL_WEATHER_CONDITIONS) {
      expect(te(`conditions.${condition}`, locale)).toBe(true)
      expect(t(`conditions.${condition}`)).not.toContain('conditions.')
    }
  })
})
