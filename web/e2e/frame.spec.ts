// The page frame in a whole window: /gallery.html?show=frame.
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

import { faults, settled } from './support'

const WIDE = { width: 1280, height: 800 }
const TABLET = { width: 1023, height: 700 }
const PHONE = { width: 375, height: 700 }

const open = async (page: Page, size: { width: number; height: number }, rest = '') => {
  await page.setViewportSize(size)
  await page.goto(`/gallery.html?show=frame${rest}`)
  await settled(page)
}
const menu = (page: Page) => page.getByRole('button', { name: /menu|icons only|the words/i })
const side = (page: Page) => page.locator('[data-slot="sidebar-container"]')
const over = (page: Page) => page.getByRole('dialog', { name: 'Menu' })
const box = async (page: Page, what: ReturnType<typeof menu>) => {
  await settled(page)
  return (await what.boundingBox())!
}

test('beside the page it is 232px wide, folds to 68px, and the page takes the room', async ({
  page,
}) => {
  await open(page, { width: 1024, height: 700 })
  const main = page.getByRole('main')
  expect((await box(page, side(page))).width).toBe(232)
  expect((await box(page, main)).x).toBe(232)
  const icon = page.getByRole('link', { name: 'Calendar' }).locator('svg')
  const before = await box(page, icon)
  await page.keyboard.press('m')
  await expect.poll(async () => (await box(page, side(page))).width).toBe(68)
  await expect.poll(async () => (await box(page, main)).x).toBe(68)
  expect(await box(page, icon)).toEqual(before)
  await page.reload()
  await expect.poll(async () => (await box(page, side(page))).width).toBe(68)
})

test('under 1024px it is 288px wide, over the page', async ({ page }) => {
  await open(page, TABLET)
  expect((await box(page, page.getByRole('main'))).x).toBe(0)
  await menu(page).click()
  const panel = await box(page, over(page))
  expect([panel.x, panel.y, panel.width, panel.height]).toEqual([0, 0, 288, TABLET.height])
})

for (const [name, size] of Object.entries({ wide: WIDE, tablet: TABLET, phone: PHONE })) {
  test(`the Menu button never moves, on a ${name}`, async ({ page }) => {
    await open(page, size)
    const first = await box(page, menu(page))
    await menu(page).click()
    await expect(menu(page)).toHaveCount(1)
    expect(await box(page, menu(page))).toEqual(first)
    await menu(page).click()
    expect(await box(page, menu(page))).toEqual(first)
    await page.mouse.wheel(0, 300)
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
    expect(await box(page, menu(page))).toEqual(first)
  })
}

test('Escape, M, a press on the page and a picked section each close it', async ({ page }) => {
  await open(page, TABLET)
  const ways = [
    () => page.keyboard.press('Escape'),
    () => page.keyboard.press('m'),
    () => page.mouse.click(800, 400),
    () => over(page).getByRole('link', { name: 'Rooms' }).click(),
  ]
  for (const close of ways) {
    await page.keyboard.press('m')
    await expect(over(page)).toBeVisible()
    await settled(page)
    await close()
    await expect(over(page)).toHaveCount(0)
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Rooms')
})

test('one Escape closes it, also with the pointer on the X', async ({ page }) => {
  await open(page, TABLET)
  await menu(page).click()
  await expect(over(page)).toBeVisible()
  const { x, y } = await box(page, menu(page))
  await page.mouse.move(x + 15, y + 15)
  await page.waitForTimeout(600)
  await page.keyboard.press('Escape')
  await expect(over(page)).toHaveCount(0)
})

test('on a very low window the sections and the foot scroll together', async ({ page }) => {
  await open(page, { width: 320, height: 256 })
  await menu(page).click()
  await settled(page)
  const sections = over(page).locator('[data-slot="sidebar-content"]')
  expect(await sections.evaluate((e) => e.scrollHeight - e.clientHeight)).toBe(0)
  const last = over(page).getByRole('button', { name: 'Sign out' })
  await last.scrollIntoViewIfNeeded()
  await expect(last).toBeInViewport({ ratio: 1 })
})

test('on a low window with room to spare, the foot is still at the bottom', async ({ page }) => {
  await open(page, { width: 1200, height: 470 })
  const foot = await box(page, page.locator('[data-slot="sidebar-footer"]'))
  expect(foot.y + foot.height).toBe(470)
})

test('on paper the title starts where the content does', async ({ page }) => {
  await open(page, { width: 720, height: 900 }, '#jobs')
  await page.emulateMedia({ media: 'print' })
  const title = await box(page, page.getByRole('heading', { level: 1 }))
  const lede = await box(page, page.getByText('What the home needs, and when each job is due.'))
  expect(title.x).toBe(lede.x)
})

test('the focus goes into the open sidebar, and back to Menu', async ({ page }) => {
  await open(page, PHONE)
  await menu(page).focus()
  await page.keyboard.press('Enter')
  await expect(over(page)).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('button', { name: 'Close the menu' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(over(page)).toHaveCount(0)
  await expect(menu(page)).toBeFocused()
})

test('M is a letter in a field', async ({ page }) => {
  await open(page, WIDE, '#settings')
  await page.getByLabel('Name of the home').fill('')
  await page.keyboard.type('mM')
  await expect(page.getByLabel('Name of the home')).toHaveValue('mM')
  expect((await box(page, side(page))).width).toBe(232)
})

test('folded, an icon says its name under the pointer and on the keyboard', async ({ page }) => {
  await open(page, WIDE)
  const tooltip = page.locator('[data-slot="tooltip-content"]')
  await page.getByRole('link', { name: 'Calendar' }).hover()
  await page.waitForTimeout(600)
  await expect(tooltip).toHaveCount(0)
  await page.keyboard.press('m')
  await page.mouse.move(700, 400)
  await page.getByRole('link', { name: 'Calendar' }).hover()
  await expect(tooltip).toContainText('Calendar')
  await page.mouse.move(700, 400)
  await expect(tooltip).toHaveCount(0)
  await page.keyboard.press('Shift')
  await page.getByRole('link', { name: 'Rooms' }).focus()
  await expect(tooltip).toContainText('Rooms')
  await page.keyboard.press('Escape')
  await expect(tooltip).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Rooms' })).toBeFocused()
})

test('the title stays at the top while the page scrolls', async ({ page }) => {
  await open(page, PHONE)
  const row = page.locator('[data-slot="page-header-row"]')
  const first = await box(page, row)
  expect([first.x, first.y, first.width]).toEqual([0, 0, PHONE.width])
  await page.mouse.wheel(0, 300)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0)
  expect(await box(page, row)).toEqual(first)
})

test('tabs move with the arrow keys, and wrap on a phone', async ({ page }) => {
  await page.setViewportSize(PHONE)
  await page.goto('/gallery.html')
  const list = page.getByRole('tablist', { name: 'Settings, in a row' })
  await list.getByRole('tab', { name: 'General' }).click()
  await page.keyboard.press('ArrowRight')
  await expect(list.getByRole('tab', { name: 'Reminders' })).toBeFocused()
  await expect(page.getByText('When a reminder comes.').first()).toBeVisible()
  await page.keyboard.press('End')
  await expect(list.getByRole('tab', { name: 'Connections' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  const upright = page.getByRole('tablist', { name: 'Settings, upright' })
  await upright.getByRole('tab', { name: 'General' }).click()
  await page.keyboard.press('ArrowDown')
  await expect(upright.getByRole('tab', { name: 'Reminders' })).toBeFocused()
})

test('in forced colours the open tab has a mark of its own', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Only Chromium imitates forced colours.')
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto('/gallery.html')
  const lines = await page
    .getByRole('tablist', { name: 'Settings, in a row' })
    .getByRole('tab')
    .evaluateAll((tabs) => tabs.map((tab) => getComputedStyle(tab).textDecorationLine))
  expect(lines.filter((line) => line === 'underline')).toHaveLength(1)
  expect(lines[0]).toBe('underline')
})

for (const theme of ['light', 'dark']) {
  test(`no WCAG A or AA fault in ${theme}: wide, folded, and over the page`, async ({ page }) => {
    for (const [size, hash] of [
      [WIDE, '#jobs'],
      [PHONE, '#settings'],
    ] as const) {
      await open(page, size, `&theme=${theme}${hash}`)
      expect(await faults(page)).toEqual([])
      await menu(page).click()
      expect(await faults(page)).toEqual([])
    }
  })
}

test('on a phone nothing scrolls sideways, and every press target is 44px high', async ({
  page,
}) => {
  await open(page, PHONE)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  await menu(page).click()
  await settled(page)
  const targets = await over(page).locator('a, button').all()
  expect(targets).toHaveLength(9)
  for (const target of targets) {
    expect((await target.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  }
})

test('nothing moves for a person who asks for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, TABLET)
  await menu(page).click()
  const longest = await over(page).evaluate((e) =>
    parseFloat(getComputedStyle(e).animationDuration),
  )
  expect(longest).toBeLessThan(0.001)
})
