import { describe, expect, it } from 'vitest'
import { effectScope } from 'vue'

import { useAsyncTask } from '@/composables/useAsyncTask'
import { AppError } from '@/domain/errors'

function deferred<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((r) => (resolve = r))
  return { promise, resolve }
}

describe('useAsyncTask', () => {
  it('tracks loading then success', async () => {
    const scope = effectScope()
    const task = scope.run(() => useAsyncTask(async (_signal, n: number) => n * 2))!
    const running = task.run(21)
    expect(task.status.value).toBe('loading')
    await running
    expect(task.status.value).toBe('success')
    expect(task.data.value).toBe(42)
    scope.stop()
  })

  it('ignores a stale response that resolves after a newer one', async () => {
    const first = deferred<string>()
    const second = deferred<string>()
    const pending = [first, second]
    const scope = effectScope()
    const task = scope.run(() => useAsyncTask(() => pending.shift()!.promise))!

    const slow = task.run()
    const fast = task.run()
    second.resolve('new')
    await fast
    first.resolve('old')
    await slow

    expect(task.data.value).toBe('new')
    scope.stop()
  })

  it('normalises failures to AppError', async () => {
    const scope = effectScope()
    const task = scope.run(() =>
      useAsyncTask(async () => {
        throw new AppError('not-found', 'nope')
      }),
    )!
    await task.run()
    expect(task.status.value).toBe('error')
    expect(task.error.value?.kind).toBe('not-found')
    scope.stop()
  })
})
