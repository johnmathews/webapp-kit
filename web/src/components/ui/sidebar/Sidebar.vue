<script setup lang="ts">
import type { SidebarProps } from '.'
import { cn } from 'cn'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { SIDEBAR_WIDTH_MOBILE, useSidebar } from './utils'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<SidebarProps>(), {
  side: 'left',
  variant: 'sidebar',
  collapsible: 'offcanvas',
})

const { isMobile, state, openMobile, setOpenMobile, onMobileClosed } = useSidebar()

/**
 * The panel itself takes the focus, and not its first button: a button would show its tooltip,
 * and Escape would then close that instead of the sidebar.
 */
function focusPanel(event: Event): void {
  event.preventDefault()
  ;(event.target as HTMLElement).focus({ preventScroll: true })
}
</script>

<template>
  <div
    v-if="collapsible === 'none'"
    data-slot="sidebar"
    :class="cn('flex w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground', props.class)"
    v-bind="$attrs"
  >
    <slot />
  </div>

  <Sheet v-else-if="isMobile" :open="openMobile" @update:open="setOpenMobile">
    <SheetContent
      data-sidebar="sidebar"
      data-slot="sidebar"
      data-mobile="true"
      :side="side"
      :show-close-button="false"
      :class="
        cn('w-(--sidebar-width) bg-sidebar text-sidebar-foreground outline-none', props.class)
      "
      :style="{ '--sidebar-width': SIDEBAR_WIDTH_MOBILE }"
      v-bind="$attrs"
      @open-auto-focus="focusPanel"
      @close-auto-focus="onMobileClosed"
    >
      <SheetTitle class="sr-only">Menu</SheetTitle>
      <SheetDescription class="sr-only">The parts of the app.</SheetDescription>
      <slot />
    </SheetContent>
  </Sheet>

  <div
    v-else
    class="group peer text-sidebar-foreground print:hidden"
    data-slot="sidebar"
    :data-state="state"
    :data-collapsible="state === 'collapsed' ? collapsible : ''"
    :data-variant="variant"
    :data-side="side"
  >
    <!-- Keeps the room that the fixed panel below stands in. -->
    <div
      data-slot="sidebar-gap"
      :class="
        cn(
          'w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-out',
          'group-data-[collapsible=offcanvas]:w-0',
          variant === 'floating' || variant === 'inset'
            ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+16px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
        )
      "
    />
    <div
      data-slot="sidebar-container"
      :data-side="side"
      :class="
        cn(
          'fixed inset-y-0 z-10 flex h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-out',
          side === 'left'
            ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
            : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
          'group-data-[collapsible=offcanvas]:invisible',
          variant === 'floating' || variant === 'inset'
            ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+16px)]'
            : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
          props.class,
        )
      "
      v-bind="$attrs"
    >
      <div
        data-sidebar="sidebar"
        data-slot="sidebar-inner"
        class="flex size-full flex-col overflow-hidden bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-pop"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
