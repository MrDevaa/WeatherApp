import '@fontsource-variable/plus-jakarta-sans'
import './styles/main.css'

import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import { createServices, SERVICES_KEY } from './app/services'
import { createAppI18n } from './i18n'
import { router } from './router'

createApp(App)
  .provide(SERVICES_KEY, createServices())
  .use(createPinia())
  .use(createAppI18n('fr')) // switched to the saved/browser locale by useLocaleSync
  .use(router)
  .mount('#app')
