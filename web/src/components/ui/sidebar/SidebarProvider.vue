<script setup lang="ts">
import type { HTMLAttributes, Ref } from 'vue'
import { useEventListener, useMediaQuery, useVModel } from '@vueuse/core'
import { cn } from 'cn'
import { computed, ref, toRef, watch } from 'vue'
import { TooltipProvider } from '@/components/ui/tooltip'
import {
  isShortcut,
  provideSidebarContext,
  SIDEBAR_MOBILE_BREAKPOINT,
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_ICON,
  storedOpen,
  storeOpen,
} from './utils'

const props = withDefaults(
  defineProps<{
    /** Before this device has a choice of its own. */
    defaultOpen?: boolean
    open?: boolean
    /** Off for a person who turned single-letter keys off in the app's settings. */
    shortcut?: boolean
    class?: HTMLAttributes['class']
  }>(),
  {
    defaultOpen: () => storedOpen(),
    open: undefined,
    shortcut: true,
    class: undefined,
  },
)

const emits = defineEmits<{
  'update:open': [open: boolean]
}>()

const isWide = useMediaQuery(`(min-width: ${SIDEBAR_MOBILE_BREAKPOINT}px)`)
const isMobile = computed(() => !isWide.value)
const openMobile = ref(false)

const open = useVModel(props, 'open', emits, {
  defaultValue: props.defaultOpen,
  passive: (props.open === undefined) as false,
}) as Ref<boolean>

function setOpen(value: boolean) {
  open.value = value
  storeOpen(value)
}

function setOpenMobile(value: boolean) {
  openMobile.value = value
}

/** Folds or unfolds it beside the page, and opens or closes it over the page. */
function toggleSidebar() {
  return isMobile.value ? setOpenMobile(!openMobile.value) : setOpen(!open.value)
}

// A window that grows and shrinks again does not find it open over the page.
watch(isMobile, () => setOpenMobile(false))

useEventListener('keydown', (event: KeyboardEvent) => {
  if (!props.shortcut || !isShortcut(event)) return
  event.preventDefault()
  toggleSidebar()
})

const state = computed(() => (open.value ? 'expanded' : 'collapsed'))

provideSidebarContext({
  state,
  open,
  setOpen,
  isMobile,
  openMobile,
  setOpenMobile,
  toggleSidebar,
  shortcut: toRef(props, 'shortcut'),
})
</script>

<template>
  <TooltipProvider>
    <div
      data-slot="sidebar-wrapper"
      :style="{
        '--sidebar-width': SIDEBAR_WIDTH,
        '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
      }"
      :class="
        cn(
          'group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar',
          props.class,
        )
      "
    >
      <slot />
    </div>
  </TooltipProvider>
</template>
