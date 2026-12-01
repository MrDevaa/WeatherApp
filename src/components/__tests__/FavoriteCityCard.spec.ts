import { describe, expect, it } from 'vitest'

import { mountWithApp, PARIS } from '@/__tests__/test-utils'
import FavoriteCityCard from '@/components/favorites/FavoriteCityCard.vue'
import { usePreferencesStore } from '@/stores/preferences'

const snapshot = {
  temperature: 20,
  temperatureMax: 25,
  temperatureMin: 15,
  condition: 'clear',
  isDay: true,
} as const

describe('FavoriteCityCard', () => {
  it('shows the city, condition and temperature', () => {
    const wrapper = mountWithApp(FavoriteCityCard, { props: { location: PARIS, snapshot } })
    expect(wrapper.text()).toContain('Paris')
    expect(wrapper.text()).toContain('Ciel dégagé')
    expect(wrapper.text()).toContain('20°')
  })

  it('follows the temperature unit preference', async () => {
    const wrapper = mountWithApp(FavoriteCityCard, { props: { location: PARIS, snapshot } })
    usePreferencesStore().temperatureUnit = 'fahrenheit'
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain('68°')
  })
})
