import { useI18n } from 'vue-i18n'

/** The app has a single, global set of messages: no component defines its own. */
export function useAppI18n() {
  return useI18n({ useScope: 'global' })
}
