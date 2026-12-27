import { existsSync, readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

import { faults, token } from './support'

for (const theme of ['light', 'dark'] as const) {
  test(`the built app follows a ${theme} system, and has no WCAG A or AA fault`, async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))
    await page.emulateMedia({ colorScheme: theme })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Overview')
    await expect(page).toHaveTitle('Webapp Kit')
    expect(await token(page, 'canvas')).toBe(theme === 'dark' ? '#111318' : '#f4f5f7')
    expect(await faults(page)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('the gallery is not in the build', () => {
  expect(existsSync('dist/index.html')).toBe(true)
  const built = readdirSync('dist', { recursive: true }).map(String)
  expect(built.filter((name) => /gallery/i.test(name))).toEqual([])
})
