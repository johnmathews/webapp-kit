// The theme that a person chose on this device. public/theme.js applies it.
export type ThemeChoice = 'system' | 'light' | 'dark'

const KEY = 'theme'

export function themeChoice(): ThemeChoice {
  try {
    const stored = localStorage.getItem(KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
  } catch {
    return 'system'
  }
}

/**
 * Repaints the page, and stores the choice on this device. `system` removes the choice. When
 * storage is off, the choice lasts until the page is loaded again.
 */
export function chooseTheme(choice: ThemeChoice): void {
  dispatchEvent(new CustomEvent('themechoice', { detail: choice }))
  try {
    if (choice === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, choice)
  } catch {
    // The page is already repainted, which is all that can be done.
  }
}
