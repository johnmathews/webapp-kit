import type { ComputedRef, Ref } from 'vue'
import { createContext } from 'reka-ui'

export const SIDEBAR_STORAGE_KEY = 'sidebar'
export const SIDEBAR_WIDTH = '232px'
export const SIDEBAR_WIDTH_MOBILE = '288px'
export const SIDEBAR_WIDTH_ICON = '68px'
export const SIDEBAR_KEYBOARD_SHORTCUT = 'm'
/** Tailwind's `lg`. From here the sidebar stands beside the page, and under it over the page. */
export const SIDEBAR_MOBILE_BREAKPOINT = 1024

/** Whether this device folded the sidebar to icons. When storage is off, it starts unfolded. */
export function storedOpen(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) !== 'folded'
  } catch {
    return true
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
  /** Whether M works, which a tooltip then says. */
  shortcut: Ref<boolean>
}>('Sidebar')
