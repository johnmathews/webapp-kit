import { vi } from 'vitest'

/**
 * Gives jsdom a window with a width, which it lacks: `matchMedia` answers a `min-width` query.
 * Returns a function that changes the width.
 */
export function windowOf(width: number): (next: number) => void {
  const asked = new Set<() => void>()
  let now = width
  vi.stubGlobal('matchMedia', (media: string) => {
    const least = Number(/min-width: (\d+)px/.exec(media)?.[1] ?? 0)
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
