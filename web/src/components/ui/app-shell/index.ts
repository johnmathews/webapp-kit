import type { Component } from 'vue'

export { default as AppShell } from './AppShell.vue'

/** A row in the sidebar: a section of the app, or one of the person's own rows at its foot. */
export interface ShellItem {
  label: string
  /** An icon from Lucide. It is all that shows when the sidebar is folded. */
  icon: Component
  /** The address of its page. Without one, the row is a button. */
  href?: string
  /** What a row without an address does, such as Sign out. */
  onSelect?: () => void
}
