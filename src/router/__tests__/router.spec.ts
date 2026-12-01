import { describe, expect, it } from 'vitest'

import { router } from '@/router'

describe('router', () => {
  it('resolves numeric city ids', () => {
    expect(router.resolve('/city/2988507').name).toBe('city')
  })

  it.each(['/city/abc', '/city/1;drop', '/nope'])('sends %s to the not-found page', (path) => {
    expect(router.resolve(path).name).toBe('not-found')
  })
})
