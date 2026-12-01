import { onScopeDispose, shallowRef } from 'vue'

import { toAppError, type AppError } from '@/domain/errors'

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

/**
 * Runs an async task with loading/error state. A new run cancels the
 * previous one, so a slow old response can never overwrite a newer one.
 */
export function useAsyncTask<T, Args extends unknown[]>(
  task: (signal: AbortSignal, ...args: Args) => Promise<T>,
) {
  const data = shallowRef<T>()
  const error = shallowRef<AppError>()
  const status = shallowRef<AsyncStatus>('idle')
  let controller: AbortController | undefined

  async function run(...args: Args): Promise<T | undefined> {
    controller?.abort()
    const current = new AbortController()
    controller = current

    status.value = 'loading'
    error.value = undefined
    try {
      const result = await task(current.signal, ...args)
      if (current.signal.aborted) return undefined
      data.value = result
      status.value = 'success'
      return result
    } catch (cause) {
      if (current.signal.aborted) return undefined
      error.value = toAppError(cause)
      status.value = 'error'
      return undefined
    }
  }

  function reset() {
    controller?.abort()
    data.value = undefined
    error.value = undefined
    status.value = 'idle'
  }

  onScopeDispose(() => controller?.abort())

  return { data, error, status, run, reset }
}
