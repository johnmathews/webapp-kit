import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'

/** Waits for the font and for every animation that ends: a colour measured half-way is wrong. */
export async function settled(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready
    const ending = document
      .getAnimations()
      .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity)
    // One that is replaced before its end is cancelled, which is as good as finished.
    await Promise.allSettled(ending.map((animation) => animation.finished))
  })
}

/** Every WCAG A and AA fault on the page, or in one part of it. */
export async function faults(page: Page, within?: string): Promise<string[]> {
  await settled(page)
  const axe = new AxeBuilder({ page }).withTags([
    'wcag2a',
    'wcag2aa',
    'wcag21a',
    'wcag21aa',
    'wcag22aa',
  ])
  const { violations } = await (within ? axe.include(within) : axe).analyze()
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

export const token = (page: Page, name: string): Promise<string> =>
  page.evaluate(
    (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(),
    `--${name}`,
  )
