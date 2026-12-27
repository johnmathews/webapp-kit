import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { chooseTheme, themeChoice } from '@/lib/theme'

/** Runs public/theme.js as the page does, on a system that is dark or light. */
function startPage(systemIsDark: boolean) {
  const system = Object.assign(new EventTarget(), { matches: systemIsDark })
  vi.stubGlobal('matchMedia', () => system)
  new Function(readFileSync('public/theme.js', 'utf8'))()
  return system
}
const isDark = () => document.documentElement.classList.contains('dark')

describe('the theme', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => vi.unstubAllGlobals())

  it('follows the system, also when that changes', () => {
    const system = startPage(true)
    expect(isDark()).toBe(true)
    system.matches = false
    system.dispatchEvent(new Event('change'))
    expect(isDark()).toBe(false)
    expect(themeChoice()).toBe('system')
  })

  it('keeps a choice on this device, over the system', () => {
    startPage(true)
    chooseTheme('light')
    expect(isDark()).toBe(false)
    expect(themeChoice()).toBe('light')
    startPage(true)
    expect(isDark()).toBe(false)
  })

  it('follows the system again when the choice is taken back', () => {
    startPage(false)
    chooseTheme('dark')
    expect(isDark()).toBe(true)
    chooseTheme('system')
    expect(isDark()).toBe(false)
    expect(localStorage.getItem('theme')).toBeNull()
  })

  it('follows the system when storage is off', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('storage is off')
      },
    })
    startPage(true)
    expect(isDark()).toBe(true)
    expect(themeChoice()).toBe('system')
  })
})
