import { mount, type ComponentMountingOptions } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createApp, type Component } from 'vue'

import { SERVICES_KEY, type AppServices } from '@/app/services'
import type { Location } from '@/domain/location'
import { createAppI18n } from '@/i18n'
import type { KeyValueStorage } from '@/services/storage/key-value-storage'

export const PARIS: Location = {
  id: '2988507',
  name: 'Paris',
  latitude: 48.85,
  longitude: 2.35,
  region: 'Île-de-France',
  country: 'France',
  countryCode: 'FR',
  timezone: 'Europe/Paris',
}

export class MemoryStorage implements KeyValueStorage {
  readonly data = new Map<string, string>()
  getItem = (key: string) => this.data.get(key) ?? null
  setItem = (key: string, value: string) => void this.data.set(key, value)
  removeItem = (key: string) => void this.data.delete(key)
}

export function fakeServices(overrides: Partial<AppServices> = {}): AppServices {
  let saved: Location[] = []
  let preferences = {}
  return {
    geocoding: { search: async () => [], getById: async () => PARIS },
    weather: {
      getForecast: async () => {
        throw new Error('not stubbed')
      },
      getSnapshots: async () => [],
    },
    locations: { getAll: () => [...saved], saveAll: (list) => (saved = [...list]) },
    preferences: { load: () => preferences, save: (value) => (preferences = value) },
    ...overrides,
  }
}

/** Activates a real Pinia whose stores can inject the given services. */
export function setupStores(services: AppServices = fakeServices()) {
  const app = createApp({})
  const pinia = createPinia()
  app.provide(SERVICES_KEY, services)
  app.use(pinia)
  setActivePinia(pinia)
  return { app, pinia, services }
}

export function mountWithApp<C extends Component>(
  component: C,
  options: ComponentMountingOptions<C> & { services?: AppServices } = {},
) {
  const { services = fakeServices(), ...rest } = options
  return mount(component, {
    ...rest,
    global: {
      plugins: [createAppI18n('fr'), createPinia()],
      provide: { [SERVICES_KEY as symbol]: services },
      stubs: { RouterLink: { template: '<a><slot /></a>' } },
      ...rest.global,
    },
  } as ComponentMountingOptions<C>)
}
