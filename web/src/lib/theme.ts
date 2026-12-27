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

/** Stores the choice on this device and repaints the page. `system` removes the choice. */
export function chooseTheme(choice: ThemeChoice): void {
  if (choice === 'system') localStorage.removeItem(KEY)
  else localStorage.setItem(KEY, choice)
  dispatchEvent(new Event('themechoice'))
}
