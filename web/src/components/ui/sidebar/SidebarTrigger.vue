<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { MenuIcon, XIcon } from '@lucide/vue'
import { cn } from 'cn'
import { computed } from 'vue'
import { IconButton } from '@/components/ui/icon-button'
import { useSidebar } from './utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const { isMobile, open, openMobile, shortcut, toggleSidebar } = useSidebar()

const expanded = computed(() => (isMobile.value ? openMobile.value : open.value))
const label = computed(() => {
  if (isMobile.value) return openMobile.value ? 'Close the menu' : 'Menu'
  return open.value ? 'Show icons only' : 'Show the words'
})

/** None on the X: the first Escape would close the tooltip, and leave the sidebar open. */
const tooltip = computed(() => {
  if (isMobile.value && openMobile.value) return false
  return shortcut.value ? `${label.value} (M)` : label.value
})
</script>

<template>
  <IconButton
    data-sidebar="trigger"
    data-slot="sidebar-trigger"
    :label="label"
    :tooltip="tooltip"
    :aria-keyshortcuts="shortcut ? 'M' : undefined"
    :aria-expanded="expanded"
    :class="cn('size-10 text-foreground aria-expanded:not-hover:bg-transparent', props.class)"
    @click="toggleSidebar"
  >
    <XIcon v-if="isMobile && openMobile" />
    <MenuIcon v-else />
  </IconButton>
</template>
