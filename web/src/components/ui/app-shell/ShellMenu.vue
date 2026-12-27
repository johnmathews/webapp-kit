<script setup lang="ts">
import type { ShellItem } from '.'
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

defineProps<{ items: ShellItem[]; current?: string }>()
const emit = defineEmits<{ navigate: [href: string, event: MouseEvent] }>()

const { setOpenMobile } = useSidebar()

function pick(item: ShellItem, event: MouseEvent): void {
  if (item.href === undefined) item.onSelect?.()
  // A press that opens a new tab or window is the browser's, and this page stays as it is.
  else if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  else emit('navigate', item.href, event)
  setOpenMobile(false)
}
</script>

<template>
  <SidebarGroup>
    <SidebarMenu>
      <SidebarMenuItem v-for="item in items" :key="item.label">
        <SidebarMenuButton
          :as="item.href === undefined ? 'button' : 'a'"
          :type="item.href === undefined ? 'button' : undefined"
          :href="item.href"
          :is-active="item.href !== undefined && item.href === current"
          :aria-current="item.href !== undefined && item.href === current ? 'page' : undefined"
          :tooltip="item.label"
          @click="pick(item, $event)"
        >
          <component :is="item.icon" aria-hidden="true" />
          <span>{{ item.label }}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarGroup>
</template>
