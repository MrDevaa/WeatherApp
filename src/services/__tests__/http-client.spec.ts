import { describe, expect, it, vi } from 'vitest'

import { AppError } from '@/domain/errors'
import { buildUrl, FetchHttpClient } from '@/services/http/http-client'

describe('buildUrl', () => {
  it('encodes parameters and drops undefined ones', () => {
    expect(buildUrl('https://api.test/x', { q: 'São Paulo', n: 2, skip: undefined })).toBe(
      'https://api.test/x?q=S%C3%A3o+Paulo&n=2',
    )
  })
})

describe('FetchHttpClient', () => {
  it('returns parsed JSON', async () => {
    const fetchFn = vi.fn().mockResolvedValue(new Response('{"ok":true}', { status: 200 }))
    await expect(new FetchHttpClient(fetchFn).getJson('https://api.test')).resolves.toEqual({
      ok: true,
    })
  })

  it.each([
    [404, 'not-found'],
    [500, 'network'],
  ])('turns HTTP %i into a %s AppError', async (status, kind) => {
    const fetchFn = vi.fn().mockResolvedValue(new Response('', { status }))
    const error = await new FetchHttpClient(fetchFn)
      .getJson<never>('https://api.test')
      .catch((e: unknown) => e as AppError)
    expect(error).toBeInstanceOf(AppError)
    expect(error.kind).toBe(kind)
  })

  it('turns a network failure into a network AppError', async () => {
    const fetchFn = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))
    const error = await new FetchHttpClient(fetchFn)
      .getJson<never>('https://api.test')
      .catch((e: unknown) => e as AppError)
    expect(error).toMatchObject({ kind: 'network' })
  })
})
