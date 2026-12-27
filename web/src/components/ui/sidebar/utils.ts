import type { ComputedRef, Ref } from 'vue'
import { createContext } from 'reka-ui'

export const SIDEBAR_STORAGE_KEY = 'sidebar'
export const SIDEBAR_WIDTH = '232px'
export const SIDEBAR_WIDTH_MOBILE = '288px'
export const SIDEBAR_WIDTH_ICON = '68px'
export const SIDEBAR_KEYBOARD_SHORTCUT = 'm'
/**
 * Tailwind's `lg`, 1024px. From here the sidebar stands beside the page, and under it over the page.
 * In rem as Tailwind has it, so that both follow the font size of the browser.
 */
export const SIDEBAR_MOBILE_BREAKPOINT = '64rem'

/** What this device remembers: unfolded, folded to icons, or nothing. */
export function storedOpen(): boolean | undefined {
  try {
    const stored = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    return stored === null ? undefined : stored !== 'folded'
  } catch {
    return undefined
  }
}

export function storeOpen(open: boolean): void {
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, open ? 'open' : 'folded')
  } catch {
    // The sidebar has already changed. Only the memory of it is lost.
  }
}

const TYPING =
  'input:not([type="checkbox"], [type="radio"]), select, textarea, [contenteditable]:not([contenteditable="false"])'
/** A menu and a list search by letter, and what is open over the page keeps its keys. */
const OVER_THE_PAGE =
  '[role="menu"], [role="listbox"], [role="combobox"], [role="alertdialog"], [role="dialog"]:not([data-sidebar="sidebar"])'

/** Whether a key press is the sidebar's shortcut, and not a letter that somebody types. */
export function isShortcut(event: KeyboardEvent): boolean {
  if (event.key.toLowerCase() !== SIDEBAR_KEYBOARD_SHORTCUT) return false
  if (event.metaKey || event.ctrlKey || event.altKey) return false
  if (event.repeat || event.isComposing || event.defaultPrevented) return false
  const { target } = event
  return !(target instanceof Element && target.closest(`${TYPING}, ${OVER_THE_PAGE}`))
}

export const [useSidebar, provideSidebarContext] = createContext<{
  state: ComputedRef<'expanded' | 'collapsed'>
  open: Ref<boolean>
  setOpen: (value: boolean) => void
  isMobile: Ref<boolean>
  openMobile: Ref<boolean>
  setOpenMobile: (value: boolean) => void
  toggleSidebar: () => void
  /** Closes it over the page, and runs `then` once it is gone and the focus is back. */
  closeMobile: (then: () => void) => void
  /** For Sidebar: it is gone, and the focus is about to go back. */
  onMobileClosed: () => void
  /** Whether M works, which a tooltip then says. */
  shortcut: Ref<boolean>
}>('Sidebar')
