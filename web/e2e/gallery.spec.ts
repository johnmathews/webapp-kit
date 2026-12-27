import { expect, test } from '@playwright/test'

import { COLOURWAYS } from '../src/gallery/colourways'
import { faults, settled, token } from './support'

for (const way of COLOURWAYS) {
  for (const theme of ['light', 'dark'] as const) {
    test(`${way.id} in ${theme} has no WCAG A or AA fault, also under the pointer`, async ({
      page,
    }) => {
      await page.goto(`/gallery.html?colour=${way.id}&theme=${theme}`)
      // Without these two, a switch that does nothing would test violet in light twelve times.
      await expect.poll(() => token(page, 'brand')).toBe(way[theme].brand)
      expect(await token(page, 'canvas')).toBe(theme === 'dark' ? '#111318' : '#f4f5f7')
      expect(await faults(page)).toEqual([])

      const main = page.getByTestId('main')
      const colour = () => main.evaluate((e) => getComputedStyle(e).backgroundColor)
      const atRest = await colour()
      await main.hover()
      await settled(page)
      expect(await colour()).not.toBe(atRest)
      expect(await faults(page, '[data-testid="main"]')).toEqual([])
    })
  }
}

test('nothing scrolls sideways on a phone, and every button is at least 44px each way', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto('/gallery.html')
  await settled(page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  const buttons = await page.locator('[data-slot$="button"]').all()
  expect(buttons.length).toBeGreaterThan(20)
  for (const button of buttons) {
    const box = (await button.boundingBox())!
    expect(box.height, await button.innerHTML()).toBeGreaterThanOrEqual(44)
    expect(box.width, await button.innerHTML()).toBeGreaterThanOrEqual(44)
  }
})

test('on a wide screen a button is 34px high, and an icon button is square', async ({ page }) => {
  await page.goto('/gallery.html')
  const main = (await page.getByTestId('main').boundingBox())!
  expect(main.height).toBe(34)
  const close = (await page.getByRole('button', { name: 'Close' }).boundingBox())!
  expect([close.width, close.height]).toEqual([34, 34])
})

test('the focus ring is solid, 2px, in the focus colour, on every kind of button', async ({
  page,
}) => {
  await page.goto('/gallery.html')
  for (const button of await page.locator('[data-slot$="button"]').all()) {
    // A key press first: the ring is for people who use the keyboard.
    await page.keyboard.press('Shift')
    await button.focus()
    await settled(page)
    const ring = await button.evaluate((e) => {
      const { outlineStyle, outlineWidth, outlineOffset, outlineColor } = getComputedStyle(e)
      return [outlineStyle, outlineWidth, outlineOffset, outlineColor].join(' ')
    })
    expect(ring).toBe('solid 2px 2px rgb(93, 71, 222)')
  }
})
