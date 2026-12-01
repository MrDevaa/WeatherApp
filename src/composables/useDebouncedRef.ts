import { onScopeDispose, readonly, ref, watch, type Ref } from 'vue'

/** A read-only mirror of `source` that only updates after `delay` ms of quiet. */
export function useDebouncedRef<T>(source: Readonly<Ref<T>>, delay = 300): Readonly<Ref<T>> {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => (debounced.value = value), delay)
  })
  onScopeDispose(() => clearTimeout(timer))

  return readonly(debounced) as Readonly<Ref<T>>
}
