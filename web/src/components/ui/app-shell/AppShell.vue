<script setup lang="ts">
import type { ShellItem } from '.'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import ShellSidebar from './ShellSidebar.vue'

// The card is brand/design-system/project/components/AppShell.
withDefaults(
  defineProps<{
    /** The app's name, beside its mark at the top of the sidebar. */
    name: string
    /** The app's sections. Each inner list is a group, and space sets the groups apart. */
    sections: ShellItem[][]
    /** The person's own rows: Profile, Settings and Sign out. */
    foot?: ShellItem[]
    /** The address of the section on the screen, as in its `href`. */
    current?: string
    /** Off for a person who turned single-letter keys off. */
    shortcut?: boolean
  }>(),
  { foot: () => [], current: undefined, shortcut: true },
)

const emit = defineEmits<{
  /** A row with an address was pressed. With a router: `event.preventDefault()`, then go there. */
  navigate: [href: string, event: MouseEvent]
}>()

defineSlots<{
  /** The app's mark, 24px square. */
  mark?: () => unknown
  /** The page: a PageHeader, then the content. */
  default?: () => unknown
}>()
</script>

<!-- PageHeader reads --page-pad, the room at the page's sides, and --menu-room, the room that the
     Menu button takes from the title while the sidebar is not beside the page. -->
<template>
  <SidebarProvider :shortcut="shortcut">
    <SidebarTrigger class="fixed top-3.5 left-3.5 z-20 max-sm:top-1.5 max-sm:left-1 print:hidden" />
    <ShellSidebar
      :name="name"
      :sections="sections"
      :foot="foot"
      :current="current"
      @navigate="(href, event) => emit('navigate', href, event)"
    >
      <template v-if="$slots.mark" #mark><slot name="mark" /></template>
    </ShellSidebar>
    <SidebarInset
      class="px-(--page-pad) pb-6 [--page-pad:24px] max-lg:[--menu-room:3.875rem] max-sm:[--menu-room:3.375rem] max-sm:[--page-pad:16px] print:[--menu-room:var(--page-pad)]"
    >
      <slot />
    </SidebarInset>
  </SidebarProvider>
</template>
