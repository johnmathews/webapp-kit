import { vi } from 'vitest'

/**
 * Gives jsdom a window with a width, which it lacks: `matchMedia` answers a `min-width` query, in px or in rem.
 * Returns a function that changes the width.
 */
export function windowOf(width: number): (next: number) => void {
  const asked = new Set<() => void>()
  let now = width
  vi.stubGlobal('matchMedia', (media: string) => {
    const [, size, unit] = /min-width: (\d+)(px|rem)/.exec(media) ?? []
    const least = Number(size ?? 0) * (unit === 'rem' ? 16 : 1)
    const query = Object.assign(new EventTarget(), { media, matches: now >= least })
    asked.add(() => {
      query.matches = now >= least
      query.dispatchEvent(Object.assign(new Event('change'), { matches: query.matches, media }))
    })
    return query
  })
  return (next) => {
    now = next
    for (const tell of asked) tell()
  }
}
