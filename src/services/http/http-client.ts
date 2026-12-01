import { AppError } from '@/domain/errors'

export type QueryParams = Record<string, string | number | boolean | undefined>

export interface RequestOptions {
  readonly params?: QueryParams
  readonly signal?: AbortSignal
}

/** Abstraction over HTTP so providers never depend on `fetch` directly (DIP). */
export interface HttpClient {
  getJson<T>(url: string, options?: RequestOptions): Promise<T>
}

export function buildUrl(url: string, params: QueryParams = {}): string {
  const target = new URL(url)
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) target.searchParams.set(key, String(value))
  }
  return target.toString()
}

export class FetchHttpClient implements HttpClient {
  constructor(
    private readonly fetchFn: typeof fetch = globalThis.fetch.bind(globalThis),
    private readonly timeoutMs = 10_000,
  ) {}

  async getJson<T>(url: string, { params, signal }: RequestOptions = {}): Promise<T> {
    const timeout = AbortSignal.timeout(this.timeoutMs)
    const combined = signal ? AbortSignal.any([signal, timeout]) : timeout

    let response: Response
    try {
      response = await this.fetchFn(buildUrl(url, params), {
        headers: { Accept: 'application/json' },
        signal: combined,
      })
    } catch (error) {
      // Let callers distinguish their own cancellation from real failures.
      if (signal?.aborted) throw error
      throw new AppError('network', `Request to ${url} failed`, { cause: error })
    }

    if (response.status === 404) throw new AppError('not-found', `Not found: ${url}`)
    if (!response.ok) throw new AppError('network', `HTTP ${response.status} for ${url}`)
    return (await response.json()) as T
  }
}
