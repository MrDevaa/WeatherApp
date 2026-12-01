import { toValue, watchEffect, type MaybeRefOrGetter } from 'vue'

export function useDocumentTitle(
  title: MaybeRefOrGetter<string | undefined>,
  suffix = 'Weather.io',
) {
  watchEffect(() => {
    const value = toValue(title)
    document.title = value ? `${value} · ${suffix}` : suffix
  })
}
