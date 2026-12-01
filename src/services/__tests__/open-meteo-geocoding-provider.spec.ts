import { describe, expect, it, vi } from 'vitest'

import { AppError } from '@/domain/errors'
import { OpenMeteoGeocodingProvider } from '@/services/geocoding/open-meteo-geocoding-provider'
import type { HttpClient } from '@/services/http/http-client'

describe('OpenMeteoGeocodingProvider', () => {
  it('skips the request for queries shorter than 2 characters', async () => {
    const http: HttpClient = { getJson: vi.fn() }
    await expect(
      new OpenMeteoGeocodingProvider(http).search(' p ', { locale: 'fr' }),
    ).resolves.toEqual([])
    expect(http.getJson).not.toHaveBeenCalled()
  })

  it('maps results and tolerates a missing results array', async () => {
    const http: HttpClient = {
      getJson: vi
        .fn()
        .mockResolvedValueOnce({
          results: [
            {
              id: 1,
              name: 'Lyon',
              latitude: 45.7,
              longitude: 4.8,
              country: 'France',
              admin1: 'Auvergne-Rhône-Alpes',
            },
          ],
        })
        .mockResolvedValueOnce({}),
    }
    const provider = new OpenMeteoGeocodingProvider(http)

    await expect(provider.search('Lyon', { locale: 'fr' })).resolves.toEqual([
      expect.objectContaining({ id: '1', name: 'Lyon', region: 'Auvergne-Rhône-Alpes' }),
    ])
    await expect(provider.search('zzzz', { locale: 'fr' })).resolves.toEqual([])
  })

  it('throws a not-found error for an unknown id', async () => {
    const http: HttpClient = { getJson: vi.fn().mockResolvedValue({ error: true }) }
    const error = await new OpenMeteoGeocodingProvider(http)
      .getById('0', { locale: 'en' })
      .catch((e: unknown) => e)
    expect(error).toBeInstanceOf(AppError)
    expect((error as AppError).kind).toBe('not-found')
  })
})
