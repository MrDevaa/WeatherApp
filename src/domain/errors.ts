/** Raised by services; the UI turns `kind` into a translated message. */
export class AppError extends Error {
  constructor(
    readonly kind: 'network' | 'not-found' | 'unexpected',
    message: string,
    options?: { cause?: unknown },
  ) {
    super(message, options)
    this.name = 'AppError'
  }
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error
  return new AppError('unexpected', error instanceof Error ? error.message : String(error), {
    cause: error,
  })
}
