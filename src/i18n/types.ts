import type fr from './locales/fr'

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> }

/** French is the source of truth: every other locale must provide the same keys. */
export type LocaleMessages = Widen<typeof fr>
